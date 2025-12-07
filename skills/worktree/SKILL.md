---
name: worktree
description: "Manage git worktrees using the wt CLI. Create, switch, merge, and remove worktrees for parallel development. Use when working on multiple branches simultaneously, reviewing PRs, or isolating feature work."
---

# Git Worktree Skill

Manage git worktrees for parallel development using the `wt` CLI wrapper. Worktrees allow you to have multiple branches checked out simultaneously in separate directories, perfect for:

- Working on a feature while keeping main clean
- Reviewing PRs without stashing changes
- Running tests on one branch while coding on another
- Isolating experimental work

## When to Use This Skill

- Creating a worktree for a new feature branch
- Checking out a PR for review
- Working on multiple branches simultaneously
- Merging feature work back to main
- Cleaning up old worktrees

**Trigger phrases:** "worktree", "parallel branch", "checkout pr", "work on branch", "isolate feature", "multiple branches", "wt new", "wt pr"

## Worktree Overview

**What is a worktree?**
A git worktree is a linked copy of your repository that shares the same `.git` directory but has its own working tree. This means:
- Changes in one worktree don't affect others
- All worktrees share the same history and remote
- No need to stash/commit before switching context

**Typical Layout:**
```
~/projects/
├── my-app/              # Main worktree (main branch)
├── my-app-feature-x/    # Feature worktree
└── my-app-pr-123/       # PR review worktree
```

## cm Code-Mode Tools

### List Worktrees

```
Tool: mcp__cm__call_tool({ name: "worktree_list", args: {} })
```
List all worktrees for the current repository.

### Create Worktree

```
Tool: mcp__cm__call_tool({ name: "worktree_create", args: {...} })
Args:
  - branch: string (required) - Branch name for the worktree
  - path: string (optional) - Custom path for the worktree
  - checkout: boolean (optional) - Create branch if it doesn't exist
  - install: string (optional) - Package manager (npm, pnpm, bun)
  - editor: string (optional) - Editor to open (code, cursor, webstorm)
```
Create a new worktree for a branch. Opens in editor automatically.

### Setup Worktree

```
Tool: mcp__cm__call_tool({ name: "worktree_setup", args: {...} })
Args:
  - branch: string (required) - Branch name for the worktree
  - path: string (optional) - Custom path for the worktree
  - checkout: boolean (optional) - Create branch if it doesn't exist
  - install: string (optional) - Package manager (npm, pnpm, bun)
  - editor: string (optional) - Editor to open
  - trust: boolean (optional) - Run setup without confirmation (CI)
```
Create a worktree and run setup scripts from `worktrees.json` or `.cursor/worktrees.json`.

### Remove Worktree

```
Tool: mcp__cm__call_tool({ name: "worktree_remove", args: {...} })
Args:
  - path_or_branch: string (required) - Path or branch name to remove
  - force: boolean (optional) - Force removal
```
Remove a worktree and clean up git references.

### Merge Worktree

```
Tool: mcp__cm__call_tool({ name: "worktree_merge", args: {...} })
Args:
  - branch: string (required) - Branch to merge from
  - force: boolean (optional) - Force removal after merge
```
Commit changes in the target branch, merge into current branch, then remove the worktree.

### PR Worktree

```
Tool: mcp__cm__call_tool({ name: "worktree_pr", args: {...} })
Args:
  - pr_number: number (required) - GitHub PR or GitLab MR number
  - path: string (optional) - Custom path for the worktree
  - install: string (optional) - Package manager (npm, pnpm, bun)
  - editor: string (optional) - Editor to open
  - setup: boolean (optional) - Run setup scripts
```
Fetch a PR branch and create a worktree for it. Perfect for code reviews.

### Open Worktree

```
Tool: mcp__cm__call_tool({ name: "worktree_open", args: {...} })
Args:
  - path_or_branch: string (optional) - Path or branch name to open
  - editor: string (optional) - Editor to use
```
Open an existing worktree in the editor.

### Extract Worktree

