/**
 * Worktree tool schema validation using Zod
 *
 * Replaces manual WORKTREE_SCHEMAS and validateWorktreeArgs logic.
 * Provides better error messages and type safety.
 */

import { z } from "zod"

// ============================================================
// SCHEMAS
// ============================================================

const WorktreeListSchema = z.object({
  verbose: z.boolean().optional(),
}).strict()

const WorktreeCreateSchema = z.object({
  branch: z.string().describe("Branch name for the worktree"),
  path: z.string().optional().describe("Custom path for the worktree"),
  checkout: z.boolean().optional().describe("Whether to checkout after creating"),
  install: z.boolean().optional().describe("Run package install after creating"),
  editor: z.string().optional().describe("Editor to open (code, cursor, webstorm)"),
}).strict()

const WorktreeRemoveSchema = z.object({
  path_or_branch: z.string().describe("Path or branch name to remove"),
  force: z.boolean().optional().describe("Force removal (also deletes branch)"),
}).strict()

const WorktreePrSchema = z.object({
  pr: z.union([z.number(), z.string()]).describe("PR number or URL"),
  install: z.boolean().optional().describe("Run package install after creating"),
  editor: z.string().optional().describe("Editor to open (code, cursor, webstorm)"),
}).strict()

const WorktreeBatchItemSchema = z.object({
  branch: z.string().describe("Branch name"),
  path: z.string().optional().describe("Custom path"),
  checkout: z.boolean().optional().describe("Whether to checkout"),
})

const WorktreeBatchCreateSchema = z.object({
  worktrees: z.array(WorktreeBatchItemSchema).min(1).describe("Array of worktree specs"),
}).strict()

const WorktreeBatchRemoveItemSchema = z.object({
  path_or_branch: z.string().describe("Path or branch to remove"),
  force: z.boolean().optional().describe("Force removal"),
})

const WorktreeBatchRemoveSchema = z.object({
  worktrees: z.array(WorktreeBatchRemoveItemSchema).min(1).describe("Array of worktrees to remove"),
}).strict()

const WorktreeBatchPrItemSchema = z.object({
  pr: z.union([z.number(), z.string()]).describe("PR number or URL"),
})

const WorktreeBatchPrSchema = z.object({
  prs: z.array(WorktreeBatchPrItemSchema).min(1).describe("Array of PR specs"),
}).strict()

// ============================================================
// SCHEMA REGISTRY
// ============================================================

const WORKTREE_SCHEMAS: Record<string, z.ZodSchema> = {
  worktree_list: WorktreeListSchema,
  worktree_create: WorktreeCreateSchema,
  worktree_remove: WorktreeRemoveSchema,
  worktree_pr: WorktreePrSchema,
  worktree_batch_create: WorktreeBatchCreateSchema,
  worktree_batch_remove: WorktreeBatchRemoveSchema,
  worktree_batch_pr: WorktreeBatchPrSchema,
}

// ============================================================
// COMMON PARAMETER MISTAKES
// ============================================================

const PARAMETER_FIXES: Record<string, Record<string, { correctName: string; description: string }>> = {
  worktree_create: {
    name: { correctName: "branch", description: "Branch name for the worktree" },
    branch_name: { correctName: "branch", description: "Branch name for the worktree" },
  },
  worktree_remove: {
    branch: { correctName: "path_or_branch", description: "Path or branch name to remove" },
    path: { correctName: "path_or_branch", description: "Path or branch name to remove" },
    name: { correctName: "path_or_branch", description: "Path or branch name to remove" },
    delete_branch: { correctName: "force", description: "Force removal (also deletes branch)" },
  },
  worktree_pr: {
    pr_number: { correctName: "pr", description: "PR number or URL" },
    number: { correctName: "pr", description: "PR number or URL" },
  },
  worktree_batch_create: {
    branches: { correctName: "worktrees", description: "Array of { branch, path?, checkout? } objects" },
    items: { correctName: "worktrees", description: "Array of { branch, path?, checkout? } objects" },
  },
  worktree_batch_remove: {
    branches: { correctName: "worktrees", description: "Array of { path_or_branch, force? } objects" },
    items: { correctName: "worktrees", description: "Array of { path_or_branch, force? } objects" },
    paths: { correctName: "worktrees", description: "Array of { path_or_branch, force? } objects" },
  },
  worktree_batch_pr: {
    pr_numbers: { correctName: "prs", description: "Array of { pr } objects" },
    numbers: { correctName: "prs", description: "Array of { pr } objects" },
  },
}

