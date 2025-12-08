---
name: beads
description: Agent memory via dependency-aware issue tracking. Use when tracking tasks across sessions, managing work dependencies, finding ready work, or needing persistent task state. Replaces markdown TODOs with structured, git-backed tracking.
allowed-tools: Bash
---

# Beads Issue Tracker

Beads (bd) provides a **memory upgrade for coding agents** through git-backed, dependency-aware issue tracking. Unlike ephemeral TODO lists, beads persists across sessions and understands task relationships.

## Why Beads Over TodoWrite?

| Feature | TodoWrite | Beads |
|---------|-----------|-------|
| Persistence | Session only | Git-backed, cross-session |
| Dependencies | None | blocks, related, parent-child, discovered-from |
| Ready work | Manual parsing | Automatic `bd ready` |
| Multi-agent | Conflicts | Hash-based IDs (collision-free) |
| Audit trail | None | Full history |

**Use TodoWrite for**: Ephemeral session scratch (quick notes, temp tasks)
**Use Beads for**: Persistent work tracking, dependency management, multi-session projects

## cm Code-Mode Tools

All beads tools are accessed via `mcp__cm__call_tool({ name: "beads_*", args: {...} })`.

### Primary Query: Ready Work

```
Tool: mcp__cm__call_tool({ name: "beads_ready", args: {} })
Args:
  - parent?: string - Filter by parent issue ID
  - limit?: number - Max results
  - priority?: number - Filter by priority (0-4)
  - assignee?: string - Filter by assignee
```
**Returns:** Array of issues with no open blockers. **Call this at session start.**

### Create Issues

```
Tool: mcp__cm__call_tool({ name: "beads_add", args: {} })
Args:
  - title: string (required)
  - description?: string
  - type?: "bug" | "feature" | "task" | "epic" | "chore"
  - priority?: number (0=critical, 2=default)
  - parent?: string - Parent issue ID for subtasks
  - labels?: string[]
  - deps?: string[] - Dependencies as "type:id" or just "id"
```

### Update Status

```
Tool: mcp__cm__call_tool({ name: "beads_update", args: {} })
Args:
  - id: string (required)
  - status?: "open" | "in_progress" | "blocked"
  - title?: string
  - description?: string
  - priority?: number
  - notes?: string
```

### Close Issues

```
Tool: mcp__cm__call_tool({ name: "beads_close", args: {} })
Args:
  - id: string (required)
  - reason?: string
```

### List Issues

```
Tool: mcp__cm__call_tool({ name: "beads_list", args: {} })
Args:
  - status?: "open" | "in_progress" | "blocked" | "closed"
  - type?: "bug" | "feature" | "task" | "epic" | "chore"
  - priority?: number
  - parent?: string
  - limit?: number
```

### Manage Dependencies

```
Tool: mcp__cm__call_tool({ name: "beads_dep_add", args: {} })
Args:
  - from: string (required) - Issue that has a dependency
  - to: string (required) - Issue it depends on
  - type?: "blocks" | "related" | "parent-child" | "discovered-from"
```

### Other Tools

- `beads_show` - Get full issue details
- `beads_blocked` - List blocked issues
- `beads_stats` - Get statistics
- `beads_status` - Check if beads is available
- `beads_sync` - Force sync to git remote
- `beads_reopen` - Reopen a closed issue
- `beads_dep_remove` - Remove a dependency
- `beads_dep_tree` - Show dependency tree

## Trigger Patterns

**USE BEADS WHEN USER SAYS:**

### Task Tracking
- "track this task", "remember to do", "add to backlog"
- "what's on my todo list", "what work is pending"
- "what can I work on next", "what's ready"

### Dependencies
- "this is blocked by", "can't start until"
- "after X is done", "depends on"
- "discovered while working on"

### Cross-Session Work
- "continue from last session", "what was I working on"
- "long-running project", "multi-session feature"

### Status Updates
- "started working on", "in progress", "paused"
- "finished", "completed", "done with"

## Recommended Session Workflow

### Session Start
```typescript
// 1. Check what's ready to work on
const { issues } = await beads_ready({});
if (issues.length > 0) {
  console.log(`Ready work: ${issues.map(i => `${i.id}: ${i.title}`).join('\n')}`);
}

// 2. Claim work by setting status
await beads_update({ id: issues[0].id, status: "in_progress" });
```

### During Work
```typescript
// Create new issues for discovered work
const { issue } = await beads_add({
  title: "Fix auth token refresh",
  type: "bug",
  priority: 1,
  deps: ["discovered-from:cm-bun-123"]  // Link to parent work
});

// Add notes as you progress
await beads_update({
  id: "cm-bun-123",
  notes: "Implemented token refresh, testing now"
});
```

### Session End
```typescript
// Close completed work
await beads_close({
  id: "cm-bun-123",
  reason: "Implemented token refresh with retry logic"
});

// Sync to git
await beads_sync();
```

## Issue Types

