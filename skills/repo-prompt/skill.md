---
name: repo-prompt
description: Pack repository code into LLM-optimized XML/Markdown format with smart budget allocation, relevance scoring, dependency expansion, and compression. A complete context engineering toolkit.
---

# Repo Prompt Skill

A self-contained context engineering toolkit for packing codebases into LLM-optimized formats. Features smart file selection, token budgeting, dependency analysis, and provider-specific formatting.

## Key Features

- **Smart Packing**: Budget-based allocation with automatic CodeMap fallback
- **Relevance Scoring**: Rank files by recency, importance, and query matching
- **Dependency Expansion**: Auto-include imported files
- **Compression**: Strip comments, normalize whitespace (20-40% savings)
- **Provider Presets**: Optimized formats for Anthropic, OpenAI, Gemini
- **Repository Analysis**: Stats, token counts, budget recommendations

## cm Code-Mode Tools

### smart_pack (RECOMMENDED)
The main function - combines all optimizations into one call.
```
Tool: mcp__cm__call_tool({ name: "repo_prompt_smart_pack", args: {...} })
Args:
  - path: string (optional) - Repository path
  - budget_tokens: number (optional) - Token budget (default: 50000)
  - query: string (optional) - Query for relevance scoring
  - seed_files: string[] (optional) - Starting files to prioritize
  - auto_deps: boolean (optional) - Auto-include dependencies (default: true)
  - compress: boolean (optional) - Strip comments (default: true)
  - provider: "anthropic" | "openai" | "gemini" (optional)
  - instruction: string (optional) - Task instruction
```
Returns: output, included_files, excluded_files, utilization_percent

### analyze_repo
Get repository statistics and budget recommendations.
```
Tool: mcp__cm__call_tool({ name: "repo_prompt_analyze_repo", args: {...} })
Args:
  - path: string (optional) - Repository path
```
Returns: total_files, total_tokens, by_language, largest_files, recommended_budget

### score_files
Rank files by relevance for manual curation.
```
Tool: mcp__cm__call_tool({ name: "repo_prompt_score_files", args: {...} })
Args:
  - path: string (optional) - Repository path
  - query: string (optional) - Natural language query
  - seed_files: string[] (optional) - Files to prioritize proximity to
  - max_files: number (optional) - Max results (default: 50)
```
Returns: files with score and reasons

### expand_dependencies
Auto-discover related files via import analysis.
```
Tool: mcp__cm__call_tool({ name: "repo_prompt_expand_dependencies", args: {...} })
Args:
  - path: string (optional) - Repository path
  - seed_files: string[] (required) - Starting files
  - depth: number (optional) - Levels to follow (default: 2)
```
Returns: files, dependency_map

### compress_content
Strip comments and normalize whitespace.
```
Tool: mcp__cm__call_tool({ name: "repo_prompt_compress_content", args: {...} })
Args:
  - content: string (optional) - Direct content
  - file: string (optional) - File to compress
  - path: string (optional) - Base path
  - keep_docstrings: boolean (optional) - Keep JSDoc/docstrings (default: true)
```
Returns: content, original_tokens, compressed_tokens, savings_percent

### get_provider_preset
Get format recommendations for specific LLM providers.
```
Tool: mcp__cm__call_tool({ name: "repo_prompt_get_provider_preset", args: {...} })
Args:
  - provider: "anthropic" | "openai" | "gemini" (required)
```
Returns: preset configuration, tips

### pack_repo
Basic packing without smart features.
```
Tool: mcp__cm__call_tool({ name: "repo_prompt_pack_repo", args: {...} })
Args:
  - path: string (optional) - Repository path
  - files: string[] (optional) - Specific files
  - glob: string (optional) - File pattern
  - format: "xml" | "markdown" (optional)
  - instruction: string (optional)
  - use_codemap: boolean (optional) - Signatures only
  - target_files: string[] (optional) - Full content files
  - max_files: number (optional)
  - ignore: string[] (optional)
```

### generate_codemap
Generate signatures-only output for maximum token savings.
```
Tool: mcp__cm__call_tool({ name: "repo_prompt_generate_codemap", args: {...} })
Args:
  - path: string (optional)
  - files: string[] (optional)
  - glob: string (optional)
  - format: "xml" | "markdown" (optional)
```

### Other Tools
- `get_repo_structure` - Generate file tree
- `estimate_tokens` - Estimate token counts
- `list_files` - List files with filtering

## Trigger Patterns

**Use this skill when user mentions:**
- "pack repo", "pack codebase", "repo prompt"
- "smart pack", "budget pack", "context engineering"
- "analyze repo", "repo stats", "token budget"
- "score files", "rank files", "relevance"
- "expand deps", "find dependencies", "related files"
- "compress code", "strip comments", "save tokens"
- "codemap", "signatures only"
- "provider preset", "format for claude/gpt/gemini"

## Example Workflows

### Quick Start: Smart Pack a Feature
```
Use: mcp__cm__call_tool({ name: "repo_prompt_smart_pack", args: {...} })
Args:
  seed_files: ["src/auth/login.ts"]
  budget_tokens: 20000
  query: "authentication flow"
  provider: "anthropic"
  instruction: "Review auth implementation for security issues"
```

### Analyze Before Packing
```
# Step 1: Get stats
Use: mcp__cm__call_tool({ name: "repo_prompt_analyze_repo", args: {...} })
Args:
  path: "/my/project"

# Step 2: Smart pack with recommended budget
Use: mcp__cm__call_tool({ name: "repo_prompt_smart_pack", args: {...} })
Args:
  budget_tokens: <recommended_budget from step 1>
```

### Manual Curation Flow
```
# Step 1: Score files
Use: mcp__cm__call_tool({ name: "repo_prompt_score_files", args: {...} })
Args:
  query: "database migrations"
  max_files: 20

# Step 2: Review scores, then pack selected files
Use: mcp__cm__call_tool({ name: "repo_prompt_pack_repo", args: {...} })
Args:
  files: ["db/migrate.ts", "db/schema.ts"]
  instruction: "Add rollback support"
```

### Maximum Token Savings
```
Use: mcp__cm__call_tool({ name: "repo_prompt_smart_pack", args: {...} })
Args:
  budget_tokens: 10000
  compress: true
  # Files that don't fit as full content auto-convert to codemaps
```

## Scoring Algorithm

Files are ranked by:
| Factor | Points |
|--------|--------|
| Modified < 24h | +50 |
| Modified < 1 week | +20 |
| README/config files | +80-100 |
| Source code (.ts, .py, etc) | +40 |
| Documentation | +20 |
| Test files | -30 |
| Seed file | +100 |
| Near seed file | +30 |
| Query term match | +25 each |
| Large file (>100KB) | -10 |

## Provider Presets

| Provider | Format | Notes |
|----------|--------|-------|
| Anthropic | XML | Best with explicit tags, 2-3 nesting levels |
| OpenAI | Markdown | Fenced code blocks, ~120 char lines |
| Gemini | XML | Include metadata, leverage 1M context |

## Compression Stats

Typical savings from `compress_content`:
- TypeScript/JavaScript: 20-35% (comments, whitespace)
- Python: 25-40% (docstrings, comments)
- Config files: 10-20% (comments only)

## Budget Allocation Strategy

`smart_pack` uses greedy allocation:
1. Score and sort all files by relevance
2. Add highest-scored files as full content
3. When budget tight, switch to CodeMap (signatures only)
4. Exclude files that don't fit even as codemaps

This ensures most important files get full content while still including architectural context via codemaps.
