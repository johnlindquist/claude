---
name: investigate
description: Deep codebase investigation to understand issues before fixing them. Crawls project for keywords/concepts, analyzes relevant code, traces execution paths, and builds understanding of root causes.
---

# Investigate Skill - Understand Before You Fix

When facing a bug or issue, this skill helps you **deeply understand what's happening** before attempting a fix:

1. **Keyword Search** - Extracts keywords from problem and searches codebase
2. **Relevance Scoring** - Ranks files by how many keywords they match
3. **Deep Analysis** - AI analyzes top matching files for root causes
4. **Hypothesis Generation** - Creates testable theories about the issue
5. **Execution Tracing** - Follows code paths to understand flow

## When to Use This Skill

**USE INVESTIGATE FOR:**
- Understanding a bug before fixing it
- Finding root causes, not just symptoms
- Tracing how data flows through code
- Building mental models of unfamiliar code
- Generating hypotheses about issues
- Complex bugs that span multiple files

**TRIGGER PHRASES:**
- "Investigate this issue..."
- "What's causing this..."
- "Understand the root cause..."
- "Before fixing, let's understand..."
- "Trace the problem..."
- "Debug this..."
- "Why is this happening..."
- "Diagnose this..."
- "Find the cause of..."

## Key Philosophy

> **Investigate first, fix second.**
>
> Jumping straight to fixing often leads to:
> - Band-aid fixes that don't address root causes
> - Introducing new bugs while fixing old ones
> - Wasting time fixing the wrong thing
> - Missing the bigger picture

## cm Code-Mode Tools

### Main Investigation
```
Tool: mcp__cm__call_tool({ name: "investigate", args: {...} })
Args:
  - problem: string (required) - Description of the issue to investigate
  - error_message: string (optional) - Error message if available
  - keywords: array (optional) - Additional keywords to search for
  - file_patterns: array (optional) - File globs (default: ["*.ts", "*.tsx", "*.js", etc.])
  - max_depth: number (optional) - How many files to analyze deeply (default: 3)
  - timeout_seconds: number (optional) - Timeout (default: 120)
```
**Full investigation** - searches keywords, analyzes relevant code, generates hypothesis.

### Quick Investigation
```
Tool: mcp__cm__call_tool({ name: "investigate_quick", args: {...} })
Args:
  - problem: string (required) - The problem description
  - error_message: string (optional) - Error message
  - keywords: array (optional) - Keywords to search for
```
**Faster, less thorough** - good for simpler issues or initial exploration.

### Trace Code Path
```
Tool: mcp__cm__call_tool({ name: "investigate_trace", args: {...} })
Args:
  - entry_point: string (required) - File path to start tracing from
  - function_name: string (optional) - Specific function to focus on
  - problem: string (optional) - Problem context for targeted analysis
  - max_hops: number (optional) - Max files to follow (default: 5)
```
**Follows execution flow** - understand how code flows from an entry point.

### Test Hypotheses
```
Tool: mcp__cm__call_tool({ name: "investigate_hypothesis", args: {...} })
Args:
  - problem: string (required) - Problem description
  - error_message: string (optional) - Error message
  - hypotheses: array (optional) - Existing theories to evaluate
  - relevant_files: array (optional) - Files to analyze for evidence
```
**Generate and evaluate theories** - what could be causing this and how to verify.

### Deep Investigation
```
Tool: mcp__cm__call_tool({ name: "investigate_deep", args: {...} })
Args:
  - problem: string (required) - Problem description
  - error_message: string (optional) - Error message
  - keywords: array (optional) - Keywords to search
  - file_patterns: array (optional) - File patterns to search
```
**Maximum thoroughness** - analyzes more files, generates comprehensive hypothesis.

## Example Workflows

### Bug Investigation (Standard)
```javascript
mcp__cm__call_tool({
  name: "investigate",
  args: {
    problem: "Users see 'undefined' in the dashboard when refreshing the page",
    error_message: "TypeError: Cannot read property 'name' of undefined",
    keywords: ["dashboard", "user", "name", "refresh"]
  }
})
```

### Trace Data Flow
```javascript
mcp__cm__call_tool({
  name: "investigate_trace",
  args: {
    entry_point: "src/api/routes/users.ts",
    function_name: "getUserProfile",
    problem: "Profile data sometimes returns stale values"
  }
})
```

### Test Multiple Theories
```javascript
mcp__cm__call_tool({
  name: "investigate_hypothesis",
  args: {
    problem: "API randomly returns 500 errors in production",
    hypotheses: [
      "Database connection pool exhaustion",
      "Race condition in request handling",
      "Memory leak causing OOM",
      "Timeout from external service"
    ],
    relevant_files: [
      "src/db/connection.ts",
      "src/api/middleware.ts",
      "src/services/external.ts"
    ]
  }
})
```

### Quick Initial Exploration
```javascript
mcp__cm__call_tool({
  name: "investigate_quick",
  args: {
    problem: "Tests fail with 'mock not defined' error",
    error_message: "ReferenceError: jest is not defined"
  }
})
```

## Response Format

The tool returns:
```json
{
  "success": true,
  "problem": "Your problem description",
  "keywords_searched": ["keyword1", "keyword2", "..."],
  "files_analyzed": 3,
  "findings": [
    {
      "location": "src/components/Dashboard.tsx",
      "relevance": "high",
      "context": "Matched 4 keywords: dashboard, user, profile, data",
      "analysis": "Detailed analysis of how this file relates to the issue..."
    }
  ],
  "hypothesis": "# Root Cause Analysis\n\n## MOST LIKELY ROOT CAUSE\n...\n\n## EVIDENCE\n...\n\n## WHAT TO VERIFY\n...\n\n## SUGGESTED FIX\n...",
  "duration_ms": 45000
}
```

## How Keywords Work

The tool automatically extracts keywords from your problem description:

1. Parses identifiers (camelCase, snake_case, PascalCase)
2. Filters out common stop words (the, and, function, etc.)
3. Searches codebase with ripgrep for each keyword
4. Scores files by how many keywords they contain
5. Analyzes top-scoring files in depth

You can also provide additional keywords for more targeted searches.

## Best Practices

1. **Be specific about symptoms** - "Shows undefined" vs "doesn't work"
2. **Include error messages** - Exact errors contain valuable keywords
3. **Mention when it happens** - "On refresh", "after login", etc.
4. **Note what works** - "Works on first load, fails on reload"
5. **Provide file hints** - If you suspect certain files, provide keywords from them

## Anti-Patterns to Avoid

- **Jumping to fix** - Don't start changing code until you understand the issue
- **Assuming root cause** - Your initial theory is often wrong
- **Ignoring data flow** - Bugs often occur in data transformations
- **Surface-level fixes** - Adding null checks instead of fixing why it's null

## When to Use Other Tools

| Scenario | Better Tool |
|----------|-------------|
| Need current info/docs | `gemini-research` |
| Stuck after investigating | `stuck` |
| Want architecture overview | `code-spider` |
| Need to review code quality | `review` or `deep-review` |
| Testing hypotheses with council | `council` |

## Tips for Better Results

- **Start with quick investigation** - Get initial bearings
- **Use trace for data flow** - Follow the code path
- **Generate multiple hypotheses** - Don't anchor on first theory
- **Verify before fixing** - Test your hypothesis is correct
- **Document findings** - Save insights for future reference
