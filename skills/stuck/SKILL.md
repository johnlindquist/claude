---
name: stuck
description: Maximum effort problem-solving when you're blocked. Orchestrates web research, multi-agent council, deep reasoning, code analysis, and library docs in parallel to provide comprehensive help. Use when truly stuck on an issue.
---

# Stuck Skill - Maximum AI Firepower for Blockers

When you're truly stuck on a problem, this skill deploys **all available AI resources in parallel** to break through:

1. **Deep Reasoning** - Gemini Pro analyzes the problem systematically
2. **Web Research** - Searches for solutions, docs, and similar issues
3. **Multi-Agent Council** - Gets perspectives from Claude, Codex, and Gemini
4. **Code Analysis** - Analyzes relevant files (if provided)
5. **Library Docs** - Queries DeepWiki for framework help (if applicable)

## When to Use This Skill

**USE STUCK FOR:**
- Error messages you can't figure out
- Bugs that have you going in circles
- Architecture decisions you can't make
- Integration problems with libraries
- Performance issues with no clear cause
- "It should work but doesn't" scenarios
- When you've tried everything you can think of

**TRIGGER PHRASES:**
- "I'm stuck on..."
- "I can't figure out..."
- "This should work but..."
- "I've tried everything..."
- "Nothing is working..."
- "Help me debug..."
- "Why isn't this working?"
- "I've been stuck for hours on..."
- "Maximum help needed"

## cm Code-Mode Tools

### Full Unstuck (Maximum Effort)
```
Tool: mcp__cm__call_tool({ name: "stuck_unstuck", args: {...} })
Args:
  - problem: string (required) - Detailed description of what you're stuck on
  - file_paths: array (optional) - File paths to analyze for context
  - library: string (optional) - Library name for docs lookup (e.g., "react", "express")
  - repo: string (optional) - Full repo for deepwiki (e.g., "facebook/react")
  - error_message: string (optional) - Error message or stack trace
  - attempted_solutions: array (optional) - List of things already tried
  - skip: array (optional) - Skip analyses: ["council", "research", "deepwiki", "code_analysis", "reasoning"]
  - timeout_seconds: number (optional) - Timeout per operation (default: 180)
```
**Runs ALL analyses in parallel** for maximum insight. Use when truly stuck.

### Quick Unstuck (Fast Help)
```
Tool: mcp__cm__call_tool({ name: "stuck_quick_unstuck", args: {...} })
Args:
  - problem: string (required) - What you're stuck on
  - error_message: string (optional) - Error message if applicable
  - library: string (optional) - Library name for context
```
**Faster analysis** - only runs reasoning and web research. Use for quicker issues.

### Code Unstuck (Code-Focused)
```
Tool: mcp__cm__call_tool({ name: "stuck_code_unstuck", args: {...} })
Args:
  - problem: string (required) - What you're stuck on
  - file_paths: array (required) - Files to analyze
  - error_message: string (optional) - Error message
```
**Emphasizes code analysis and council.** Best when you have specific files to examine.

### Library Unstuck (Library-Focused)
```
Tool: mcp__cm__call_tool({ name: "stuck_library_unstuck", args: {...} })
Args:
  - problem: string (required) - What you're stuck on
  - library: string (required) - Library name (e.g., "react", "prisma")
  - repo: string (optional) - Full repo if not auto-detected
  - error_message: string (optional) - Error message
```
**Emphasizes DeepWiki and research.** Best for library/framework issues.

## Supported Libraries (Auto-Detected)

The tool automatically maps library names to GitHub repos for DeepWiki lookup:

| Library | Repo |
|---------|------|
| react, react-dom | facebook/react |
| next, nextjs | vercel/next.js |
| vue | vuejs/vue |
| svelte | sveltejs/svelte |
| express | expressjs/express |
| prisma | prisma/prisma |
| zod | colinhacks/zod |
| trpc | trpc/trpc |
| tailwind | tailwindlabs/tailwindcss |
| typescript | microsoft/TypeScript |
| bun | oven-sh/bun |
| vitest | vitest-dev/vitest |
| playwright | microsoft/playwright |
| And many more... |

## Example Workflows

### Generic Bug (Full Analysis)
```
Use: mcp__cm__call_tool({ name: "stuck_unstuck", args: {...} })
Args:
  problem: "My Next.js API route returns 500 errors randomly in production but works fine locally"
  library: "nextjs"
  error_message: "Error: ECONNRESET"
  attempted_solutions: ["Checked CORS", "Verified env vars", "Tested locally"]
```

### Code Bug (Focus on Files)
```
Use: mcp__cm__call_tool({ name: "stuck_code_unstuck", args: {...} })
Args:
  problem: "This function should return filtered results but returns empty array"
  file_paths: ["/src/utils/filter.ts", "/src/hooks/useFilter.ts"]
  error_message: "Returns [] instead of filtered items"
```

### Library Issue (Focus on Docs)
```
Use: mcp__cm__call_tool({ name: "stuck_library_unstuck", args: {...} })
Args:
  problem: "Prisma migrations fail with 'database does not exist' even though it exists"
  library: "prisma"
  error_message: "P1003: Database does not exist"
```

### Quick Question
```
Use: mcp__cm__call_tool({ name: "stuck_quick_unstuck", args: {...} })
Args:
  problem: "TypeScript complains about 'cannot find module' for my local imports"
  error_message: "TS2307: Cannot find module '@/components'"
```

## Response Format

The tool returns:
```json
{
  "success": true,
  "problem": "Your problem description",
  "recommendations": "# Full synthesized analysis with all findings",
  "analyses": {
    "reasoning": { "source": "...", "success": true, "content": "...", "duration_ms": 5000 },
    "research": { "source": "...", "success": true, "content": "...", "duration_ms": 3000 },
    "council": { "source": "...", "success": true, "content": "...", "duration_ms": 15000 },
    "code_analysis": { "source": "...", "success": true, "content": "...", "duration_ms": 4000 },
    "deepwiki": { "source": "...", "success": true, "content": "...", "duration_ms": 2000 }
  },
  "summary": "Analysis summary with durations",
  "next_steps": ["Step 1...", "Step 2...", "Step 3..."],
  "total_duration_ms": 15000
}
```

## Best Practices

1. **Be detailed** - The more context you provide, the better the analysis
2. **Include error messages** - Exact errors help pinpoint issues
3. **List what you tried** - Helps avoid redundant suggestions
4. **Provide relevant files** - Code context dramatically improves analysis
5. **Specify the library** - Enables targeted documentation lookup
6. **Use the right variant** - `quick_unstuck` for simple, `unstuck` for complex

## Tips for Better Results

- **Include stack traces** - Full error context helps
- **Be specific about behavior** - "Works locally, fails in prod" is helpful
- **Mention your environment** - Node version, OS, etc.
- **Share reproduction steps** - How to trigger the issue
- **Note recent changes** - What changed before it broke?

## Limitations

- Takes longer than single-tool queries (parallel analyses)
- Council queries use tokens from multiple providers
- DeepWiki only works with indexed open-source repos
- Very large file sets may hit context limits
