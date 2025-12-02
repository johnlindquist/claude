---
name: brainstorm
description: Multi-agent creative ideation tool. Generate, refine, and synthesize ideas using SCAMPER, Six Thinking Hats, Mind Mapping, and other brainstorming methodologies across Claude, Codex, and Gemini.
---

# Brainstorm Skill - Multi-Agent Creative Ideation

Generate, refine, and synthesize ideas using multiple AI agents with various brainstorming methodologies.

## When to Use This Skill

**USE BRAINSTORM FOR:**
- **Idea generation** - Generate many ideas quickly from multiple perspectives
- **Creative problem solving** - Apply structured creativity techniques
- **Feature brainstorming** - Explore possibilities for new features
- **Architecture exploration** - Generate design alternatives
- **Strategy development** - Explore strategic options
- **Breaking through blocks** - Get unstuck with fresh perspectives

**TRIGGER PHRASES:**
- "brainstorm ideas for", "generate ideas", "let's brainstorm"
- "creative ideas for", "what are some ideas"
- "help me think of", "explore possibilities"
- "SCAMPER this", "six hats analysis"
- "divergent thinking", "mind map this"

## Available Brainstorming Modes

| Mode | Description | Best For |
|------|-------------|----------|
| **rapid** | High-volume idea generation, quantity over quality | Quick exploration, getting unstuck |
| **scamper** | Substitute, Combine, Adapt, Modify, Put to other uses, Eliminate, Reverse | Product innovation, feature ideas |
| **six_hats** | Facts, emotions, critical, optimistic, creative, process perspectives | Balanced decision-making |
| **mind_map** | Divergent expansion into themes, sub-topics, connections | Understanding problem space |
| **first_principles** | Deconstruct to fundamentals, rebuild from scratch | Breakthrough innovation |
| **contrarian** | Challenge conventional wisdom, explore opposites | Disruptive thinking |

## Constraint Presets

| Preset | Effect |
|--------|--------|
| **minimal** | Simplest possible approach, no over-engineering |
| **time_pressure** | Must be achievable in under 1 hour |
| **resource_limited** | Minimal budget, no new dependencies |
| **user_first** | Optimize entirely for end-user experience |
| **contrarian** | Avoid the obvious solution |
| **moonshot** | Ignore all practical limitations |
| **backwards** | Start from desired end state, work backwards |

## cm Code-Mode Tools

### Quick Brainstorm (Recommended)
```
Tool: mcp__cm__call_tool({ name: "brainstorm_quick", args: {...} })
Args:
  - topic: string (required) - What to brainstorm about
  - mode: string (optional) - Brainstorming mode (default: "rapid")
  - constraints: string (optional) - Constraint preset or custom constraint
  - auto_synthesize: boolean (optional) - Auto-combine ideas (default: true)
```
One-shot brainstorm: generates ideas from all agents, then synthesizes.

### Generate Ideas
```
Tool: mcp__cm__call_tool({ name: "brainstorm_generate", args: {...} })
Args:
  - topic: string (required) - What to brainstorm about
  - mode: string (optional) - scamper, six_hats, mind_map, first_principles, contrarian, rapid
  - constraints: string (optional) - Constraint preset or custom string
  - agents: array (optional) - Which agents to use ["claude", "codex", "gemini"]
  - timeout_seconds: number (optional) - Timeout per agent (default: 90)
```
Generate raw ideas without synthesis. Good when you want to review before combining.

### Synthesize Ideas
```
Tool: mcp__cm__call_tool({ name: "brainstorm_synthesize", args: {...} })
Args:
  - ideas: array (required) - Ideas to synthesize (from generate() or custom list)
  - topic: string (required) - Original topic for context
  - synthesis_type: string (optional) - "combine" | "rank" | "categorize" | "refine"
  - timeout_seconds: number (optional) - Timeout (default: 120)
```
Combine, rank, categorize, or refine a set of ideas.

### Expand Idea
```
Tool: mcp__cm__call_tool({ name: "brainstorm_expand", args: {...} })
Args:
  - idea: string (required) - The idea to expand
  - topic: string (required) - Original topic for context
  - expansion_type: string (optional) - "detail" | "implementation" | "variations" | "critique"
  - timeout_seconds: number (optional) - Timeout (default: 90)
```
Deep-dive into a specific idea.

