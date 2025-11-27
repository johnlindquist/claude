# Skills Quick Reference

Invoke with `Skill("name")`. Skills FIRST, never mcp__ tools directly.

## memory (HIGHEST PRIORITY)
**Triggers:** remember, recall, forget, save, store, note, learn, know, context, history, preference, decision, "I prefer/use/like/always"
**When:** User shares preferences, asks to recall, or you learn something important. Be proactive - save insights automatically.

## stuck (maximum effort problem-solving)
**Triggers:** stuck, can't figure out, should work but, tried everything, nothing working, help debug, why isn't this working, been stuck for hours, maximum help
**When:** User is truly blocked and needs comprehensive help. Runs research, council, reasoning, code analysis, and library docs IN PARALLEL. Use variants: `unstuck` (full), `quick_unstuck` (fast), `code_unstuck` (file-focused), `library_unstuck` (framework-focused).

## gemini-research (web search, research)
**Triggers:** search, look up, find, google, latest, current, news, recent, updates, research, investigate, best practices, what's new
**When:** Current info, news, web searches, external lookups. NEVER answer from your own knowledge for current events.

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

## tool-creator
**Triggers:** create a tool, update a tool, make a tool, new tool, create a skill, add skill, extend lootbox, add capability, how to create tool, tool template
**When:** User wants to create new lootbox tools or skills. Guides through the 4-step process: study examples, create tool, create skill, register.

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

---
**Behavior:** Use skills immediately when triggers match. Don't ask permission. Be proactive with memory and gemini.
