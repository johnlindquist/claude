import { describe, it, expect } from "bun:test"
import { handleNotification, determineAlertType } from "./handler"
import type { NotificationHookInput, SyncHookJSONOutput } from "@anthropic-ai/claude-agent-sdk"

const makeNotificationInput = (
  overrides: Partial<NotificationHookInput> = {}
): NotificationHookInput => ({
  hook_event_name: "Notification",
  message: "Test message",
  title: "Test Notification",
  session_id: "test-session-123",
  transcript_path: "/tmp/test-transcript.jsonl",
  cwd: "/tmp/test",
  ...overrides,
})

describe("handleNotification", () => {
  describe("output structure", () => {
    it("should return output with undefined decision (pass-through)", () => {
      const input = makeNotificationInput()
      const result = handleNotification(input)
      const syncOutput = result.output as SyncHookJSONOutput

      expect(syncOutput.decision).toBeUndefined()
    })

    it("should not block notifications", () => {
      const input = makeNotificationInput()
      const result = handleNotification(input)
      const syncOutput = result.output as SyncHookJSONOutput

      // No deny/block decision
      expect(syncOutput.reason).toBeUndefined()
      expect(syncOutput.hookSpecificOutput).toBeUndefined()
    })
  })

  describe("alert behavior", () => {
    it("should enable alert by default", () => {
      const input = makeNotificationInput()
      const result = handleNotification(input)

      expect(result.shouldAlert).toBe(true)
      expect(result.alertType).toBe("notification")
    })

    it("should disable alert when alertEnabled is false", () => {
      const input = makeNotificationInput()
      const result = handleNotification(input, { alertEnabled: false })

      expect(result.shouldAlert).toBe(false)
    })

    it("should keep alertType as notification even when disabled", () => {
      const input = makeNotificationInput()
      const result = handleNotification(input, { alertEnabled: false })

      expect(result.alertType).toBe("notification")
    })
  })

  describe("various notification types", () => {
    it("should handle notification with title only", () => {
      const input = makeNotificationInput({
        title: "Task Complete",
        message: "",
      })
      const result = handleNotification(input)
      const syncOutput = result.output as SyncHookJSONOutput

      expect(syncOutput.decision).toBeUndefined()
      expect(result.shouldAlert).toBe(true)
    })

    it("should handle notification with message only", () => {
      const input = makeNotificationInput({
        message: "Something happened",
        title: undefined,
      })
      const result = handleNotification(input)
      const syncOutput = result.output as SyncHookJSONOutput

      expect(syncOutput.decision).toBeUndefined()
      expect(result.shouldAlert).toBe(true)
    })

    it("should handle notification with both title and message", () => {
      const input = makeNotificationInput({
        title: "Build Complete",
        message: "All tests passed successfully",
      })
      const result = handleNotification(input)
      const syncOutput = result.output as SyncHookJSONOutput

      expect(syncOutput.decision).toBeUndefined()
      expect(result.shouldAlert).toBe(true)
    })

    it("should handle empty notification", () => {
      const input = makeNotificationInput({
        message: "",
        title: undefined,
      })
      const result = handleNotification(input)
      const syncOutput = result.output as SyncHookJSONOutput

      expect(syncOutput.decision).toBeUndefined()
      expect(result.shouldAlert).toBe(true)
    })
  })

  describe("session handling", () => {
    it("should process notification regardless of session_id", () => {
      const input = makeNotificationInput({
        session_id: "different-session",
      })
      const result = handleNotification(input)
      const syncOutput = result.output as SyncHookJSONOutput

      expect(syncOutput.decision).toBeUndefined()
    })

    it("should handle missing session_id", () => {
      const input = makeNotificationInput()
      delete (input as Record<string, unknown>).session_id
      const result = handleNotification(input)
      const syncOutput = result.output as SyncHookJSONOutput

      expect(syncOutput.decision).toBeUndefined()
    })
  })
})

describe("determineAlertType", () => {
  it("should return notification for standard input", () => {
    const input = makeNotificationInput()
    const alertType = determineAlertType(input)

    expect(alertType).toBe("notification")
  })

  it("should return notification for any notification type", () => {
    const inputs = [
      makeNotificationInput({ title: "Info" }),
      makeNotificationInput({ title: "Warning" }),
      makeNotificationInput({ title: "Error" }),
    ]

    for (const input of inputs) {
      expect(determineAlertType(input)).toBe("notification")
    }
  })
})
