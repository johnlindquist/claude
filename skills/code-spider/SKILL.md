---
name: code-spider
description: Parallel AI agents crawl through the codebase like spiders, analyzing sections for improvements, bugs, security issues, performance problems, and architecture concerns.
---

# Code Spider Skill

Spawn multiple AI agents as "spiders" that crawl through your codebase in parallel, analyzing different sections for improvements, issues, and opportunities.

## When to Use This Skill

**Trigger phrases:**
- "spider scan", "crawl codebase", "inspect code", "analyze codebase"
- "find improvements", "find bugs in codebase", "security audit"
- "code review entire project", "deep inspection"
- "what's wrong with my code", "audit my code"

**Use when:**
- You want a comprehensive codebase review
- Looking for improvements across the entire project
- Need to identify technical debt
- Want security, performance, or architecture analysis
- Starting on a new codebase and want to understand issues

**Don't use when:**
- You need to analyze a single file (use regular code review)
- You want real-time changes (spiders analyze, don't modify)

## Tools Reference

### crawl
```
Tool: mcp__cm__call_tool({ name: "code_spider_crawl", args: {...} })
Args:
  - mode: string (optional) - Inspection mode: improvements, bugs, security, performance, architecture, all (default: all)
  - agents: string[] (optional) - Which agents to use: claude, codex, gemini (default: all three)
  - max_sections: number (optional) - Maximum code sections to analyze (default: 10)
  - timeout_seconds: number (optional) - Timeout per agent (default: 90)
  - parallel: number (optional) - Sections to analyze in parallel (default: 3)
```
Main spider crawl - analyzes codebase sections in parallel with multiple agents.

### quick_scan
```
Tool: mcp__cm__call_tool({ name: "code_spider_quick_scan", args: {...} })
Args:
  - mode: string (optional) - Inspection mode (default: improvements)
  - max_sections: number (optional) - Maximum sections (default: 5)
```
Fast single-agent scan for quick feedback.

### deep_scan
```
Tool: mcp__cm__call_tool({ name: "code_spider_deep_scan", args: {...} })
Args:
  - mode: string (optional) - Inspection mode (default: all)
  - max_sections: number (optional) - Maximum sections (default: 15)
```
Thorough multi-agent analysis with all inspection modes.

### security_scan
```
Tool: mcp__cm__call_tool({ name: "code_spider_security_scan", args: {...} })
Args:
  - max_sections: number (optional) - Maximum sections (default: 10)
```
Security-focused scan using Claude and Codex (best at security analysis).

### analyze_section
```
Tool: mcp__cm__call_tool({ name: "code_spider_analyze_section", args: {...} })
Args:
  - path: string (required) - Directory path to analyze
  - mode: string (optional) - Inspection mode (default: all)
  - agents: string[] (optional) - Which agents to use
  - timeout_seconds: number (optional) - Timeout per agent (default: 90)
```
Analyze a specific directory with multiple agents.

### synthesize
```
Tool: mcp__cm__call_tool({ name: "code_spider_synthesize", args: {...} })
Args:
  - findings: SpiderFinding[] (required) - Findings from a crawl
  - timeout_seconds: number (optional) - Timeout (default: 90)
```
Synthesize findings into prioritized recommendations.

### list_modes
```
Tool: mcp__cm__call_tool({ name: "code_spider_list_modes", args: {...} })
```
List available inspection modes and their descriptions.

## Inspection Modes

| Mode | Description |
|------|-------------|
| `improvements` | Code quality, refactoring, better patterns |
| `bugs` | Potential bugs, edge cases, error handling |
| `security` | Security vulnerabilities, unsafe patterns |
| `performance` | Performance bottlenecks, optimization opportunities |
| `architecture` | Architectural issues, design improvements |
| `all` | Comprehensive analysis covering all modes |

## Example Workflows

### Quick Improvement Scan
```
// Fast scan for code improvements
Use mcp__cm__call_tool({ name: "code_spider_quick_scan", args: {...} }) with mode="improvements"
```

### Comprehensive Security Audit
```
// Deep security analysis
Use mcp__cm__call_tool({ name: "code_spider_security_scan", args: {...} }) with max_sections=15
```

### Full Codebase Review
```
// Thorough multi-agent analysis
Use mcp__cm__call_tool({ name: "code_spider_deep_scan", args: {...} }) with mode="all"

// Then synthesize into priorities
Use mcp__cm__call_tool({ name: "code_spider_synthesize", args: {...} }) with the findings
```

### Analyze Specific Area
```
// Focus on a particular directory
Use mcp__cm__call_tool({ name: "code_spider_analyze_section", args: {...} }) with path="src/api" mode="bugs"
```

## Output Format

Findings are structured with:
- **Section**: Which part of the codebase
- **Category**: improvement, bug, security, performance, architecture
- **Severity**: critical, high, medium, low, info
- **Title**: Brief description
- **Description**: Detailed explanation
- **Affected Files**: Which files are impacted
- **Suggestion**: How to fix/improve

Reports are saved to `~/.cm/history/` for future reference.

## Best Practices

1. **Start with quick_scan** to get fast feedback
2. **Use deep_scan** for thorough analysis before major releases
3. **Run security_scan** periodically on sensitive code
4. **Synthesize findings** to get prioritized action items
5. **Focus on critical/high severity** issues first
6. **Review findings** - AI may have false positives

## How It Works

1. Reads the cached codemap (codebase structure)
2. Parses codemap into logical sections (by directory)
3. Distributes sections across AI agents (round-robin)
4. Runs agents in parallel batches
5. Collects and categorizes findings
6. Sorts by severity (critical first)
7. Saves report to history
