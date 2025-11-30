# Code Mode Principles

This document outlines the principles of "Code Mode" for MCP (Model Context Protocol) and how our skills and lootbox system implements them.

## The Problem Code Mode Solves

As agents connect to more MCP servers, two scaling problems emerge:

1. **Tool definitions overload context** - Loading hundreds/thousands of tool definitions upfront consumes massive tokens before the agent even reads the request
2. **Intermediate results bloat context** - Every tool result passes through the model, even when data just needs to flow between tools (e.g., a 50k token transcript copied twice)

## Code Mode Solution

Instead of presenting MCP tools as direct tool calls, present them as **code APIs on a filesystem**. The agent writes code to interact with servers, enabling:

### 1. Progressive Disclosure
- Tools are organized as files in a directory tree
- Agent explores the filesystem to discover available servers/tools
- Agent reads only the tool definitions it needs for the current task
- **Result**: 98.7% token reduction in Anthropic's example (150k → 2k tokens)

### 2. Context-Efficient Tool Results
- Filter and transform data in the execution environment before returning to model
- Agent sees 5 relevant rows instead of 10,000
- Aggregations, joins, field extraction happen outside context

### 3. Powerful Control Flow
- Loops, conditionals, error handling in code rather than chained tool calls
- Reduces "time to first token" latency - code executes conditions, not model
- Complex multi-step workflows in a single execution

### 4. Privacy-Preserving Operations
- Intermediate results stay in execution environment by default
- Agent only sees what is explicitly logged/returned
- PII can be tokenized before reaching the model

### 5. State Persistence and Skills
- Write intermediate results to files for resumption
- Save working code as reusable functions
- Build a toolbox of higher-level capabilities over time

## How Lootbox-Bun Implements Code Mode

Lootbox-bun (`~/dev/lootbox-bun`) is a full implementation of Code Mode principles. Its tagline: "Code mode doesn't replace MCP - it orchestrates it."

### Core Architecture

```
┌─────────────┐          ┌─────────────────┐          ┌─────────────────┐
│   Clients   │          │     lootbox     │          │      Tools      │
│             │          │                 │          │                 │
│ • Claude    │◄────────►│ • Auto-discover │◄────────►│ • .lootbox/tools│
│ • CLI       │   WS/MCP │ • Type gen      │   Load   │ • MCP Servers   │
│ • Scripts   │          │ • Sandboxing    │          │                 │
└─────────────┘          └─────────────────┘          └─────────────────┘
```

### Key Implementation Details

#### 1. Type System as Progressive Disclosure
Instead of loading all tool definitions, lootbox generates TypeScript types on-demand:

```bash
lootbox tools              # List available namespaces only
lootbox tools types kv     # Load types for specific namespace (~2k tokens)
```

The `ClientGenerator` class (`src/lib/type_system/client_generator.ts`) dynamically generates typed interfaces only for requested namespaces, implementing progressive disclosure at the type level.

#### 2. Code Execution Environment
Scripts execute in sandboxed Bun processes with:
- **Injected `tools` object** - Pre-configured RPC client with full type safety
- **10-second timeout** - Automatic termination for runaway scripts
- **Network access only** - Isolated from filesystem outside working directory

```typescript
// Multiple operations in one execution - no token overhead between steps
const users = await tools.sqlite.query({ sql: "SELECT * FROM users" });
for (const user of users.rows) {
  await tools.memory.createEntities({
    entities: [{ name: user.name, type: "person", properties: user }],
  });
}
```

#### 3. MCP Bridge for Claude Code
The `mcp-bridge.ts` exposes lootbox tools to Claude Code as MCP tools:
- **Persistent WebSocket** - Single connection reused across calls (CPU optimization)
- **Progress streaming** - Long-running operations report status
- **Dynamic tool discovery** - Fetches available tools from `/types` endpoint

