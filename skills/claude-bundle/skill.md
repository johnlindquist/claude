---
name: claude-bundle
description: "Bundle CLAUDE.md and all @imports into a single gist. Use when user mentions: bundle, share CLAUDE.md, export settings, gist my config, share my claude config. Creates a combined markdown file resolving all @filepath imports recursively."
---



# Claude Bundle Skill (Code-Mode)

This skill bundles your CLAUDE.md and all its @imports into a single markdown file and optionally creates a GitHub gist for easy sharing.

## When to Use This Skill

Activate when the user:
- Wants to share their CLAUDE.md configuration
- Says "bundle my CLAUDE.md" or "export my settings"
- Wants to create a gist of their Claude config
- Needs to see all imported files resolved into one document
- Says "share my claude config" or similar

## cm Code-Mode Tools

### List Imports (Dry Run)
```
Tool: mcp__cm__call_tool({ name: "claude_bundle_list_claude_imports", args: {...} })
Args:
  - source_path: string (optional, default: ~/.claude/CLAUDE.md) - Path to CLAUDE.md
  - include_skills: boolean (optional, default: true) - Include ~/.claude/skills/*/skill.md files
```
Returns a list of all files that would be included in the bundle.

### Create Bundle
```
Tool: mcp__cm__call_tool({ name: "claude_bundle_bundle_claude_md", args: {...} })
Args:
  - source_path: string (optional, default: ~/.claude/CLAUDE.md) - Path to CLAUDE.md
  - include_skills: boolean (optional, default: true) - Include ~/.claude/skills/*/skill.md files
```
Creates a bundled markdown string with all imports resolved inline. Returns the bundle content.

### Create Gist
```
Tool: mcp__cm__call_tool({ name: "claude_bundle_create_claude_gist", args: {...} })
Args:
  - source_path: string (optional, default: ~/.claude/CLAUDE.md) - Path to CLAUDE.md
  - public: boolean (optional, default: false) - Whether the gist should be public
  - description: string (optional) - Description for the gist
  - include_skills: boolean (optional, default: true) - Include ~/.claude/skills/*/skill.md files
```
Creates a GitHub gist with the bundled CLAUDE.md. Returns the gist URL.

## How @imports Work

Claude Code's CLAUDE.md supports importing other files using the `@filepath` syntax:

- `@~/.claude/preferences.md` - Import from home directory
- `@./local-file.md` - Import relative to current file
- `@/absolute/path.md` - Import from absolute path

Imports are resolved recursively up to 5 levels deep.

## Skill Discovery

By default, the bundler also discovers and includes all skill files from `~/.claude/skills/*/skill.md`. Each skill's @imports are also resolved recursively. Duplicate files are automatically deduplicated.

## Example Workflow

### Quick Share
User: "Share my CLAUDE.md as a gist"

1. Call `create_claude_gist` with default settings
2. Return the gist URL to the user

### Preview First
User: "What files are in my CLAUDE.md?"

1. Call `list_claude_imports` to see all files
2. Show the list to the user
3. Offer to create a bundle or gist

### Full Bundle with Custom Options
User: "Create a public gist of my CLAUDE.md"

1. Call `create_claude_gist` with `public: true`
2. Return the gist URL

## Bundle Format

The bundled markdown includes:
- Header with generation timestamp
- Table of contents with links to each section
- Each imported file as a section with its path as heading
- @import references converted to internal links

## Requirements

- `gh` CLI must be installed and authenticated for gist creation
- Files referenced in @imports must exist and be readable
