---
name: gemini-think
description: Deep project analysis and reasoning using Gemini Pro's 1M context window. Reads actual project files to analyze architecture, plan implementations, evaluate options, trace flows, and reason through complex problems with real code context.
---



# Gemini Think Skill (Code-Mode)

Use Gemini Pro's massive 1M token context window for **deep thinking and analysis with actual project files**. Unlike gemini-research (for web searches/current info), this skill focuses on reading and reasoning about YOUR codebase.

## When to Use This Skill vs gemini-research

| Use **gemini-think** for: | Use **gemini-research** for: |
|--------------------------|------------------------------|
| Analyzing project files | Web searches |
| Planning implementations | Current news/events |
| Evaluating design options | Latest versions/updates |
| Tracing code flow | Best practices from web |
| Code reviews | Looking up external info |
| Reasoning with codebase context | General research |

## cm Code-Mode Tools

### Analyze Project
```
Tool: mcp__cm__call_tool({ name: "gemini_analyze_project", args: {...} })
Args:
  - file_paths: string[] (required) - Array of file paths to analyze
  - question: string (required) - What to understand about the code
  - focus: string (optional) - Focus: architecture, patterns, dependencies, flow, security
```
**Deep analysis of project files** - understand architecture, patterns, design decisions.

### Evaluate Options
```
Tool: mcp__cm__call_tool({ name: "gemini_evaluate_options", args: {...} })
Args:
  - problem: string (required) - The problem or decision
  - options: string[] (required) - Options to evaluate (min 2)
  - file_paths: string[] (optional) - Files for context
  - criteria: string[] (optional) - Evaluation criteria
```
**Compare approaches** - pros/cons, recommendations, suitability ratings.

### Plan Implementation
```
Tool: mcp__cm__call_tool({ name: "gemini_plan_implementation", args: {...} })
Args:
  - goal: string (required) - What you want to achieve
  - file_paths: string[] (required) - Files to analyze
  - constraints: string[] (optional) - Constraints or requirements
  - style: string (optional) - "detailed" or "high-level"
```
**Create implementation plans** - step-by-step with file changes, risks, testing.

### Review Code
```
Tool: mcp__cm__call_tool({ name: "gemini_review_code", args: {...} })
Args:
  - file_paths: string[] (required) - Files to review
  - focus: string (optional) - "security", "performance", "maintainability", "all"
  - severity_threshold: string (optional) - "critical", "warning", "info"
```
**Comprehensive code review** - issues, impact, fixes, severity ratings.

### Reason Through
```
Tool: mcp__cm__call_tool({ name: "gemini_reason_through", args: {...} })
Args:
  - problem: string (required) - Problem to reason through
  - file_paths: string[] (optional) - Files for context
  - constraints: string[] (optional) - Constraints to consider
  - output_format: string (optional) - "reasoning", "decision", "both"
```
**Deep thinking with context** - systematic analysis, trade-offs, conclusions.

### Trace Flow
```
Tool: mcp__cm__call_tool({ name: "gemini_trace_flow", args: {...} })
Args:
  - starting_point: string (required) - Function, variable, or endpoint to trace
  - file_paths: string[] (required) - Files to analyze
  - trace_type: string (optional) - "data", "execution", "dependencies"
  - question: string (optional) - Specific question about the flow
```
**Trace data/execution/dependencies** - understand how code connects.

### Basic Think (no files)
```
Tool: mcp__cm__call_tool({ name: "gemini_think", args: {...} })
Args:
  - problem: string (required) - Problem to reason through
  - constraints: string (optional) - Constraints or requirements
```
**Simple step-by-step reasoning** - when you don't need file context.

## Trigger Patterns - Use This Skill When:

### Analysis Triggers
- "analyze this code", "analyze these files"
- "what's the architecture of...", "how is this structured"
- "understand how this works", "explain this codebase"
- "what patterns are used in..."

### Evaluation Triggers
- "should I use X or Y", "which approach is better"
- "evaluate these options", "pros and cons of..."
- "what's the best way to...", "compare these approaches"

### Planning Triggers
- "how should I implement...", "plan this feature"
- "what files need to change", "create an implementation plan"
- "how do I add...", "design this feature"

### Review Triggers
- "review this code", "check for issues"
- "is this secure", "any performance problems"
- "what could be improved", "find bugs"

### Reasoning Triggers
- "think through...", "reason about..."
- "consider the tradeoffs", "help me decide"
- "what are the implications", "analyze the decision"

### Flow Triggers
- "trace how...", "follow the data"
- "what calls what", "how does this flow"
- "where is this used", "what depends on..."

## Example Workflows

### Understand a Complex Feature
```
Use: mcp__cm__call_tool({ name: "gemini_analyze_project", args: {...} })
Args:
  file_paths: ["/path/to/feature/index.ts", "/path/to/feature/utils.ts", "/path/to/types.ts"]
  question: "How does the authentication flow work? What are the key components and how do they interact?"
  focus: "architecture"
```

### Decide Between Approaches
```
Use: mcp__cm__call_tool({ name: "gemini_evaluate_options", args: {...} })
Args:
  problem: "Need to add caching to the API layer"
  options: ["Redis with TTL", "In-memory LRU cache", "HTTP cache headers only"]
  file_paths: ["/path/to/api/routes.ts", "/path/to/config.ts"]
  criteria: ["Performance", "Complexity", "Cost", "Scalability"]
```

### Plan a New Feature
```
Use: mcp__cm__call_tool({ name: "gemini_plan_implementation", args: {...} })
Args:
  goal: "Add user notifications system with email and in-app alerts"
  file_paths: ["/path/to/users/", "/path/to/api/", "/path/to/types/"]
  constraints: ["Must work with existing auth", "Needs to be opt-in", "Support batch sending"]
  style: "detailed"
```

### Review for Security Issues
```
Use: mcp__cm__call_tool({ name: "gemini_review_code", args: {...} })
Args:
  file_paths: ["/path/to/auth/", "/path/to/api/middleware/"]
  focus: "security"
  severity_threshold: "warning"
```

### Reason About a Design Decision
```
Use: mcp__cm__call_tool({ name: "gemini_reason_through", args: {...} })
Args:
  problem: "Should we migrate from REST to GraphQL for the mobile API?"
  file_paths: ["/path/to/api/", "/path/to/mobile-client/"]
  constraints: ["Can't break existing web client", "Team has limited GraphQL experience"]
```

### Trace Data Flow
```
Use: mcp__cm__call_tool({ name: "gemini_trace_flow", args: {...} })
Args:
  starting_point: "handleUserLogin"
  file_paths: ["/path/to/auth/login.ts", "/path/to/services/user.ts", "/path/to/db/"]
  trace_type: "execution"
  question: "What happens to the session token after login?"
```

## Best Practices

1. **Provide relevant files** - The more context, the better the analysis
2. **Be specific with questions** - "How does X work" beats "explain this"
3. **Use focus/criteria** - Helps narrow the analysis to what matters
4. **Combine tools** - analyze_project first, then plan_implementation
5. **Trace before refactoring** - Understand flow before making changes
6. **Review before shipping** - Use review_code for security-critical code

## When to Use Which Tool

| Scenario | Tool |
|----------|------|
| "What does this code do?" | `analyze_project` |
| "X or Y?" | `evaluate_options` |
| "How do I build this?" | `plan_implementation` |
| "Any issues?" | `review_code` |
| "Help me think through..." | `reason_through` |
| "How does data flow?" | `trace_flow` |
| "Think about this problem" (no files) | `think` |
