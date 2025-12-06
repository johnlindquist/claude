import type { SessionStats } from "../stats"

export interface ReminderContext {
  stats: SessionStats
  sessionId: string
  gitInitialized: boolean
  beadsInitialized: boolean
}

export interface ReminderResult {
  /** Whether this reminder should be shown */
  shouldShow: boolean
  /** The reminder content (XML format) */
  content: string
  /** Reminder type identifier */
  type: string
}

export interface Reminder {
  /** Unique identifier for this reminder */
  id: string
  /** Human-readable name */
  name: string
  /** Generate the reminder based on context */
  generate: (ctx: ReminderContext) => ReminderResult
}
