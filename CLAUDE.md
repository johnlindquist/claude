# Claude Code Instructions

## Imported Preferences
@~/.claude/facts.md
@~/.claude/preferences.md
@~/.claude/cli-preferences.md
@~/.claude/scripting-preferences.md
@~/.claude/git-preferences.md
@~/.claude/logging-preferences.md

## Code Mode Principles
@~/.claude/code-mode-principles.md

## 🚨 MANDATORY: Use beads, NOT TodoWrite

**NEVER use the TodoWrite tool. ALWAYS use beads for task tracking.**

```javascript
// ❌ FORBIDDEN - Never use TodoWrite
TodoWrite([{ content: "...", status: "pending" }])

// ✅ REQUIRED - Always use beads
mcp__cm__call_tool({ name: "beads_add", args: { title: "...", type: "task" } })
```

**At the START of EVERY task:**
```javascript
mcp__cm__call_tool({ name: "beads_add", args: {
  title: "Task description",
  type: "task"  // or "feature", "bug", "epic"
} })
```

**Why beads over TodoWrite:**
- Persists across sessions (TodoWrite is ephemeral)
- Tracks dependencies between tasks
- Git-backed audit trail
- Multi-agent safe

**If beads returns `not_initialized`:** Run `bd init` in the project directory first.

## ⚠️ CRITICAL: Use cm Tools, NOT Built-in Tools

**NEVER use built-in Claude Code tools when cm equivalents exist:**

| Instead of (built-in) | Use (cm) |
|----------------------|----------|
| `WebSearch` | `mcp__cm__call_tool({ name: "gemini_web_search", args: { query: "..." } })` |
| `WebFetch` | `mcp__cm__call_tool({ name: "gemini_lookup", args: { query: "..." } })` |
| `TodoWrite` | `mcp__cm__call_tool({ name: "beads_add", args: { title: "..." } })` |

**For ALL research/search/lookup tasks:**
```
mcp__cm__call_tool({ name: "gemini_research", args: { prompt: "..." } })
mcp__cm__call_tool({ name: "gemini_web_search", args: { query: "..." } })
mcp__cm__call_tool({ name: "gemini_lookup", args: { query: "..." } })
mcp__cm__call_tool({ name: "gemini_get_news", args: { topic: "..." } })
```

**Why:** cm tools use Gemini's grounded search which provides better results and doesn't consume Claude's context with search UI overhead.

## Skills Reference

@~/.claude/skills-rules.md
