---
name: gemini-research
description: Leverage Gemini Pro's 1M context window AND superior web search capabilities for deep research, current information, summarization, and analysis. Use for web searches, news lookups, large file analysis, complex reasoning, and research tasks.
---

@~/.claude/lootbox-debug.md

# Gemini Research Skill (Code-Mode)

Harness Gemini Pro's massive 1M token context window AND its **superior web search capabilities** for research, analysis, current information, and summarization tasks.

## CRITICAL: When to Use Gemini vs Other Tools

**USE GEMINI FOR:**
- **Web searches** - Gemini excels at searching the web for current information
- **News and current events** - Gemini has access to up-to-date information
- **Research questions** - "What are the best practices for X?"
- **Looking up information** - "What is the latest version of Y?"
- **Large file analysis** - Files >50k tokens benefit from Gemini's 1M context
- **Complex reasoning** - Step-by-step thinking through problems
- **Comparing options** - Evaluating trade-offs between approaches

**DO NOT USE YOUR OWN KNOWLEDGE** when the user asks about:
- Current news, events, or releases
- Latest versions, updates, or changes
- Current best practices or recommendations
- Anything that might have changed since your training

## Key Advantages

1. **Superior Web Search**: Gemini Pro can search the web and return current, accurate information with sources
2. **1 Million Token Context**: Ideal for analyzing entire codebases or long documents
3. **Up-to-date Knowledge**: Access to current information beyond training cutoffs
4. **Deep Reasoning**: Excellent at step-by-step problem solving

## Lootbox Code-Mode Tools

### Web Search (PREFERRED for current information)
```
Tool: mcp__lootbox__gemini__web_search
Args:
  - query: string (required) - Search query or question
  - focus: string (optional) - Focus area (news, technical, products, reviews)
```
**USE THIS for any question about current information, news, or web searches.**

### Get News
```
Tool: mcp__lootbox__gemini__get_news
Args:
  - topic: string (required) - Topic to get news about
  - timeframe: string (optional) - e.g., "today", "this week", "this month"
```
**USE THIS for news queries and current events.**

### Lookup
```
Tool: mcp__lootbox__gemini__lookup
Args:
  - query: string (required) - What to look up
```
**USE THIS for factual queries needing current information.**

### Research
```
Tool: mcp__lootbox__gemini__research
Args:
  - prompt: string (required) - Research question or analysis request
  - context: string (optional) - Additional context to include
```
General research and analysis using Gemini's reasoning.

### Summarize
```
Tool: mcp__lootbox__gemini__summarize
Args:
  - file_path: string (optional) - Path to file to summarize
  - content: string (optional) - Direct content to summarize
  - focus: string (optional) - Focus area for the summary
```
Summarize large files or content with optional focus areas.

### Analyze Code
```
Tool: mcp__lootbox__gemini__analyze_code
Args:
  - file_path: string (optional) - Path to code file
  - code: string (optional) - Direct code to analyze
  - question: string (required) - Question about the code
```
Deep code analysis and understanding.

### Compare
```
Tool: mcp__lootbox__gemini__compare
Args:
  - items: array (required) - Array of {label, content} objects
  - comparison_prompt: string (required) - What to compare
```
Compare multiple documents, implementations, or approaches.

### Think
```
Tool: mcp__lootbox__gemini__think
Args:
  - problem: string (required) - Problem to reason through
  - constraints: string (optional) - Constraints or requirements
```
Step-by-step reasoning for complex problems.

### Extract
```
Tool: mcp__lootbox__gemini__extract
Args:
  - content: string (required) - Content to extract from
  - extract_what: string (required) - What to extract
  - output_format: string (optional) - Output format (json, list, table)
```
Extract specific information from content.

### Ask
```
Tool: mcp__lootbox__gemini__ask
Args:
  - question: string (required) - Direct question to ask
```
Simple Q&A interface for quick queries.

## Trigger Patterns - MUST USE GEMINI

**ALWAYS use Gemini tools when the user says ANY of these:**

### Web Search Triggers
- "search for...", "search the web for...", "look up..."
- "what is the latest...", "what's new with..."
- "find information about...", "find out about..."
- "what's happening with...", "current status of..."
- "google...", "search online for..."

### News Triggers
- "what's the news about...", "latest news on..."
- "any updates on...", "recent developments in..."
- "what happened with...", "news about..."

### Research Triggers
- "research...", "investigate...", "explore..."
- "what are the best practices for..."
- "how should I approach..."
- "what's the recommended way to..."

### Analysis Triggers
- "analyze...", "examine...", "evaluate..."
- "what are the pros and cons of..."
- "compare...", "which is better..."

### Reasoning Triggers
- "think through...", "reason about..."
- "help me understand...", "explain..."
- "how would you solve...", "design..."

### Summarization Triggers
- "summarize...", "give me a summary of..."
- "what's the gist of...", "tl;dr..."
- "condense...", "overview of..."

## Example Prompts That MUST Trigger This Skill

**Web Search (use web_search or get_news):**
- "Search for the latest Next.js features"
- "What's the current version of React?"
- "Look up TypeScript 5.0 new features"
- "Find information about Bun runtime"
- "What's the news about AI models?"

**Research (use research):**
- "Research best caching strategies for APIs"
- "What are the best practices for authentication?"
- "How should I structure a monorepo?"

**Analysis (use think or research):**
- "Analyze the pros and cons of microservices"
- "Think through API design patterns"
- "Compare REST vs GraphQL"

**Summarization (use summarize):**
- "Summarize this 5000-line file"
- "Give me an overview of this codebase"

## Common Workflows

### Search the Web for Current Info
```
Use: mcp__lootbox__gemini__web_search
Args:
  query: "latest features in Next.js 15"
  focus: "technical"
```

### Get Latest News
```
Use: mcp__lootbox__gemini__get_news
Args:
  topic: "AI and large language models"
  timeframe: "this week"
```

### Research a Topic
```
Use: mcp__lootbox__gemini__research
Args:
  prompt: "What are the best practices for implementing OAuth 2.0 in a microservices architecture?"
```

### Summarize a Large File
```
Use: mcp__lootbox__gemini__summarize
Args:
  file_path: "/path/to/large-document.md"
  focus: "key architectural decisions"
```

### Think Through a Problem
```
Use: mcp__lootbox__gemini__think
Args:
  problem: "Design a rate limiting system that handles 10M requests per second"
  constraints: "Must be distributed, fault-tolerant, and have sub-millisecond latency"
```

## Best Practices

1. **Use for web searches** - Gemini is superior at searching the web
2. **Use for current information** - Don't rely on your training data when Gemini can look it up
3. **Use for large content** - This skill shines with content that exceeds other models' limits
4. **Be specific** - The more specific your question, the better the analysis
5. **Leverage comparison** - Great for evaluating trade-offs between approaches
6. **Use think for planning** - Step-by-step reasoning helps with complex decisions
