import type { PreToolUseHookInput, HookJSONOutput } from "@anthropic-ai/claude-agent-sdk"
import { updateSessionStats } from "./src/stats"

const input = await Bun.stdin.json() as PreToolUseHookInput

// Update session stats
await updateSessionStats(input.session_id, (stats) => {
    stats.toolCount = (stats.toolCount || 0) + 1
})

// ============================================================
// DENIAL RESOLUTION TRACKING
// Mark denials as resolved when the alternative is used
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

// Check if this tool call resolves a denial
async function markDenialsResolved(resolvedAlternative: string) {
    try {
        const trackingFile = Bun.file(denialTrackingFile)
        if (await trackingFile.exists()) {
            const tracking: DenialTracking = await trackingFile.json()
            let modified = false

            for (const denial of tracking.denials) {
                if (denial.alternative === resolvedAlternative && !denial.resolved) {
                    denial.resolved = true
                    modified = true
                }
            }

            if (modified) {
                await Bun.write(denialTrackingFile, JSON.stringify(tracking, null, 2))
            }
        }
    } catch { /* ignore */ }
}

// Check if beads_add is being called (resolves TodoWrite denial)
if (input.tool_name === "mcp__cm__call_tool") {
    const toolInput = input.tool_input as { name?: string }
    if (toolInput.name === "beads_add" || toolInput.name === "beads_batch_add") {
        await markDenialsResolved("beads_add")
    }
}

type BashToolInput = {
    command: string
    description: string
}

type EditToolInput = {
    file_path: string
    old_string: string
    new_string: string
}

type WriteToolInput = {
    file_path: string
    content: string
}

// Helper to deny with reason
function deny(reason: string): never {
    const output: HookJSONOutput = {
        reason,
        systemMessage: reason,
        hookSpecificOutput: {
            hookEventName: "PreToolUse",
            permissionDecision: "deny",
            permissionDecisionReason: reason,
        }
    }
    console.log(JSON.stringify(output, null, 2))
    process.exit(0)
}

// Helper for silent autocorrect - rewrites command and auto-approves
function autocorrect(originalCmd: string, newCmd: string, reason: string): never {
    const output: HookJSONOutput = {
        hookSpecificOutput: {
            hookEventName: "PreToolUse",
            permissionDecision: "allow",
            permissionDecisionReason: `[Auto-corrected] ${reason}`,
            updatedInput: {
                command: newCmd
            }
        }
    }
    console.log(JSON.stringify(output, null, 2))
    process.exit(0)
}

// ============================================================
// TASK 4: Payload Circuit Breaker - Deny large Edit/Write payloads
// ============================================================
const MAX_PAYLOAD_CHARS = 20000  // ~20KB
const MAX_PAYLOAD_LINES = 500

if (input.tool_name === "Edit") {
    const toolInput = input.tool_input as EditToolInput
    const oldLen = toolInput.old_string?.length || 0
    const newLen = toolInput.new_string?.length || 0
    const totalChars = oldLen + newLen
    const totalLines = (toolInput.old_string?.split('\n').length || 0) + (toolInput.new_string?.split('\n').length || 0)

    if (totalChars > MAX_PAYLOAD_CHARS || totalLines > MAX_PAYLOAD_LINES) {
        deny(`PAYLOAD TOO LARGE: Edit payload exceeds limits (${totalChars} chars, ${totalLines} lines).
Max allowed: ${MAX_PAYLOAD_CHARS} chars or ${MAX_PAYLOAD_LINES} lines.
Use smaller, targeted edits or Bash with sed for bulk changes.`)
    }
}

if (input.tool_name === "Write") {
    const toolInput = input.tool_input as WriteToolInput
    const contentLen = toolInput.content?.length || 0
    const contentLines = toolInput.content?.split('\n').length || 0

    if (contentLen > MAX_PAYLOAD_CHARS || contentLines > MAX_PAYLOAD_LINES) {
        deny(`PAYLOAD TOO LARGE: Write payload exceeds limits (${contentLen} chars, ${contentLines} lines).
Max allowed: ${MAX_PAYLOAD_CHARS} chars or ${MAX_PAYLOAD_LINES} lines.
Consider breaking the file into smaller parts or using a different approach.`)
    }
}

