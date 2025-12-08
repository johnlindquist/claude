/**
 * Payload size validator
 *
 * Prevents oversized Edit/Write operations that would bloat context.
 */

import { PAYLOAD_LIMITS } from "../config"

export interface PayloadValidationResult {
  valid: boolean
  error?: string
}

/**
 * Validate Edit tool payload size
 */
export function validateEditPayload(oldString: string, newString: string): PayloadValidationResult {
  const oldLen = oldString?.length || 0
  const newLen = newString?.length || 0
  const totalChars = oldLen + newLen
  const totalLines = (oldString?.split("\n").length || 0) + (newString?.split("\n").length || 0)

  if (totalChars > PAYLOAD_LIMITS.MAX_CHARS || totalLines > PAYLOAD_LIMITS.MAX_LINES) {
    return {
      valid: false,
      error: `PAYLOAD TOO LARGE: Edit payload exceeds limits (${totalChars} chars, ${totalLines} lines).
Max allowed: ${PAYLOAD_LIMITS.MAX_CHARS} chars or ${PAYLOAD_LIMITS.MAX_LINES} lines.
Use smaller, targeted edits or Bash with sed for bulk changes.`,
    }
  }

  return { valid: true }
}

/**
 * Validate Write tool payload size
 */
export function validateWritePayload(content: string): PayloadValidationResult {
  const contentLen = content?.length || 0
  const contentLines = content?.split("\n").length || 0

  if (contentLen > PAYLOAD_LIMITS.MAX_CHARS || contentLines > PAYLOAD_LIMITS.MAX_LINES) {
    return {
      valid: false,
      error: `PAYLOAD TOO LARGE: Write payload exceeds limits (${contentLen} chars, ${contentLines} lines).
Max allowed: ${PAYLOAD_LIMITS.MAX_CHARS} chars or ${PAYLOAD_LIMITS.MAX_LINES} lines.
Consider breaking the file into smaller parts or using a different approach.`,
    }
  }

  return { valid: true }
}