```
Tool: mcp__cm__call_tool({ name: "worktree_extract", args: {...} })
Args:
  - branch: string (optional) - Branch to extract (default: current)
```
Extract the current or specified branch as a new worktree. Useful when you realize you should have started work in a worktree.

### Purge Worktrees

```
Tool: mcp__cm__call_tool({ name: "worktree_purge", args: {} })
```
Remove all worktrees except the main branch. Use for cleanup.

### Help

```
Tool: mcp__cm__call_tool({ name: "worktree_help", args: {} })
```
Get help and list all worktree tools.

---

## Example Workflows

### Start a New Feature

```typescript
// Create a worktree for a new feature branch
const result = await mcp__cm__call_tool({
  name: "worktree_create",
  args: {
    branch: "feature/dark-mode",
    checkout: true,  // Create branch if needed
    install: "bun",  // Install dependencies
    editor: "cursor" // Open in Cursor
  }
});
```

### Review a PR

```typescript
// Create a worktree from PR #123
const result = await mcp__cm__call_tool({
  name: "worktree_pr",
  args: {
    pr_number: 123,
    install: "bun",
    editor: "cursor"
  }
});

// After review, remove the worktree
await mcp__cm__call_tool({
  name: "worktree_remove",
  args: { path_or_branch: "pr-123" }
});
```

### Merge Feature Back

```typescript
// From main worktree, merge feature branch and remove its worktree
const result = await mcp__cm__call_tool({
  name: "worktree_merge",
  args: {
    branch: "feature/dark-mode"
  }
});
```

### Check All Worktrees

```typescript
// List all active worktrees
const result = await mcp__cm__call_tool({
  name: "worktree_list",
  args: {}
});
```

### Clean Up

```typescript
// Remove all worktrees except main
const result = await mcp__cm__call_tool({
  name: "worktree_purge",
  args: {}
});
```

---

## Key Concepts

### Worktree vs Branch

| Feature | Branch Only | Worktree |
|---------|-------------|----------|
| Switch context | Need to stash/commit | Instant (different directory) |
| Parallel work | One at a time | Multiple simultaneous |
| Build artifacts | Shared | Isolated per worktree |
| node_modules | Shared | Separate per worktree |

### Setup Scripts

Create `worktrees.json` or `.cursor/worktrees.json` for automated setup:

```json
{
  "setup": [
    "bun install",
    "bun run db:migrate",
    "cp .env.example .env"
  ]
}
```

Then use `worktree_setup` instead of `worktree_create`.

### Worktree Naming

The `wt` CLI names worktrees based on:
- Branch name: `feature/dark-mode` → `repo-dark-mode`
- PR number: `PR #123` → `repo-pr-123`
- Custom path: Whatever you specify with `--path`

---

## Common Actions Reference

| Action | Tool | Use Case |
|--------|------|----------|
| New feature | `worktree_create` | Start isolated work |
| Review PR | `worktree_pr` | Check out PR code |
| Complete feature | `worktree_merge` | Merge and clean up |
| Switch context | `worktree_open` | Open different worktree |
| See all | `worktree_list` | Show active worktrees |
| Clean up | `worktree_remove` | Remove single worktree |
| Full cleanup | `worktree_purge` | Remove all but main |

---

## Best Practices

1. **Use worktrees for PR reviews** - Keep main clean while reviewing
2. **One feature per worktree** - Avoid mixing concerns
3. **Merge and remove** - Use `worktree_merge` to clean up after features
4. **Use setup scripts** - Automate dependency installation
5. **Name branches descriptively** - Worktree paths derive from branch names
6. **Purge periodically** - Remove stale worktrees to save disk space
7. **Use with beads** - Track worktree-based work in beads for persistence

---

## Troubleshooting

### "fatal: is already checked out"
The branch is already in use by another worktree. Use `worktree_list` to find it.

### Missing dependencies
Use `install` parameter or `worktree_setup` to run setup scripts.

### Disk space
Each worktree has its own `node_modules`. Use `worktree_purge` to clean up old worktrees.

### Detached HEAD
Worktrees can end up in detached HEAD. Create a new branch or checkout an existing one.