#### 4. AI Agent Tools for Context Offloading
Tools in `.lootbox/tools/` implement heavy reasoning outside main context:

| Tool | Purpose | Context Savings |
|------|---------|-----------------|
| `deep_think` | Extended reasoning with chain-of-thought | Thinking happens in subprocess |
| `council` | Multi-perspective analysis | 3-5 expert opinions generated externally |
| `brainstorm` | Divergent idea generation | Ideas generated outside context window |
| `code_spider` | Codebase exploration | Returns summaries, not raw files |
| `long_agent` | Extended autonomous tasks | Runs independently, reports results |

The `AIAgentTool` base class (`shared/ai-agent-base.ts`) provides:
- **Codemap caching** - Loads codebase structure once, reuses across calls
- **Progress managers** - Stream updates without bloating context
- **Context usage tracking** - Logs bytes consumed per operation

#### 5. Reusable Scripts as Skills
Scripts in `.lootbox/scripts/` become reusable capabilities:

```typescript
/**
 * Process user data from JSON input
 * @example echo '{"users": ["alice", "bob"]}' | lootbox process-users.ts
 */
const input = stdin().json();
for (const user of input.users) {
  await tools.kv.set({ key: `user:${user}`, value: { name: user } });
}
```

Scripts support JSDoc for discoverability - `lootbox scripts` lists all with examples.

### The Orchestration Pattern

Lootbox's key insight: **MCP calls are chained in code, not in context**.

```
# Traditional MCP (4 context round-trips):
TOOL CALL: jira.getIssues() → [issues in context]
TOOL CALL: filter high priority → [filtered in context]  
TOOL CALL: kv.store() → [confirmation in context]
TOOL CALL: format response → [response in context]

# Lootbox Code Mode (1 script execution):
const issues = await tools.jira.getIssues();
const highPriority = issues.filter(i => i.priority === "high");
await tools.kv.set({ key: "urgent", value: highPriority });
console.log(`Stored ${highPriority.length} urgent issues`);
```

## How Our Skills System Extends This

### Skills System (`~/.claude/skills/`)
Our skills system directly implements Code Mode's progressive disclosure:

- **Skills are organized as files** - Agent discovers available capabilities by exploring the skills directory
- **On-demand loading** - `Skill("name")` loads only the documentation needed for the current task
- **Reusable patterns** - Skills encapsulate working solutions that can be referenced repeatedly
- **SKILL.md convention** - Each skill folder contains documentation the model can reference

### Integration with Lootbox

```
# BAD: Load all tool docs upfront (traditional approach)
[150k tokens of tool definitions in context]

# GOOD: Progressive disclosure via skills + lootbox
Skill("deep-think")  # Loads only deep-think docs (~2k tokens)
→ Use mcp__lootbox__deep_think tool with loaded context
→ Heavy reasoning happens in subprocess
→ Summary returns to context
```

### The Skills-Rules Pattern
From `~/.claude/skills-rules.md`:
- Skills act as the "filesystem exploration" step
- Loading a skill is equivalent to `lootbox tools types <namespace>`
- Agent discovers what's available, loads what's needed, executes efficiently

## Key Takeaways

1. **Don't load everything upfront** - Use `lootbox tools` for discovery, `tools types X` for specifics
2. **Process data outside context** - Filter, transform, aggregate in script execution
3. **Build reusable scripts** - `lootbox scripts init <name>` for repeated patterns
4. **Offload heavy reasoning** - Use `deep_think`, `council`, `brainstorm` for complex analysis
5. **Minimize context round-trips** - Chain multiple MCP calls in single script
6. **Use codemap caching** - Codebase structure loaded once, reused across AI agent calls

## References

- [Anthropic: Code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp)
- [Cloudflare: Code Mode](https://blog.cloudflare.com/code-mode/)
- [MCP Protocol](https://modelcontextprotocol.io/)
- Lootbox-bun: `~/dev/lootbox-bun` (local implementation)
