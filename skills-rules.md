# Skills Quick Reference

Invoke with `Skill("name")`. Skills provide context for using cm tools.

---

## 🚨🚨🚨 ABSOLUTE RULE: NEVER USE TodoWrite 🚨🚨🚨

**TodoWrite is FORBIDDEN. Use beads instead for ALL task tracking.**

```javascript
// ❌ FORBIDDEN - NEVER DO THIS
TodoWrite([{ content: "Build feature X", status: "pending" }])

// ✅ REQUIRED - ALWAYS DO THIS INSTEAD
mcp__cm__call_tool({ name: "beads_add", args: { title: "Build feature X", type: "feature" } })
```

**BEFORE writing ANY code for a new task:**
```javascript
mcp__cm__call_tool({ name: "beads_add", args: {
  title: "Description of what you're building",
  type: "feature"  // or "task", "bug", "epic"
} })
```

**If beads is not initialized:** Run `Bash("bd init")` first, then create the issue.

---

## ⚠️ CRITICAL: ALWAYS Use cm Tools for Research

**NEVER use built-in WebSearch or WebFetch. ALWAYS use cm tools:**

```javascript
// ❌ WRONG - Don't use built-in tools
WebSearch("Vercel Workflow Kit")

// ✅ CORRECT - Use cm tools
mcp__cm__call_tool({ name: "gemini_web_search", args: { query: "Vercel Workflow Kit" } })
mcp__cm__call_tool({ name: "gemini_research", args: { prompt: "Research Vercel Workflow Kit" } })
```

**Research tool mapping:**
| Task | cm Tool |
|------|---------|
| Web search | `gemini_web_search` |
| Deep research | `gemini_research` |
| Quick lookup | `gemini_lookup` |
| Latest news | `gemini_get_news` |
| Summarize content | `gemini_summarize` |

---

## Code-Mode Architecture

**cm uses progressive disclosure** - instead of 100+ individual MCP tools (62k tokens), it exposes 4 meta-tools (~2k tokens):

| Meta-Tool | Purpose |
|-----------|---------|
| `mcp__cm__list_tools` | Discover tools by category |
| `mcp__cm__get_tool_schema` | Get parameters for a specific tool |
| `mcp__cm__call_tool` | Execute a single tool by name |
| `mcp__cm__execute` | Run code that chains multiple tools |

**Usage Pattern:**
```javascript
// Discovery
mcp__cm__list_tools({ category: "gemini" })  // See available tools
mcp__cm__get_tool_schema({ name: "gemini_research" })  // Get parameters

// Single tool call
mcp__cm__call_tool({ name: "beads_ready", args: {} })

// Chain multiple tools in one execution
mcp__cm__execute({
  code: `
    const research = await tools.gemini.research({ prompt: "quantum computing" });
    const summary = await tools.gemini.summarize({ content: research.result });
    return summary;
  `
})
```

**Categories:** article, beads, brainstorm, bundle, chrome, council, deepwiki, design, gemini, gemini-image, github, lessons, long-agent, mcp-spy, memory, pipeline, promptfoo, repo, research, review, spider, stuck, think, tmux, wezterm, workflow

---

## ⚠️ beads (HIGHEST PRIORITY - Agent Memory) - CHECK EVERY SESSION

**Triggers:** SESSION_START, new task, track, backlog, ready work, what's next, blocked by, depends on, discovered while, continue from last session, what was I working on, persistent task, cross-session, bd ready, bd create, todo, task, issue, feature request, bug report

**⚡ MANDATORY SESSION START PROTOCOL:**
```
1. Call mcp__cm__call_tool({ name: "beads_ready", args: {} }) BEFORE any other work
2. Handle response:
   - If count > 0: Show ready work, ask user which to continue
   - If not_initialized=true: Offer to run 'bd init' for this project
   - If count = 0: Ready to create new issues
3. For ANY new task: Call beads_add IMMEDIATELY before starting work
```

**When to use:**
- **SESSION START**: ALWAYS check `beads_ready` first thing
- **New work requested**: Create issue with `beads_add` BEFORE coding
- **Discovered work**: Link with `discovered-from` dependency
- **Completing work**: Close with `beads_close({ reason })`
- **SESSION END**: Update notes and sync with `beads_sync`