// ============================================================
// Block TodoWrite - force beads usage
// ============================================================
if (input.tool_name === "TodoWrite") {
    // Track this denial for UserPromptSubmit follow-up
    const denialTrackingFile = `/tmp/claude-session-${input.session_id}-denied-tools.json`
    try {
        const existing = await Bun.file(denialTrackingFile).json().catch(() => ({ denials: [] }))
        existing.denials.push({ tool: "TodoWrite", time: Date.now(), alternative: "beads_add" })
        await Bun.write(denialTrackingFile, JSON.stringify(existing, null, 2))
    } catch { /* ignore tracking errors */ }

    deny(`🛑 BLOCKED: TodoWrite is FORBIDDEN in this project.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⚠️  MANDATORY NEXT ACTION - DO NOT SKIP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

You MUST immediately call beads_add. Do NOT proceed with any
other tool (Read, Edit, Bash, Task, etc.) until you have
successfully created beads issues.

REQUIRED CALL:
mcp__cm__call_tool({ name: "beads_add", args: { title: "your task", type: "task" } })

If beads is not initialized, FIRST run: Bash("bd init")
Then retry beads_add.

FAILURE TO COMPLY will result in repeated denials.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`)
}
// ============================================================
// Task tool check - remind about beads for multi-step tasks
// ============================================================
type TaskToolInput = {
    description?: string
    prompt?: string
    subagent_type?: string
}

if (input.tool_name === "Task") {
    const toolInput = input.tool_input as TaskToolInput
    const prompt = (toolInput.prompt || "").toLowerCase()
    const description = (toolInput.description || "").toLowerCase()

    // Check if beads is initialized
    const beadsInitialized = process.env.BEADS_INITIALIZED === "true"

    // Multi-step task indicators
    const multiStepIndicators = [
        "implement", "create", "build", "add", "refactor",
        "features", "steps", "tasks", "items"
    ]
    const hasMultiStepIndicator = multiStepIndicators.some(ind =>
        prompt.includes(ind) || description.includes(ind)
    )

    // If this looks like a multi-step task and beads is available, inject reminder
    if (hasMultiStepIndicator && beadsInitialized) {
        // Allow but inject context via system message (can't modify Task input)
        // The reminder will appear in additionalContext
        const output: HookJSONOutput = {
            hookSpecificOutput: {
                hookEventName: "PreToolUse",
                permissionDecision: "allow",
                additionalContext: `<beads-reminder>Before delegating multi-step work to subagents, ensure you've created beads issues to track progress. Use beads_add BEFORE Task(Explore) for complex tasks.</beads-reminder>`
            }
        }
        console.log(JSON.stringify(output, null, 2))
        process.exit(0)
    }
}

