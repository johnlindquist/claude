import type { UserPromptSubmitHookInput, HookJSONOutput } from "@anthropic-ai/claude-agent-sdk"
import { updateSessionStats } from "./src/stats"
import { getReminder } from "./src/reminder-manager"
import { setPaneActive } from "./src/io"

const input = await Bun.stdin.json() as UserPromptSubmitHookInput

// Reset pane background to normal (in case it was in "waiting" state from Stop hook)
setPaneActive()

// Update prompt count
const stats = await updateSessionStats(input.session_id, (stats) => {
    stats.promptCount = (stats.promptCount || 0) + 1
    stats.lastPromptTime = Date.now()
})

// Read env vars from CLAUDE_ENV_FILE directly (subprocess doesn't inherit parent's env)
// SessionStart writes these to the file, but hook subprocesses don't get them via process.env
let gitInitialized = process.env.GIT_INITIALIZED === "true"
let beadsInitialized = process.env.BEADS_INITIALIZED === "true"

const envFile = process.env.CLAUDE_ENV_FILE
if (envFile) {
    try {
        const content = await Bun.file(envFile).text()
        gitInitialized = content.includes("GIT_INITIALIZED=true")
        beadsInitialized = content.includes("BEADS_INITIALIZED=true")
    } catch {
        // File doesn't exist yet, use process.env fallback
    }
}

const messages: string[] = []

// NOTE: Removed bd ready injection here - SessionStart already provides this once.
// Injecting on every prompt was flooding context.

// ============================================================
// CASS-MEMORY CONTEXT INJECTION
// Retrieve relevant rules/history for the current prompt
// ============================================================
const userPromptForContext = (input.prompt || "").trim()
if (userPromptForContext.length > 10) { // Only query for substantial prompts
    try {
        // Escape the prompt for shell safety and limit length
        const sanitizedPrompt = userPromptForContext
            .slice(0, 200)
            .replace(/['"\\`$]/g, '') // Remove shell-dangerous characters
            .replace(/\n/g, ' ') // Replace newlines with spaces

        // Use Promise.race for timeout since ShellPromise doesn't have .timeout()
        const contextPromise = Bun.$`cm context ${sanitizedPrompt} --json`.nothrow().quiet()
        const timeoutPromise = new Promise<null>((resolve) => setTimeout(() => resolve(null), 5000))
        const contextResult = await Promise.race([contextPromise, timeoutPromise])

        if (contextResult !== null && contextResult.exitCode === 0) {
            const contextOutput = contextResult.stdout.toString().trim()
            if (contextOutput) {
                try {
                    const context = JSON.parse(contextOutput) as {
                        relevantBullets?: Array<{ id: string; content: string; effectiveScore: number; maturity?: string }>
                        antiPatterns?: Array<{ id: string; content: string; effectiveScore: number }>
                        historySnippets?: Array<{ source_path: string; agent: string; snippet: string }>
                        suggestedCassQueries?: string[]
                    }

                    const contextParts: string[] = []

                    // Add relevant rules if any
                    if (context.relevantBullets && context.relevantBullets.length > 0) {
                        const topRules = context.relevantBullets.slice(0, 5)
                        const rulesList = topRules.map(r =>
                            `- [${r.id}] ${r.content} (score: ${r.effectiveScore.toFixed(1)}, ${r.maturity || 'candidate'})`
                        ).join('\n')
                        contextParts.push(`**Relevant Rules:**\n${rulesList}`)
                    }

                    // Add anti-patterns if any
                    if (context.antiPatterns && context.antiPatterns.length > 0) {
                        const topAntiPatterns = context.antiPatterns.slice(0, 3)
                        const antiList = topAntiPatterns.map(a =>
                            `- [${a.id}] ${a.content}`
                        ).join('\n')
                        contextParts.push(`**Pitfalls to Avoid:**\n${antiList}`)
                    }

                    // Add history snippets if any
                    if (context.historySnippets && context.historySnippets.length > 0) {
                        const topHistory = context.historySnippets.slice(0, 3)
                        const historyList = topHistory.map(h =>
                            `- [${h.agent}]: ${h.snippet.slice(0, 100)}...`
                        ).join('\n')
                        contextParts.push(`**Related Sessions:**\n${historyList}`)
                    }

                    if (contextParts.length > 0) {
                        messages.push(`<cass-memory-context>
${contextParts.join('\n\n')}
</cass-memory-context>`)
                    }
                } catch {
                    // JSON parse failed, skip context
                }
            }
        }
    } catch {
        // cm command failed or timed out, continue without context
    }
}

// If git or beads not initialized, prompt user
if (!gitInitialized || !beadsInitialized) {
    const missing: string[] = []
    if (!gitInitialized) missing.push("git")
    if (!beadsInitialized) missing.push("beads (task tracking)")

    messages.push(`<setup-prompt>This project is missing: ${missing.join(", ")}. Would you like me to set ${missing.length > 1 ? "them" : "it"} up? (git init / bd init)</setup-prompt>`)
}

// ============================================================
// DENIAL COMPLIANCE CHECK
// Check if there are unresolved tool denials from previous turns
// ============================================================
interface DenialRecord {
    tool: string
    time: number
    alternative: string
    resolved?: boolean
}

interface DenialTracking {
    denials: DenialRecord[]
}

const denialTrackingFile = `/tmp/claude-session-${input.session_id}-denied-tools.json`
try {
    const trackingFile = Bun.file(denialTrackingFile)
    if (await trackingFile.exists()) {
        const tracking: DenialTracking = await trackingFile.json()

        // Find unresolved denials from the last 5 minutes
        const fiveMinutesAgo = Date.now() - 5 * 60 * 1000
        const unresolvedDenials = tracking.denials.filter(d =>
            !d.resolved && d.time > fiveMinutesAgo
        )

        if (unresolvedDenials.length > 0) {
            const denialList = unresolvedDenials
                .map(d => `- ${d.tool} → load beads skill instead`)
                .join("\n")

            messages.push(`<denial-compliance-warning>
🚨 UNRESOLVED TOOL DENIALS DETECTED

You previously attempted forbidden tools:
${denialList}

REQUIRED: Skill("beads") → then follow its instructions.

Do NOT proceed with other work until you load and use the skill.
</denial-compliance-warning>`)
        }
    }
} catch {
    // Ignore tracking file errors
}

// ============================================================
// TASK 7: Proactive Log Injection
// When user mentions "fix", "bug", or "error", auto-inject log file list
// ============================================================
const userPrompt = (input.prompt || "").toLowerCase()
const debugTriggers = ["fix", "bug", "error", "debug", "crash", "fail", "broken", "issue"]
const containsDebugTrigger = debugTriggers.some(trigger => userPrompt.includes(trigger))

if (containsDebugTrigger) {
    // Find log files in the current directory (max depth 3)
    const logResult = await Bun.$`find . -maxdepth 3 -name "*.log" -type f 2>/dev/null | head -20`.nothrow().quiet()
    const logFiles = logResult.stdout.toString().trim()

    if (logFiles) {
        messages.push(`<log-files>
Found log files that may help with debugging:
${logFiles}

Consider reading recent entries from relevant logs.
</log-files>`)
    }

    // Also check for common log locations
    const commonLogDirs = [
        "./logs",
        "./.next/server/logs",
        "./node_modules/.cache",
        "./.turbo"
    ]
    const existingLogDirs: string[] = []

    for (const dir of commonLogDirs) {
        const checkResult = await Bun.$`test -d ${dir}`.nothrow().quiet()
        if (checkResult.exitCode === 0) {
            existingLogDirs.push(dir)
        }
    }

    if (existingLogDirs.length > 0 && !logFiles) {
        messages.push(`<log-dirs>
Log directories found: ${existingLogDirs.join(", ")}
</log-dirs>`)
    }
}

// ============================================================
// WORKTREE DETECTION
// Auto-disable beads daemon when user mentions "worktree"
// ============================================================
const worktreeTriggers = ["worktree", "wt new", "wt pr", "wt setup", "wt merge"]
const containsWorktreeTrigger = worktreeTriggers.some(trigger => userPrompt.includes(trigger))

if (containsWorktreeTrigger && beadsInitialized) {
    // Check current daemon status
    const isAlreadyDisabled = process.env.BEADS_NO_DAEMON === "1" || process.env.BEADS_DAEMON === "disabled"

    if (!isAlreadyDisabled) {
        messages.push(`<worktree-daemon-warning>
⚠️ WORKTREE MENTIONED - Beads daemon should be disabled!

Worktrees share the same .beads/ directory, which can cause the daemon to commit to wrong branches.

**REQUIRED before using worktrees:**
\`\`\`bash
export BEADS_NO_DAEMON=1
\`\`\`

Or use per-command: \`bd --no-daemon ready\`

This warning will not appear if BEADS_NO_DAEMON=1 is already set.
</worktree-daemon-warning>`)
    }
}

// ============================================================
// SESSION MONITORING / NAGGING
// Inject reminders based on session longevity (promptCount)
// ============================================================
const reminderResult = getReminder(stats, {
    sessionId: input.session_id,
    gitInitialized,
    beadsInitialized,
})

if (reminderResult.shouldRemind && reminderResult.reminder) {
    messages.push(reminderResult.reminder.content)
}

// ============================================================
// KNOWLEDGE FRESHNESS REMINDER
// Inject current date and reminder about knowledge cutoff
// ============================================================
const now = new Date()
const timestamp = now.toISOString()
const dateString = now.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
})

