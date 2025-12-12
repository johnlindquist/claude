/**
 * Protocol validators for Bash commands
 *
 * Enforces shell command protocols (gh formatting, npm->bun, etc.)
 */

import { PROTOCOL_MESSAGES, NPM_POLICY, BLOCKED_TOOLS } from "../config"

export type ProtocolResult =
  | { action: "allow" }
  | { action: "deny"; reason: string }
  | { action: "autocorrect"; newCommand: string; reason: string }

/**
 * Validate gh CLI commands
 */
export function validateGhCommand(cmd: string): ProtocolResult {
  // Reject multiline gh commands
  if (cmd.includes("\n") || cmd.includes("\\")) {
    return { action: "deny", reason: PROTOCOL_MESSAGES.MULTILINE_GH }
  }

  return { action: "allow" }
}

/**
 * Validate gh issue/pr create commands
 */
export function validateGhCreateCommand(cmd: string): ProtocolResult {
  // Check if using -b flag (inline body) instead of -F (file)
  const usesInlineBody =
    / -b [^-]/.test(cmd) ||
    / -b"/.test(cmd) ||
    / -b'/.test(cmd) ||
    cmd.includes(" --body ")
  const usesFileBody = cmd.includes(" -F ") || cmd.includes(" --body-file ")

  if (usesInlineBody && !usesFileBody) {
    return { action: "deny", reason: PROTOCOL_MESSAGES.GH_INLINE_BODY }
  }

  return { action: "allow" }
}

/**
 * Validate create-next-app commands
 */
export function validateCreateNextApp(cmd: string): ProtocolResult {
  if (!cmd.includes("--use-bun") || !cmd.includes("--biome")) {
    return { action: "deny", reason: PROTOCOL_MESSAGES.CREATE_NEXT_APP }
  }
  return { action: "allow" }
}

/**
 * Check and autocorrect npm commands to bun
 */
export function validateNpmCommand(cmd: string): ProtocolResult {
  // Check if this is an allowed npm command (registry/publishing)
  const isAllowed = NPM_POLICY.ALLOWED_NPM_COMMANDS.some(allowed => cmd.startsWith(allowed))
  if (isAllowed) {
    return { action: "allow" }
  }

  // Autocorrect npm to bun
  let newCmd = cmd

  // npm install <pkg> / npm i <pkg> -> bun add <pkg>
  if (cmd.match(/^npm (install|i) /)) {
    newCmd = cmd.replace(/^npm (install|i) /, "bun add ")
  }
  // npm install (no args) -> bun install
  else if (cmd.match(/^npm (install|i)$/)) {
    newCmd = "bun install"
  }
  // npm run <script> -> bun run <script>
  else if (cmd.startsWith("npm run ")) {
    newCmd = cmd.replace("npm run ", "bun run ")
  }
  // npm test -> bun test
  else if (cmd === "npm test" || cmd.startsWith("npm test ")) {
    newCmd = cmd.replace("npm test", "bun test")
  }
  // npm start -> bun run start
  else if (cmd === "npm start") {
    newCmd = "bun run start"
  }
  // npm ci -> bun install --frozen-lockfile
  else if (cmd === "npm ci") {
    newCmd = "bun install --frozen-lockfile"
  }
  // npm uninstall -> bun remove
  else if (cmd.startsWith("npm uninstall ") || cmd.startsWith("npm remove ") || cmd.startsWith("npm rm ")) {
    newCmd = cmd.replace(/^npm (uninstall|remove|rm) /, "bun remove ")
  }
  // npm update -> bun update
  else if (cmd.startsWith("npm update")) {
    newCmd = cmd.replace("npm update", "bun update")
  }
  // Fallback: just swap npm for bun
  else {
    newCmd = cmd.replace(/^npm /, "bun ")
  }

  return { action: "autocorrect", newCommand: newCmd, reason: `npm → bun: "${newCmd}"` }
}

/**
 * Check and autocorrect npx to bunx
 */
export function validateNpxCommand(cmd: string): ProtocolResult {
  const newCmd = cmd.replace(/^npx /, "bunx ")
  return { action: "autocorrect", newCommand: newCmd, reason: `npx → bunx: "${newCmd}"` }
}

/**
 * Check for blocked git worktree commands
 */
export function validateGitWorktree(cmd: string): ProtocolResult {
  if (cmd.match(/^git\s+worktree\s/)) {
    return { action: "deny", reason: BLOCKED_TOOLS.GIT_WORKTREE }
  }
  return { action: "allow" }
}

/**
 * Autocorrect git push to pull --rebase first
 */
export function validateGitPush(cmd: string): ProtocolResult {
  // Only intercept plain git push commands (not force push or other variants we shouldn't touch)
  if (cmd.match(/^git\s+push(\s|$)/) && !cmd.includes("--force") && !cmd.includes("-f")) {
    const newCmd = `git pull --rebase && ${cmd}`
    return { action: "autocorrect", newCommand: newCmd, reason: `Auto-rebasing before push: "${newCmd}"` }
  }
  return { action: "allow" }
}

/**
 * Run all Bash protocol validators
 */
export function validateBashCommand(cmd: string): ProtocolResult {
  // Order matters - check specific patterns first

  // gh commands
  if (cmd.startsWith("gh ")) {
    const ghResult = validateGhCommand(cmd)
    if (ghResult.action !== "allow") return ghResult

    // Additional checks for issue/pr create
    if (cmd.startsWith("gh issue create") || cmd.startsWith("gh pr create")) {
      const createResult = validateGhCreateCommand(cmd)
      if (createResult.action !== "allow") return createResult
    }
  }

  // create-next-app (check before npm/npx)
  if (cmd.includes("create-next-app")) {
    return validateCreateNextApp(cmd)
  }

  // npm -> bun autocorrect
  if (cmd.startsWith("npm ")) {
    return validateNpmCommand(cmd)
  }

  // npx -> bunx autocorrect
  if (cmd.startsWith("npx ")) {
    return validateNpxCommand(cmd)
  }

  // git worktree block
  if (cmd.match(/^git\s+worktree\s/)) {
    return validateGitWorktree(cmd)
  }

  // git push -> git pull --rebase && git push
  if (cmd.match(/^git\s+push(\s|$)/)) {
    return validateGitPush(cmd)
  }

  return { action: "allow" }
}
