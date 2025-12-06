import type { Reminder, ReminderContext, ReminderResult } from "./types"

export const workspaceHygieneReminder: Reminder = {
  id: "workspace-hygiene",
  name: "Workspace Hygiene",

  generate(ctx: ReminderContext): ReminderResult {
    const { gitInitialized } = ctx

    // Customize message based on git status
    const gitCheck = gitInitialized
      ? "Run `git status` - are there uncommitted changes?"
      : "Consider initializing git for version control."

    return {
      shouldShow: true,
      type: "quality",
      content: `<reminder type="quality">
Workspace Hygiene:
1. ${gitCheck}
2. Check \`tsconfig.json\` for new errors.
3. Ensure no regressions in recent changes.
</reminder>`
    }
  }
}