**🚨 EPIC PLANNING PROTOCOL (MANDATORY for complex tasks):**
For games, apps, multi-feature projects, or anything with "clone", "full", "complete":
```
1. Create epic: beads_add({ title, type: "epic", body: "..." })
2. Create 5-15 subtasks IMMEDIATELY: beads_add({ title, parent: epicId })
3. Add dependencies: beads_dep_add({ from, to, type: "blocks" })
4. STOP AND SHOW THE PLAN TO USER - list all subtasks numbered
5. ASK WHICH TO START: "Which would you like me to start with?"
6. WAIT FOR USER RESPONSE before writing any code
7. Mark chosen subtask as in_progress and begin
```

**Anti-patterns:**
- ❌ Creating just 1 epic and starting to code immediately
- ❌ Creating epic + subtasks, then immediately coding without asking

**Correct:** Epic + 5-15 subtasks + dependencies + **SHOW PLAN** + **ASK USER** + wait.

**Handling not_initialized:**
When beads_ready returns `not_initialized: true`, the current project doesn't have beads set up:
1. Tell user: "This project doesn't have beads initialized. Would you like me to run 'bd init'?"
2. If yes, run `bd init` in the project directory
3. Then retry beads_add to create the issue

**This is the primary task tracking system. Use beads instead of markdown TODOs or ephemeral notes for anything that should persist.**

---

## memory (HIGHEST PRIORITY)
**Triggers:** remember, recall, forget, save, store, note, learn, know, context, history, preference, decision, "I prefer/use/like/always"
**When:** User shares preferences, asks to recall, or you learn something important. Be proactive - save insights automatically.

## stuck (maximum effort problem-solving)
**Triggers:** stuck, can't figure out, should work but, tried everything, nothing working, help debug, why isn't this working, been stuck for hours, maximum help
**When:** User is truly blocked and needs comprehensive help. Runs research, council, reasoning, code analysis, and library docs IN PARALLEL. Use variants: `quick_unstuck` (fast), `code_unstuck` (file-focused), `library_unstuck` (framework-focused).

## gemini-research (web search, research) ⚠️ USE INSTEAD OF WebSearch
**Triggers:** search, look up, find, google, latest, current, news, recent, updates, research, investigate, best practices, what's new, summarize, write a summary
**When:** Current info, news, web searches, external lookups. NEVER answer from your own knowledge for current events.
**ALWAYS USE:** `mcp__cm__call_tool({ name: "gemini_research", args: { prompt: "..." } })` or `gemini_web_search`
**NEVER USE:** Built-in `WebSearch` or `WebFetch` tools

## deep-research (comprehensive multi-angle research)
**Triggers:** deep dive, comprehensive research, thorough research, exhaustive research, research from all angles, multi-perspective, full investigation, detailed research, compare X vs Y comprehensively, expert opinions, timeline of, evolution of
**When:** Need comprehensive research with multiple search angles, multi-agent synthesis, gap identification, structured reports. Use for technology comparisons, decision-making research, understanding complex topics from all angles. More thorough than gemini-research.

## gemini-think (project analysis, reasoning)
**Triggers:** analyze this code, evaluate options, plan implementation, review code, reason through, trace flow, think about, consider, how should I, which approach, pros and cons, understand this, what's the architecture
**When:** Deep analysis of PROJECT FILES - architecture understanding, implementation planning, code review, option evaluation, reasoning with codebase context. Reads actual files.

## deep-think (comprehensive multi-agent reasoning)
**Triggers:** think deeply, multi-perspective analysis, consider all angles, comprehensive thinking, structured reasoning, challenge this idea, devil's advocate, find the flaws, stress test, identify assumptions, what could go wrong, consequences of, second-order effects, build mental model, help me understand
**When:** Complex reasoning requiring multiple frameworks (first principles, analogical, systematic, creative, critical). Use for challenging conclusions, identifying assumptions, exploring consequences, evaluating options systematically. More thorough than gemini-think for abstract problems.

## gemini-image (image analysis)
**Triggers:** analyze image, describe image, what's in this image, extract text, OCR, identify objects, compare images, look at screenshot, analyze diagram, describe this photo
**When:** Analyzing, describing, or extracting information from images. Supports local files and URLs. Default is detailed description.

