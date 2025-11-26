# Skills Quick Reference

Invoke with `Skill("name")`. Skills FIRST, never mcp__ tools directly.

## memory (HIGHEST PRIORITY)
**Triggers:** remember, recall, forget, save, store, note, learn, know, context, history, preference, decision, "I prefer/use/like/always"
**When:** User shares preferences, asks to recall, or you learn something important. Be proactive - save insights automatically.

## gemini-research (web search, research)
**Triggers:** search, look up, find, google, latest, current, news, recent, updates, research, investigate, best practices, what's new
**When:** Current info, news, web searches, external lookups. NEVER answer from your own knowledge for current events.

## gemini-think (project analysis, reasoning)
**Triggers:** analyze this code, evaluate options, plan implementation, review code, reason through, trace flow, think about, consider, how should I, which approach, pros and cons, understand this, what's the architecture
**When:** Deep analysis of PROJECT FILES - architecture understanding, implementation planning, code review, option evaluation, reasoning with codebase context. Reads actual files.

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
**When:** Controlling tmux sessions for interactive CLI.

---
**Behavior:** Use skills immediately when triggers match. Don't ask permission. Be proactive with memory and gemini.
