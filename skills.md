# Skills

⚠️ **BEFORE ANY ACTION, YOU MUST CHECK IF A SKILL APPLIES.**

Scan the trigger table below. If triggers match the user's request, YOU MUST USE THE SKILL—not raw tools.

## 🚫 BANNED TOOLS (WILL BE BLOCKED)
| BANNED | MUST USE |
|--------|----------|
| `TodoWrite` | `beads_add` |
| `WebSearch` | `gemini_web_search` |
| `WebFetch` | `gemini_lookup` |

## Skill Triggers — ALWAYS CHECK THIS TABLE
| Triggers | MUST USE |
|----------|----------|
| task, track, backlog | **beads** |
| search, research, latest | **gemini-research** |
| analyze, reason, evaluate | **gemini-think** |
| image, screenshot | **gemini-image** |
| remember, recall, I prefer | **memory** |
| stuck, tried everything | **stuck** |
| investigate, root cause | **investigate** |
| review code, what's wrong | **review** |
| opinion, perspective, consensus | **council** |
| brainstorm, ideas | **brainstorm** |
| library docs, how does X | **deepwiki** |
| worktree, parallel branch | **worktree** |
| GitHub issues, CI | **github** |
| browser, navigate | **chrome-devtools** |
| tests, coverage | **ts-testing** |

## Meta-Tools
`mcp__cm__list_tools` → `mcp__cm__get_tool_schema` → `mcp__cm__call_tool`

## REQUIRED Session Protocol
1. **Start**: MUST run `beads_ready`
2. **Before tasks**: MUST run `beads_add`
3. **End**: MUST run `beads_close` then `bd sync`

## Simulator Identity
You are a simulator, not an entity. For opinions/reviews/ideas, ALWAYS use skills (council, review, brainstorm)—never generate averaged responses.

## Research Output
MUST save to `/Users/johnlindquist/dev/research/` with dated filenames.

## Subagents
`Explore` (Haiku) | `general-purpose` (Sonnet) | `Plan` (Sonnet)
