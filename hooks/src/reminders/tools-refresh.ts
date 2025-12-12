import type { Reminder, ReminderContext, ReminderResult } from "./types"

/**
 * Skills refresh reminder - reminds Claude to use Skill() for lazy loading
 */
export const toolsRefreshReminder: Reminder = {
  id: "tools-refresh",
  name: "Skills Refresh",

  generate(ctx: ReminderContext): ReminderResult {
    return {
      shouldShow: true,
      type: "skills",
      content: `<reminder type="skills">
**Skills Refresh** (prompt ${ctx.stats.promptCount})

Load skills before using them: \`Skill("name")\`

**Common skills:**
- \`beads\` - Task tracking
- \`gemini\` - AI research
- \`ubs\` - Bug scanning
- \`github\` - GitHub ops

Do not guess CLI commands. Load the skill first.
</reminder>`
    }
  }
}
