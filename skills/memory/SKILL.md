---
name: memory
description: "CRITICAL: Always use this skill when user mentions ANY of: remember, recall, memory, forget, save, store, note, learn, know, knew, context, previous, history, insight, preference, decision, capture, record, log, track. Also use when user states facts about themselves like 'I prefer X' or 'I use Y' or 'I like Z'. This skill MUST be invoked for ANY request involving persistent knowledge, user preferences, or recalling past information. Uses cm code-mode tools to save and retrieve knowledge."
---



# Persistent Memory Skill (Code-Mode)

This skill enables persistent knowledge management across all Claude Code sessions using basic-memory via cm code-mode. All knowledge is stored as human-readable Markdown files.

## When to Use This Skill

Activate this skill IMMEDIATELY when the user:
- Says "remember", "recall", "save", "store", "capture", "record", "note", "log", "track"
- Wants to save insights, decisions, or learnings for future reference
- Asks to recall or retrieve previous context or knowledge
- Searches for information from past sessions
- Wants to build a knowledge graph of connected concepts
- References "memory", "what do I know about", "what did we discuss"
- States preferences like "I prefer X" or "I like Y" or "I always use Z"

## cm Code-Mode Tools

These tools are accessed via the cm MCP bridge (NOT direct basic-memory MCP):

### Writing Memories
```
Tool: mcp__cm__call_tool({ name: "memory_write", args: {...} })
Args:
  - title: string (required) - The title of the memory
  - content: string (required) - The markdown content
  - folder: string (optional, default: "memories") - Folder to store in
  - tags: string (optional) - Comma-separated tags
```

### Reading Memories
```
Tool: mcp__cm__call_tool({ name: "memory_read", args: {...} })
Args:
  - permalink: string (required) - The permalink/path (e.g., "my-note" or "memories/my-note")
```

### Searching Memories
```
Tool: mcp__cm__call_tool({ name: "memory_search", args: {...} })
Args:
  - query: string (required) - The search query
  - page_size: number (optional, default: 10) - Max results to return
```

### Listing Recent Memories
```
Tool: mcp__cm__call_tool({ name: "memory_list", args: {...} })
Args:
  - page_size: number (optional, default: 10) - Max items to return
```

### Building Context
```
Tool: mcp__cm__call_tool({ name: "memory_build_context", args: {...} })
Args:
  - topic: string (required) - The topic to build context for
```

### Sync & Status
```
Tool: mcp__cm__call_tool({ name: "memory_sync", args: {...} })
Args: (none)

Tool: mcp__cm__call_tool({ name: "memory_status", args: {...} })
Args: (none)
```

## Content Format

### Observations (Facts)

Format: `- [category] content #tag (optional context)`

Categories:
- `[fact]` - Objective information
- `[decision]` - Choices made
- `[method]` - Techniques or approaches
- `[tip]` - Helpful hints
- `[preference]` - User preferences
- `[goal]` - Objectives
- `[issue]` - Problems encountered
- `[solution]` - Fixes applied

Example:
```markdown
- [decision] Using TypeScript for all scripts #scripting
- [method] Conventional commits for git messages #git
- [preference] Dark mode for all editors #ui
```

### Relations (Links)

Format: `- relation_type [[WikiLink]] (optional context)`

Types: `uses`, `requires`, `relates_to`, `part_of`, `inspired_by`, `depends_on`, `implements`

Example:
```markdown
- uses [[TypeScript]]
- part_of [[Development Workflow]]
```

## Workflows

### Saving Knowledge (PROACTIVE)

When user says ANYTHING that should be remembered:

1. Call `write_memory` with:
   - title: descriptive title
   - content: markdown with observations and relations
   - folder: appropriate folder (preferences, decisions, projects, etc.)
   - tags: relevant tags

2. Confirm what was saved

### Retrieving Knowledge

When user asks about prior knowledge:

1. Use `search_memories` to find relevant notes
2. Use `read_memory` for specific notes
3. Use `build_context` to follow relations
4. Synthesize and present findings
5. Offer to save any new insights

### Starting Complex Tasks

ALWAYS at the start of complex tasks:

1. Search memories for relevant prior context
2. Apply prior learnings to current work
3. Offer to save new discoveries

## Best Practices

1. **Be proactive** - Save memories without being explicitly asked when user shares preferences/decisions
2. **Be specific** - Include concrete details in observations
3. **Use categories** - Choose appropriate observation categories
4. **Tag consistently** - Use relevant hashtags for discoverability
5. **Update, don't duplicate** - Search first, then add to existing notes when relevant

## Example Memory

```markdown
# User Preferences

## Observations

- [preference] Always use bun/typescript for scripting, never python #scripting
- [preference] Conventional commit messages (feat/fix/chore) for git #git
- [preference] Up/down arrows and autocompletion in CLI lists #ui
- [method] Aggressively check logs when investigating issues #debugging

## Relations

- uses [[TypeScript]]
- uses [[Bun]]
- relates_to [[Development Workflow]]
```

## CRITICAL REMINDER

When a user says things like:
- "Remember that I prefer..."
- "Save this for later..."
- "Capture this decision..."
- "Note that we decided..."
- "I always use X for Y..."
- "Keep in mind that..."

You MUST immediately call `mcp__cm__call_tool({ name: "memory_write", args: {...} })` to store this information. Do NOT just acknowledge it verbally - actually persist it!
