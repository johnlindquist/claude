/**
 * Stop Hook - Controls when the agent can stop working
 *
 * Checks for:
 * - Exhaustive mode denials
 * - Orphaned temp files
 * - TypeScript errors
 * - In-progress beads issues
 */

import type { StopHookInput, HookJSONOutput } from "@anthropic-ai/claude-agent-sdk"
import { readdir, stat } from "node:fs/promises"
import { join } from "node:path"
import { updateSessionStats, saveSessionStats } from "./src/stats"
import { EXHAUSTIVE_MODE, TIMING, getProjectTmpDir } from "./src/config"
import { alertTab } from "./src/io"

const input = (await Bun.stdin.json()) as StopHookInput

// Update session stats
const stats = await updateSessionStats(input.session_id, s => {
  s.stopCount = (s.stopCount || 0) + 1
})

// 🛑 SAFETY VALVE: If stop_hook_active is true, the agent has already been
// blocked once and is trying to stop again. To prevent an infinite loop
// (e.g. agent can't fix the error), we release control.
if (input.stop_hook_active) {
  const output: HookJSONOutput = { decision: undefined }
  console.log(JSON.stringify(output))
  process.exit(0)
}

// ============================================================
// EXHAUSTIVE MODE - Force deeper exploration
// ============================================================

if (stats.exhaustiveMode) {
  const denialCount = stats.exhaustiveDenialCount || 0

  // After MAX_DENIALS, allow stopping (safety valve)
  if (denialCount >= EXHAUSTIVE_MODE.MAX_DENIALS) {
    stats.exhaustiveDenialCount = 0
    await saveSessionStats(input.session_id, stats)
    // Fall through to normal checks
  } else {
    stats.exhaustiveDenialCount = denialCount + 1
    await saveSessionStats(input.session_id, stats)

    const denialMessage = EXHAUSTIVE_MODE.DENIAL_MESSAGES[denialCount]
    const output: HookJSONOutput = {
      decision: "block",
      reason: denialMessage,
    }
    console.log(JSON.stringify(output))
    process.exit(0)
  }
}

const blockingReasons: string[] = []

// --- 1. PROTOCOL ENFORCER: Check for orphaned temp files ---
const tmpDir = getProjectTmpDir()

try {
  const dirStat = await stat(tmpDir).catch(() => null)
  if (dirStat?.isDirectory()) {
    const files = await readdir(tmpDir)
    const now = Date.now()
    const orphans: string[] = []

    for (const file of files) {
      const filePath = join(tmpDir, file)
      const fileStats = await stat(filePath)
      const isFresh = now - fileStats.birthtimeMs < TIMING.ORPHAN_FILE_AGE_MS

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
    // Alert WezTerm tab that Claude has stopped
    alertTab('stop')

    // Allow stop
    const output: HookJSONOutput = { decision: undefined }
    console.log(JSON.stringify(output))
}
