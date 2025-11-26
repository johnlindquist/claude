---
title: Hooks Reference
source: https://code.claude.com/docs/en/hooks
extracted: 2025-11-12
---

# Claude Code Hooks Reference - Complete Documentation

## Overview

Claude Code hooks enable automated actions triggered by specific events in your development workflow. They're configured through settings files and can execute bash commands or leverage LLM-based evaluation for intelligent decision-making.

## Configuration Structure

Hooks organize around matchers and events. The basic structure includes:

```json
{
  "hooks": {
    "EventName": [
      {
        "matcher": "ToolPattern",
        "hooks": [
          {
            "type": "command",
            "command": "your-command-here"
          }
        ]
      }
    ]
  }
}
```

**Key Configuration Elements:**

- **Matchers**: Pattern-match tool names (case-sensitive), supporting exact matches, regex, or wildcards
- **Hook Types**: Either `"command"` for bash execution or `"prompt"` for LLM evaluation
- **Timeout**: Optional execution limit (seconds) before cancellation

Settings files include user-level (`~/.claude/settings.json`), project-level (`.claude/settings.json`), and local configurations.

## Hook Types

### Command-Based Hooks

Execute bash scripts with access to the `$CLAUDE_PROJECT_DIR` environment variable for project-relative paths.

### Prompt-Based Hooks

"Prompt-based hooks use an LLM to evaluate whether to allow or block an action" through natural language evaluation, currently supporting `Stop` and `SubagentStop` events.

The LLM responds with structured JSON containing:
- `decision`: "approve" or "block"
- `reason`: Explanation for the decision
- Optional fields: `continue`, `stopReason`, `systemMessage`

## Available Hook Events

| Event | Purpose |
|-------|---------|
| **PreToolUse** | Runs before tool execution |
| **PostToolUse** | Runs after successful tool completion |
| **UserPromptSubmit** | Validates prompts before processing |
| **Stop** | Triggers when main agent finishes |
| **SubagentStop** | Triggers when subagent finishes |
| **Notification** | Filters notification types |
| **SessionStart** | Loads context at session start |
| **SessionEnd** | Cleanup tasks when session ends |
| **PreCompact** | Runs before context compaction |

## Hook Input

Hooks receive JSON via stdin with common fields (session_id, transcript_path, cwd, permission_mode) plus event-specific data like tool_name, tool_input, and tool_response.

## Hook Output

Hooks return status through exit codes:
- **Exit code 0**: Success
- **Exit code 2**: Blocking error (stderr fed to Claude)
- **Other codes**: Non-blocking error (shown to user)

For sophisticated control, hooks can output structured JSON with fields like `continue`, `stopReason`, and hook-specific decisions.

## Plugin Integration

Plugins provide pre-configured hooks merged with user settings. They use `${CLAUDE_PLUGIN_ROOT}` for file references and execute alongside custom hooks in parallel when multiple hooks match an event.

## Security Considerations

"Claude Code hooks execute arbitrary shell commands on your system automatically." Key practices include:

- Validating and sanitizing all inputs
- Using quoted shell variables
- Checking for path traversal attempts
- Employing absolute paths with `$CLAUDE_PROJECT_DIR`
- Avoiding sensitive files like `.env`

## MCP Tool Integration

MCP tools follow the naming pattern `mcp__<server>__<tool>`, allowing targeted hook configuration through regex matching.

## SessionStart Environment Persistence

SessionStart hooks can write to `CLAUDE_ENV_FILE` to persist environment variables across subsequent bash commands during a session.

## Debugging

Use `claude --debug` to inspect hook execution details. Run `/hooks` to verify registration and manually test commands before configuration.
