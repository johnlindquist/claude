import type { SessionStats } from "./stats"
import { reminders, toolsRefreshReminder, type ReminderContext, type ReminderResult } from "./reminders"

export interface ReminderConfig {
  /** How often to show reminders (every N prompts) */
  frequency: number
  /** Minimum prompts before showing first reminder */
  startAfter: number
  /** Whether reminders are enabled */
  enabled: boolean
  /** How often to refresh tools (every N prompts). Set to 0 to disable. */
  toolsRefreshFrequency: number
}

const DEFAULT_CONFIG: ReminderConfig = {
  frequency: 3,
  startAfter: 3,
  enabled: true,
  toolsRefreshFrequency: 3, // Refresh tools every 3 prompts
}

export interface ReminderManagerResult {
  /** Whether a reminder should be shown this turn */
  shouldRemind: boolean
  /** The reminder content if applicable (may include tools + other reminder) */
  reminder: ReminderResult | null
  /** Which reminder index was selected */
  reminderIndex: number
  /** Debug info for testing */
  debug: {
    promptCount: number
    frequency: number
    cyclePosition: number
    toolsRefreshed: boolean
  }
}

/**
 * Determines if and which reminder to show based on session stats
 */
export function getReminder(
  stats: SessionStats,
  context: Omit<ReminderContext, "stats">,
  config: Partial<ReminderConfig> = {}
): ReminderManagerResult {
  const cfg = { ...DEFAULT_CONFIG, ...config }
  const promptCount = stats.promptCount || 0

  // Build full context
  const fullContext: ReminderContext = {
    ...context,
    stats,
  }

  // Check if we should refresh tools (independent of other reminders)
  const shouldRefreshTools =
    cfg.toolsRefreshFrequency > 0 &&
    promptCount >= cfg.startAfter &&
    promptCount % cfg.toolsRefreshFrequency === 0

  // Debug info
  const debug = {
    promptCount,
    frequency: cfg.frequency,
    cyclePosition: promptCount % cfg.frequency,
    toolsRefreshed: shouldRefreshTools,
  }

  // Check if we should show a rotating reminder
  const shouldShowRotatingReminder =
    cfg.enabled &&
    promptCount >= cfg.startAfter &&
    promptCount % cfg.frequency === 0

  // Filter out tools-refresh from rotating reminders (it's handled separately)
  const rotatingReminders = reminders.filter(r => r.id !== "tools-refresh")

  // Build combined reminder content
  const contentParts: string[] = []

  // Always add tools refresh when it's time
  if (shouldRefreshTools) {
    const toolsResult = toolsRefreshReminder.generate(fullContext)
    if (toolsResult.shouldShow) {
      contentParts.push(toolsResult.content)
    }
  }

  // Add rotating reminder if applicable
  let reminderIndex = -1
  if (shouldShowRotatingReminder && rotatingReminders.length > 0) {
    // Calculate which reminder to show (cycle through them)
    const cycleNumber = Math.floor(promptCount / cfg.frequency)
    reminderIndex = (cycleNumber - 1) % rotatingReminders.length

    const reminderDef = rotatingReminders[reminderIndex]
    if (reminderDef) {
      const reminder = reminderDef.generate(fullContext)
      if (reminder.shouldShow) {
        contentParts.push(reminder.content)
      }
    }
  }

  // If nothing to show, return early
  if (contentParts.length === 0) {
    return {
      shouldRemind: false,
      reminder: null,
      reminderIndex: -1,
      debug,
    }
  }

  // Combine all content
  return {
    shouldRemind: true,
    reminder: {
      shouldShow: true,
      type: shouldRefreshTools ? "tools+reminder" : "reminder",
      content: contentParts.join("\n\n"),
    },
    reminderIndex,
    debug,
  }
}

/**
 * Get a specific reminder by ID (useful for testing)
 */
export function getReminderById(
  id: string,
  context: ReminderContext
): ReminderResult | null {
  const reminder = reminders.find((r) => r.id === id)
  if (!reminder) return null
  return reminder.generate(context)
}

/**
 * List all available reminder IDs
 */
export function listReminderIds(): string[] {
  return reminders.map((r) => r.id)
}