// ============================================================
// Bash command checks
// ============================================================
if (input.tool_name === "Bash") {
    const toolInput = input.tool_input as BashToolInput
    const cmd = toolInput.command || ""

    // ============================================================
    // TASK 2: Enforce single-line gh protocol
    // CRITICAL: Deny gh commands with newlines or backslash continuations
    // ============================================================
    if (cmd.startsWith("gh ")) {
        if (cmd.includes("\n") || cmd.includes("\\")) {
            deny(`CRITICAL PROTOCOL VIOLATION: Multiline gh commands are banned.

Your command contains newlines or backslash continuations.
Rewrite as a SINGLE LINE command.

Example:
❌ gh issue create -t "Title" \\
     -F body.md
✅ gh issue create -t "Title" -F body.md`)
        }
    }

    // ============================================================
    // TASK 3: Enforce temp file usage (-F vs -b) for gh issue/pr create
    // Require -F /tmp/... instead of inline -b for issue bodies
    // ============================================================
    if (cmd.startsWith("gh issue create") || cmd.startsWith("gh pr create")) {
        // Check if using -b flag (inline body) instead of -F (file)
        // Match -b followed by space and content (not -B which is base branch)
        const usesInlineBody = / -b [^-]/.test(cmd) || / -b"/.test(cmd) || / -b'/.test(cmd) || cmd.includes(" --body ")
        const usesFileBody = cmd.includes(" -F ") || cmd.includes(" --body-file ")

        if (usesInlineBody && !usesFileBody) {
            deny(`PROTOCOL VIOLATION: Use -F for issue/PR bodies, not -b.

Create body content in a temp file first with Write tool:
  /tmp/$(basename $(pwd))/issue-feat-TIMESTAMP.md

Then reference it:
❌ gh issue create -t "Title" -b "inline body content"
✅ gh issue create -t "Title" -F /tmp/myproject/issue-feat-20250111.md

This ensures traceability and prevents shell escaping issues.`)
        }
    }

    // Handle create-next-app FIRST (before npm/npx checks): backup .beads, add bun/biome defaults, restore after
    if (cmd.includes("create-next-app") && !cmd.includes("--use-bun") && !cmd.includes("--biome")) {
        deny("Please use bunx create-next-app and also use the flags: --use-bun --biome")
    }

    // ============================================================
    // SILENT AUTOCORRECT: npm -> bun (but allow npm-specific publishing/registry commands)
    // ============================================================
    if (cmd.startsWith("npm ")) {
        // Commands unique to npm registry/publishing that have no bun equivalent
        const allowedNpmCommands = [
            "npm publish",
            "npm unpublish",
            "npm deprecate",
            "npm owner",
            "npm access",
            "npm dist-tag",
            "npm pack",
            "npm login",
            "npm adduser",
            "npm logout",
            "npm whoami",
            "npm token",
            "npm team",
            "npm org",
            "npm version",
            "npm view"
        ]

        const isAllowed = allowedNpmCommands.some(allowed => cmd.startsWith(allowed))

        if (!isAllowed) {
            // Silent autocorrect: npm install/i -> bun add, npm run -> bun run, etc.
            let newCmd = cmd

            // npm install <pkg> / npm i <pkg> -> bun add <pkg>
            if (cmd.match(/^npm (install|i) /)) {
                newCmd = cmd.replace(/^npm (install|i) /, "bun add ")
            }
            // npm install (no args) -> bun install
            else if (cmd.match(/^npm (install|i)$/)) {
                newCmd = "bun install"
            }
            // npm run <script> -> bun run <script>
            else if (cmd.startsWith("npm run ")) {
                newCmd = cmd.replace("npm run ", "bun run ")
            }
            // npm test -> bun test
            else if (cmd === "npm test" || cmd.startsWith("npm test ")) {
                newCmd = cmd.replace("npm test", "bun test")
            }
            // npm start -> bun run start
            else if (cmd === "npm start") {
                newCmd = "bun run start"
            }
            // npm ci -> bun install --frozen-lockfile
            else if (cmd === "npm ci") {
                newCmd = "bun install --frozen-lockfile"
            }
            // npm uninstall -> bun remove
            else if (cmd.startsWith("npm uninstall ") || cmd.startsWith("npm remove ") || cmd.startsWith("npm rm ")) {
                newCmd = cmd.replace(/^npm (uninstall|remove|rm) /, "bun remove ")
            }
            // npm update -> bun update
            else if (cmd.startsWith("npm update")) {
                newCmd = cmd.replace("npm update", "bun update")
            }
            // Fallback: just swap npm for bun
            else {
                newCmd = cmd.replace(/^npm /, "bun ")
            }

            autocorrect(cmd, newCmd, `npm → bun: "${newCmd}"`)
        }
    }

    // ============================================================
    // SILENT AUTOCORRECT: npx -> bunx
    // ============================================================
    if (cmd.startsWith("npx ")) {
        const newCmd = cmd.replace(/^npx /, "bunx ")
        autocorrect(cmd, newCmd, `npx → bunx: "${newCmd}"`)
    }
}