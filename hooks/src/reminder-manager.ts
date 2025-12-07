import type { SessionStats } from "./stats"
import { reminders, type ReminderContext, type ReminderResult } from "./reminders"

export interface ReminderConfig {
  /** How often to show reminders (every N prompts) */
  frequency: number
  /** Minimum prompts before showing first reminder */
  startAfter: number
  /** Whether reminders are enabled */
  enabled: boolean
}

const DEFAULT_CONFIG: ReminderConfig = {
  frequency: 3,
  startAfter: 3,
  enabled: true,
}

export interface ReminderManagerResult {
  /** Whether a reminder should be shown this turn */
  shouldRemind: boolean
  /** The reminder content if applicable */
  reminder: ReminderResult | null
  /** Which reminder index was selected */
  reminderIndex: number
  /** Debug info for testing */
  debug: {
    promptCount: number
    frequency: number
    cyclePosition: number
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

  // Debug info
  const debug = {
    promptCount,
    frequency: cfg.frequency,
    cyclePosition: promptCount % cfg.frequency,
  }

  // Check if we should show a reminder
  const shouldRemind =
    cfg.enabled &&
    promptCount >= cfg.startAfter &&
    promptCount % cfg.frequency === 0

  if (!shouldRemind || reminders.length === 0) {
    return {
      shouldRemind: false,
      reminder: null,
      reminderIndex: -1,
      debug,
    }
  }

  // Calculate which reminder to show (cycle through them)
  // promptCount/frequency gives us which "cycle" we're on
  // -1 because we start at startAfter (e.g., prompt 3 = cycle 1 = index 0)
  const cycleNumber = Math.floor(promptCount / cfg.frequency)
  const reminderIndex = (cycleNumber - 1) % reminders.length

  // Generate the reminder
  const reminderDef = reminders[reminderIndex]
  if (!reminderDef) {
    return {
      shouldRemind: false,
      reminder: null,
      reminderIndex: -1,
      debug,
    }
  }
  const reminder = reminderDef.generate(fullContext)

  return {
    shouldRemind: reminder.shouldShow,
    reminder,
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
