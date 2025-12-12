# Skills

## CLI-First Approach

**IMPORTANT:** Skills are CLI-based. Use the CLI directly via Bash, NOT MCP tools.

```bash
# DO THIS (CLI via Bash)
Bash("bd add 'task description'")
Bash("gemini -m pro -o text -e '' 'query'")

# DO NOT DO THIS (MCP tools)
mcp__cm__call_tool(...)  # BANNED
```

## Available Skills

Skills are in `~/.claude/skills/`. Claude discovers and uses them based on task context.

### Core Skills

| Skill | CLI | Purpose |
|-------|-----|---------|
| `beads` | `bd` | Task tracking and issue management |
| `gemini` | `gemini` | AI research, analysis, web search |
| `cass` | `cass` | Search coding agent session history |
| `ubs` | `ubs` | Bug scanning across languages |
| `cass-memory` | `cm` | Learning playbook and context |
| `memory` | `basic-memory` | Persistent knowledge storage |

### GitHub & Git Skills

| Skill | CLI | Purpose |
|-------|-----|---------|
| `github` | `gh` | GitHub issues management |
| `workflow` | `gh` | CI/CD workflow management |
| `worktree` | `git` | Parallel branch development |
| `changelog` | `git`, `gh` | Release notes generation |
| `diff-preview` | `git` | Diff analysis and preview |

### Development Skills

| Skill | CLI | Purpose |
|-------|-----|---------|
| `deps` | `npm`/`yarn`/`pnpm` | Dependency management |
| `testgen` | `jest`/`vitest` | Test generation |
| `perf` | `node`, `lighthouse` | Performance profiling |
| `refactor` | `gemini` | Code modernization |
| `promptfoo` | `npx promptfoo` | Prompt testing |

### Research & Analysis

| Skill | CLI | Purpose |
|-------|-----|---------|
| `research` | `gh`, `gemini` | Deep research |
| `think` | `gemini` | Structured reasoning |
| `investigate` | `rg`, `gemini` | Debug investigation |
| `debug` | `rg`, `gemini`, `gh` | Root cause debugging workflow |
| `stuck` | `gemini` | Getting unstuck |
| `council` | Multi-CLI | Multi-agent perspectives |

### Database & Services

| Skill | CLI | Purpose |
|-------|-----|---------|
| `db` | `sqlite3`/`psql`/`mysql` | Database operations |
| `linear` | API | Linear issue tracking |
| `sentry` | `sentry-cli` | Error monitoring |
| `chrome` | Puppeteer/Playwright | Browser automation |

### Content & Design

| Skill | CLI | Purpose |
|-------|-----|---------|
| `article` | `claude` | Article generation |
| `brainstorm` | `gemini` | Idea generation |
| `design` | - | Design tokens |
| `figma` | API | Figma integration |
| `gemini-image` | `gemini` | Image analysis |

### Utilities

| Skill | CLI | Purpose |
|-------|-----|---------|
| `tmux` | `tmux` | Session management |
| `wezterm` | `wezterm` | Terminal config |
| `bundle` | `gh` | Code bundling/gists |
| `spider` | `curl` | Web crawling |
| `repo` | - | Repository context |

### Session Management

| Skill | Purpose |
|-------|---------|
| `long-agent` | Extended session tracking |
| `pipeline` | Multi-step workflows |
| `lessons` | Capture learnings |
| `deepwiki` | Repository documentation |
| `agent-mail` | Multi-agent coordination |

---

## Beads Protocol

**CRITICAL:** The TodoWrite tool is BANNED. Use the `bd` CLI instead:

```bash
bd ready                    # See unblocked work
bd add "task description"   # New task
bd add -e "epic name"       # New epic
bd close <ID>               # Complete task
bd sync                     # End of session
```

Session workflow:
1. Start: `bd ready` → see what's unblocked
2. New task: `bd add "title"`
3. Done: `bd close <ID>`
4. End session: `bd sync`

For complex projects: create epic → break into subtasks → show plan → get approval.

---

## Skill Discovery

Claude automatically discovers skills based on:
- Task description keywords
- SKILL.md description field
- Context from conversation

To see available skills:
```bash
ls ~/.claude/skills/*/SKILL.md
```

To view a skill:
```bash
cat ~/.claude/skills/gemini/SKILL.md
```