messages.push(`<knowledge-freshness timestamp="${timestamp}">
📅 **Current Date:** ${dateString}

⚠️ **Knowledge Freshness Warning:** Your training data has a cutoff date. Information about the following topics may be outdated or incomplete:
- Latest AI models (e.g., Gemini 3 Flash, Claude Opus 4.5, GPT 5.2 were all recently released)
- Frontier AI research and capabilities
- Recent framework/library releases and breaking changes
- Current best practices that emerged post-training

**When working with cutting-edge tech:** Use WebSearch or WebFetch to verify current state before making recommendations.
</knowledge-freshness>`)

// ============================================================
// DEFINITION OF DONE REMINDER
// Always append verification requirements to every prompt
// ============================================================
messages.push(`<reminder type="done" priority="CRITICAL">
🛑 **MANDATORY VERIFICATION GATE** 🛑

You MUST NOT claim any code task is "done" or "complete" until you have:

1. **RUN a test** → \`npm test\`, \`bun test\`, or the project's test command
2. **OR RUN the code** → Execute it and show the output
3. **OR CHECK logs** → Read actual log output proving it works

❌ UNACCEPTABLE:
- "The code should work now"
- "I've implemented the fix"
- "This will handle the error"
- Moving to next task without verification output

✅ REQUIRED:
- Show test output: "Tests pass: ✓ 5/5"
- Show execution output: "Output: { result: 'success' }"
- Show log evidence: "Log shows: Connection established"

**If you skip verification, you are FAILING the task.**
Run the verification command NOW before claiming completion.
</reminder>`)

const output: HookJSONOutput = {
    hookSpecificOutput: {
        hookEventName: "UserPromptSubmit",
        additionalContext: messages.join("\n")
    }
}

console.log(JSON.stringify(output))