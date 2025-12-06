# Claude Code Instructions

## Core
@~/.claude/facts.md
@~/.claude/root.md

## Skills
@~/.claude/skills-rules.md

## Requirements
@~/.claude/preferences.md
@~/.claude/cli-preferences.md
@~/.claude/scripting-preferences.md
@~/.claude/git-preferences.md
@~/.claude/logging-preferences.md
@~/.claude/root-cause-protocol.md

---

## Tool Denial Protocol (MANDATORY)

When a tool call is **DENIED** by a hook with an alternative specified:

1. **STOP** - Do not proceed with any other tool calls
2. **READ** the denial reason completely
3. **EXECUTE** the specified alternative immediately
4. **VERIFY** the alternative succeeded before continuing

### Examples

```
❌ WRONG: TodoWrite denied → Read(file) → continue working
✅ RIGHT: TodoWrite denied → beads_add() → then continue
```

```
❌ WRONG: "I'll use beads later" or "noted for future"
✅ RIGHT: Immediately invoke the required alternative
```

### Why This Matters

- Denial reasons are **MANDATORY INSTRUCTIONS**, not suggestions
- The hook system tracks compliance
- Ignoring denials degrades session quality and wastes context
- Repeated violations may trigger escalating reminders