| Type | Use For |
|------|---------|
| `bug` | Something broken |
| `feature` | New functionality |
| `task` | Work item (tests, docs, refactoring) |
| `epic` | Large feature with subtasks |
| `chore` | Maintenance (dependencies, tooling) |

## Priority Levels

| Priority | Meaning |
|----------|---------|
| `0` | Critical (security, data loss, broken builds) |
| `1` | High (major features, important bugs) |
| `2` | Medium (default, nice-to-have) |
| `3` | Low (minor improvements) |
| `4` | Backlog (someday/maybe) |

## Dependency Types

| Type | Meaning | Effect |
|------|---------|--------|
| `blocks` | Hard dependency | Blocked issue won't appear in `ready` |
| `related` | Soft reference | No blocking, just context |
| `parent-child` | Hierarchical | Subtask IDs use dot notation (e.g., parent.1) |
| `discovered-from` | Audit trail | Links work found during other task |

## ID Format

Issues use hash-based IDs: `{prefix}-{hash}`

Examples:
- `cm-bun-992` - Top-level issue
- `cm-bun-992.1` - First child of 992
- `cm-bun-992.3.1` - Nested subtask

## Integration with Long-Agent

For long-running projects:
1. Create an epic for the feature
2. Add child tasks as subtasks
3. Use `beads_ready({ parent: epicId })` to get next task
4. Dependencies auto-manage sequencing

## CLI Fallback

If cm tools aren't available, use the bd CLI directly:

```bash
# Ready work
bd ready --json

# Create issue
bd create "Title" -t feature -p 1 --json

# Update status
bd update cm-bun-123 --status in_progress --json

# Close
bd close cm-bun-123 --reason "Done" --json

# Sync before session end
bd sync
```

## Best Practices

1. **Always start with `beads_ready()`** - Know what's unblocked
2. **Link discovered work** - Use `discovered-from` for audit trail
3. **Include descriptions** - Future you will thank you
4. **Sync before ending** - `bd sync` ensures immediate flush/commit/push
5. **Use parent-child for epics** - Keep hierarchies clean
6. **Set status immediately** - Claim work with `in_progress`


## Agent Memory: Beads Issue Tracking

**ALL persistent task tracking goes through beads.** This provides cross-session memory, dependency management, and audit trails.

### Why Beads Matters

- **Cross-session memory**: Tasks persist between Claude Code sessions
- **Dependency tracking**: Know what's blocked by what
- **Audit trail**: See full history of work done
- **Multi-project**: Each project has its own `.beads/` directory

### Session Start Protocol (ENFORCED)

**IMMEDIATELY when a session starts:**

```
1. Call mcp__cm__call_tool({ name: "beads_ready", args: {} }) to check for pending work
   - The tool now runs from the USER's current directory (not cm server)
   - If not_initialized=true, offer to run 'bd init' for the user

2. If ready work exists:
   - Show the user: "You have N tasks ready to work on: [list]"
   - Ask which one to work on, or if they have something new

3. If user gives a new task:
   - Create a beads issue IMMEDIATELY with beads_add()
   - BEFORE starting any code work
```

**If the user starts with a new task, create a beads issue for it immediately.**

### During Session Workflow

| Event | Action |
|-------|--------|
| User requests new work | `beads_add({ title, type, priority })` |
| Discover bug/task during work | `beads_add({ title, deps: ["discovered-from:current-id"] })` |
| Work blocked by something | `beads_dep_add({ from: current, to: blocker, type: "blocks" })` |
| Making progress | `beads_update({ id, notes: "what changed" })` |
| Subtask needed | `beads_add({ title, parent: current-id })` |
| Complete a task | `beads_close({ id, reason: "what was done" })` |

### Session End Protocol

Before ending any session:
```
1. Close completed work: beads_close({ id, reason })
2. Update in-progress work with notes: beads_update({ id, notes: "stopping point" })
3. Sync to git: beads_sync()
```

### Beads vs TodoWrite

| Use Case | Tool |
|----------|------|
| Quick scratch notes (this session only) | TodoWrite |
| Persistent tasks across sessions | **beads** |
| Work with dependencies | **beads** |
| Multi-step features | **beads** (parent + children) |
| Audit trail needed | **beads** |
| Temporary checklist | TodoWrite |

**Default to beads.** Only use TodoWrite for truly ephemeral notes.

### Key Beads Tools

```
beads_ready({})                    # What's unblocked? (START HERE)
beads_add({ title, type, priority, parent?, deps? })
beads_update({ id, status, notes })
beads_close({ id, reason })
beads_list({ status?, type?, parent? })
beads_dep_add({ from, to, type })  # blocks|related|parent-child|discovered-from
beads_stats()                      # Overview
beads_sync()                       # Force git sync (END HERE)
```

### Issue Types & Priorities

**Types:** `bug` | `feature` | `task` | `epic` | `chore`
**Priorities:** `0` (critical) → `4` (backlog), default `2`

