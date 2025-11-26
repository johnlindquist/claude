# Memory Patterns Reference

## Observation Categories

| Category | Use For | Example |
|----------|---------|---------|
| `[fact]` | Objective, verifiable information | `- [fact] SQLite has a 2GB database size limit #database` |
| `[decision]` | Choices made and why | `- [decision] Using Bun instead of Node for scripts #tooling (faster startup)` |
| `[method]` | Techniques and approaches | `- [method] Use conventional commits #git` |
| `[tip]` | Helpful hints | `- [tip] Always --scope user for cross-project MCP #mcp` |
| `[preference]` | Personal preferences | `- [preference] Up/down arrows in interactive CLIs #ux` |
| `[goal]` | Objectives and targets | `- [goal] All projects share memory via ~/dev/memory #architecture` |
| `[issue]` | Problems encountered | `- [issue] MCP server timeout on large queries #debugging` |
| `[solution]` | Fixes and resolutions | `- [solution] Increase timeout to 30s in config #fix` |
| `[experiment]` | Things to try | `- [experiment] Test code-mode for batch operations #optimization` |
| `[identity]` | Personal information | `- [identity] Primary language is TypeScript #coding` |
| `[context]` | Background information | `- [context] Project started November 2025 #timeline` |

## Relation Types

| Relation | Use For | Example |
|----------|---------|---------|
| `uses` | Tool/library usage | `- uses [[TypeScript]]` |
| `requires` | Dependencies | `- requires [[Node.js]]` |
| `relates_to` | General connection | `- relates_to [[AI Development]]` |
| `part_of` | Hierarchy/containment | `- part_of [[Development Workflow]]` |
| `inspired_by` | Source of ideas | `- inspired_by [[Obsidian]]` |
| `depends_on` | Functional dependency | `- depends_on [[MCP Protocol]]` |
| `implements` | Realization | `- implements [[Knowledge Graph]]` |
| `alternative_to` | Alternatives | `- alternative_to [[Vector Databases]]` |
| `extends` | Extension/enhancement | `- extends [[Claude Code]]` |
| `pairs_well_with` | Good combinations | `- pairs_well_with [[Conventional Commits]]` |

## Note Types

| Type | Folder | Purpose |
|------|--------|---------|
| `project` | `projects/` | Project-specific knowledge |
| `concept` | `concepts/` | Reusable concepts and ideas |
| `tool` | `tools/` | Tool documentation |
| `pattern` | `patterns/` | Coding patterns |
| `decision` | `decisions/` | Architecture Decision Records |
| `session` | `sessions/` | Session summaries |
| `note` | root or any | General notes |

## Common Tags

### Technical
- `#typescript`, `#javascript`, `#python`
- `#mcp`, `#api`, `#database`
- `#testing`, `#debugging`, `#performance`
- `#architecture`, `#design`, `#refactoring`

### Workflow
- `#git`, `#ci-cd`, `#deployment`
- `#documentation`, `#review`

### Status
- `#active`, `#completed`, `#blocked`
- `#experimental`, `#deprecated`

### Priority
- `#important`, `#urgent`, `#backlog`

## Template: Project Note

```markdown
---
title: Project Name
type: project
permalink: project-name
tags:
  - active
---

# Project Name

## Overview
Brief description of the project.

## Observations

- [goal] Primary objective #category
- [decision] Key architectural choices #architecture
- [method] Important techniques used #technique

## Relations

- uses [[Tool Name]]
- part_of [[Larger Initiative]]
```

## Template: Concept Note

```markdown
---
title: Concept Name
type: concept
permalink: concept-name
tags:
  - category
---

# Concept Name

## Observations

- [fact] What it is #definition
- [tip] Best practices #usage
- [method] How to apply it #application

## Relations

- relates_to [[Related Concept]]
- used_by [[Using Project]]
```

## Template: Session Summary

```markdown
---
title: Session YYYY-MM-DD Topic
type: session
permalink: session-yyyy-mm-dd-topic
tags:
  - session
---

# Session: Topic

## Observations

- [goal] What we set out to do #objective
- [decision] Choices made #decisions
- [solution] Problems solved #wins
- [issue] Remaining challenges #blockers

## Relations

- part_of [[Project Name]]
- relates_to [[Relevant Concepts]]
```
