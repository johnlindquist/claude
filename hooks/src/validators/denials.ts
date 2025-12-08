/**
 * Denial tracking and resolution
 *
 * Tracks when tools are denied and when alternatives are used.
 */

import { getDenialTrackingPath, TIMING } from "../config"

export interface DenialRecord {
  tool: string
  time: number
  alternative: string
  resolved?: boolean
}

export interface DenialTracking {
  denials: DenialRecord[]
}

/**
 * Record a tool denial
 */
export async function recordDenial(
  sessionId: string,
  tool: string,
  alternative: string
): Promise<void> {
  const trackingFile = getDenialTrackingPath(sessionId)

  try {
    const file = Bun.file(trackingFile)
    const existing: DenialTracking = await file.exists()
      ? await file.json()
      : { denials: [] }

    existing.denials.push({
      tool,
      time: Date.now(),
      alternative,
    })

    await Bun.write(trackingFile, JSON.stringify(existing, null, 2))
  } catch {
    // Ignore tracking errors - don't fail the hook
  }
}

/**
 * Mark denials as resolved when the alternative tool is used
 */
export async function markDenialsResolved(
  sessionId: string,
  resolvedAlternative: string
): Promise<void> {
  const trackingFile = getDenialTrackingPath(sessionId)

  try {
    const file = Bun.file(trackingFile)
    if (!(await file.exists())) return

    const tracking: DenialTracking = await file.json()
    let modified = false

    for (const denial of tracking.denials) {
      if (denial.alternative === resolvedAlternative && !denial.resolved) {
        denial.resolved = true
        modified = true
      }
    }

    if (modified) {
      await Bun.write(trackingFile, JSON.stringify(tracking, null, 2))
    }
  } catch {
    // Ignore tracking errors
  }
}

/**
 * Get unresolved denials within the expiry window
 */
export async function getUnresolvedDenials(sessionId: string): Promise<DenialRecord[]> {
  const trackingFile = getDenialTrackingPath(sessionId)

  try {
    const file = Bun.file(trackingFile)
    if (!(await file.exists())) return []

    const tracking: DenialTracking = await file.json()
    const now = Date.now()

    return tracking.denials.filter(d =>
      !d.resolved && (now - d.time) < TIMING.DENIAL_EXPIRY_MS
    )
  } catch {
    return []
  }
}

/**
 * Check if there are any unresolved denials
 */
export async function hasUnresolvedDenials(sessionId: string): Promise<boolean> {
  const unresolved = await getUnresolvedDenials(sessionId)
  return unresolved.length > 0
}
