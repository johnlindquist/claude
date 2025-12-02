---
name: article
description: Generate high-quality technical articles using Claude Opus with automatic code verification and research-backed corrections. Creates declarative, technically precise content following egghead's style guide.
---

# Article Skill - Technical Article Generation with Verification

Generate technical articles using Claude Opus with extended thinking. **Automatically verifies all code snippets** and uses Gemini research to correct any issues found.

## CRITICAL: Always Save Articles

**ALWAYS save articles to `~/dev/egghead-articles/` as markdown files.**

When generating or revising articles, you MUST:
1. Generate a slug from the title (e.g., "WezTerm Power Features" → `wezterm-power-features.md`)
2. Pass `output_path: ~/dev/egghead-articles/{slug}.md` to the tool
3. Confirm the file was saved in your response
4. Commit the file to the repository

Example:
```
output_path: ~/dev/egghead-articles/wezterm-programmable-tools-ai-agents.md
```

**Never just display the article in chat without saving it to a file.**

## Key Features

- **Claude Opus** for high-quality article generation
- **Automatic code verification** (TypeScript, JavaScript, Bash, JSON)
- **Gemini-powered research** for fixing errors and errata
- **Auto-correction** applies fixes and re-verifies
- **Three article styles** optimized for different content types
- **Auto-save** to ~/dev/egghead-articles/

## When to Use This Skill

**USE ARTICLE FOR:**
- **Technical blog posts** - Create in-depth articles on developer tools and technologies
- **Thought leadership** - Establish paradigm parallels and mental model shifts
- **Platform documentation** - Deep dives into features and capabilities
- **Developer experience content** - Quality-of-life tips and workflow improvements
- **Verified technical content** - Articles with correct, working code examples

**TRIGGER PHRASES:**
- "write an article about", "create an article on"
- "generate a blog post", "draft a technical post"
- "write about [topic] in egghead style"
- "create content about", "write a piece on"
- "article on [topic]"

## Verification Pipeline

When `verify: true` (default), the tool:

1. **Extracts** all code blocks from the generated article
2. **Validates** syntax for each language:
   - TypeScript/JavaScript: Bun transpiler syntax check
   - Bash/Shell: Command existence verification
   - JSON: Parse validation
3. **Researches** any issues found using Gemini
4. **Corrects** the article with Claude Opus
5. **Re-verifies** to ensure fixes are correct

## Available Styles

| Style | Description | Best For |
|-------|-------------|----------|
| **ai-sdk** | Technical comparison. Paradigm parallels, mental model shifts, minimal code | Comparing technologies, explaining new tools |
| **qol** | Personal discovery. Familiar patterns, relatable examples, meta-patterns | Productivity tips, workflow improvements, DX |
| **platform** | Deep technical dive. Layered structure, configuration examples, comprehensive | Platform docs, feature deep-dives |

## cm Code-Mode Tools

### Generate Article (with Verification)
```
Tool: mcp__cm__call_tool({ name: "article_generate", args: {...} })
Args:
  - topic: string (required) - The main topic or prompt for the article
  - title: string (optional) - Override the title (Claude generates if not provided)
  - style: string (optional) - Article style: "ai-sdk" | "qol" | "platform" (default: ai-sdk)
  - research_context: string (optional) - Pre-gathered research or context to include
  - target_length: string (optional) - "short" (~800) | "medium" (~1500) | "long" (~2500) (default: medium)
  - verify: boolean (optional) - Whether to verify code snippets (default: true)
  - auto_correct: boolean (optional) - Whether to auto-correct issues (default: true)
  - output_path: string (optional) - File path to save the article
  - timeout_seconds: number (optional) - Timeout in seconds (default: 600)
```
Generate a complete technical article with automatic verification and correction.

### Verify Article
```
Tool: mcp__cm__call_tool({ name: "article_verify", args: {...} })
Args:
  - article: string (required) - The article content to verify
  - research: boolean (optional) - Whether to research issues found (default: true)
  - timeout_seconds: number (optional) - Timeout for research (default: 120)
```
Verify code snippets in an existing article. Returns issues found with research-backed suggestions.

