import type { StopHookInput, HookJSONOutput } from "@anthropic-ai/claude-agent-sdk"
import { readdir, stat } from "node:fs/promises"
import { join, basename } from "node:path"
import { updateSessionStats, getSessionStats, saveSessionStats } from "./src/stats"

const input = await Bun.stdin.json() as StopHookInput

// Update session stats
const stats = await updateSessionStats(input.session_id, (stats) => {
    stats.stopCount = (stats.stopCount || 0) + 1
})

// 🛑 SAFETY VALVE: If stop_hook_active is true, the agent has already been
// blocked once and is trying to stop again. To prevent an infinite loop
// (e.g. agent can't fix the error), we release control.
if (input.stop_hook_active) {
    const output: HookJSONOutput = { decision: undefined } // Allow stop
    console.log(JSON.stringify(output))
    process.exit(0)
}

// ============================================================
// EXHAUSTIVE MODE - Force deeper exploration
// ============================================================
const EXHAUSTIVE_DENIALS = [
    // Denial 1: Challenge assumptions and explore alternatives
    `🔬 EXHAUSTIVE MODE: Not so fast!

The user requested an exhaustive approach. Before stopping, ask yourself:

**Have you explored alternative approaches?**
- What other methods could solve this problem?
- Are there patterns in the codebase you haven't leveraged?
- Could a different architecture or design work better?

**What assumptions are you making?**
- Are there edge cases you haven't considered?
- What could go wrong with your current solution?
- Have you validated your approach against real scenarios?

Continue working. Try a different angle or validate your assumptions.`,

    // Denial 2: Push for completeness and robustness
    `🔬 EXHAUSTIVE MODE: Keep going!

You're in exhaustive mode - thoroughness is required. Consider:

**Is your solution complete?**
- Have you handled all error cases?
- Are there missing features or capabilities?
- Does it work for edge cases, not just the happy path?

**Is it robust?**
- What happens under load or stress?
- Are there race conditions or timing issues?
- Have you considered security implications?

**What would a senior engineer critique?**
- Is the code maintainable and readable?
- Are there performance optimizations to make?
- Is the solution properly tested?

Don't stop yet - there's more to explore.`,

    // Denial 3: Final push for verification and polish
    `🔬 EXHAUSTIVE MODE: One more round!

This is your final check before completion. Verify:

**Has everything been tested?**
- Run the tests one more time
- Try manual verification if applicable
- Check that nothing is broken

**Is the solution documented?**
- Are complex parts explained?
- Would someone else understand this code?
- Are there any TODOs left unaddressed?

**Final sanity check:**
- Re-read the original request - did you address everything?
- Is there anything you'd be embarrassed to have missed?
- What would make this solution exceptional rather than adequate?

Complete this final verification, then you may stop.`
]

if (stats.exhaustiveMode) {
    const denialCount = stats.exhaustiveDenialCount || 0

    // After 3 denials, allow stopping (safety valve)
    if (denialCount >= 3) {
        // Reset for potential future stops and allow
        stats.exhaustiveDenialCount = 0
        await saveSessionStats(input.session_id, stats)
        // Fall through to normal checks
    } else {
        // Increment denial count
        stats.exhaustiveDenialCount = denialCount + 1
        await saveSessionStats(input.session_id, stats)

        const denialMessage = EXHAUSTIVE_DENIALS[denialCount]
        const output: HookJSONOutput = {
            decision: "block",
            reason: denialMessage
        }
        console.log(JSON.stringify(output))
        process.exit(0)
    }
}

const blockingReasons: string[] = []

// --- 1. PROTOCOL ENFORCER: Check for orphaned temp files ---
const projectDir = basename(process.cwd())
const tmpDir = `/tmp/${projectDir}`

try {
    const dirStat = await stat(tmpDir).catch(() => null)
    if (dirStat?.isDirectory()) {
        const files = await readdir(tmpDir)
        const now = Date.now()
        const orphans: string[] = []

        for (const file of files) {
            // Check for markdown files created in the last 10 minutes
            const filePath = join(tmpDir, file)
            const fileStats = await stat(filePath)
            const isFresh = (now - fileStats.birthtimeMs) < 10 * 60 * 1000

            if (isFresh && file.endsWith(".md")) {
                orphans.push(file)
            }
        }

        if (orphans.length > 0) {
            blockingReasons.push(
                `PROTOCOL VIOLATION: You created fresh temp files (${orphans.join(", ")}) in ${tmpDir} but did not submit them.\n` +
                `You must run the corresponding 'gh issue/pr create -F ${tmpDir}/<file>' command or delete the files before stopping.`
            )
        }
    }
} catch {
    // Ignore filesystem errors
}

// --- 2. ACTIVE QUALITY GATE (TypeScript) ---
const hasTsConfig = await Bun.file("tsconfig.json").exists()
if (hasTsConfig) {
    // Only check if git is dirty (files modified) to save time
    const gitStatus = await Bun.$`git status --porcelain`.nothrow().quiet()
    const gitOutput = gitStatus.stdout.toString().trim()

    if (gitOutput.length > 0) {
        // Run typecheck silently
        const check = await Bun.$`bun tsc --noEmit`.nothrow().quiet()

        if (check.exitCode !== 0) {
            // Truncate output to prevent massive context bloat
            const errors = check.stderr.toString().split("\n").slice(0, 10).join("\n")
            blockingReasons.push(
                `QUALITY CHECK FAILED: TypeScript errors detected in your changes:\n\n${errors}\n\n` +
                `Please fix these errors before yielding control.`
            )
        }
    }
}

// --- 3. CHECK FOR UNCOMMITTED BEADS CHANGES ---
const beadsInitialized = process.env.BEADS_INITIALIZED === "true"
if (beadsInitialized) {
    // Check if there are in-progress beads issues without notes
    const readyResult = await Bun.$`bd list --status in_progress --json`.nothrow().quiet()
    if (readyResult.exitCode === 0) {
        try {
            const issues = JSON.parse(readyResult.stdout.toString())
            if (Array.isArray(issues) && issues.length > 0) {
                const inProgressTitles = issues.slice(0, 3).map((i: { title?: string }) => i.title || "untitled").join(", ")
                blockingReasons.push(
                    `BEADS: You have ${issues.length} issue(s) still marked as 'in_progress': ${inProgressTitles}.\n` +
                    `Consider closing completed work with beads_close() or updating notes before ending the session.`
                )
            }
        } catch {
            // JSON parse failed, ignore
        }
    }
}

// --- OUTPUT DECISION ---
if (blockingReasons.length > 0) {
    const output: HookJSONOutput = {
        decision: "block",
        reason: blockingReasons.join("\n\n----------------\n\n")
    }
    console.log(JSON.stringify(output))
} else {
    // Allow stop
    const output: HookJSONOutput = { decision: undefined }
    console.log(JSON.stringify(output))
}
