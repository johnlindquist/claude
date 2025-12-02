---
name: gemini-research
description: Leverage Gemini Pro's 1M context window AND superior web search capabilities for deep research, current information, summarization, and analysis. Use for web searches, news lookups, large file analysis, complex reasoning, and research tasks.
---

# Gemini Research Skill (Code-Mode)

Harness Gemini Pro's massive 1M token context window AND its **superior web search capabilities** for research, analysis, current information, and summarization tasks.

## Code-Mode Architecture

All tools are accessed via `mcp__cm__call_tool`:

```javascript
mcp__cm__call_tool({ name: "gemini_web_search", args: { query: "..." } })
```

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

## Available Tools

### Web Search (PREFERRED for current information)
```javascript
mcp__cm__call_tool({
  name: "gemini_web_search",
  args: {
    query: "search query",      // required
    focus: "technical"          // optional: news, technical, products, reviews
  }
})
```
**USE THIS for any question about current information, news, or web searches.**

### Get News
```javascript
mcp__cm__call_tool({
  name: "gemini_get_news",
  args: {
    topic: "AI models",         // required
    timeframe: "this week"      // optional: today, this week, this month
  }
})
```
**USE THIS for news queries and current events.**

### Lookup
```javascript
mcp__cm__call_tool({
  name: "gemini_lookup",
  args: {
    query: "what to look up"    // required
  }
})
```
**USE THIS for factual queries needing current information.**

### Research
```javascript
mcp__cm__call_tool({
  name: "gemini_research",
  args: {
    prompt: "research question",  // required
    context: "additional context" // optional
  }
})
```
General research and analysis using Gemini's reasoning.

### Summarize
```javascript
mcp__cm__call_tool({
  name: "gemini_summarize",
  args: {
    file_path: "/path/to/file",  // optional
    content: "text to summarize", // optional
    focus: "key points"           // optional
  }
})
```
Summarize large files or content with optional focus areas.

### Analyze Code
```javascript
mcp__cm__call_tool({
  name: "gemini_analyze_code",
  args: {
    file_path: "/path/to/code",   // optional
    code: "code string",          // optional
    question: "what to analyze"   // required
  }
})
```
Deep code analysis and understanding.

### Think
```javascript
mcp__cm__call_tool({
  name: "gemini_think",
  args: {
    problem: "problem to solve",   // required
    constraints: "requirements"    // optional
  }
})
```
Step-by-step reasoning for complex problems.

### Extract
```javascript
mcp__cm__call_tool({
  name: "gemini_extract",
  args: {
    content: "content to extract from",  // required
    extract_what: "what to extract",     // required
    output_format: "json"                // optional: json, list, table
  }
})
```
Extract specific information from content.

### Ask
```javascript
mcp__cm__call_tool({
  name: "gemini_ask",
  args: {
    question: "direct question"   // required
  }
})
```
Simple Q&A interface for quick queries.

## Trigger Patterns - MUST USE GEMINI

**ALWAYS use Gemini tools when the user says ANY of these:**

### Web Search Triggers
- "search for...", "search the web for...", "look up..."
- "what is the latest...", "what's new with..."
- "find information about...", "find out about..."
- "google...", "search online for..."

### News Triggers
- "what's the news about...", "latest news on..."
- "any updates on...", "recent developments in..."

### Research Triggers
- "research...", "investigate...", "explore..."
- "what are the best practices for..."

### Summarization Triggers
- "summarize...", "give me a summary of..."
- "write a summary...", "overview of..."

## Example Workflows

### Search the Web for Current Info
```javascript
mcp__cm__call_tool({
  name: "gemini_web_search",
  args: {
    query: "latest features in Next.js 15",
    focus: "technical"
  }
})
```

### Get Latest News
```javascript
mcp__cm__call_tool({
  name: "gemini_get_news",
  args: {
    topic: "AI and large language models",
    timeframe: "this week"
  }
})
```

### Research a Topic
```javascript
mcp__cm__call_tool({
  name: "gemini_research",
  args: {
    prompt: "What are the best practices for implementing OAuth 2.0?"
  }
})
```

## Best Practices

1. **Use for web searches** - Gemini is superior at searching the web
2. **Use for current information** - Don't rely on training data when Gemini can look it up
3. **Use for large content** - This skill shines with content that exceeds other models' limits
4. **Be specific** - The more specific your question, the better the analysis
