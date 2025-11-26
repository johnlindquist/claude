---
title: Plugins Reference
source: https://code.claude.com/docs/en/plugins-reference
extracted: 2025-11-12
---

# Claude Code Plugins Reference - Complete Documentation

## Overview

This technical reference covers Claude Code's plugin system, detailing five component types, manifest schemas, directory structures, and development tools.

## Plugin Components

### Commands
Custom slash commands integrating with Claude Code's command system. Located in `commands/` directory as markdown files with frontmatter. See slash commands documentation for complete invocation details.

### Agents
Specialized subagents for specific tasks that Claude can invoke automatically. Stored in `agents/` as markdown files describing capabilities and expertise areas. These work alongside built-in Claude agents and appear in the `/agents` interface.

### Skills
Model-invoked capabilities extending Claude's functionality. Located in `skills/` as directories containing `SKILL.md` files. Claude autonomously decides when to use skills based on task context. Supporting files can accompany skill definitions.

### Hooks
Event handlers responding to Claude Code events automatically. Configured via `hooks/hooks.json` or inline in `plugin.json`. Available events include:
- `PreToolUse` and `PostToolUse`
- `UserPromptSubmit` and `Notification`
- `SessionStart`, `SessionEnd`, and `PreCompact`

Hook types support commands, validation, and notifications.

### MCP Servers
Model Context Protocol servers connecting Claude Code to external tools. Configured in `.mcp.json` or inline. Servers start automatically when plugins are enabled and integrate seamlessly with existing tools.

## Plugin Manifest Schema

The `plugin.json` file requires only a `name` field (unique kebab-case identifier). Additional fields include:

**Metadata**: version, description, author, homepage, repository, license, keywords

**Component paths**: commands, agents, hooks, mcpServers (all paths relative, starting with `./`)

**Environment variable**: `${CLAUDE_PLUGIN_ROOT}` provides absolute plugin directory path for scripts and configurations.

## Directory Structure

```
Standard layout places plugin.json in .claude-plugin/ directory, while commands/, agents/, skills/, hooks/, and .mcp.json remain at plugin root level.
```

Key requirement: Component directories must exist at root, not inside `.claude-plugin/`.

## Development Tools

Use `claude --debug` to view plugin loading details, including registration status and initialization errors. Common issues stem from invalid JSON, incorrect directory structures, non-executable scripts, and absolute path usage instead of relative paths with variables.

## Related Resources

Documentation links cover plugins, marketplaces, slash commands, subagents, Agent Skills, hooks, MCP integration, and settings configuration.
