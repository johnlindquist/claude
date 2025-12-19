/**
 * Notification handler - core logic for the Notification hook
 *
 * Extracted for testability. The main Notification.ts hook imports and calls this.
 */

import type { NotificationHookInput, HookJSONOutput } from "@anthropic-ai/claude-agent-sdk"

export interface NotificationResult {
  output: HookJSONOutput
  shouldAlert: boolean
  alertType: "notification" | "bell" | "stop"
}

export interface NotificationOptions {
  /** Whether to alert the terminal tab (default: true) */
  alertEnabled?: boolean
}

/**
 * Process a notification hook input and determine the response
 *
 * @param input - The notification hook input from Claude
 * @param options - Configuration options
 * @returns The result containing output JSON and alert decision
 */
export function handleNotification(
  input: NotificationHookInput,
  options: NotificationOptions = {}
): NotificationResult {
  const { alertEnabled = true } = options

  // Pass through - no blocking for notifications
  const output: HookJSONOutput = { decision: undefined }

  return {
    output,
    shouldAlert: alertEnabled,
    alertType: "notification",
  }
}

/**
 * Determine if a notification warrants an alert based on its content
 *
 * Future enhancement: could analyze notification content to determine
 * urgency and alert type.
 */
export function determineAlertType(
  input: NotificationHookInput
): "notification" | "bell" | "stop" {
  // For now, all notifications use the same alert type
  // Could be enhanced to check input properties for urgency
  return "notification"
}
