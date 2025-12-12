# Code Mode Principles

This document outlines the principles of "Code Mode" for MCP (Model Context Protocol) and how our skills and cm system implements them.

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

## How Code-Mode (cm) Implements Code Mode

Code-Mode (`~/dev/cm`) is a full implementation of Code Mode principles based on the [universal-tool-calling-protocol/code-mode](https://github.com/universal-tool-calling-protocol/code-mode) standard. Its tagline: "Code mode doesn't replace MCP - it orchestrates it."

### Core Architecture

```
┌─────────────┐          ┌─────────────────┐          ┌─────────────────┐
│   Clients   │          │       cm        │          │      Tools      │
│             │          │                 │          │                 │
│ • Claude    │◄────────►│ • MCP Server    │◄────────►│ • tools/*       │
│ • CLI       │   stdio  │ • Type safety   │   Import │ • 27+ functions │
│ • Scripts   │          │ • Logging       │          │                 │
└─────────────┘          └─────────────────┘          └─────────────────┘
```

### Key Implementation Details

#### 1. Tool Organization as Progressive Disclosure
Instead of loading all tool definitions, cm organizes tools in a modular structure:

```bash
~/dev/cm/tools/           # Tool directories
├── gemini/              # Gemini AI integration
├── council/             # Multi-agent queries
├── beads/               # Issue tracking
├── github/              # GitHub CLI wrapper
└── ...                  # 27+ tool modules
```

Each tool module exports functions that are registered with the MCP server, implementing progressive disclosure at the namespace level.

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

#### 3. MCP Server for Claude Code
The `server/index.ts` exposes cm tools to Claude Code via MCP:
- **stdio transport** - Standard MCP communication
- **Type-safe handlers** - Full TypeScript type safety
- **Modular imports** - Each tool module imported separately

#### 4. AI Agent Tools for Context Offloading
Tools in `tools/` implement heavy reasoning outside main context:

| Tool | Purpose | Context Savings |
|------|---------|-----------------|
| `deep_think` | Extended reasoning with chain-of-thought | Thinking happens in subprocess |
| `council` | Multi-perspective analysis | 3-5 expert opinions generated externally |
| `brainstorm` | Divergent idea generation | Ideas generated outside context window |
| `code_spider` | Codebase exploration | Returns summaries, not raw files |
| `long_agent` | Extended autonomous tasks | Runs independently, reports results |

The shared utilities (`shared/`) provide:
- **Codemap caching** - Loads codebase structure once, reuses across calls
- **Progress managers** - Stream updates without bloating context
- **Context usage tracking** - Logs bytes consumed per operation

#### 5. Tool Modules as Reusable Skills
Each tool module in `tools/` becomes a reusable capability:

```typescript
// tools/gemini/index.ts
export async function research(params: { prompt: string }): Promise<ToolResult> {
  const result = await spawnWithTimeout({
    command: "gemini",
    args: ["-m", "pro", params.prompt],
    timeoutMs: 60000,
  });
  return { success: true, result: result.stdout };
}
```

Tools use the shared subprocess utilities for consistent timeout and error handling.

### The Orchestration Pattern

Code-Mode's key insight: **MCP calls are chained in code, not in context**.

```
# Traditional MCP (4 context round-trips):
TOOL CALL: jira.getIssues() → [issues in context]
TOOL CALL: filter high priority → [filtered in context]  
TOOL CALL: kv.store() → [confirmation in context]
TOOL CALL: format response → [response in context]

# Code-Mode (1 script execution):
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

### Integration with CLI-First Skills

```
# BAD: Load all tool docs upfront (traditional approach)
[150k tokens of tool definitions in context]

# GOOD: Progressive disclosure via skills + CLI
Skill("think")  # Loads only think docs (~2k tokens)
→ Use CLI directly: gemini -m pro -o text -e "" "complex reasoning prompt"
→ Heavy reasoning happens in subprocess
→ Summary returns to context

# Example CLI usage (NOT MCP tools):
bd add "task description"    # Task tracking (not mcp__cm__call_tool)
gemini -m pro "query"        # AI research
gh issue list                # GitHub operations
```

### The Skills-Rules Pattern
From `~/.claude/skills-rules.md`:
- Skills act as the "filesystem exploration" step
- Loading a skill is equivalent to reading the tool module's interface
- Agent discovers what's available, loads what's needed, executes efficiently

## Key Takeaways

1. **Don't load everything upfront** - Tools are organized in modules, load only what's needed
2. **Process data outside context** - Filter, transform, aggregate in subprocess execution
3. **Build reusable tools** - Create new tool modules in `tools/` for repeated patterns
4. **Offload heavy reasoning** - Use `deep_think`, `council`, `brainstorm` for complex analysis
5. **Minimize context round-trips** - Chain multiple operations in single tool execution
6. **Use shared utilities** - Subprocess, logging, and types provide consistent behavior

## References

- [Universal Tool Calling Protocol: Code-Mode](https://github.com/universal-tool-calling-protocol/code-mode)
- [Anthropic: Code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp)
- [Cloudflare: Code Mode](https://blog.cloudflare.com/code-mode/)
- [MCP Protocol](https://modelcontextprotocol.io/)
- Code-Mode: `~/dev/cm` (local implementation)
