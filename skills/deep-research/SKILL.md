---
name: deep-research
description: Comprehensive multi-source research with iterative exploration. Expands topics into multiple search angles, runs parallel searches, synthesizes findings with multi-agent analysis, identifies knowledge gaps, and produces structured research reports.
---

# Deep Research Skill

Conduct comprehensive, multi-angle research that goes far beyond simple web searches. This skill orchestrates:

1. **Query Expansion**: Breaks your topic into multiple search angles
2. **Parallel Search**: Runs concurrent web searches across all angles
3. **Multi-Agent Synthesis**: Combines findings using Claude + Gemini
4. **Gap Analysis**: Identifies missing information and conducts follow-up
5. **Structured Reports**: Produces organized research output

## When to Use Deep Research

**USE DEEP RESEARCH FOR:**
- Comprehensive topic exploration requiring multiple perspectives
- Decision-making research (technology choices, architecture decisions)
- Competitive analysis or comparison research
- Understanding complex topics from multiple angles
- Research that needs to identify knowledge gaps
- Producing structured research reports

**USE SIMPLER TOOLS (gemini-research) FOR:**
- Quick factual lookups
- Single-question research
- News updates
- Simple web searches

## cm Code-Mode Tools

### Deep Research (Main Function)
```
Tool: mcp__cm__call_tool({ name: "deep_research_deep_research", args: {...} })
Args:
  - topic: string (required) - The topic to research comprehensively
  - depth: string (optional) - "quick" (3 angles), "standard" (5), "thorough" (8)
  - focus: string (optional) - Specific aspect to emphasize
  - include_gaps: boolean (optional) - Identify and fill knowledge gaps (default: true)
  - timeout_seconds: number (optional) - Max time for research (default: 300)
```
**Returns:**
- `summary`: Executive summary of findings
- `sections`: Array of researched sections with content
- `key_findings`: Bullet-pointed key discoveries
- `knowledge_gaps`: Areas needing more research
- `recommendations`: Actionable next steps
- `methodology`: Research stats (queries, sources, agents)

### Quick Research
```
Tool: mcp__cm__call_tool({ name: "deep_research_quick_research", args: {...} })
Args:
  - topic: string (required) - Topic to research
  - focus: string (optional) - Focus area
```
Faster research with 3 parallel searches. Returns summary and key points.

### Explore Subtopic
```
Tool: mcp__cm__call_tool({ name: "deep_research_explore_subtopic", args: {...} })
Args:
  - main_topic: string (required) - Main research topic for context
  - subtopic: string (required) - Specific subtopic to explore
  - context: string (optional) - Context from previous research
```
Deep dive into a specific aspect after initial research.

### Compare Topics
```
Tool: mcp__cm__call_tool({ name: "deep_research_compare_topics", args: {...} })
Args:
  - items: array (required) - 2-4 items to compare (strings)
  - criteria: array (optional) - Comparison criteria
  - context: string (optional) - Context for comparison
```
Side-by-side comparison with winner analysis and recommendations.

### Research Timeline
```
Tool: mcp__cm__call_tool({ name: "deep_research_research_timeline", args: {...} })
Args:
  - topic: string (required) - Topic to trace historically
  - time_range: string (optional) - e.g., "5 years", "decade" (default: "past decade")
```
Explore how a topic has evolved over time with trends and future outlook.

### Gather Expert Opinions
```
Tool: mcp__cm__call_tool({ name: "deep_research_gather_expert_opinions", args: {...} })
Args:
  - topic: string (required) - Topic to find expert opinions on
  - perspective: string (optional) - "academic", "industry", "policy", "all"
```
Collect and synthesize expert perspectives, identifying consensus and disagreements.

### Generate Report
```
Tool: mcp__cm__call_tool({ name: "deep_research_generate_report", args: {...} })
Args:
  - research: object (required) - Results from deep_research
  - format: string (optional) - "markdown", "outline", "executive_summary"
  - include_methodology: boolean (optional) - Include research methodology
```
Format research results into a structured document.

## Trigger Patterns

**ALWAYS use deep research when user says:**

### Comprehensive Research Triggers
- "deep dive into...", "comprehensive research on..."
- "thoroughly research...", "exhaustive research..."
- "research from all angles...", "multi-perspective analysis..."
- "full investigation of...", "detailed research..."

