---
name: deepwiki
description: "Use this skill when investigating open-source GitHub repositories, libraries, or frameworks. Activate when user asks about how a library works, its architecture, API patterns, or best practices. Triggered by questions like 'how does X library work', 'explain the architecture of Y', 'what's the pattern for Z in this framework'. Uses cm deepwiki tools to fetch AI-powered documentation insights."
---



# DeepWiki Research Skill (Code-Mode)

This skill provides AI-powered documentation understanding for any public GitHub repository. Use it to investigate how open-source libraries, frameworks, and tools work.

## When to Use This Skill

Activate this skill when the user:
- Asks how an open-source library or framework works
- Wants to understand the architecture of a GitHub project
- Needs API documentation or usage examples from a repo
- Asks questions like "how does X handle Y?" about a library
- Researches patterns or best practices from open-source projects
- Mentions a library/framework by name and asks about internals
- Wants to learn about a tool's implementation details

## Recognizing Library/Repo References

Users may reference repos in different ways:
- **Explicit**: "vercel/swr", "facebook/react"
- **By name**: "SWR library", "React framework", "Express.js"
- **Implicit**: "how does Next.js routing work?" (implies vercel/next.js)

When the repo isn't explicitly stated, infer it from context:
- "SWR" → vercel/swr
- "React" → facebook/react
- "Express" → expressjs/express
- "Next.js" → vercel/next.js
- "Vue" → vuejs/core
- "Drizzle ORM" → drizzle-team/drizzle-orm

## cm Code-Mode Tools

### Get Documentation Structure
```
Tool: mcp__cm__call_tool({ name: "deepwiki_read_wiki_structure", args: {...} })
Args:
  - repo_name: string (required) - GitHub repo in "owner/repo" format
```
Returns the table of contents / available documentation sections.

### Get Full Documentation
```
Tool: mcp__cm__call_tool({ name: "deepwiki_read_wiki_contents", args: {...} })
Args:
  - repo_name: string (required) - GitHub repo in "owner/repo" format
```
Returns comprehensive documentation content.

### Ask a Question
```
Tool: mcp__cm__call_tool({ name: "deepwiki_ask_question", args: {...} })
Args:
  - repo_name: string (required) - GitHub repo in "owner/repo" format
  - question: string (required) - The question to ask about the repo
```
Returns an AI-powered answer based on deep understanding of the codebase.

## Workflow

### Quick Answer (Most Common)
For direct questions about a library:
1. Use `ask_question` with the user's question
2. Present the answer with relevant code examples

### Deep Research
For comprehensive understanding:
1. Call `read_wiki_structure` to see available documentation
2. Call `read_wiki_contents` for full context
3. Call `ask_question` for specific follow-up questions
4. Synthesize findings into a clear explanation

### Architecture Investigation
For understanding project structure:
1. Use `ask_question` with architecture-focused query
2. Present the high-level architecture
3. Offer to dive deeper into specific components

## Example Prompts That Trigger This Skill

- "How does caching work in SWR?"
- "Explain the middleware system in Express"
- "What's the architecture of the React repository?"
- "How does Drizzle handle migrations?"
- "What patterns does Vue use for reactivity?"
- "How does Next.js implement server components?"

## Best Practices

1. **Start with ask_question** - It's the most direct way to get answers
2. **Infer repo names** - Convert library names to owner/repo format
3. **Be specific** - Ask targeted questions for better answers
4. **Cite sources** - The answers come from DeepWiki analysis of the actual codebase
5. **Offer follow-ups** - Suggest related questions the user might want to explore