// ============================================================
// USAGE EXAMPLES
// ============================================================

const USAGE_EXAMPLES: Record<string, string> = {
  worktree_list: `mcp__cm__call_tool({ name: "worktree_list", args: {} })`,
  worktree_create: `mcp__cm__call_tool({ name: "worktree_create", args: { branch: "branch-name" } })`,
  worktree_remove: `mcp__cm__call_tool({ name: "worktree_remove", args: { path_or_branch: "branch-name", force: true } })`,
  worktree_pr: `mcp__cm__call_tool({ name: "worktree_pr", args: { pr: 123 } })`,
  worktree_batch_create: `mcp__cm__call_tool({ name: "worktree_batch_create", args: { worktrees: [{ branch: "feat-1" }, { branch: "feat-2" }] } })`,
  worktree_batch_remove: `mcp__cm__call_tool({ name: "worktree_batch_remove", args: { worktrees: [{ path_or_branch: "branch-1" }, { path_or_branch: "branch-2" }] } })`,
  worktree_batch_pr: `mcp__cm__call_tool({ name: "worktree_batch_pr", args: { prs: [{ pr: 123 }, { pr: 456 }] } })`,
}

// ============================================================
// VALIDATION RESULT
// ============================================================

export interface WorktreeValidationResult {
  valid: boolean
  error?: string
}

// ============================================================
// MAIN VALIDATION FUNCTION
// ============================================================

/**
 * Validate worktree tool arguments
 * Returns null if valid, or an error message string if invalid
 */
export function validateWorktreeArgs(toolName: string, args: Record<string, unknown>): string | null {
  const schema = WORKTREE_SCHEMAS[toolName]
  if (!schema) return null // Not a worktree tool we validate

  const fixes = PARAMETER_FIXES[toolName] || {}
  const suggestions: string[] = []

  // Check for wrong parameter names BEFORE Zod validation
  for (const key of Object.keys(args)) {
    const fix = fixes[key]
    if (fix) {
      suggestions.push(`  ❌ "${key}" → ✅ "${fix.correctName}" (${fix.description})`)
    }
  }

  // Run Zod validation
  const result = schema.safeParse(args)

  if (result.success && suggestions.length === 0) {
    return null // Valid!
  }

  // Build error message
  let msg = `⚠️  PARAMETER MISMATCH for "${toolName}"\n\n`

  if (suggestions.length > 0) {
    msg += `Wrong parameter names:\n${suggestions.join("\n")}\n\n`
  }

  if (!result.success) {
    const zodErrors = result.error.issues.map(issue => {
      const path = issue.path.join(".")
      return `  ${path ? `"${path}": ` : ""}${issue.message}`
    })
    msg += `Validation errors:\n${zodErrors.join("\n")}\n\n`
  }

  // Add usage example
  const example = USAGE_EXAMPLES[toolName]
  if (example) {
    msg += `CORRECT USAGE:\n${example}\n\n`
  }

  msg += `Use mcp__cm__get_tool_schema({ name: "${toolName}" }) to see full schema.`

  return msg
}

/**
 * Check if a tool name is a worktree tool we validate
 */
export function isWorktreeTool(toolName: string): boolean {
  return toolName in WORKTREE_SCHEMAS
}
