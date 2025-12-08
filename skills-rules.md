# Skills Quick Reference

Use `Skill("name")` to load full context. Use `mcp__cm__call_tool({ name: "tool_name", args: {...} })` for tools.

---

## 🚫 BANNED TOOLS (Enforced by hooks)

| Banned | Use Instead |
|--------|-------------|
| `TodoWrite` | `beads_add` |
| `WebSearch` | `gemini_web_search` |
| `WebFetch` | `gemini_lookup` |

---

## Meta-Tools (~2k tokens vs 62k)

| Tool | Purpose |
|------|---------|
| `mcp__cm__list_tools` | Discover by category |
| `mcp__cm__get_tool_schema` | Get parameters |
| `mcp__cm__call_tool` | Execute single tool |
| `mcp__cm__execute` | Chain multiple tools |

**Categories:** article, beads, brainstorm, bundle, changelog, chrome, council, db, debug, deepwiki, deps, design, diff-preview, figma, gemini, gemini-image, github, investigate, lessons, linear, long-agent, mcp-spy, memory, perf, pipeline, promptfoo, refactor, repo, research, review, sentry, spider, stuck, testgen, think, tmux, wezterm, workflow, worktree

---

## Skill Trigger Table

| Triggers | Skill | Primary Tools |
|----------|-------|---------------|
| task, track, backlog, blocked by | **beads** | `beads_ready`, `beads_add`, `beads_close` |
| search, research, look up, latest | gemini-research | `gemini_research`, `gemini_web_search` |
| analyze code, evaluate, reason | gemini-think | `gemini_think` |
| image, screenshot, OCR | gemini-image | `gemini_image_analyze` |
| remember, recall, save, I prefer | memory | `memory_write`, `memory_search` |
| stuck, tried everything | stuck | `stuck_quick`, `stuck_code` |
| investigate, root cause, debug | investigate | `investigate`, `investigate_deep` |
| review code, what's wrong | review | `review_quick`, `review_deep` |
| multiple perspectives, consensus | council | `council_ask`, `council_debate` |
| brainstorm, ideas, suggestions | brainstorm | `brainstorm_generate` |
| library docs, how does X work | deepwiki | `deepwiki_ask` |
| worktree, parallel branch, PR | worktree | `worktree_create`, `worktree_pr` |
| GitHub issues, CI, workflow | github | `github_list_issues`, `workflow_quick_status` |
| browser, navigate, click | chrome-devtools | `chrome_navigate`, `chrome_screenshot` |
| tests, coverage | ts-testing | `testgen_generate` |
| build component, web UI | frontend-design | Load skill for protocols |

---

## Critical Behaviors

1. **Session start**: `beads_ready` to check pending work
2. **Before multi-step tasks**: Create beads issue FIRST, then explore/code
3. **Session end**: `beads_close` completed work, then `bd sync`
4. **Opinion questions**: Use `council` (simulator mode, not entity mode)
5. **Code review**: Use `review` with expert personas (Fowler, Carmack, Linus)

---

## Task Subagents

| Type | Model | Use For |
|------|-------|---------|
| `Explore` | Haiku | Fast codebase search (read-only) |
| `general-purpose` | Sonnet | Complex multi-step tasks |
| `Plan` | Sonnet | Implementation planning |

---

**Load `Skill("name")` for full protocols, examples, and tool schemas.**