## deepwiki
**Triggers:** "how does [library] work", "explain [framework]", "[repo] pattern"
**When:** Questions about open-source libraries/frameworks. Infer repo: React→facebook/react, Next.js→vercel/next.js

## chrome-devtools
**Triggers:** navigate, screenshot, browser, click, fill form, console, network, debug, inspect, emulate, mobile
**When:** Browser debugging, web automation, page inspection.

## review
**When:** Code review requests, feedback on code quality.

## deep-review (multi-persona expert code review)
**Triggers:** deep review, expert review, thorough code review, comprehensive review, review from multiple perspectives, what would Fowler think, Carmack review, Linus review, council review, multi-perspective review, expert opinions on this code
**When:** Need comprehensive code reviews from multiple expert perspectives (Fowler, Carmack, Linus, Beck, etc.). Combines AI agents with reviewer personas for thorough, multi-perspective analysis. Use for important PRs, architecture decisions, performance-critical code. More thorough than regular review skill.

## gh-workflow (GitHub Actions CI/CD monitoring)
**Triggers:** check CI, CI status, did CI pass, workflow status, build status, watch CI, CI failed, why did CI fail, debug the build, fix CI, analyze failure, re-run CI, workflow run, is CI green
**When:** Checking GitHub Actions workflow status, watching running workflows, debugging CI failures, analyzing error logs, re-running failed jobs. Use for quick "did CI pass?" checks or deep failure analysis.

## github
**When:** GitHub issues, PRs, repository management.

## frontend-design
**When:** Building web components, pages, UI elements.

## diagram
**When:** Creating/updating architecture diagrams.

## ts-testing
**When:** Writing/debugging TypeScript tests.

## tmux
**Triggers:** run in parallel, tmux, multiple terminals, watch output, parallel tasks, monitor session, orchestrate, concurrent
**When:** Running tasks in parallel, monitoring long-running processes, orchestrating multiple agents, interactive CLI control (Python REPL, debuggers).

## wezterm (terminal configuration)
**Triggers:** wezterm, wezterm config, terminal config, wezterm keybindings, wezterm theme, wezterm ssh, wezterm layout, wezterm performance, terminal emulator config
**When:** Configuring WezTerm terminal, adding keybindings/layouts/themes, setting up SSH domains, optimizing performance, learning WezTerm features. Generate complete configs or snippets.

## tool-creator
**Triggers:** create a tool, update a tool, make a tool, new tool, create a skill, add skill, extend cm, add capability, how to create tool, tool template
**When:** User wants to create new cm tools or skills. Guides through the process: create tool in `tools/`, add to `server/registry.ts`.

## mcp-spy (MCP debugging)
**Triggers:** debug mcp, mcp traffic, tool call failed, mcp latency, replay request, inspect mcp, json-rpc, protocol debug
**When:** Debugging MCP tool calls, analyzing latency, replaying failed requests, exporting traffic logs for analysis.

## promptfoo (prompt testing)
**Triggers:** test prompt, eval prompt, promptfoo, prompt testing, prompt regression, agent eval, TDD for prompts, evaluate prompt
**When:** Testing prompts with assertions, comparing prompt variations, regression testing AI features, evaluating agent behavior.

## council (multi-agent consultation)
**Triggers:** ask the council, council opinion, multiple perspectives, compare AI responses, ask claude codex gemini, consult all models, diverse opinions, validate with multiple AIs, cross-check, what do all the AIs think, consensus
**When:** Need diverse perspectives from multiple AI models, validating important decisions, architecture choices, comparing reasoning approaches, getting multiple opinions on complex problems. Queries Claude Opus, Codex GPT-5.1, and Gemini 2.5 Pro in parallel.

## brainstorm (multi-agent creative ideation)
**Triggers:** brainstorm, generate ideas, creative ideas, let's brainstorm, help me think of, explore possibilities, SCAMPER, six hats, mind map, first principles, divergent thinking, idea generation
**When:** Need to generate many ideas quickly, creative problem solving, feature brainstorming, exploring design alternatives, breaking through blocks. Uses SCAMPER, Six Thinking Hats, Mind Mapping, First Principles, and Contrarian modes.

