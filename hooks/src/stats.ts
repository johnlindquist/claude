/**
 * Session stats management with atomic writes
 *
 * Uses write-to-temp-then-rename pattern to prevent race conditions
 * when multiple hooks (PreToolUse, UserPromptSubmit) update concurrently.
 */

import { join } from "node:path"
import { tmpdir } from "node:os"
import { rename } from "node:fs/promises"

export interface SessionStats {
  promptCount: number
  toolCount: number
  stopCount: number
  startTime: number
  lastPromptTime: number
  /** Exhaustive mode - forces agent to continue working */
  exhaustiveMode?: boolean
  /** How many times stop has been denied in exhaustive mode */
  exhaustiveDenialCount?: number
}

function getStatsFilePath(sessionId: string): string {
  // Sanitize session ID for filename to avoid path issues
  const safeId = sessionId.replace(/[^a-z0-9-]/gi, "_")
  return join(tmpdir(), `claude-session-${safeId}-stats.json`)
}

function getTempFilePath(sessionId: string): string {
  const safeId = sessionId.replace(/[^a-z0-9-]/gi, "_")
  // Include random suffix to avoid temp file collisions
  const rand = Math.random().toString(36).slice(2, 8)
  return join(tmpdir(), `claude-session-${safeId}-stats.${rand}.tmp`)
}

export async function getSessionStats(sessionId: string): Promise<SessionStats> {
  const path = getStatsFilePath(sessionId)
  try {
    const file = Bun.file(path)
    if (await file.exists()) {
      return await file.json()
    }
  } catch {
    // ignore error, return defaults
  }

  return {
    promptCount: 0,
    toolCount: 0,
    stopCount: 0,
    startTime: Date.now(),
    lastPromptTime: Date.now(),
  }
}

/**
 * Save session stats atomically
 *
 * Writes to a temp file first, then renames to the target path.
 * This prevents partial writes from corrupting the file.
 */
export async function saveSessionStats(sessionId: string, stats: SessionStats): Promise<void> {
  const targetPath = getStatsFilePath(sessionId)
  const tempPath = getTempFilePath(sessionId)

  // Write to temp file
  await Bun.write(tempPath, JSON.stringify(stats, null, 2))

  // Atomic rename (on POSIX systems, rename is atomic if on same filesystem)
  try {
    await rename(tempPath, targetPath)
  } catch {
    // Fallback: direct write if rename fails (e.g., cross-filesystem)
    await Bun.write(targetPath, JSON.stringify(stats, null, 2))
    // Clean up temp file
    try {
      await Bun.file(tempPath).exists() && (await Bun.write(tempPath, ""))
    } catch {
      // Ignore cleanup errors
    }
  }
}

export async function updateSessionStats(
  sessionId: string,
  updater: (stats: SessionStats) => void
): Promise<SessionStats> {
  const stats = await getSessionStats(sessionId)
  updater(stats)
  await saveSessionStats(sessionId, stats)
  return stats
}

export async function initSessionStats(sessionId: string): Promise<SessionStats> {
  const stats = {
    promptCount: 0,
    toolCount: 0,
    stopCount: 0,
    startTime: Date.now(),
    lastPromptTime: Date.now(),
  }
  await saveSessionStats(sessionId, stats)
  return stats
}
