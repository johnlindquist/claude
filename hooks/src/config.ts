/**
 * Centralized configuration for Claude Code hooks
 *
 * All magic values, limits, and policy text should be defined here.
 * This separates policy (rules) from mechanism (code).
 */

import { homedir } from "node:os"
import { join } from "node:path"

// ============================================================
// PATHS
// ============================================================

export const PATHS = {
  /** Location of the cm-tools.json reference file */
  CM_TOOLS_JSON: join(homedir(), ".claude", "hooks", "cm-tools.json"),
}

// ============================================================
// PAYLOAD LIMITS
// ============================================================

export const PAYLOAD_LIMITS = {
  /** Maximum characters allowed in Edit/Write payloads */
  MAX_CHARS: 20_000,
  /** Maximum lines allowed in Edit/Write payloads */
  MAX_LINES: 500,
}

// ============================================================
// TIMING
// ============================================================

export const TIMING = {
  /** How long a denial remains "active" for compliance checking (ms) */
  DENIAL_EXPIRY_MS: 5 * 60 * 1000, // 5 minutes
  /** How fresh a temp file must be to be considered "orphaned" (ms) */
  ORPHAN_FILE_AGE_MS: 10 * 60 * 1000, // 10 minutes
}

// ============================================================
// TASK DETECTION
// ============================================================

export const TASK_DETECTION = {
  /** Keywords that indicate a multi-step task */
  MULTI_STEP_INDICATORS: [
    "implement", "create", "build", "add", "refactor",
    "features", "steps", "tasks", "items"
  ],
}

// ============================================================
// NPM -> BUN AUTOCORRECT
// ============================================================

export const NPM_POLICY = {
  /** npm commands that should NOT be autocorrected to bun (registry/publishing) */
  ALLOWED_NPM_COMMANDS: [
    "npm publish",
    "npm unpublish",
    "npm deprecate",
    "npm owner",
    "npm access",
    "npm dist-tag",
    "npm pack",
    "npm login",
    "npm adduser",
    "npm logout",
    "npm whoami",
    "npm token",
    "npm team",
    "npm org",
    "npm version",
    "npm view",
  ],
}

// ============================================================
// EXHAUSTIVE MODE MESSAGES
// ============================================================

export const EXHAUSTIVE_MODE = {
  /** Number of denials before allowing stop */
  MAX_DENIALS: 3,

  /** Messages shown when agent tries to stop in exhaustive mode */
  DENIAL_MESSAGES: [
    // Denial 1: Challenge assumptions and explore alternatives
    `🔬 EXHAUSTIVE MODE: Not so fast!

The user requested an exhaustive approach. Before stopping, ask yourself:

**Have you explored alternative approaches?**
- What other methods could solve this problem?
- Are there patterns in the codebase you haven't leveraged?
- Could a different architecture or design work better?

**What assumptions are you making?**
- Are there edge cases you haven't considered?
- What could go wrong with your current solution?
- Have you validated your approach against real scenarios?

Continue working. Try a different angle or validate your assumptions.`,

    // Denial 2: Push for completeness and robustness
    `🔬 EXHAUSTIVE MODE: Keep going!

You're in exhaustive mode - thoroughness is required. Consider:

**Is your solution complete?**
- Have you handled all error cases?
- Are there missing features or capabilities?
- Does it work for edge cases, not just the happy path?

**Is it robust?**
- What happens under load or stress?
- Are there race conditions or timing issues?
- Have you considered security implications?

**What would a senior engineer critique?**
- Is the code maintainable and readable?
- Are there performance optimizations to make?
- Is the solution properly tested?

Don't stop yet - there's more to explore.`,

    // Denial 3: Final push for verification and polish
    `🔬 EXHAUSTIVE MODE: One more round!

This is your final check before completion. Verify:

**Has everything been tested?**
- Run the tests one more time
- Try manual verification if applicable
- Check that nothing is broken

**Is the solution documented?**
- Are complex parts explained?
- Would someone else understand this code?
- Are there any TODOs left unaddressed?

**Final sanity check:**
- Re-read the original request - did you address everything?
- Is there anything you'd be embarrassed to have missed?
- What would make this solution exceptional rather than adequate?

Complete this final verification, then you may stop.`
  ],
}

// ============================================================
// BLOCKED TOOL MESSAGES
// ============================================================

export const BLOCKED_TOOLS = {
  TODO_WRITE: `🛑 BLOCKED: TodoWrite is FORBIDDEN in this project.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⚠️  MANDATORY NEXT ACTION - DO NOT SKIP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

You MUST immediately call beads_add. Do NOT proceed with any
other tool (Read, Edit, Bash, Task, etc.) until you have
successfully created beads issues.

REQUIRED CALL:
mcp__cm__call_tool({ name: "beads_add", args: { title: "your task", type: "task" } })

If beads is not initialized, FIRST run: Bash("bd init")
Then retry beads_add.

FAILURE TO COMPLY will result in repeated denials.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,

  GIT_WORKTREE: `🛑 BLOCKED: Raw 'git worktree' commands are FORBIDDEN.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⚠️  USE WORKTREE TOOLS INSTEAD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The worktree_* tools provide a better experience with:
- Automatic setup and dependency installation
- Editor integration (code, cursor, webstorm)
- Proper cleanup and branch management

AVAILABLE TOOLS:
- worktree_list: List all worktrees
- worktree_create: Create a new worktree for a branch
- worktree_remove: Remove a worktree
- worktree_pr: Create worktree from a GitHub PR
- worktree_batch_create: Create multiple worktrees
- worktree_batch_remove: Remove multiple worktrees
- worktree_batch_pr: Create worktrees from multiple PRs

EXAMPLE:
mcp__cm__call_tool({ name: "worktree_create", args: { branch: "feature-x" } })
mcp__cm__call_tool({ name: "worktree_batch_create", args: { worktrees: [{ branch: "feat-1" }, { branch: "feat-2" }] } })

NEVER use: git worktree add/remove/list/prune directly.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
}

// ============================================================
// PROTOCOL VIOLATION MESSAGES
// ============================================================

export const PROTOCOL_MESSAGES = {
  MULTILINE_GH: `CRITICAL PROTOCOL VIOLATION: Multiline gh commands are banned.

Your command contains newlines or backslash continuations.
Rewrite as a SINGLE LINE command.

Example:
❌ gh issue create -t "Title" \\
     -F body.md
✅ gh issue create -t "Title" -F body.md`,

  GH_INLINE_BODY: `PROTOCOL VIOLATION: Use -F for issue/PR bodies, not -b.

Create body content in a temp file first with Write tool:
  /tmp/$(basename $(pwd))/issue-feat-TIMESTAMP.md

Then reference it:
❌ gh issue create -t "Title" -b "inline body content"
✅ gh issue create -t "Title" -F /tmp/myproject/issue-feat-20250111.md

This ensures traceability and prevents shell escaping issues.`,

  CREATE_NEXT_APP: "Please use bunx create-next-app and also use the flags: --use-bun --biome",
}

// ============================================================
// HELPER FUNCTIONS
// ============================================================

/**
 * Get the denial tracking file path for a session
 */
export function getDenialTrackingPath(sessionId: string): string {
  return `/tmp/claude-session-${sessionId}-denied-tools.json`
}

/**
 * Get the temp directory for the current project
 */
export function getProjectTmpDir(): string {
  const projectDir = process.cwd().split("/").pop() || "unknown"
  return `/tmp/${projectDir}`
}