## repo-prompt (codebase packaging for LLMs)
**Triggers:** pack repo, smart pack, budget pack, repo prompt, repoprompt, analyze repo, score files, expand dependencies, compress code, strip comments, codemap, signatures only, context engineering, token budget, provider preset, format for claude/gpt/gemini
**When:** Packaging code for LLM consumption, budget-based context allocation, relevance scoring, dependency analysis, comment stripping, provider-specific formatting. Use `smart_pack` for most tasks.

## article (technical article generation)
**Triggers:** write an article, create an article, generate article, blog post, technical post, write about, draft article, egghead style, article on
**When:** Creating technical articles, blog posts, thought leadership content. Uses Claude Opus with extended thinking. Three styles: ai-sdk (technical comparison), qol (personal discovery), platform (deep dive).

## long-agent (multi-session agent projects)
**Triggers:** long-running project, multi-session, initialize for agents, set up for long-term, track progress, feature list, session handoff, continue where I left off, autonomous coding, multi-context window, agent workflow
**When:** Building complete applications across many sessions, managing feature lists with pass/fail tracking, leaving clean handoffs for next agent, projects requiring many features over time. Based on Anthropic's research on autonomous coding agents.

## design-system (iterative design token development)
**Triggers:** design system, design tokens, color palette, typography scale, spacing scale, build a theme, tailwind config, css variables, component library, storybook tokens, theme, branding
**When:** Building design systems iteratively. Progressive layers: Foundation (colors, typography, spacing) → Primitives (buttons, inputs) → Components → Patterns → Pages. Generates CSS variables, Tailwind config, JSON tokens. Tracks design decisions across sessions.

## code-spider (parallel codebase inspection)
**Triggers:** spider scan, crawl codebase, inspect codebase, analyze entire project, find improvements, audit code, security scan, performance scan, codebase review, deep inspection, what's wrong with my code
**When:** Need comprehensive codebase analysis with multiple AI agents crawling in parallel. Spawns "spider" agents that analyze different code sections simultaneously. Use for: finding improvements, bug detection, security audits, performance analysis, architecture review. Modes: improvements, bugs, security, performance, architecture, all. Use `quick_scan` for fast feedback.

## pipeline (tool chaining)
**Triggers:** pipeline, chain tools, research and summarize, multi-agent analysis, code review pipeline, run pipeline, compose tools, tool workflow, sequential execution, parallel tools
**When:** Need to chain multiple tools together into workflows. Pre-built pipelines: `research_and_summarize` (deep research → summary), `multi_agent_analysis` (parallel agent queries → synthesis), `code_review_pipeline` (deep analysis → expert review).

## lessons-learned (session retrospective + audit)
**Triggers:** save lesson, capture lesson, update CLAUDE.md, add to instructions, remember for next time, session retrospective, what did we learn, save this insight, document this, audit instructions, clean up CLAUDE.md, check for conflicts, outdated instructions, redundant rules
**When:** End of work session, discovered important pattern, fixed tricky bug, learned debugging technique. Also use to audit/clean existing CLAUDE.md for conflicts, outdated info, or redundancy.

---

## Tool Chaining with execute

The `mcp__cm__execute` meta-tool enables powerful tool chaining:

```javascript
// Example: Research → Summarize → Store in memory
mcp__cm__execute({
  code: `
    // Research a topic
    const research = await tools.research.deep({ topic: "WebGPU vs WebGL" });

    // Summarize findings
    const summary = await tools.gemini.summarize({
      content: JSON.stringify(research),
      focus: "key differences and use cases"
    });

    // Store in memory
    await tools.memory.write({
      title: "WebGPU vs WebGL Research",
      content: summary.result,
      tags: "graphics,web,research"
    });

    return { research_complete: true, summary: summary.result };
  `
})
```

**Available in sandbox:**
- `tools.{category}.{function}(args)` - Call any tool
- `console.log/error/warn/info` - Logging (captured)
- `listCategories()` - Get tool categories
- `listTools(category?)` - List tools
- `getToolSchema(name)` - Get tool schema
- `execute(name, args)` - Direct tool execution

---

**Behavior:** Use skills immediately when triggers match. Don't ask permission. Be proactive with memory, beads, and gemini.

**BEADS SESSION PROTOCOL:**
1. **Session Start**: Check `beads_ready` - show user any pending work
2. **New Tasks**: Create beads issues immediately (don't use markdown TODOs)
3. **Session End**: Close completed work, update in-progress notes, run `beads_sync`