### Cross-Pollinate
```
Tool: mcp__cm__call_tool({ name: "brainstorm_cross_pollinate", args: {...} })
Args:
  - topic: string (required) - What to brainstorm about
  - rounds: number (optional) - Number of build-on rounds (default: 2)
  - timeout_seconds: number (optional) - Timeout per query (default: 90)
```
Agents build on each other's ideas iteratively. Creates idea evolution chains.

### List Modes
```
Tool: mcp__cm__call_tool({ name: "brainstorm_list_modes", args: {...} })
Args: none
```
Get all available brainstorming modes and constraint presets.

---

## Example Workflows

### Quick Feature Brainstorm
```
Use: mcp__cm__call_tool({ name: "brainstorm_quick", args: {...} })
Args:
  topic: "New features for our CLI tool"
  mode: "rapid"
```

### SCAMPER Product Innovation
```
Use: mcp__cm__call_tool({ name: "brainstorm_quick", args: {...} })
Args:
  topic: "Improve our user onboarding flow"
  mode: "scamper"
  constraints: "user_first"
```

### Six Hats Decision Analysis
```
Use: mcp__cm__call_tool({ name: "brainstorm_generate", args: {...} })
Args:
  topic: "Should we migrate from REST to GraphQL?"
  mode: "six_hats"
```
Each agent provides different perspective (facts, emotions, critical, optimistic, creative, process).

### First Principles Architecture
```
Use: mcp__cm__call_tool({ name: "brainstorm_quick", args: {...} })
Args:
  topic: "Design a new authentication system"
  mode: "first_principles"
  constraints: "minimal"
```

### Constrained Creativity
```
Use: mcp__cm__call_tool({ name: "brainstorm_generate", args: {...} })
Args:
  topic: "Improve app performance"
  mode: "rapid"
  constraints: "Must be achievable in 2 hours with no new dependencies"
```

### Deep Dive on Promising Idea
```
Use: mcp__cm__call_tool({ name: "brainstorm_expand", args: {...} })
Args:
  idea: "Use WebSockets for real-time updates"
  topic: "Improve app responsiveness"
  expansion_type: "implementation"
```

### Iterative Cross-Pollination
```
Use: mcp__cm__call_tool({ name: "brainstorm_cross_pollinate", args: {...} })
Args:
  topic: "New monetization strategies"
  rounds: 3
```
Agents build on each other's ideas over 3 rounds.

### Rank and Prioritize Ideas
```
Use: mcp__cm__call_tool({ name: "brainstorm_synthesize", args: {...} })
Args:
  ideas: ["idea1", "idea2", "idea3", ...]
  topic: "Feature priorities"
  synthesis_type: "rank"
```

---

## Output Formats

### Ideas Array
Each idea has:
- `id` - Unique identifier (idea-1, idea-2, ...)
- `agent` - Which AI generated it (Claude, Codex, Gemini)
- `content` - The idea text
- `category` - Optional category (when synthesized)
- `score` - Optional score (when ranked)

### Synthesis Types

| Type | Output |
|------|--------|
| **combine** | Merged recommendations with themes identified |
| **rank** | Scored and ordered ideas with rationale |
| **categorize** | Ideas grouped by logical categories |
| **refine** | Polished, deduplicated, actionable versions |

---

## Best Practices

1. **Start broad, then narrow** - Use `rapid` mode first, then `synthesize` to focus
2. **Apply constraints** - Constraints spark creativity; don't skip them
3. **Use appropriate modes** - SCAMPER for products, Six Hats for decisions, First Principles for breakthroughs
4. **Expand promising ideas** - Don't stop at generation; use `expand` to develop winners
5. **Cross-pollinate for evolution** - Let agents build on each other for emergent ideas
6. **Iterate** - Run multiple brainstorms with different modes/constraints

## Limitations

- Each brainstorm runs 3 agents in parallel (15-60 seconds typically)
- Token costs apply for each agent
- Very broad topics may produce unfocused results - be specific
- Synthesis quality depends on idea quality - garbage in, garbage out
