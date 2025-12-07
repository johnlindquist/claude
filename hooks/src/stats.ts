import { join } from "node:path"
import { tmpdir } from "node:os"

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
  const safeId = sessionId.replace(/[^a-z0-9-]/gi, '_')
  return join(tmpdir(), `claude-session-${safeId}-stats.json`)
}

export async function getSessionStats(sessionId: string): Promise<SessionStats> {
  const path = getStatsFilePath(sessionId)
  try {
    const file = Bun.file(path)
    if (await file.exists()) {
      return await file.json()
    }
  } catch (e) {
    // ignore error, return defaults
  }

  return {
    promptCount: 0,
    toolCount: 0,
    stopCount: 0,
    startTime: Date.now(),
    lastPromptTime: Date.now()
  }
}

export async function saveSessionStats(sessionId: string, stats: SessionStats): Promise<void> {
  const path = getStatsFilePath(sessionId)
  await Bun.write(path, JSON.stringify(stats, null, 2))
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
        lastPromptTime: Date.now()
    }
    await saveSessionStats(sessionId, stats)
    return stats
}
