---
name: deep-think
description: Comprehensive multi-agent reasoning and problem-solving. Breaks problems into multiple reasoning frameworks (first principles, analogical, systematic, creative, critical), queries multiple AI agents in parallel, synthesizes insights, challenges assumptions, and produces well-reasoned conclusions.
---

# Deep Think Skill

Conduct comprehensive, multi-perspective reasoning on complex problems. This skill orchestrates:

1. **Framework Expansion**: Breaks problems into multiple reasoning frameworks
2. **Parallel Reasoning**: Claude, Codex, and Gemini reason in parallel
3. **Synthesis**: Combines insights from all perspectives
4. **Challenge**: Identifies assumptions and potential flaws
5. **Conclusion**: Produces well-reasoned, confidence-rated outputs

## When to Use Deep Think

**USE DEEP THINK FOR:**
- Complex decisions requiring multiple perspectives
- Problems with no obvious answer
- Challenging existing conclusions or plans
- Understanding consequences of actions
- Building mental models for complex concepts
- Evaluating multiple options systematically

**USE SIMPLER TOOLS FOR:**
- Quick factual questions (gemini-research)
- Code-specific analysis (gemini-think)
- Simple yes/no decisions

## Reasoning Frameworks Available

| Framework | Description | Best For |
|-----------|-------------|----------|
| **first_principles** | Break to fundamentals, rebuild from axioms | Innovation, questioning assumptions |
| **analogical** | Find patterns from other domains | Learning from history, cross-domain insights |
| **systematic** | Map components, trace cause-effect | Understanding complex systems |
| **creative** | Opposite thinking, constraint removal | Breakthrough ideas, 10x solutions |
| **critical** | Find flaws, challenge assumptions | Risk analysis, stress testing |
| **pragmatic** | Simplest viable solution, real constraints | Practical implementation |
| **stakeholder** | Multiple human perspectives | Decisions affecting many people |
| **temporal** | Short vs long-term, future scenarios | Strategic planning |

## cm Code-Mode Tools

### Deep Think (Main Function)
```
Tool: mcp__cm__call_tool({ name: "deep_think_deep_think", args: {...} })
Args:
  - problem: string (required) - The problem to think through
  - depth: string (optional) - "quick" (2), "standard" (4), "thorough" (6) frameworks
  - frameworks: array (optional) - Specific frameworks to use
  - context: string (optional) - Additional context or constraints
  - timeout_seconds: number (optional) - Max time (default: 300)
```
**Returns:**
- `synthesis`: Combined analysis from all perspectives
- `reasoning_threads`: Array of individual reasoning per framework
- `key_insights`: Critical realizations
- `assumptions_identified`: What's being assumed
- `potential_flaws`: Where reasoning might be wrong
- `conclusion`: Final answer with confidence rating

### Quick Think
```
Tool: mcp__cm__call_tool({ name: "deep_think_quick_think", args: {...} })
Args:
  - question: string (required) - Question to reason through
  - approach: string (optional) - first_principles, systematic, critical, creative
```
Fast single-framework reasoning with conclusion.

### Challenge Idea
```
Tool: mcp__cm__call_tool({ name: "deep_think_challenge_idea", args: {...} })
Args:
  - idea: string (required) - The idea/conclusion to challenge
  - context: string (optional) - Background context
  - intensity: string (optional) - "gentle", "moderate", "aggressive"
```
Devil's advocate analysis - finds flaws, counter-arguments, weak points.

### Evaluate Options
```
Tool: mcp__cm__call_tool({ name: "deep_think_evaluate_options", args: {...} })
Args:
  - question: string (required) - The decision question
  - options: array (required) - Options to evaluate
  - criteria: array (optional) - Evaluation criteria
  - context: string (optional) - Context
```
Systematic comparison with pros, cons, scores, and recommendation.

### Identify Assumptions
```
Tool: mcp__cm__call_tool({ name: "deep_think_identify_assumptions", args: {...} })
Args:
  - statement: string (required) - Statement/plan to analyze
  - domain: string (optional) - Domain context
```
Finds explicit, implicit, and risky assumptions with validation suggestions.

### Explore Consequences
```
Tool: mcp__cm__call_tool({ name: "deep_think_explore_consequences", args: {...} })
Args:
  - action: string (required) - Action/decision to analyze
  - timeframes: array (optional) - immediate, short_term, long_term
  - domains: array (optional) - Domains to consider
```
Maps immediate, short-term, long-term, and second-order effects.

### Build Mental Model
```
Tool: mcp__cm__call_tool({ name: "deep_think_build_mental_model", args: {...} })
Args:
  - concept: string (required) - Concept to model
  - purpose: string (optional) - What the model is for
```
Creates comprehensive mental model with principles, relationships, and analogies.

### List Frameworks
```
Tool: mcp__cm__call_tool({ name: "deep_think_list_frameworks", args: {...} })
Args: none
```
Lists all available reasoning frameworks.

## Trigger Patterns

**ALWAYS use deep think when user says:**

