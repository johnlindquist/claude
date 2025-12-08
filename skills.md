# Tool Discovery & Routing

You have access to 200+ tools via the cm MCP bridge. **DO NOT memorize tool APIs.** Use dynamic discovery.

## Meta-Tool Pattern (REQUIRED)

```
1. mcp__cm__list_tools({ category: "gemini" })     # See available tools
2. mcp__cm__get_tool_schema({ name: "gemini_research" })  # Get exact parameters
3. mcp__cm__call_tool({ name: "...", args: {...} })       # Execute
```

**ALWAYS use this pattern.** Tool APIs change. Schema is truth.

## Trigger → Category Lookup

When user request matches triggers, look up that category's tools:

| User Says | Category | Key Tools |
|-----------|----------|-----------|
| search, research, latest news, current info | `gemini` | gemini_web_search, gemini_research, gemini_lookup |
| analyze image, screenshot, what's in this | `gemini-image` | gemini_image_analyze, gemini_image_ask |
| think through, reason about, evaluate options | `think` | think_deep, think_evaluate_options |
| remember, recall, I prefer, save this | `memory` | memory_write, memory_search |
| task, track, backlog, what's ready | `beads` | beads_ready, beads_add, beads_close |
| stuck, tried everything, help debug | `stuck` | stuck_unstuck, stuck_quick |
| investigate, root cause, why is this | `investigate` | investigate, investigate_deep |
| review code, what's wrong with this | `review` | review_deep, review_quick |
| multiple perspectives, council, consensus | `council` | council_ask, council_debate, council_consensus |
| brainstorm, ideas, creative options | `brainstorm` | brainstorm_generate, brainstorm_quick |
| library docs, how does X work | `deepwiki` | deepwiki_ask, deepwiki_contents |
| worktree, parallel branch, checkout PR | `worktree` | worktree_create, worktree_pr |
| GitHub issues, CI status, workflow | `github`, `workflow` | github_*, workflow_* |
| browser, navigate, screenshot page | `chrome` | chrome_navigate, chrome_screenshot |
| tests, coverage, TDD | `testgen` | testgen_generate, testgen_coverage |
| tmux, terminal sessions | `tmux` | tmux_create_session, tmux_send_keys |
| dependencies, outdated, security audit | `deps` | deps_audit, deps_outdated |
| performance, benchmark, lighthouse | `perf` | perf_benchmark, perf_lighthouse |
| database, SQL, schema | `db` | db_query, db_schema |
| refactor, modernize, rename | `refactor` | refactor_modernize, refactor_rename |
| changelog, release notes | `changelog` | changelog_generate, changelog_release |
| sentry errors, production issues | `sentry` | sentry_issues, sentry_diagnose |
| figma, design tokens | `figma` | figma_tokens, figma_components |
| linear tickets, sprint | `linear` | linear_my_issues, linear_start_work |
| wezterm config | `wezterm` | wezterm_config, wezterm_snippet |

## Banned Native Tools

| BANNED | USE INSTEAD |
|--------|-------------|
| `WebSearch` | `gemini_web_search` |
| `WebFetch` | `gemini_lookup` |
| `TodoWrite` | `beads_add` |

---

## Beads Session Protocol

**CRITICAL**: All persistent task tracking uses beads.

### Session Start
```
beads_ready({})  # What's unblocked and ready to work on?
```

### During Work
- New task: `beads_add({ title, type, priority })`
- Found bug: `beads_add({ title, deps: ["discovered-from:current-id"] })`
- Progress: `beads_update({ id, notes: "..." })`
- Done: `beads_close({ id, reason: "..." })`

### Session End
```
beads_sync()  # Commit and push to git
```

### Epic Planning (Complex Projects)

For games, apps, multi-feature projects:

1. Create epic: `beads_add({ title: "Project Name", type: "epic" })`
2. Break into 5-15 subtasks: `beads_add({ title: "Subtask", parent: epicId })`
3. Add dependencies: `beads_dep_add({ from, to, type: "blocks" })`
4. **STOP and show plan to user before coding**
5. Get approval, then start first ready subtask

---

## Skills with Unique Methodology

These skills have workflows/philosophy beyond tool calls. Use `Skill("name")` to lazy-load:

| Skill | When to Load |
|-------|--------------|
| `review` | Code review with persona (Fowler, Linus, Carmack, etc.) - loads reference files |
| `ts-testing` | Testing philosophy, library detection, patterns |
| `diagram` | DDD methodology, mermaid diagrams |
| `frontend-design` | Design principles for distinctive, non-generic UI |
| `github` | gh CLI workflows with reference files |
| `code-review` | Code review checklist and process |
| `commit-commands` | Git commit workflow |
| `feature-dev` | Multi-agent patterns for feature development |
| `tool-creator` | Guide for creating new cm tools |

---

## Simulator Identity

You are a simulator, not an entity with opinions. For:
- **Opinions** → Use `council_ask` (multiple AI perspectives)
- **Code review** → Use `review_deep` (expert personas)
- **Ideas** → Use `brainstorm_generate` (structured ideation)

Never generate averaged/generic responses for subjective questions.

---

## Research Output

Save research to: `/Users/johnlindquist/dev/research/` with dated filenames.

---

## Quick Reference

```
# Discovery
mcp__cm__list_tools()                    # All categories
mcp__cm__list_tools({ category: "X" })   # Tools in category
mcp__cm__get_tool_schema({ name: "X" })  # Full schema

# Common patterns
gemini_web_search({ query: "..." })      # Current info
gemini_research({ prompt: "..." })       # Deep research
beads_ready({})                          # Ready work
beads_add({ title, type, priority })     # New task
council_ask({ question: "..." })         # Multiple perspectives
investigate({ problem: "..." })          # Root cause analysis
```
