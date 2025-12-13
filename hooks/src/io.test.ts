import { describe, it, expect, mock, beforeEach, afterEach } from "bun:test"
import { alertTab, log, warn } from "./io"

describe("alertTab", () => {
  let stderrWriteMock: ReturnType<typeof mock>
  let originalStderrWrite: typeof Bun.stderr.write

  beforeEach(() => {
    originalStderrWrite = Bun.stderr.write
    stderrWriteMock = mock(() => 0)
    Bun.stderr.write = stderrWriteMock as unknown as typeof Bun.stderr.write
  })

  afterEach(() => {
    Bun.stderr.write = originalStderrWrite
  })

  it("should write user variable escape sequence for bell type", () => {
    alertTab("bell")

    expect(stderrWriteMock).toHaveBeenCalledTimes(2)

    const firstCall = stderrWriteMock.mock.calls[0]?.[0] as string
    expect(firstCall).toContain("\x1b]1337;SetUserVar=claude_alert=")
    expect(firstCall).toContain(Buffer.from("bell").toString("base64"))
    expect(firstCall).toContain("\x07")
  })

  it("should write user variable escape sequence for stop type", () => {
    alertTab("stop")

    const firstCall = stderrWriteMock.mock.calls[0]?.[0] as string
    expect(firstCall).toContain(Buffer.from("stop").toString("base64"))
  })

  it("should write user variable escape sequence for notification type", () => {
    alertTab("notification")

    const firstCall = stderrWriteMock.mock.calls[0]?.[0] as string
    expect(firstCall).toContain(Buffer.from("notification").toString("base64"))
  })

  it("should default to bell type when no argument provided", () => {
    alertTab()

    const firstCall = stderrWriteMock.mock.calls[0]?.[0] as string
    expect(firstCall).toContain(Buffer.from("bell").toString("base64"))
  })

  it("should always ring the bell for immediate feedback", () => {
    alertTab("notification")

    // Second call should be just the bell character
    const secondCall = stderrWriteMock.mock.calls[1]?.[0] as string
    expect(secondCall).toBe("\x07")
  })

  it("should write to stderr (not stdout) to avoid corrupting JSON output", () => {
    // This test verifies the function writes to stderr
    // by checking that mock was called (we mocked stderr.write)
    alertTab("bell")
    expect(stderrWriteMock).toHaveBeenCalled()
  })
})

describe("log", () => {
  let consoleErrorMock: ReturnType<typeof mock>
  let originalConsoleError: typeof console.error

  beforeEach(() => {
    originalConsoleError = console.error
    consoleErrorMock = mock(() => {})
    console.error = consoleErrorMock
  })

  afterEach(() => {
    console.error = originalConsoleError
  })

  it("should prefix messages with [hook]", () => {
    log("test message")

    expect(consoleErrorMock).toHaveBeenCalledWith("[hook]", "test message")
  })

  it("should handle multiple arguments", () => {
    log("message", 123, { key: "value" })

    expect(consoleErrorMock).toHaveBeenCalledWith(
      "[hook]",
      "message",
      123,
      { key: "value" }
    )
  })

  it("should handle no arguments", () => {
    log()

    expect(consoleErrorMock).toHaveBeenCalledWith("[hook]")
  })
})

describe("warn", () => {
  let consoleErrorMock: ReturnType<typeof mock>
  let originalConsoleError: typeof console.error

  beforeEach(() => {
    originalConsoleError = console.error
    consoleErrorMock = mock(() => {})
    console.error = consoleErrorMock
  })

  afterEach(() => {
    console.error = originalConsoleError
  })

  it("should prefix messages with [hook:warn]", () => {
    warn("warning message")

    expect(consoleErrorMock).toHaveBeenCalledWith("[hook:warn]", "warning message")
  })

  it("should handle multiple arguments", () => {
    warn("warning", "details", 42)

    expect(consoleErrorMock).toHaveBeenCalledWith(
      "[hook:warn]",
      "warning",
      "details",
      42
    )
  })
})
