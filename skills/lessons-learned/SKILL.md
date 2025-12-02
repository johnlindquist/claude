---
name: lessons-learned
description: Capture conversation insights into CLAUDE.md with conflict detection. Use when: wrapping up work, discovered something important, want to save learnings, update instructions, "remember this for next time", "add this to CLAUDE.md", "capture this lesson", session retrospective, "audit CLAUDE.md", "clean up instructions".
---

# Lessons Learned Skill

Capture terse, AI-prompt-optimized insights from conversations into CLAUDE.md files.
**Now with conflict detection** - audits existing content before adding new lessons.

## When to Use

- End of significant work session
- Discovered important pattern or pitfall
- User says "remember this", "save this lesson", "update CLAUDE.md"
- Learned something that will help future sessions
- Fixed a tricky bug worth documenting
- **Audit existing instructions** for outdated/conflicting info
- **Clean up** accumulated cruft in CLAUDE.md

## Scope Decision

| Scope | When to Use | Example |
|-------|-------------|---------|
| `project` | Insight applies only to THIS codebase | "Worker processes timeout after 60s in this project" |
| `global` | Insight applies to ALL projects | "Always check git status before committing" |

## Tools Reference

### smart_capture (RECOMMENDED)
```
Tool: mcp__cm__call_tool({ name: "lessons_learned_smart_capture", args: {...} })
Args:
  - lessons: string (required) - Terse, AI-optimized markdown content
  - scope: "project" | "global" (optional, default: "project")
  - section: string (optional) - Section header (e.g., "## Debugging")
  - force: boolean (optional, default: false) - Add even if conflicts found
```
**Audits before adding.** Returns conflicts/outdated info. Blocks if issues found unless `force=true`.

### audit_lessons
```
Tool: mcp__cm__call_tool({ name: "lessons_learned_audit_lessons", args: {...} })
Args:
  - scope: "project" | "global" (optional, default: "project")
  - new_lessons: string (optional) - Check these against existing content
```
Returns: `{ conflicts: [], outdated: [], redundant: [], suggestions: "" }`

Finds:
- **Conflicts**: Contradictory instructions ("always X" vs "never X")
- **Outdated**: Old dates, deprecated patterns, stale versions
- **Redundant**: Duplicate or overlapping instructions

### cleanup_lessons
```
Tool: mcp__cm__call_tool({ name: "lessons_learned_cleanup_lessons", args: {...} })
Args:
  - scope: "project" | "global" (optional, default: "project")
  - dry_run: boolean (optional, default: true) - Preview without writing
```
AI-powered cleanup that removes outdated/redundant content and resolves conflicts.

### capture_lessons (simple, no audit)
```
Tool: mcp__cm__call_tool({ name: "lessons_learned_capture_lessons", args: {...} })
Args:
  - lessons: string (required) - Terse, AI-optimized markdown content
  - scope: "project" | "global" (optional, default: "project")
  - section: string (optional) - Section header
```
Direct append without conflict checking. Use `smart_capture` for safety.

### read_claude_md
```
Tool: mcp__cm__call_tool({ name: "lessons_learned_read_claude_md", args: {...} })
Args:
  - scope: "project" | "global" (optional, default: "project")
```
Read current CLAUDE.md content to understand existing structure.

### update_section
```
Tool: mcp__cm__call_tool({ name: "lessons_learned_update_section", args: {...} })
Args:
  - section: string (required) - Section header to update
  - content: string (required) - New section content
  - scope: "project" | "global" (optional, default: "project")
```
Replace a specific section's content.

## Writing Style Guide

Lessons should be:
- **Terse**: No fluff, just facts
- **Imperative**: "Check X before Y" not "You should check X"
- **Concrete**: Specific commands, paths, patterns
- **Actionable**: Direct instructions Claude can follow

### Good Example
```markdown
## Worker Debugging
- Logs at `~/.cm-logs/<worker>.log`
- High CPU: check `ps aux | grep cm`
- Restart stuck worker: `pkill -f worker_name`
```

### Bad Example
```markdown
## Worker Debugging
When you encounter issues with workers, you might want to look at the log files...
```

## Workflows

### Adding New Lessons (Safe)
```
1. smart_capture({ lessons: "...", scope: "project" })
2. If conflicts returned → resolve or use force=true
3. Confirm what was added
```

### Audit Before Major Changes
```
1. audit_lessons({ scope: "project" })
2. Review conflicts/outdated/redundant arrays
3. cleanup_lessons({ dry_run: true }) to preview fixes
4. cleanup_lessons({ dry_run: false }) to apply
```

### Session Retrospective
```
1. Read existing: read_claude_md({ scope: "project" })
2. Add learnings: smart_capture({ lessons: "...", section: "## Session Notes" })
3. Optionally clean up: cleanup_lessons({ dry_run: false })
```

## Example Session

```
User: "That subprocess bug was tricky - shell: true is required on macOS.
       Save this lesson."

Claude: [smart_capture with scope="project"]
        → Audit found: existing note says "avoid shell: true for security"
        → Returns conflict warning

Claude: "Found a conflict with existing guidance. The old note says avoid
        shell: true. Should I update to clarify when it's required, or
        add both perspectives?"

User: "Update to say when each applies"

Claude: [update_section to replace with nuanced guidance]
```

## CRITICAL

- **Use smart_capture** by default (audits before adding)
- **Read first** to understand existing structure
- Use **project scope** by default (most lessons are project-specific)
- Keep lessons **machine-readable** - Claude parses these
- **Run cleanup periodically** to remove accumulated cruft
- When conflicts found, **resolve them** rather than force-adding
