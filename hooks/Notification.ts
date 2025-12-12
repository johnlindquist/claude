/**
 * Notification Hook - Alerts the WezTerm tab when Claude sends a notification
 *
 * This hook fires when Claude uses the notification system (e.g., task complete,
 * waiting for input, etc.). It triggers a visual alert on the WezTerm tab.
 */

import type { NotificationHookInput, HookJSONOutput } from "@anthropic-ai/claude-agent-sdk"
import { alertTab } from "./src/io"

const input = (await Bun.stdin.json()) as NotificationHookInput

// Alert the WezTerm tab
alertTab('notification')

// Pass through - no blocking
const output: HookJSONOutput = { decision: undefined }
console.log(JSON.stringify(output))
