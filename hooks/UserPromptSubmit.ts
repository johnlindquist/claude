import type { UserPromptSubmitHookInput, HookJSONOutput } from "@anthropic-ai/claude-agent-sdk"
import { updateSessionStats } from "./src/stats"
import { getReminder } from "./src/reminder-manager"

const input = await Bun.stdin.json() as UserPromptSubmitHookInput

// Update prompt count
const stats = await updateSessionStats(input.session_id, (stats) => {
    stats.promptCount = (stats.promptCount || 0) + 1
    stats.lastPromptTime = Date.now()
})

const gitInitialized = process.env.GIT_INITIALIZED === "true"
const beadsInitialized = process.env.BEADS_INITIALIZED === "true"

const messages: string[] = []

// If git is initialized, check beads status for ready work
if (gitInitialized && beadsInitialized) {
    const result = await Bun.$`bd ready`.nothrow().quiet()
    const stdout = result.stdout.toString().trim()
    messages.push(`<beads><status>${stdout}</status>. Run the Skill("beads") to track your work.</beads>`)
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
                .map(d => `- ${d.tool} → use ${d.alternative}`)
                .join("\n")

            messages.push(`<denial-compliance-warning>
🚨 UNRESOLVED TOOL DENIALS DETECTED

You previously attempted forbidden tools but did NOT use the required alternatives:
${denialList}

PER TOOL DENIAL PROTOCOL: You MUST resolve these BEFORE any other work.
Do NOT proceed with Read, Edit, Bash, or Task until alternatives are called.

If beads is not initialized: Bash("bd init") first, then beads_add.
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

const output: HookJSONOutput = {
    hookSpecificOutput: {
        hookEventName: "UserPromptSubmit",
        additionalContext: messages.join("\n")
    }
}

console.log(JSON.stringify(output))