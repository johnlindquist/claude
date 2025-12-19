import type { SessionStartHookInput, SyncHookJSONOutput } from "@anthropic-ai/claude-agent-sdk"
import { appendFile, readFile, writeFile } from 'node:fs/promises'
import { initSessionStats, saveSessionStats, getSessionStats } from "./src/stats"

// Debug timing helper - enable with CLAUDE_HOOK_DEBUG=1
const DEBUG = process.env.CLAUDE_HOOK_DEBUG === "1"
const timings: { step: string; ms: number }[] = []
const startTime = performance.now()

function logTime(step: string) {
    if (DEBUG) {
        timings.push({ step, ms: Math.round(performance.now() - startTime) })
    }
}

const input = await Bun.stdin.json() as SessionStartHookInput
logTime("parse input")

// Check for exhaustive mode from environment
const exhaustiveMode = process.env.CLAUDE_EXHAUSTIVE === "true" ||
    process.env.CLAUDE_EXHAUSTIVE === "1"

// Initialize session stats with exhaustive mode
const stats = await initSessionStats(input.session_id)
logTime("init stats")

if (exhaustiveMode) {
    stats.exhaustiveMode = true
    stats.exhaustiveDenialCount = 0
    await saveSessionStats(input.session_id, stats)
    logTime("save exhaustive stats")
}

const envFile = process.env.CLAUDE_ENV_FILE

if (!envFile) {
    // No env file available, exit silently
    process.exit(0)
}

// PHASE 1: Run git check, beads config check, worktree check, cass-memory check in parallel
const [gitResult, beadsDirExists, worktreeResult, cassMemoryPlaybookExists] = await Promise.all([
    Bun.$`git rev-parse --is-inside-work-tree`.nothrow().quiet(),
    Bun.file(".beads/config.yaml").exists(),
    Bun.$`git worktree list`.nothrow().quiet(),
    Bun.file(`${process.env.HOME}/.cass-memory/playbook.yaml`).exists(),
])
const gitInitialized = gitResult.exitCode === 0

// Detect multiple worktrees (more than 1 line = worktree setup)
const worktreeLines = worktreeResult.stdout.toString().trim().split('\n').filter(Boolean)
const isWorktreeSetup = gitInitialized && worktreeLines.length > 1
const beadsDaemonMode = isWorktreeSetup ? "disabled" : "enabled"

logTime("git+beads+worktree check")

// PHASE 2: Run git status, beads init, and cass-memory init in parallel (if needed)
let gitStatusOutput = ""
let beadsInitialized = beadsDirExists
let beadsAutoInitialized = false
let cassMemoryInitialized = cassMemoryPlaybookExists
let cassMemoryAutoInitialized = false

const phase2Promises: Promise<void>[] = []

if (gitInitialized) {
    phase2Promises.push(
        Bun.$`git status -s`.nothrow().quiet().then(result => {
            const fullOutput = result.stdout.toString().trim()
            const lines = fullOutput.split('\n')
            // Limit to 50 lines to avoid context flooding
            if (lines.length > 50) {
                gitStatusOutput = lines.slice(0, 50).join('\n') + `\n... and ${lines.length - 50} more files (run 'git status' for full list)`
            } else {
                gitStatusOutput = fullOutput
            }
        })
    )
}

if (!beadsDirExists) {
    phase2Promises.push(
        Bun.$`bd init`.nothrow().quiet().then(result => {
            if (result.exitCode === 0) {
                beadsInitialized = true
                beadsAutoInitialized = true
            }
        })
    )
}

// Initialize cass-memory if playbook doesn't exist
if (!cassMemoryPlaybookExists) {
    phase2Promises.push(
        Bun.$`cm init`.nothrow().quiet().then(result => {
            if (result.exitCode === 0) {
                cassMemoryInitialized = true
                cassMemoryAutoInitialized = true
            }
        })
    )
}

if (phase2Promises.length > 0) {
    await Promise.all(phase2Promises)
    logTime("git status + beads init")
}

// PHASE 3: Get beads status and ready work in parallel (use --no-daemon to avoid 5s+ delay)
// Also pre-warm daemon in background so first write doesn't block
let beadsStatusOutput = ""
let beadsReadyOutput = ""
if (beadsInitialized) {
    const [statusResult, readyResult] = await Promise.all([
        Bun.$`bd status --no-daemon`.nothrow().quiet(),
        Bun.$`bd ready --no-daemon --limit 5`.nothrow().quiet()
    ])
    beadsStatusOutput = statusResult.stdout.toString().trim()
    beadsReadyOutput = readyResult.stdout.toString().trim()
    logTime("beads status+ready")

    // Fire-and-forget daemon start (don't await - let it warm up in background)
    Bun.$`bd daemon --start`.nothrow().quiet()
}

