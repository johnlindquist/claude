import type { SessionEndHookInput, SyncHookJSONOutput } from "@anthropic-ai/claude-agent-sdk"
import { basename } from 'node:path'

const input = await Bun.stdin.json() as SessionEndHookInput

const beadsInitialized = process.env.BEADS_INITIALIZED === "true"

const cleanupResults: string[] = []

// ============================================================
// TASK 9: SessionEnd Cleanup
// 1. Sync beads to git if initialized
// 2. Run cass-memory reflect to extract learnings
// 3. Clean up session temp files
// ============================================================

// 1. Sync beads if initialized
if (beadsInitialized) {
    const syncResult = await Bun.$`bd sync`.nothrow().quiet()
    if (syncResult.exitCode === 0) {
        cleanupResults.push("beads synced")
    } else {
        cleanupResults.push("beads sync failed")
    }
}

// 2. Run cass-memory reflect to process this session's learnings
// Check if cass-memory is available first
const cmExists = await Bun.$`which cm`.nothrow().quiet()
if (cmExists.exitCode === 0) {
    // Run reflect with --days 1 to only process recent sessions
    // Use Promise.race for timeout since ShellPromise doesn't have .timeout()
    const reflectPromise = Bun.$`cm reflect --days 1`.nothrow().quiet()
    const timeoutPromise = new Promise<null>((resolve) => setTimeout(() => resolve(null), 30000))
    const reflectResult = await Promise.race([reflectPromise, timeoutPromise])

    if (reflectResult === null) {
        cleanupResults.push("cass-memory reflect timed out")
    } else if (reflectResult.exitCode === 0) {
        cleanupResults.push("cass-memory reflected")
    } else {
        cleanupResults.push("cass-memory reflect skipped (no new patterns)")
    }
}

// 3. Clean up session temp files
// Get current project directory name for temp file cleanup
const cwd = process.cwd()
const projectName = basename(cwd)
const tempDir = `/tmp/${projectName}`

// Check if temp dir exists and clean it up
const checkTempResult = await Bun.$`test -d ${tempDir}`.nothrow().quiet()
if (checkTempResult.exitCode === 0) {
    // Only delete files older than this session (created before session started)
    // For safety, only delete markdown and text files we typically create
    const cleanupResult = await Bun.$`find ${tempDir} -type f \( -name "*.md" -o -name "*.txt" -o -name "*.json" \) -mmin +60 -delete 2>/dev/null`.nothrow().quiet()

    // Also delete empty directories
    await Bun.$`find ${tempDir} -type d -empty -delete 2>/dev/null`.nothrow().quiet()

    cleanupResults.push(`cleaned ${tempDir}`)
}

// Output cleanup summary (SessionEnd doesn't have hookSpecificOutput in the SDK types)
// Just output a simple success message
const output: SyncHookJSONOutput = {
    continue: true
}

console.log(JSON.stringify(output, null, 2))
