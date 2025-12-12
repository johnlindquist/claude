/**
 * Standardized I/O helpers for Claude Code hooks
 *
 * ALL stdout writes should go through these functions.
 * This prevents accidental console.log() from corrupting JSON output.
 */

import type { HookJSONOutput } from "@anthropic-ai/claude-agent-sdk"

// SDK only supports these hook event names in hookSpecificOutput
export type HookEventName = "PreToolUse" | "PostToolUse" | "UserPromptSubmit" | "SessionStart"

interface ExitOptions {
  /** Hook event name for the output */
  hookEventName?: HookEventName
  /** Additional system message to include */
  systemMessage?: string
}

/**
 * Exit with a denial - blocks the tool/action with a reason
 */
export function exitDeny(reason: string, options: ExitOptions = {}): never {
  const { hookEventName = "PreToolUse", systemMessage } = options

  const output: HookJSONOutput = {
    reason,
    systemMessage: systemMessage ?? reason,
    hookSpecificOutput: {
      hookEventName,
      permissionDecision: "deny",
      permissionDecisionReason: reason,
    }
  }

  Bun.stdout.write(JSON.stringify(output, null, 2))
  process.exit(0)
}

/**
 * Exit allowing the tool/action, optionally with modified input
 */
export function exitAllow(updatedInput?: Record<string, unknown>, options: ExitOptions = {}): never {
  const { hookEventName = "PreToolUse" } = options

  const output: HookJSONOutput = {
    hookSpecificOutput: {
      hookEventName,
      permissionDecision: "allow",
      ...(updatedInput && { updatedInput }),
    }
  }

  Bun.stdout.write(JSON.stringify(output, null, 2))
  process.exit(0)
}

/**
 * Exit with autocorrect - silently rewrites input and approves
 */
export function exitAutocorrect(
  updatedInput: Record<string, unknown>,
  reason: string,
  options: ExitOptions = {}
): never {
  const { hookEventName = "PreToolUse" } = options

  const output: HookJSONOutput = {
    hookSpecificOutput: {
      hookEventName,
      permissionDecision: "allow",
      permissionDecisionReason: `[Auto-corrected] ${reason}`,
      updatedInput,
    }
  }

  Bun.stdout.write(JSON.stringify(output, null, 2))
  process.exit(0)
}

/**
 * Exit allowing with a system message (e.g., reminders, hints)
 */
export function exitAllowWithMessage(message: string, options: ExitOptions = {}): never {
  const { hookEventName = "PreToolUse" } = options

  const output: HookJSONOutput = {
    hookSpecificOutput: {
      hookEventName,
      permissionDecision: "allow",
      permissionDecisionReason: message,
    }
  }

  Bun.stdout.write(JSON.stringify(output, null, 2))
  process.exit(0)
}

/**
 * Output additional context without making a permission decision
 * Used by hooks like SessionStart, UserPromptSubmit
 */
export function exitWithContext(additionalContext: string, options: ExitOptions = {}): never {
  const { hookEventName = "UserPromptSubmit", systemMessage } = options

  const output: HookJSONOutput = {
    ...(systemMessage && { systemMessage }),
    hookSpecificOutput: {
      hookEventName,
      additionalContext,
    }
  }

  Bun.stdout.write(JSON.stringify(output, null, 2))
  process.exit(0)
}

/**
 * Log to stderr (safe - won't corrupt JSON output)
 * Use this instead of console.log for debugging
 */
export function log(...args: unknown[]): void {
  console.error("[hook]", ...args)
}

/**
 * Log warning to stderr
 */
export function warn(...args: unknown[]): void {
  console.error("[hook:warn]", ...args)
}

/**
 * Alert the WezTerm tab via bell and user variable
 * Safe to call - writes to stderr, won't corrupt JSON output
 *
 * WezTerm can detect the user variable in 'user-var-changed' event
 * and customize tab appearance based on alert type.
 */
export function alertTab(type: 'bell' | 'stop' | 'notification' = 'bell'): void {
  // Set user variable for WezTerm to detect alert type
  const value = Buffer.from(type).toString('base64')
  Bun.stderr.write(`\x1b]1337;SetUserVar=claude_alert=${value}\x07`)

  // Also ring the bell for immediate feedback
  Bun.stderr.write('\x07')
}
