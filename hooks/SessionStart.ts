import type { SessionStartHookInput, SyncHookJSONOutput } from "@anthropic-ai/claude-agent-sdk"
import { appendFile, readFile, writeFile } from 'node:fs/promises'
import { initSessionStats, saveSessionStats, getSessionStats } from "./src/stats"

const input = await Bun.stdin.json() as SessionStartHookInput

// Check for exhaustive mode from environment
const exhaustiveMode = process.env.CLAUDE_EXHAUSTIVE === "true" ||
    process.env.CLAUDE_EXHAUSTIVE === "1"

// Initialize session stats with exhaustive mode
const stats = await initSessionStats(input.session_id)
if (exhaustiveMode) {
    stats.exhaustiveMode = true
    stats.exhaustiveDenialCount = 0
    await saveSessionStats(input.session_id, stats)
}

const envFile = process.env.CLAUDE_ENV_FILE

if (!envFile) {
    // No env file available, exit silently
    process.exit(0)
}

// Check if git is initialized
const gitResult = await Bun.$`git rev-parse --is-inside-work-tree`.nothrow().quiet()
const gitInitialized = gitResult.exitCode === 0

// Get actual git status if initialized
let gitStatusOutput = ""
if (gitInitialized) {
    const statusResult = await Bun.$`git status -s`.nothrow().quiet()
    gitStatusOutput = statusResult.stdout.toString().trim()
}

// Check if .beads directory exists (filesystem check)
const beadsDirExists = await Bun.file(".beads/config.yaml").exists()

// If .beads doesn't exist, auto-initialize it
let beadsInitialized = beadsDirExists
let beadsAutoInitialized = false
if (!beadsDirExists) {
    const initResult = await Bun.$`bd init`.nothrow().quiet()
    if (initResult.exitCode === 0) {
        beadsInitialized = true
        beadsAutoInitialized = true
    }
}

// If .beads exists and git is initialized, ensure .beads is in .gitignore
if (beadsInitialized && gitInitialized) {
    try {
        const gitignorePath = ".gitignore"
        const gitignoreFile = Bun.file(gitignorePath)
        const gitignoreExists = await gitignoreFile.exists()

        let gitignoreContent = gitignoreExists ? await gitignoreFile.text() : ""
        const lines = gitignoreContent.split('\n')

        // Check if .beads or .beads/ is already in .gitignore
        const hasBeadsEntry = lines.some(line => {
            const trimmed = line.trim()
            return trimmed === '.beads' || trimmed === '.beads/'
        })

        if (!hasBeadsEntry) {
            // Add .beads/ to .gitignore
            const newEntry = '.beads/'
            if (gitignoreContent && !gitignoreContent.endsWith('\n')) {
                gitignoreContent += '\n'
            }
            gitignoreContent += newEntry + '\n'
            await writeFile(gitignorePath, gitignoreContent)
        }
    } catch {
        // Silently ignore errors with .gitignore manipulation
    }
}

// Get ready work if beads is initialized
let beadsReadyOutput = ""
if (beadsInitialized) {
    const readyResult = await Bun.$`bd ready --limit 5`.nothrow().quiet()
    beadsReadyOutput = readyResult.stdout.toString().trim()
}

// Write env vars to CLAUDE_ENV_FILE (overwrite to prevent infinite growth)
const envVars = [
    `export GIT_INITIALIZED=${gitInitialized}`,
    `export BEADS_INITIALIZED=${beadsInitialized}`,
]

// Read existing file content, filter out our exports, then append new ones
try {
    const existingContent = await readFile(envFile, 'utf-8')
    const lines = existingContent.split('\n').filter(line =>
        !line.startsWith('export GIT_INITIALIZED=') &&
        !line.startsWith('export BEADS_INITIALIZED=')
    )
    await writeFile(envFile, [...lines.filter(Boolean), ...envVars].join('\n') + '\n')
} catch {
    // File doesn't exist, just write
    await writeFile(envFile, envVars.join('\n') + '\n')
}

// Build rich context output
const contextParts: string[] = []

// Status indicators
const statusParts: string[] = []
if (gitInitialized) statusParts.push("git: ✓")
else statusParts.push("git: ✗")
if (beadsInitialized) statusParts.push("beads: ✓")
else statusParts.push("beads: ✗")
if (exhaustiveMode) statusParts.push("exhaustive: ✓")
contextParts.push(`<session-env>${statusParts.join(", ")}</session-env>`)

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

// Inject ready work if available
if (beadsInitialized && beadsReadyOutput && !beadsReadyOutput.includes("No issues ready")) {
    contextParts.push(`<beads-ready>
Ready work (no blockers):
${beadsReadyOutput}
</beads-ready>`)
}

const output: SyncHookJSONOutput = {
    hookSpecificOutput: {
        hookEventName: "SessionStart",
        additionalContext: contextParts.join("\n")
    }
}
console.log(JSON.stringify(output, null, 2))
