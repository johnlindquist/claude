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

## Skills - ALWAYS USE FIRST

**CRITICAL: Invoke skills before using any lootbox tools. Skills load tool documentation.**

Pattern: `Skill("name")` → skill loads → use documented tools

@~/.claude/skills-rules.md

## Debugging Tools

@~/.claude/lootbox-debug.md

## Context Observability
- Context usage events now log to `~/.lootbox-logs/context-usage.ndjson` (disable with `LOOTBOX_CONTEXT_LOGGING=false`).
- Logs include tool name, codemap flag, prompt/output byte sizes, and basic metadata per call.
- Tail with `tail -f ~/.lootbox-logs/context-usage.ndjson` to spot context-heavy calls in real time.
