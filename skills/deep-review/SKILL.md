---
name: deep-review
description: Multi-persona code review using AI council. Get expert perspectives from Fowler, Carmack, Linus, Beck, and 15+ other legendary developers. Combines multiple AI agents with expert reviewer personas for comprehensive, multi-perspective code reviews.
---

# Deep Review Skill - Expert Council Code Review

Get comprehensive code reviews from a council of expert personas (Martin Fowler, John Carmack, Linus Torvalds, Kent Beck, etc.) using multiple AI agents in parallel. Each agent adopts a different expert perspective to provide diverse, actionable feedback.

## When to Use This Skill

**USE DEEP REVIEW FOR:**
- **Comprehensive code reviews** - Get multiple expert perspectives on your code
- **Architecture decisions** - Consult experts on design choices
- **Performance-critical code** - Get Carmack-level performance analysis
- **Refactoring decisions** - Get Fowler's perspective on code smells
- **Complex code quality** - Multiple viewpoints on maintainability
- **Pre-merge reviews** - Thorough review before merging important PRs
- **Learning** - Understand how different experts would evaluate your code

**TRIGGER PHRASES:**
- "deep review", "expert review", "thorough code review"
- "review from multiple perspectives", "multi-perspective review"
- "what would Fowler think", "Carmack review", "Linus review"
- "get expert opinions on this code"
- "comprehensive code review", "council review"

## Available Expert Personas

### Architecture & Design
| Persona | Name | Focus |
|---------|------|-------|
| `fowler` | Martin Fowler | Refactoring, code smells, evolutionary architecture |
| `grace` | Grace Hopper & Barbara Liskov | Abstraction integrity, substitutability, SOLID |
| `dean` | Jeff Dean | Planet-scale systems, distributed reliability |

### Performance & Low-Level
| Persona | Name | Focus |
|---------|------|-------|
| `carmack` | John Carmack | Low-level excellence, cache optimization, precision |
| `perf` | Brendan Gregg & Liz Rice | Observability, tracing, data-first analysis |
| `bjarne` | Bjarne Stroustrup | Performance via abstraction, type safety |

### Systems & Rigor
| Persona | Name | Focus |
|---------|------|-------|
| `linus` | Linus Torvalds | Kernel-level rigor, brutally honest feedback |
| `unix` | Unix Traditionalist | Small sharp tools, composability |
| `rob` | Rob Pike | Go/Unix minimalism, concurrency primitives |

### Type Systems & Languages
| Persona | Name | Focus |
|---------|------|-------|
| `anders` | Anders Hejlsberg | Strong typing, TypeScript, API ergonomics |
| `lattner` | Chris Lattner | Compiler innovation, language interop |

### Testing & Practices
| Persona | Name | Focus |
|---------|------|-------|
| `beck` | Kent Beck | TDD discipline, rapid feedback loops |
| `github` | GitHub Generation | CI/CD, collaboration, documentation |

### Frontend & React
| Persona | Name | Focus |
|---------|------|-------|
| `react` | React Core Maintainer | Hooks, concurrent rendering, DX |
| `brendan` | Brendan Eich | JS innovation, pragmatic experimentation |

### Language-Specific
| Persona | Name | Focus |
|---------|------|-------|
| `guido` | Guido van Rossum | Pythonic simplicity, readability |
| `matz` | Yukihiro Matsumoto | Ruby aesthetics, developer joy |
| `james` | James Gosling | JVM portability, API stability |
| `dhh` | DHH | Opinionated conventions, simplicity |
| `ai` | AI Visionaries | Adaptive systems, data-driven design |

## cm Code-Mode Tools

### Deep Review (Comprehensive Multi-Persona)
```
Tool: mcp__cm__call_tool({ name: "deep_review_deep_review", args: {...} })
Args:
  - code: string (required) - The code or diff to review
  - context: string (optional) - Additional context (PR description, requirements)
  - personas: array (optional) - Specific personas to use (auto-selects if not provided)
  - hints: array (optional) - Keywords to help select personas ["performance", "react", etc.]
  - depth: string (optional) - "quick" (2 personas), "standard" (3), "thorough" (5)
  - focus: string (optional) - Specific focus area for the review
  - timeout_seconds: number (optional) - Timeout per review (default: 180)
  - include_codemap: boolean (optional) - Include codebase structure (default: true)
```

**Returns:**
- Individual reviews from each persona
- Synthesis with critical issues, improvements, consensus/disagreements
- Prioritized action items
- Overall assessment

### Quick Review (Fast 2-Persona)
```
Tool: mcp__cm__call_tool({ name: "deep_review_quick_review", args: {...} })
Args:
  - code: string (required) - The code to review
  - hints: array (optional) - Keywords to help select personas
  - context: string (optional) - Additional context
```
Fast review with 2 automatically-selected personas. Good for quick feedback.

### Focused Review (Single Expert Deep-Dive)
```
Tool: mcp__cm__call_tool({ name: "deep_review_focused_review", args: {...} })
Args:
  - code: string (required) - The code to review
  - persona: string (required) - The specific reviewer persona to use
  - context: string (optional) - Additional context
  - focus: string (optional) - Specific focus area
```
In-depth review from a single expert perspective. Use when you want one persona's complete opinion.

