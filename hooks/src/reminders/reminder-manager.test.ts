import { describe, it, expect } from "bun:test"
import { getReminder, getReminderById, listReminderIds } from "../reminder-manager"
import type { SessionStats } from "../stats"

const makeStats = (overrides: Partial<SessionStats> = {}): SessionStats => ({
  promptCount: 0,
  toolCount: 0,
  stopCount: 0,
  startTime: Date.now(),
  lastPromptTime: Date.now(),
  ...overrides,
})

const baseContext = {
  sessionId: "test-session",
  gitInitialized: true,
  beadsInitialized: true,
}

describe("getReminder", () => {
  it("should not remind before startAfter threshold", () => {
    const stats = makeStats({ promptCount: 1 })
    const result = getReminder(stats, baseContext)
    expect(result.shouldRemind).toBe(false)
    expect(result.reminder).toBeNull()
  })

  it("should not remind at prompt 2", () => {
    const stats = makeStats({ promptCount: 2 })
    const result = getReminder(stats, baseContext)
    expect(result.shouldRemind).toBe(false)
  })

  it("should remind at prompt 3 (first reminder)", () => {
    const stats = makeStats({ promptCount: 3 })
    const result = getReminder(stats, baseContext)
    expect(result.shouldRemind).toBe(true)
    expect(result.reminderIndex).toBe(0)
    expect(result.reminder?.type).toBe("context")
  })

  it("should not remind at prompt 4", () => {
    const stats = makeStats({ promptCount: 4 })
    const result = getReminder(stats, baseContext)
    expect(result.shouldRemind).toBe(false)
  })

  it("should remind at prompt 6 (second reminder)", () => {
    const stats = makeStats({ promptCount: 6 })
    const result = getReminder(stats, baseContext)
    expect(result.shouldRemind).toBe(true)
    expect(result.reminderIndex).toBe(1)
    expect(result.reminder?.type).toBe("protocol")
  })

  it("should remind at prompt 9 (third reminder)", () => {
    const stats = makeStats({ promptCount: 9 })
    const result = getReminder(stats, baseContext)
    expect(result.shouldRemind).toBe(true)
    expect(result.reminderIndex).toBe(2)
    expect(result.reminder?.type).toBe("goals")
  })

  it("should remind at prompt 12 (fourth reminder)", () => {
    const stats = makeStats({ promptCount: 12 })
    const result = getReminder(stats, baseContext)
    expect(result.shouldRemind).toBe(true)
    expect(result.reminderIndex).toBe(3)
    expect(result.reminder?.type).toBe("quality")
  })

  it("should remind at prompt 15 (fifth reminder)", () => {
    const stats = makeStats({ promptCount: 15 })
    const result = getReminder(stats, baseContext)
    expect(result.shouldRemind).toBe(true)
    expect(result.reminderIndex).toBe(4)
    expect(result.reminder?.type).toBe("meta")
  })

  it("should cycle back at prompt 18 (sixth = first reminder)", () => {
    const stats = makeStats({ promptCount: 18 })
    const result = getReminder(stats, baseContext)
    expect(result.shouldRemind).toBe(true)
    expect(result.reminderIndex).toBe(0) // cycles back
    expect(result.reminder?.type).toBe("context")
  })

  it("should respect custom frequency", () => {
    const stats = makeStats({ promptCount: 5 })
    const result = getReminder(stats, baseContext, { frequency: 5, startAfter: 5 })
    expect(result.shouldRemind).toBe(true)
  })

  it("should respect enabled=false", () => {
    const stats = makeStats({ promptCount: 3 })
    const result = getReminder(stats, baseContext, { enabled: false })
    expect(result.shouldRemind).toBe(false)
  })

  it("should include tool count in goal-alignment reminder", () => {
    const stats = makeStats({ promptCount: 9, toolCount: 42 })
    const result = getReminder(stats, baseContext)
    expect(result.reminder?.content).toContain("42 tools")
  })

  it("should include prompt count in context-drift reminder", () => {
    const stats = makeStats({ promptCount: 3 })
    const result = getReminder(stats, baseContext)
    expect(result.reminder?.content).toContain("3 turns deep")
  })
})

describe("getReminderById", () => {
  it("should return specific reminder by ID", () => {
    const stats = makeStats({ promptCount: 10, toolCount: 5 })
    const result = getReminderById("goal-alignment", { ...baseContext, stats })
    expect(result).not.toBeNull()
    expect(result?.type).toBe("goals")
    expect(result?.content).toContain("5 tools")
  })

  it("should return null for unknown ID", () => {
    const stats = makeStats()
    const result = getReminderById("nonexistent", { ...baseContext, stats })
    expect(result).toBeNull()
  })
})

describe("listReminderIds", () => {
  it("should return all reminder IDs", () => {
    const ids = listReminderIds()
    expect(ids).toContain("context-drift")
    expect(ids).toContain("protocol-enforcer")
    expect(ids).toContain("goal-alignment")
    expect(ids).toContain("workspace-hygiene")
    expect(ids).toContain("root-cause")
    expect(ids.length).toBe(5)
  })
})
