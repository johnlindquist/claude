import type { Reminder, ReminderContext, ReminderResult } from "./types"

export const contextDriftReminder: Reminder = {
  id: "context-drift",
  name: "Context Drift Check",

  generate(ctx: ReminderContext): ReminderResult {
    const { stats } = ctx
    const promptCount = stats.promptCount || 0

    // Always show when triggered (caller decides when to trigger)
    return {
      shouldShow: true,
      type: "context",
      content: `<reminder type="context">
Session Check-in: We are ${promptCount} turns deep.
1. Run \`bd ready\` to verify we are still on the critical path.
2. If the current task is done, use \`bd close\` and consider \`/compact\`.
3. Do not start new major features without a fresh session.
</reminder>`
    }
  }
}
