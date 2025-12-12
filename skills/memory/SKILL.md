---
name: memory
description: Persistent knowledge storage using basic-memory CLI. Use to save notes, search memories semantically, and build context for topics across sessions.
---

# Memory - Persistent Knowledge Storage

Store and retrieve knowledge across sessions using semantic search.

## Prerequisites

Install basic-memory:
```bash
pip install basic-memory
```

## CLI Reference

### Write a Note
```bash
# Basic note
basic-memory tool write --title "Note Title" --content "Note content in markdown" --project default

# With tags
basic-memory tool write --title "React Patterns" --content "# Content here" --tags "react,patterns,frontend" --project default

# To specific folder
basic-memory tool write --title "Meeting Notes" --content "# Notes" --folder "meetings" --project default
```

### Read a Note
```bash
# By permalink
basic-memory read --permalink "note-title" --project default
```

### Search Memories
```bash
# Semantic search
basic-memory tool search --query "your search query" --project default

# Limit results
basic-memory tool search --query "react hooks" --page-size 10 --project default
```

### List Recent Activity
```bash
basic-memory tool recent-activity --depth 3 --timeframe 30d
```

### Build Context for a Topic
```bash
# Get related notes for a topic
basic-memory tool context --topic "authentication" --project default
```

### Sync Database
```bash
basic-memory sync --project default
```

### Check Status
```bash
basic-memory status --project default
```

## Note Format

Notes are stored as markdown with YAML frontmatter:

```markdown
---
title: My Note
tags: [tag1, tag2]
created: 2024-01-15
---

# My Note

Content here in markdown format.

## Sections

More content...
```

## Workflow Patterns

### Save Learning
When you discover something useful:
```bash
basic-memory tool write \
  --title "TypeScript Utility Types" \
  --content "# Utility Types\n\n- Partial<T> - Makes all properties optional\n- Required<T> - Makes all properties required\n- Pick<T, K> - Picks specific properties" \
  --tags "typescript,types,reference" \
  --project default
```

### Save Decision
When making an architectural decision:
```bash
basic-memory tool write \
  --title "Auth Strategy Decision" \
  --content "# Decision: Use JWT for API auth\n\n## Context\n...\n\n## Decision\n...\n\n## Consequences\n..." \
  --tags "architecture,auth,decision" \
  --folder "decisions" \
  --project default
```

### Retrieve Context
Before starting related work:
```bash
# Search for relevant notes
basic-memory tool search --query "authentication jwt tokens" --project default

# Or build comprehensive context
basic-memory tool context --topic "api authentication" --project default
```

### Review Recent Work
```bash
basic-memory tool recent-activity --depth 5 --timeframe 7d
```

## Use Cases

### Personal Wiki
- Store code snippets and patterns
- Document project decisions
- Keep reference material

### Learning Log
- Record things you learn
- Tag by topic for later retrieval
- Build knowledge over time

### Project Context
- Save project-specific knowledge
- Retrieve relevant context at session start
- Share knowledge across sessions

## Best Practices

1. **Use meaningful titles** - They become permalinks
2. **Add tags** - Improves search and organization
3. **Use markdown** - Full markdown support in content
4. **Organize with folders** - Group related notes
5. **Search before writing** - Check if knowledge already exists
6. **Keep notes focused** - One topic per note
7. **Update, don't duplicate** - Revise existing notes

## Integration Pattern

### Session Start
```bash
# Get context for today's work
basic-memory tool context --topic "feature you're building" --project default
```

### During Work
```bash
# Save discoveries
basic-memory tool write --title "Discovery Title" --content "What I learned" --project default
```

### Session End
```bash
# Sync to ensure persistence
basic-memory sync --project default
```
