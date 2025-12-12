import type { Reminder, ReminderContext, ReminderResult } from "./types"

/**
 * Skills refresh reminder - reminds Claude about CLI-first approach
 *
 * This reminder replaces the old tools-refresh that suggested MCP tools.
 * Now it reminds about using CLIs directly via Bash.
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

Use CLIs directly via Bash, NOT MCP tools.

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

**DO NOT use mcp__cm__call_tool.** Use Bash with CLI directly.

**Need help?** Read the skill: \`cat ~/.claude/skills/<name>/SKILL.md\`
</reminder>`
    }
  }
}
