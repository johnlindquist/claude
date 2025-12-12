import type { Reminder } from "./types"
import { toolsRefreshReminder } from "./tools-refresh"
import { contextDriftReminder } from "./context-drift"
import { protocolEnforcerReminder } from "./protocol-enforcer"
import { goalAlignmentReminder } from "./goal-alignment"
import { workspaceHygieneReminder } from "./workspace-hygiene"
import { rootCauseReminder } from "./root-cause"

// Export all reminders in order
// Tools refresh is first so it shows on prompt 3, 8, 13, etc. (every 5 after that)
export const reminders: Reminder[] = [
  toolsRefreshReminder,
  contextDriftReminder,
  protocolEnforcerReminder,
  goalAlignmentReminder,
  workspaceHygieneReminder,
  rootCauseReminder,
]

// Export individual reminders for direct access/testing
export {
  toolsRefreshReminder,
  contextDriftReminder,
  protocolEnforcerReminder,
  goalAlignmentReminder,
  workspaceHygieneReminder,
  rootCauseReminder,
}

// Re-export types
export type { Reminder, ReminderContext, ReminderResult } from "./types"