### Deep Reasoning Triggers
- "think deeply about...", "reason through..."
- "multi-perspective analysis of...", "consider all angles..."
- "comprehensive thinking on...", "thorough analysis..."
- "help me think through...", "structured reasoning..."

### Challenge/Critique Triggers
- "challenge this idea...", "play devil's advocate..."
- "what's wrong with...", "find the flaws in..."
- "stress test this plan...", "critique this..."

### Decision Triggers
- "help me decide between...", "evaluate these options..."
- "which should I choose...", "systematic comparison..."

### Assumption Triggers
- "what am I assuming...", "identify assumptions in..."
- "what must be true for...", "hidden assumptions..."

### Consequence Triggers
- "what are the consequences of...", "implications of..."
- "second-order effects of...", "ripple effects..."
- "what could go wrong with..."

### Mental Model Triggers
- "help me understand...", "build a mental model..."
- "how should I think about...", "framework for..."

## Example Workflows

### Comprehensive Problem Solving
```
Use: mcp__cm__call_tool({ name: "deep_think_deep_think", args: {...} })
Args:
  problem: "Should we rewrite our monolith as microservices?"
  depth: "thorough"
  context: "50-person engineering team, 3-year old codebase, rapid growth"
```

### Challenge a Strategy
```
Use: mcp__cm__call_tool({ name: "deep_think_challenge_idea", args: {...} })
Args:
  idea: "We should move all our infrastructure to serverless"
  context: "Currently on Kubernetes, 1000 requests/second average"
  intensity: "aggressive"
```

### Evaluate Architecture Options
```
Use: mcp__cm__call_tool({ name: "deep_think_evaluate_options", args: {...} })
Args:
  question: "Which database should we use for our new service?"
  options: ["PostgreSQL", "MongoDB", "DynamoDB"]
  criteria: ["scalability", "query flexibility", "operational complexity", "cost"]
```

### Identify Hidden Assumptions
```
Use: mcp__cm__call_tool({ name: "deep_think_identify_assumptions", args: {...} })
Args:
  statement: "Our users will migrate to the new UI within 3 months"
  domain: "enterprise SaaS product"
```

### Explore Decision Consequences
```
Use: mcp__cm__call_tool({ name: "deep_think_explore_consequences", args: {...} })
Args:
  action: "Laying off 20% of engineering team"
  timeframes: ["immediate", "short_term", "long_term"]
  domains: ["team morale", "productivity", "product quality", "hiring"]
```

### Build Understanding Framework
```
Use: mcp__cm__call_tool({ name: "deep_think_build_mental_model", args: {...} })
Args:
  concept: "Technical debt"
  purpose: "Communicating with non-technical stakeholders"
```

## Thinking Depth Comparison

| Depth | Frameworks | Agents | Typical Time | Use For |
|-------|-----------|--------|--------------|---------|
| quick | 2 | 2 | 30-60s | Fast checks, simple problems |
| standard | 4 | 3 | 60-120s | Most decisions |
| thorough | 6 | 3 | 120-180s | Critical decisions, complex problems |

## Output Structure

### deep_think returns:
```json
{
  "success": true,
  "problem": "your problem",
  "synthesis": "Combined analysis...",
  "reasoning_threads": [
    {"framework": "First Principles", "agent": "Claude", "reasoning": "..."},
    {"framework": "Critical Analysis", "agent": "Gemini", "reasoning": "..."}
  ],
  "key_insights": ["Insight 1", "Insight 2"],
  "assumptions_identified": ["Assumption 1", "Assumption 2"],
  "potential_flaws": ["Flaw 1", "Flaw 2"],
  "conclusion": "Based on analysis...",
  "confidence": "high|medium|low",
  "methodology": {
    "frameworks_used": ["first_principles", "critical"],
    "agents_consulted": ["Claude", "Gemini"],
    "total_reasoning_threads": 4
  },
  "total_duration_ms": 85000
}
```

## Best Practices

1. **State the problem clearly** - Vague problems get vague reasoning
2. **Provide context** - Constraints and background improve relevance
3. **Use appropriate depth** - Don't overthink simple problems
4. **Challenge your conclusions** - Use `challenge_idea` on important decisions
5. **Identify assumptions early** - Risky assumptions can invalidate reasoning
6. **Consider consequences** - Second-order effects often matter most
7. **Build mental models** - Reusable frameworks compound understanding

## Comparison with Other Thinking Tools

| Feature | deep-think | gemini-think | council |
|---------|-----------|--------------|---------|
| Multi-framework reasoning | Yes (2-6) | No | No |
| Multi-agent synthesis | Yes | No | Yes |
| Assumption identification | Yes | No | No |
| Devil's advocate | Yes | No | Yes |
| Consequence mapping | Yes | No | No |
| Mental model building | Yes | No | No |
| Works with project files | No | Yes | No |
| Speed | 30s-3min | 5-30s | 30s-2min |

Use **deep-think** for abstract reasoning, **gemini-think** for code/project analysis, **council** for quick multi-perspective queries.