// Write env vars to CLAUDE_ENV_FILE (overwrite to prevent infinite growth)
const envVars = [
    `export GIT_INITIALIZED=${gitInitialized}`,
    `export BEADS_INITIALIZED=${beadsInitialized}`,
    `export BEADS_DAEMON=${beadsDaemonMode}`,
    `export IS_WORKTREE_SETUP=${isWorktreeSetup}`,
]

// If worktree setup detected, also set BEADS_NO_DAEMON to disable daemon
if (isWorktreeSetup) {
    envVars.push(`export BEADS_NO_DAEMON=1`)
}

// Read existing file content, filter out our exports, then append new ones
try {
    const existingContent = await readFile(envFile, 'utf-8')
    const lines = existingContent.split('\n').filter(line =>
        !line.startsWith('export GIT_INITIALIZED=') &&
        !line.startsWith('export BEADS_INITIALIZED=') &&
        !line.startsWith('export BEADS_DAEMON=') &&
        !line.startsWith('export IS_WORKTREE_SETUP=') &&
        !line.startsWith('export BEADS_NO_DAEMON=')
    )
    await writeFile(envFile, [...lines.filter(Boolean), ...envVars].join('\n') + '\n')
} catch {
    // File doesn't exist, just write
    await writeFile(envFile, envVars.join('\n') + '\n')
}

// Build rich context output
const contextParts: string[] = []

// Inject skills reminder (lazy-load approach)
contextParts.push(`<skills-reminder>
Use Skill() to load capabilities before using them.

**Key Skills:**
- \`beads\` - Task tracking (replaces TodoWrite)
- \`gemini\` - AI research
- \`ubs\` - Bug scanning
- \`github\` - GitHub operations

**Usage:** \`Skill("beads")\` → then follow its instructions.

Do not guess CLI commands. Load the skill first.
</skills-reminder>`)

// Status indicators
const statusParts: string[] = []
if (gitInitialized) statusParts.push("git: ✓")
else statusParts.push("git: ✗")
if (beadsInitialized) statusParts.push("beads: ✓")
else statusParts.push("beads: ✗")
if (cassMemoryInitialized) statusParts.push("cass-memory: ✓")
else statusParts.push("cass-memory: ✗")
if (isWorktreeSetup) statusParts.push("worktree: ✓ (daemon disabled)")
if (exhaustiveMode) statusParts.push("exhaustive: ✓")
contextParts.push(`<session-env>${statusParts.join(", ")}</session-env>`)

// Worktree warning
if (isWorktreeSetup) {
    contextParts.push(`<worktree-detected>
⚠️ WORKTREE SETUP DETECTED - Beads daemon auto-disabled (BEADS_NO_DAEMON=1)
Multiple worktrees share .beads/ directory. All bd commands will use --no-daemon mode.
</worktree-detected>`)
}

// Exhaustive mode notification
if (exhaustiveMode) {
    contextParts.push(`<exhaustive-mode>
🔬 EXHAUSTIVE MODE ENABLED

You are expected to be thorough and comprehensive. Do not stop until:
- All angles have been explored
- Multiple approaches have been tried
- Edge cases have been considered
- The solution is robust and complete

The system will deny early stopping attempts to ensure thoroughness.
</exhaustive-mode>`)
}

// Inject actual git status if there are changes
if (gitInitialized && gitStatusOutput) {
    contextParts.push(`<git-status>
Uncommitted changes:
${gitStatusOutput}
</git-status>`)
}

// Notify if beads was auto-initialized
if (beadsAutoInitialized) {
    contextParts.push(`<beads-init>✓ Beads auto-initialized for this project. Task tracking is now available.</beads-init>`)
}

// Notify if cass-memory was auto-initialized
if (cassMemoryAutoInitialized) {
    contextParts.push(`<cass-memory-init>✓ Cass-memory auto-initialized. Playbook created at ~/.cass-memory/playbook.yaml</cass-memory-init>`)
}

// Inject beads status overview if available
if (beadsInitialized && beadsStatusOutput) {
    contextParts.push(`<beads-status>
${beadsStatusOutput}
</beads-status>`)
}

// Inject ready work if available
if (beadsInitialized && beadsReadyOutput && !beadsReadyOutput.includes("No issues ready")) {
    contextParts.push(`<beads-ready>
Ready work (no blockers):
${beadsReadyOutput}
</beads-ready>`)
}

logTime("build output")

// Write debug timings to stderr if enabled
if (DEBUG) {
    const totalMs = Math.round(performance.now() - startTime)
    console.error(`[SessionStart timing] total=${totalMs}ms`)
    for (const t of timings) {
        console.error(`  ${t.step}: ${t.ms}ms`)
    }
}

const output: SyncHookJSONOutput = {
    hookSpecificOutput: {
        hookEventName: "SessionStart",
        additionalContext: contextParts.join("\n")
    }
}
console.log(JSON.stringify(output, null, 2))
