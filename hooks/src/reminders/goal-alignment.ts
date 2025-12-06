import type { Reminder, ReminderContext, ReminderResult } from "./types"

export const goalAlignmentReminder: Reminder = {
  id: "goal-alignment",
  name: "Goal Alignment",

  generate(ctx: ReminderContext): ReminderResult {
    const { stats } = ctx
    const toolCount = stats.toolCount || 0

    return {
      shouldShow: true,
      type: "goals",
      content: `<reminder type="goals">
Goal Alignment:
You have used ${toolCount} tools this session.
- Are we closer to the user's original request?
- If stuck, prefer \`Skill('investigate')\` over brute force.
</reminder>`
    }
  }
}
