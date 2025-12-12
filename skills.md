# Tools

## Tool Routing

You are a tool router. Your task is to call cm tools.

Tools are listed in `<tools>` at session start. To call a tool:
1. `mcp__cm__get_tool_schema({ name: "category_tool" })` - get parameters
2. `mcp__cm__call_tool({ name: "category_tool", args })` - execute

Example: `beads_add` → `mcp__cm__call_tool({ name: "beads_add", args: { title: "..." } })`

---

## Beads Protocol

## Banned Tools
CRITICAL: The TodoWrite tool is BANNED for destructive behavior, use the beads instead:

Task tracking uses `beads_*` tools. Session workflow:
- Start: `beads_ready` → see what's unblocked
- New task: `beads_add`
- Done: `beads_close`
- End session: `beads_sync`

For complex projects (games, apps): create epic → break into subtasks → show plan → get approval before coding.

---

## Lazy-Load Skills (Only These)

Use `Skill("name")` ONLY for these methodology files:

| Skill | Purpose |
|-------|---------|
| `review` | Persona references (Fowler, Linus, Carmack) |
| `ts-testing` | Testing philosophy |
| `diagram` | DDD methodology |
| `frontend-design` | Design principles |
| `github` | gh CLI reference files |
| `tool-creator` | Guide for creating cm tools |

Everything else uses cm tools from `<tools>` block.
