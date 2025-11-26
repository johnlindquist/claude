---
title: CLI Reference
source: https://code.claude.com/docs/en/cli-reference
extracted: 2025-11-12
---

# Claude Code CLI Reference - Complete Documentation

## Overview

Claude Code is Anthropic's command-line interface for Claude, offering both interactive and programmatic interaction modes with comprehensive customization options.

## Core Commands

The CLI supports several primary operations:

- **Interactive REPL**: Launch with `claude` for a conversational session
- **Single queries**: Use `claude "query"` to start with an initial prompt
- **Print mode**: Execute `claude -p "query"` for non-interactive responses
- **Pipe processing**: Feed content via `cat file | claude -p "query"`
- **Session continuation**: Resume conversations with `-c` flag or specific session IDs using `-r`
- **Updates**: Run `claude update` for the latest version
- **MCP configuration**: Configure Model Context Protocol servers via `claude mcp`

## Command-Line Flags

### Working Directory and Tool Management

The `--add-dir` flag enables access to additional directories, validating each path exists. Tool permissions can be controlled through `--allowedTools` and `--disallowedTools`, specifying which operations require user approval.

### System Prompt Customization

Three distinct approaches exist for modifying system prompts:

- **Full replacement**: `--system-prompt` completely overwrites default instructions
- **File-based loading**: `--system-prompt-file` imports prompts from files (print mode only)
- **Appending instructions**: `--append-system-prompt` extends existing behavior

These options are "mutually exclusive" for replacement flags, preventing simultaneous use.

### Output and Input Formatting

Print mode supports configurable formats: `text`, `json`, and `stream-json`. The `--output-format` and `--input-format` flags enable programmatic integration. Additionally, `--include-partial-messages` captures streaming events when combined with stream-json output.

### Model and Permission Control

Select models via `--model` using aliases (`sonnet`, `opus`) or full names. Permission handling includes `--permission-mode` for access levels and `--permission-prompt-tool` for MCP-based permission workflows. The `--dangerously-skip-permissions` flag bypasses all prompts (use cautiously).

### Debugging and Session Management

`--verbose` provides detailed turn-by-turn diagnostics. Session control options include `--resume` for specific sessions and `--continue` for recent conversations. The `--max-turns` flag limits agentic iterations in non-interactive mode.

## Custom Subagents

The `--agents` flag accepts JSON defining specialized agents with required `description` and `prompt` fields, plus optional `tools` and `model` specifications. This enables dynamic creation of focused AI assistants for specific tasks.

## Key Recommendations

For most scenarios, `--append-system-prompt` is recommended as it preserves Claude Code's inherent capabilities while adding custom requirements. Use full replacement options only when complete behavioral control is necessary.
