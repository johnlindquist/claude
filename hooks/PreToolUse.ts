/**
 * PreToolUse Hook - Validates and transforms tool calls before execution
 *
 * This is the orchestration layer that coordinates validators.
 * All validation logic lives in src/validators/*.ts
 */

import type { PreToolUseHookInput, HookJSONOutput } from "@anthropic-ai/claude-agent-sdk"
import { updateSessionStats } from "./src/stats"
import { exitDeny, exitAutocorrect, exitAllowWithMessage } from "./src/io"
import { BLOCKED_TOOLS, TASK_DETECTION } from "./src/config"
import {
  validateEditPayload,
  validateWritePayload,
  validateBashCommand,
  validateWorktreeArgs,
  markDenialsResolved,
  recordDenial,
  isValidCmTool,
  buildInvalidToolError,
} from "./src/validators"

// ============================================================
// INPUT & STATS
// ============================================================

const input = (await Bun.stdin.json()) as PreToolUseHookInput

await updateSessionStats(input.session_id, stats => {
  stats.toolCount = (stats.toolCount || 0) + 1
})

// ============================================================
// TOOL INPUT TYPES
// ============================================================

type BashToolInput = { command: string; description?: string }
type EditToolInput = { file_path: string; old_string: string; new_string: string }
type WriteToolInput = { file_path: string; content: string }
type TaskToolInput = { description?: string; prompt?: string; subagent_type?: string }
type CmCallToolInput = { name?: string; args?: Record<string, unknown> }

// ============================================================
// MCP CM TOOL VALIDATION
// ============================================================

if (input.tool_name === "mcp__cm__call_tool") {
  const toolInput = input.tool_input as CmCallToolInput

  // Resolve denials when beads is used
  if (toolInput.name === "beads_add" || toolInput.name === "beads_batch_add") {
    await markDenialsResolved(input.session_id, "beads_add")
  }

  // Validate worktree tool parameters
  if (toolInput.name?.startsWith("worktree_") && toolInput.args) {
    const error = validateWorktreeArgs(toolInput.name, toolInput.args)
    if (error) exitDeny(error)
  }

  // Validate tool name exists
  if (toolInput.name) {
    const isValid = await isValidCmTool(toolInput.name)
    if (!isValid) {
      const error = await buildInvalidToolError(toolInput.name)
      exitDeny(error)
    }
  }
}

// ============================================================
// PAYLOAD SIZE VALIDATION
// ============================================================

if (input.tool_name === "Edit") {
  const toolInput = input.tool_input as EditToolInput
  const result = validateEditPayload(toolInput.old_string, toolInput.new_string)
  if (!result.valid && result.error) {
    exitDeny(result.error)
  }
}

if (input.tool_name === "Write") {
  const toolInput = input.tool_input as WriteToolInput
  const result = validateWritePayload(toolInput.content)
  if (!result.valid && result.error) {
    exitDeny(result.error)
  }
}

// ============================================================
// SKILL REDIRECTS (deleted skills → cm tools)
// ============================================================

// Skills that were converted to cm tools
const SKILL_TO_CM_TOOL: Record<string, string> = {
  "brainstorm": "brainstorm",
  "council": "council",
  "memory": "memory",
  "beads": "beads",
  "stuck": "stuck",
  "investigate": "investigate",
  "deepwiki": "deepwiki",
  "gemini-research": "gemini",
  "gemini-think": "think",
  "gemini-image": "gemini-image",
  "chrome-devtools": "chrome",
  "worktree": "worktree",
  "tmux": "tmux",
  "mcp-spy": "mcp-spy",
  "article": "article",
  "code-spider": "spider",
  "lessons-learned": "lessons",
  "promptfoo": "promptfoo",
}

if (input.tool_name === "Skill") {
  const skillName = (input.tool_input as { skill?: string })?.skill || ""
  const cmCategory = SKILL_TO_CM_TOOL[skillName]

  if (cmCategory) {
    exitDeny(`Skill "${skillName}" is now a cm tool category.

Use: mcp__cm__call_tool({ name: "${cmCategory}_...", args: {...} })

To see available tools: mcp__cm__list_tools({ category: "${cmCategory}" })`)
  }
}

// ============================================================
// BLOCKED TOOLS
// ============================================================

if (input.tool_name === "TodoWrite") {
  await recordDenial(input.session_id, "TodoWrite", "beads_add")
  exitDeny(BLOCKED_TOOLS.TODO_WRITE)
}

// ============================================================
// TASK TOOL - BEADS REMINDER
// ============================================================

if (input.tool_name === "Task") {
  const toolInput = input.tool_input as TaskToolInput
  const prompt = (toolInput.prompt || "").toLowerCase()
  const description = (toolInput.description || "").toLowerCase()
  const beadsInitialized = process.env.BEADS_INITIALIZED === "true"

  const hasMultiStepIndicator = TASK_DETECTION.MULTI_STEP_INDICATORS.some(
    ind => prompt.includes(ind) || description.includes(ind)
  )

  if (hasMultiStepIndicator && beadsInitialized) {
    exitAllowWithMessage(
      `<beads-reminder>Before delegating multi-step work to subagents, ensure you've created beads issues to track progress. Use beads_add BEFORE Task(Explore) for complex tasks.</beads-reminder>`
    )
  }
}

// ============================================================
// BASH COMMAND VALIDATION
// ============================================================

if (input.tool_name === "Bash") {
  const toolInput = input.tool_input as BashToolInput
  const cmd = toolInput.command || ""

  const result = validateBashCommand(cmd)

  if (result.action === "deny") {
    exitDeny(result.reason)
  }

  if (result.action === "autocorrect") {
    exitAutocorrect({ command: result.newCommand }, result.reason)
  }
}

// ============================================================
// DEFAULT: ALLOW
// ============================================================

const output: HookJSONOutput = {
  hookSpecificOutput: {
    hookEventName: "PreToolUse",
    permissionDecision: "allow",
  },
}

console.log(JSON.stringify(output, null, 2))
