/**
 * Context service - encapsulates git and beads CLI operations
 *
 * Centralizes all bd/git CLI calls scattered across hooks.
 */

// ============================================================
// GIT OPERATIONS
// ============================================================

export interface GitStatus {
  initialized: boolean
  dirty: boolean
  changes: string
  isWorktreeSetup: boolean
  worktreeCount: number
}

/**
 * Check if we're in a git repository
 */
export async function isGitInitialized(): Promise<boolean> {
  const result = await Bun.$`git rev-parse --is-inside-work-tree`.nothrow().quiet()
  return result.exitCode === 0
}

/**
 * Get git status summary
 */
export async function getGitStatus(): Promise<GitStatus> {
  const [gitResult, worktreeResult] = await Promise.all([
    Bun.$`git rev-parse --is-inside-work-tree`.nothrow().quiet(),
    Bun.$`git worktree list`.nothrow().quiet(),
  ])

  const initialized = gitResult.exitCode === 0
  if (!initialized) {
    return {
      initialized: false,
      dirty: false,
      changes: "",
      isWorktreeSetup: false,
      worktreeCount: 0,
    }
  }

  const worktreeLines = worktreeResult.stdout.toString().trim().split("\n").filter(Boolean)
  const isWorktreeSetup = worktreeLines.length > 1

  const statusResult = await Bun.$`git status -s`.nothrow().quiet()
  const changes = statusResult.stdout.toString().trim()

  return {
    initialized: true,
    dirty: changes.length > 0,
    changes,
    isWorktreeSetup,
    worktreeCount: worktreeLines.length,
  }
}

/**
 * Get git status porcelain output (for type checking before stop)
 */
export async function getGitChanges(): Promise<string> {
  const result = await Bun.$`git status --porcelain`.nothrow().quiet()
  return result.stdout.toString().trim()
}

// ============================================================
// BEADS OPERATIONS
// ============================================================

export interface BeadsStatus {
  initialized: boolean
  autoInitialized: boolean
  statusOutput: string
  readyOutput: string
}

export interface BeadsIssue {
  id: string
  title: string
  status: string
  priority?: number
}

/**
 * Check if beads is initialized (config exists)
 */
export async function isBeadsInitialized(): Promise<boolean> {
  return Bun.file(".beads/config.yaml").exists()
}

/**
 * Initialize beads if not already initialized
 * Returns true if initialization succeeded or was already initialized
 */
export async function ensureBeadsInitialized(): Promise<{ initialized: boolean; autoInitialized: boolean }> {
  const exists = await isBeadsInitialized()
  if (exists) {
    return { initialized: true, autoInitialized: false }
  }

  const result = await Bun.$`bd init`.nothrow().quiet()
  return {
    initialized: result.exitCode === 0,
    autoInitialized: result.exitCode === 0,
  }
}

/**
 * Get beads status summary
 */
export async function getBeadsStatus(): Promise<BeadsStatus> {
  const exists = await isBeadsInitialized()
  if (!exists) {
    return {
      initialized: false,
      autoInitialized: false,
      statusOutput: "",
      readyOutput: "",
    }
  }

  const [statusResult, readyResult] = await Promise.all([
    Bun.$`bd status`.nothrow().quiet(),
    Bun.$`bd ready --limit 5`.nothrow().quiet(),
  ])

  return {
    initialized: true,
    autoInitialized: false,
    statusOutput: statusResult.stdout.toString().trim(),
    readyOutput: readyResult.stdout.toString().trim(),
  }
}

/**
 * Get ready work (issues with no blockers)
 */
export async function getReadyWork(limit = 5): Promise<string> {
  const result = await Bun.$`bd ready --limit ${limit}`.nothrow().quiet()
  return result.stdout.toString().trim()
}

/**
 * Get in-progress issues
 */
export async function getInProgressIssues(): Promise<BeadsIssue[]> {
  const result = await Bun.$`bd list --status in_progress --json`.nothrow().quiet()
  if (result.exitCode !== 0) return []

  try {
    const issues = JSON.parse(result.stdout.toString())
    if (Array.isArray(issues)) {
      return issues.map(i => ({
        id: i.id || "",
        title: i.title || "untitled",
        status: i.status || "in_progress",
        priority: i.priority,
      }))
    }
  } catch {
    // JSON parse failed
  }

  return []
}

/**
 * Sync beads (flush and commit)
 */
export async function syncBeads(): Promise<boolean> {
  const result = await Bun.$`bd sync`.nothrow().quiet()
  return result.exitCode === 0
}

// ============================================================
// COMBINED CONTEXT
// ============================================================

export interface SessionContext {
  git: GitStatus
  beads: BeadsStatus
}

/**
 * Get full session context (git + beads status)
 * Runs checks in parallel for performance
 */
export async function getSessionContext(): Promise<SessionContext> {
  const [git, beadsInit] = await Promise.all([
    getGitStatus(),
    ensureBeadsInitialized(),
  ])

  let beads: BeadsStatus
  if (beadsInit.initialized) {
    const status = await getBeadsStatus()
    beads = { ...status, autoInitialized: beadsInit.autoInitialized }
  } else {
    beads = {
      initialized: false,
      autoInitialized: false,
      statusOutput: "",
      readyOutput: "",
    }
  }

  return { git, beads }
}

/**
 * Check from environment variables (set by SessionStart)
 */
export function getEnvContext(): { gitInitialized: boolean; beadsInitialized: boolean; isWorktreeSetup: boolean } {
  return {
    gitInitialized: process.env.GIT_INITIALIZED === "true",
    beadsInitialized: process.env.BEADS_INITIALIZED === "true",
    isWorktreeSetup: process.env.IS_WORKTREE_SETUP === "true",
  }
}