### Review Council (Debate on a Question)
```
Tool: mcp__cm__call_tool({ name: "deep_review_review_council", args: {...} })
Args:
  - code: string (required) - The code in question
  - question: string (required) - Specific question about the code
  - personas: array (optional) - Which reviewers to include (default: fowler, carmack, linus)
  - context: string (optional) - Additional context
```
Convene a council of experts to debate a specific question about code. Returns individual opinions plus synthesized consensus/disagreements.

### List Reviewers
```
Tool: mcp__cm__call_tool({ name: "deep_review_list_reviewers", args: {...} })
Args: none
```
List all available reviewer personas with their focus areas and tags.

### Suggest Reviewers
```
Tool: mcp__cm__call_tool({ name: "deep_review_suggest_reviewers", args: {...} })
Args:
  - hints: array (required) - Keywords describing what you want reviewed
  - code: string (optional) - Code sample to analyze for characteristics
  - count: number (optional) - Number of reviewers to suggest (default: 3)
```
Get suggestions for which reviewers would be most relevant for your code.

## Example Workflows

### Comprehensive Code Review
```
Use: mcp__cm__call_tool({ name: "deep_review_deep_review", args: {...} })
Args:
  code: "[paste your code here]"
  depth: "thorough"
  hints: ["typescript", "react", "performance"]
```
Get 5 different expert perspectives with full synthesis.

### Quick Performance Review
```
Use: mcp__cm__call_tool({ name: "deep_review_quick_review", args: {...} })
Args:
  code: "[hot path code]"
  hints: ["performance", "optimization"]
```
Auto-selects Carmack and perf personas for fast feedback.

### Get Fowler's Opinion on Refactoring
```
Use: mcp__cm__call_tool({ name: "deep_review_focused_review", args: {...} })
Args:
  code: "[legacy code with code smells]"
  persona: "fowler"
  focus: "What refactoring patterns would improve this code?"
```
Deep-dive with Martin Fowler's refactoring perspective.

### Council Debate on Architecture
```
Use: mcp__cm__call_tool({ name: "deep_review_review_council", args: {...} })
Args:
  code: "[service implementation]"
  question: "Should this be split into multiple services or kept as a monolith?"
  personas: ["dean", "fowler", "dhh"]
```
Distributed systems expert, architecture expert, and pragmatist debate.

### Find the Right Reviewers
```
Use: mcp__cm__call_tool({ name: "deep_review_suggest_reviewers", args: {...} })
Args:
  hints: ["react hooks", "state management", "performance"]
  code: "[optional code sample]"
```
Get persona suggestions based on your code characteristics.

## Response Format

### deep_review Response
```json
{
  "success": true,
  "code_context": "First 500 chars of code...",
  "reviews": [
    {
      "persona": "Martin Fowler",
      "agent": "Claude (Opus)",
      "review": "Full review text..."
    },
    {
      "persona": "John Carmack",
      "agent": "Codex (GPT-5.1)",
      "review": "Full review text..."
    }
  ],
  "synthesis": {
    "critical_issues": ["Issue 1", "Issue 2"],
    "improvements": ["Improvement 1", "Improvement 2"],
    "consensus_points": ["All reviewers agree on..."],
    "disagreements": ["Fowler says X, Carmack says Y..."],
    "action_items": ["Prioritized action 1", "Action 2"]
  },
  "overall_assessment": "Summary of code quality...",
  "methodology": {
    "personas_used": ["fowler", "carmack", "linus"],
    "agents_consulted": ["Claude (Opus)", "Codex (GPT-5.1)", "Gemini (Pro)"],
    "total_reviews": 3
  },
  "total_duration_ms": 45000
}
```

## Best Practices

1. **Match personas to your code** - Use hints to auto-select relevant reviewers
2. **Use thorough for important code** - Critical paths deserve 5-persona reviews
3. **Use quick for iteration** - Fast feedback during development
4. **Focused for deep expertise** - When you need one expert's complete opinion
5. **Council for debates** - When you have a specific architectural question
6. **Include context** - PR descriptions and requirements improve review quality

## Persona Selection Tips

**For performance-critical code:**
- `carmack` (low-level optimization)
- `perf` (observability/profiling)
- `bjarne` (abstraction with performance)

**For architecture/design:**
- `fowler` (refactoring, code smells)
- `dean` (distributed systems)
- `grace` (SOLID principles)

**For frontend/React:**
- `react` (hooks, patterns)
- `brendan` (JS innovation)
- `anders` (TypeScript)

**For systems/backend:**
- `linus` (rigor, correctness)
- `rob` (Go, concurrency)
- `unix` (composability)

**For testing/practices:**
- `beck` (TDD)
- `github` (CI/CD, docs)

## Interpreting Results

- **Consensus points** - High confidence these are important
- **Disagreements** - Trade-offs to consider; no single right answer
- **Critical issues** - Fix these first
- **Action items** - Prioritized next steps
- **Individual reviews** - Deep expertise on specific concerns

## Limitations

- Reviews take time (30-90 seconds for thorough reviews)
- Long code samples may hit context limits
- Persona references must be available in ~/.claude/skills/review/references/
- Multi-agent execution requires claude, codex, and gemini CLIs installed