### Comparison Triggers
- "compare X vs Y vs Z comprehensively"
- "which is better: ... (with full analysis)"
- "help me decide between..."
- "evaluate all options for..."

### Timeline/History Triggers
- "how has X evolved..."
- "history and future of..."
- "timeline of developments in..."

### Expert Opinion Triggers
- "what do experts say about..."
- "expert consensus on..."
- "scholarly view of..."

## Example Workflows

### Comprehensive Topic Research
```
Use: mcp__cm__call_tool({ name: "deep_research_deep_research", args: {...} })
Args:
  topic: "microservices vs monolithic architecture"
  depth: "thorough"
  focus: "for a mid-sized startup"
```

### Quick Overview Then Deep Dive
```
# First, quick overview
Use: mcp__cm__call_tool({ name: "deep_research_quick_research", args: {...} })
Args:
  topic: "Kubernetes deployment strategies"

# Then, deep dive on interesting aspect
Use: mcp__cm__call_tool({ name: "deep_research_explore_subtopic", args: {...} })
Args:
  main_topic: "Kubernetes deployment strategies"
  subtopic: "blue-green deployments"
```

### Technology Comparison
```
Use: mcp__cm__call_tool({ name: "deep_research_compare_topics", args: {...} })
Args:
  items: ["PostgreSQL", "MongoDB", "DynamoDB"]
  criteria: ["scalability", "cost", "developer experience", "query flexibility"]
  context: "Building a SaaS product with complex queries"
```

### Research Evolution of a Topic
```
Use: mcp__cm__call_tool({ name: "deep_research_research_timeline", args: {...} })
Args:
  topic: "JavaScript frameworks"
  time_range: "last 10 years"
```

### Get Expert Perspectives
```
Use: mcp__cm__call_tool({ name: "deep_research_gather_expert_opinions", args: {...} })
Args:
  topic: "AI safety and alignment"
  perspective: "academic"
```

### Full Research to Report Pipeline
```
# Step 1: Conduct deep research
result = mcp__cm__call_tool({ name: "deep_research_deep_research", args: {...} })({
  topic: "serverless architecture best practices",
  depth: "thorough"
})

# Step 2: Generate formatted report
Use: mcp__cm__call_tool({ name: "deep_research_generate_report", args: {...} })
Args:
  research: result
  format: "markdown"
  include_methodology: true
```

## Research Depth Comparison

| Depth | Search Angles | Agents Used | Gap Follow-up | Typical Time |
|-------|---------------|-------------|---------------|--------------|
| quick | 3 | 2 | No | 30-60s |
| standard | 5 | 2 | Yes (top 2) | 60-120s |
| thorough | 8 | 2 | Yes (top 2) | 120-180s |

## Output Structure

### deep_research returns:
```json
{
  "success": true,
  "topic": "your topic",
  "summary": "Executive summary...",
  "sections": [
    {"title": "Overview", "content": "..."},
    {"title": "Latest Developments", "content": "..."},
    ...
  ],
  "key_findings": ["Finding 1", "Finding 2", ...],
  "knowledge_gaps": ["Gap 1", "Gap 2", ...],
  "recommendations": ["Rec 1", "Rec 2", ...],
  "methodology": {
    "queries_executed": 7,
    "sources_analyzed": 6,
    "agents_consulted": ["Claude", "Gemini"]
  },
  "total_duration_ms": 95000
}
```

## Best Practices

1. **Start with depth: "standard"** - Increase to "thorough" only if needed
2. **Use focus parameter** - Narrow research to relevant aspects
3. **Chain tools** - Use quick_research first, then explore_subtopic for interesting areas
4. **Leverage comparisons** - Great for decision-making with criteria
5. **Review knowledge_gaps** - These suggest areas for further research
6. **Generate reports** - Transform raw research into shareable documents

## Comparison with Other Research Tools

| Feature | deep-research | gemini-research | council |
|---------|--------------|-----------------|---------|
| Multi-angle queries | Yes (3-8) | No (1) | No |
| Multi-agent synthesis | Yes | No | Yes |
| Gap identification | Yes | No | No |
| Structured reports | Yes | No | No |
| Topic comparison | Yes | Limited | No |
| Timeline analysis | Yes | No | No |
| Expert opinions | Yes | Limited | No |
| Speed | 30s-3min | 5-15s | 30s-2min |
