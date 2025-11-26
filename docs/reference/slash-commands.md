---
title: Slash Commands
source: https://code.claude.com/docs/en/slash-commands
extracted: 2025-11-12
---

# Slash Commands Documentation

## Overview

Slash commands control Claude's behavior during interactive sessions. They include built-in commands for managing conversations and custom commands for frequently-used prompts.

## Built-in Commands

Claude Code provides 30+ built-in commands including:

- **Conversation management**: `/clear`, `/compact`, `/rewind`, `/export`
- **Configuration**: `/config`, `/status`, `/model`, `/output-style`
- **Development tools**: `/review`, `/bug`, `/sandbox`, `/terminal-setup`
- **Information**: `/cost`, `/usage`, `/context`, `/help`
- **Authentication**: `/login`, `/logout`, `/mcp`

As one example, the `/cost` command shows "token usage statistics (see cost tracking guide for subscription-specific details)."

## Custom Slash Commands

Users can create reusable prompts as Markdown files organized in two locations:

**Project commands** (`.claude/commands/`): Team-shared commands

**Personal commands** (`~/.claude/commands/`): Individual-level commands available across projects

### Features

**Namespacing**: Organize commands in subdirectories; subdirectory names appear in descriptions but don't affect command names.

**Arguments**: Use `$ARGUMENTS` for all parameters or `$1`, `$2` for individual positional arguments.

**Bash execution**: Prefix commands with `!` to execute bash before the command runs; requires `allowed-tools` configuration.

**File references**: Use `@` prefix to include file contents (e.g., `@src/utils.js`).

## Frontmatter Configuration

Commands support metadata fields:

- `description`: Brief summary shown in help
- `allowed-tools`: Specifies available tools
- `model`: Override default model
- `argument-hint`: Documents expected parameters
- `disable-model-invocation`: Prevents Claude from invoking the command

## Plugin and MCP Commands

**Plugin commands** distribute custom commands through marketplaces using the format `/plugin-name:command-name`.

**MCP commands** expose prompts from connected servers as `/mcp__server__prompt` with automatic argument support.

## SlashCommand Tool

Claude can programmatically execute custom slash commands when instructed. This requires commands to have descriptions and enables permission-based control through exact match or prefix matching rules.

## Skills vs Slash Commands

**Choose slash commands** for simple, frequently-used prompts in single files.

**Choose Skills** for complex workflows spanning multiple files requiring automatic discovery.