### Revise Article (with Verification)
```
Tool: mcp__cm__call_tool({ name: "article_revise", args: {...} })
Args:
  - article: string (required) - The existing article content to revise
  - feedback: string (required) - Specific feedback or instructions for revision
  - verify: boolean (optional) - Whether to verify code snippets after revision (default: true)
  - output_path: string (optional) - File path to save the revised article
  - timeout_seconds: number (optional) - Timeout in seconds (default: 300)
```
Revise an existing article based on specific feedback, then verify and correct.

### List Styles
```
Tool: mcp__cm__call_tool({ name: "article_list_styles", args: {...} })
Args: none
```
Get information about available article styles and their descriptions.

### Get Style Guide
```
Tool: mcp__cm__call_tool({ name: "article_get_style_guide", args: {...} })
Args: none
```
Retrieve the full style guide used for article generation.

## Example Workflows

### Generate Verified Technical Article
```
Use: mcp__cm__call_tool({ name: "article_generate", args: {...} })
Args:
  topic: "Building CLI tools with Bun and TypeScript"
  style: "platform"
  target_length: "long"
  verify: true
  auto_correct: true
  output_path: ~/dev/egghead-articles/building-cli-tools-bun-typescript.md
```
Generates article, verifies all code, researches issues, applies corrections, **saves to file**.

### Generate Without Verification (Faster)
```
Use: mcp__cm__call_tool({ name: "article_generate", args: {...} })
Args:
  topic: "Why developer experience matters"
  style: "qol"
  verify: false
  output_path: ~/dev/egghead-articles/why-developer-experience-matters.md
```
Skips verification for non-code-heavy articles, **still saves to file**.

### Verify Existing Article
```
Use: mcp__cm__call_tool({ name: "article_verify", args: {...} })
Args:
  article: "[paste article content]"
  research: true
```
Returns verification results with research findings for each issue.

### Generate with Pre-Research
```
Use: mcp__cm__call_tool({ name: "article_generate", args: {...} })
Args:
  topic: "Claude Code hooks and automation"
  style: "platform"
  research_context: "[paste documentation, notes, or previous research]"
```
Uses provided context to improve accuracy before verification.

## Verification Response Format

```json
{
  "success": true,
  "snippets_found": 5,
  "issues": [
    {
      "snippet": {
        "language": "typescript",
        "code": "...",
        "lineNumber": 42
      },
      "issue": "Syntax error: Unexpected token",
      "severity": "error",
      "research": "This API was changed in v2.0. The correct syntax is..."
    }
  ],
  "research_performed": true,
  "duration_ms": 15000
}
```

## Article Result Format

```json
{
  "success": true,
  "article": "# Article Title\n\n...",
  "title": "Article Title",
  "word_count": 1523,
  "duration_ms": 45000,
  "saved_to": "/path/to/article.md",
  "verification": {
    "snippets_found": 5,
    "issues": [],
    "research_performed": true
  }
}
```

## Style Guide Summary

**Tone:** Declarative, technically precise, persuasive without hype

**Structure:**
- Short, punchy paragraphs
- Horizontal rules (---) for major conceptual shifts
- Strong opening hooks
- Build arguments through demonstration

**Language:**
- No em-dashes (use periods, commas, parentheses)
- Italics for *emphasis*, **bold** for critical terms
- Active voice, present tense
- Concise, direct sentences

## Best Practices

1. **Let verification run** - The extra time ensures code accuracy
2. **Provide research_context** - Pre-gathered research improves accuracy
3. **Match style to content** - Choose the style that fits your topic
4. **Review verification results** - Check what was corrected
5. **Iterate with revise** - Use the revise tool to refine drafts

## What Gets Verified

| Language | Verification Method |
|----------|---------------------|
| TypeScript/JavaScript | Bun transpiler syntax check |
| Bash/Shell | Command existence (`which`) |
| JSON/JSONC | JSON.parse validation |
| Other | Skipped (future: extensible) |

## Limitations

- Verification checks syntax, not runtime behavior
- Shell command verification depends on local PATH
- Very long articles may hit timeout limits
