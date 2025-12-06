import type { Reminder, ReminderContext, ReminderResult } from "./types"

export const protocolEnforcerReminder: Reminder = {
  id: "protocol-enforcer",
  name: "Protocol Enforcement",

  generate(ctx: ReminderContext): ReminderResult {
    return {
      shouldShow: true,
      type: "protocol",
      content: `<reminder type="protocol">
Protocol Enforcer:
1. Have you checked logs recently? (\`find . -name "*.log"\`)
2. Are all \`gh\` commands using single-line format?
3. Are we creating temp files in \`/tmp\` as required?
</reminder>`
    }
  }
}
