import type { Reminder, ReminderContext, ReminderResult } from "./types"

export const rootCauseReminder: Reminder = {
  id: "root-cause",
  name: "Root Cause Check",

  generate(ctx: ReminderContext): ReminderResult {
    return {
      shouldShow: true,
      type: "meta",
      content: `<reminder type="meta">
Root Cause Check:
"The symptom is not the sickness."
- Are you fixing a symptom or the root cause?
- Verify your assumptions with data/logs before editing code.
</reminder>`
    }
  }
}
