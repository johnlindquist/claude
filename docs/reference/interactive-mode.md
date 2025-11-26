---
title: Interactive Mode
source: https://code.claude.com/docs/en/interactive-mode
extracted: 2025-11-12
---

# Claude Code Interactive Mode Documentation

## Overview

The Interactive mode reference covers keyboard shortcuts, input modes, and features available during Claude Code sessions.

## Key Keyboard Controls

**General operations** include standard functions like `Ctrl+C` to cancel, `Ctrl+D` to exit, and `Ctrl+L` to clear the screen. The `Ctrl+O` shortcut toggles verbose output to reveal detailed tool information.

**Navigation features** allow users to search command history using `Ctrl+R`, which provides interactive searching "through previous commands" with highlighted results. History navigation uses arrow keys.

**Extended functionality** includes `Esc+Esc` to rewind code and conversation, `Tab` to toggle extended thinking mode, and `Shift+Tab`/`Alt+M` to switch permission modes between Auto-Accept, Plan, and normal settings.

## Input Methods

**Multiline input** supports several approaches:
- Backslash-Enter (`\` + `Enter`) works universally
- `Option+Enter` on macOS
- `Shift+Enter` after terminal configuration
- `Ctrl+J` for line feed characters

**Quick commands** use prefix symbols:
- `#` adds content to CLAUDE.md memory files
- `/` triggers slash commands
- `!` enables bash mode for direct command execution
- `@` provides file path autocomplete

## Vim Editor Support

The `/vim` command activates vim-style editing with standard mode switching: `Esc` enters NORMAL mode, while `i`/`a`/`o` commands initiate INSERT mode variants. Navigation uses hjkl keys plus word movements, and editing supports deletion, changing, and repetition commands.

## Advanced Features

**Background bash execution** allows "long-running processes" to run asynchronously while you continue working. Commands can be backgrounded via `Ctrl+B` or by requesting Claude to background them. Task IDs track output retrieval.

**Bash mode** (prefixed with `!`) executes shell commands directly without Claude interpretation, adding results to conversation context immediately.
