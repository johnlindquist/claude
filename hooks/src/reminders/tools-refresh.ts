import type { Reminder, ReminderContext, ReminderResult } from "./types"

/**
 * Skills refresh reminder - reminds Claude about CLI-first approach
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

**Core CLIs:**
\`\`\`bash
bd ready                    # See ready work
bd add "task description"   # Create task
bd close <ID>               # Complete task
bd sync                     # End of session

gemini -m pro -o text -e "" "query"   # AI research
ubs <files>                           # Bug scanning
gh issue list                         # GitHub
\`\`\`

**Need help?** Read the skill: \`cat ~/.claude/skills/<name>/SKILL.md\`
</reminder>`
    }
  }
}