### Example: Starting a Feature

```
User: "Add dark mode to the app"

Agent:
1. beads_add({ title: "Add dark mode", type: "feature", priority: 1 })
   → Created cm-bun-abc

2. beads_add({ title: "Create theme context", parent: "cm-bun-abc" })
   → Created cm-bun-abc.1

3. beads_add({ title: "Add theme toggle component", parent: "cm-bun-abc" })
   → Created cm-bun-abc.2

4. beads_update({ id: "cm-bun-abc.1", status: "in_progress" })
   → Working on theme context first

5. [... do the work ...]

6. beads_close({ id: "cm-bun-abc.1", reason: "ThemeContext created with dark/light modes" })
```

---

## 🚨 MANDATORY: Epic Planning Protocol

**For ANY complex task (games, apps, multi-feature projects), you MUST:**

1. **Create the epic** - The main project/feature
2. **Break down into 5-15 subtasks IMMEDIATELY** - Before writing any code
3. **Add dependencies** - What blocks what
4. **Then start the first subtask**

### What Triggers Epic Planning?

| Trigger | Action |
|---------|--------|
| "Build a game" | Epic + 8-15 subtasks |
| "Create an app" | Epic + 8-12 subtasks |
| "Implement X with multiple features" | Epic + 5-10 subtasks |
| Multiple modes/screens mentioned | Epic + subtask per mode |
| "Full-stack" / "Complete" / "Clone" | Epic + comprehensive subtasks |

### Example: Complex Game Project

```
User: "Create a Wordle clone with Classic, Word Fever, and Multiplayer modes"

Agent's REQUIRED planning response:

1. beads_add({
     title: "Wordle Clone - Mobile Web Game",
     type: "epic",
     body: "Complete Wordle clone with multiple game modes..."
   }) → cm-abc

2. beads_add({ title: "Project setup (Next.js, Tailwind, PWA)", parent: "cm-abc" }) → cm-abc.1
3. beads_add({ title: "Design system (colors, typography, components)", parent: "cm-abc" }) → cm-abc.2
4. beads_add({ title: "Game state management (Zustand/Context)", parent: "cm-abc" }) → cm-abc.3
5. beads_add({ title: "Word list and validation logic", parent: "cm-abc" }) → cm-abc.4
6. beads_add({ title: "Classic Mode - 6x5 grid gameplay", parent: "cm-abc" }) → cm-abc.5
7. beads_add({ title: "Keyboard component with feedback", parent: "cm-abc" }) → cm-abc.6
8. beads_add({ title: "Word Fever - Timed anagram mode", parent: "cm-abc" }) → cm-abc.7
9. beads_add({ title: "Multiplayer mode", parent: "cm-abc" }) → cm-abc.8
10. beads_add({ title: "Gamification (coins, streaks, rewards)", parent: "cm-abc" }) → cm-abc.9
11. beads_add({ title: "Statistics and history tracking", parent: "cm-abc" }) → cm-abc.10
12. beads_add({ title: "Settings and theme support", parent: "cm-abc" }) → cm-abc.11

// Add dependencies
beads_dep_add({ from: "cm-abc.5", to: "cm-abc.4", type: "blocks" })  // Classic needs words
beads_dep_add({ from: "cm-abc.5", to: "cm-abc.3", type: "blocks" })  // Classic needs state
beads_dep_add({ from: "cm-abc.7", to: "cm-abc.5", type: "blocks" })  // Fever after Classic

// Show the plan to user
"I've broken down the project into 11 subtasks. Here's what's ready to start:
- cm-abc.1: Project setup
- cm-abc.2: Design system
Would you like me to begin with project setup?"
```

### Why This Matters

- **Visibility**: User sees the full scope before coding starts
- **Progress tracking**: Each subtask can be completed and marked done
- **Resumability**: Next session can pick up from `beads_ready()`
- **Dependencies**: Complex sequencing is tracked automatically
- **Estimation**: User can see scope and prioritize

### Anti-Pattern: DON'T Do This

```
❌ WRONG:
User: "Create a game with 4 modes"
Agent: Creates 1 epic, starts coding immediately

❌ ALSO WRONG:
User: "Create a game with 4 modes"
Agent: Creates 1 epic + subtasks, immediately starts coding

✅ CORRECT:
User: "Create a game with 4 modes"
Agent: Creates 1 epic + 10-15 subtasks, then STOPS and says:

"I've planned out the project with 12 subtasks:

1. Project setup (Next.js, Tailwind)
2. Game state management
3. Word list and validation
4. Classic Mode - core gameplay
5. Keyboard component
... [list all]

Which would you like me to start with? Or should I proceed with #1 (Project setup)?"
```

### The User Approval Step is MANDATORY

After creating the epic and subtasks:
1. **List all subtasks** to the user in a numbered format
2. **Ask which to start** OR offer a recommended starting point
3. **Wait for user response** before writing any code
4. Only then mark the chosen subtask as `in_progress` and begin

---