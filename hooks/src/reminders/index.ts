import type { Reminder } from "./types"
import { contextDriftReminder } from "./context-drift"
import { protocolEnforcerReminder } from "./protocol-enforcer"
import { goalAlignmentReminder } from "./goal-alignment"
import { workspaceHygieneReminder } from "./workspace-hygiene"
import { rootCauseReminder } from "./root-cause"

// Export all reminders in order
export const reminders: Reminder[] = [
  contextDriftReminder,
  protocolEnforcerReminder,
  goalAlignmentReminder,
  workspaceHygieneReminder,
  rootCauseReminder,
]

// Export individual reminders for direct access/testing
export {
  contextDriftReminder,
  protocolEnforcerReminder,
  goalAlignmentReminder,
  workspaceHygieneReminder,
  rootCauseReminder,
}

// Re-export types
export type { Reminder, ReminderContext, ReminderResult } from "./types"
