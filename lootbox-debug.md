# Code-Mode (cm) MCP - Architecture & Debugging

## Architecture Overview

```
┌─────────────────┐     stdio      ┌─────────────────┐
│   Claude Code   │ ─────────────► │   cm MCP Server │
│   (per session) │                │   server/index.ts│
└─────────────────┘                └─────────────────┘
        │                                   │
        │ spawns via MCP config             │ imports
        │ (~/.claude.json)                  ▼
        │                          ┌─────────────────┐
        │                          │     Tools       │
        │                          │   tools/*/*.ts  │
        └──────────────────────────┴─────────────────┘
```

**Key Points:**
1. **cm MCP Server** - Claude Code spawns via stdio (configured in `~/.claude.json`)
2. **Tools** - Each tool is a TypeScript module in `~/dev/cm/tools/`
3. **Shared utilities** - Subprocess, logging, types in `~/dev/cm/shared/`

**Architecture is simpler than lootbox-bun:**
- No separate WebSocket server to start
- No worker processes
- Direct imports, single process

## Quick Start

### 1. Verify TypeScript Compiles
```bash
cd ~/dev/cm
bun run typecheck
```

### 2. Test Server Startup
```bash
bun run server
# Should output: CM MCP Server running on stdio
```

### 3. Configure Claude Code
Add to `~/.claude.json`:
```json
{
  "mcpServers": {
    "cm": {
      "type": "stdio",
      "command": "bun",
      "args": ["run", "/Users/johnlindquist/dev/cm/server/index.ts"]
    }
  }
}
```

Then use `/mcp` in Claude Code to verify the server is connected.

## Log Locations

```bash
# All logs in ~/dev/cm/logs/
ls -la ~/dev/cm/logs/               # List all log files
tail -f ~/dev/cm/logs/gemini.log    # Live tail a specific log
tail -f ~/dev/cm/logs/council.log   # Council tool logs

# Common logs:
~/dev/cm/logs/gemini.log            # Gemini AI tool
~/dev/cm/logs/council.log           # Multi-agent council
~/dev/cm/logs/think.log             # Deep thinking tool
~/dev/cm/logs/subprocess.log        # Process timeouts
```

## Checking Status

```bash
# Is the server configured?
grep -A5 '"cm"' ~/.claude.json

# Test server starts
bun run --cwd ~/dev/cm server

# Check TypeScript errors
bun run --cwd ~/dev/cm typecheck

# List available tools
ls ~/dev/cm/tools/
```

## Common Issues & Fixes

### MCP Server Not Connected

If cm tools aren't available or you see "MCP server not found" errors:

**1. Use Claude Code's `/mcp` command:**
```
/mcp
```
This opens the MCP management interface where you can:
- See connected/disconnected MCP servers
- Reconnect a disconnected cm server
- View error messages if connection failed

**2. Check MCP configuration:**
Verify `~/.claude.json` has the cm server configured (see Quick Start above).

**3. Check for TypeScript errors:**
```bash
cd ~/dev/cm && bun run typecheck
```

### Server Crashes on Startup

```bash
# Check for syntax/import errors
cd ~/dev/cm
bun run server 2>&1 | head -50
```

### Tool Not Found

If a specific tool isn't working:
```bash
# Check tool exists
ls ~/dev/cm/tools/

# Check tool is exported in server/index.ts
grep "tool_name" ~/dev/cm/server/index.ts
```

### Subprocess Timeouts

If CLI tools (gemini, gh, etc.) are timing out:
```bash
# Check the tool is installed
which gemini
which gh

# Test the tool directly
gemini "test"
gh issue list --limit 1
```

## Tool Development

### Creating a New Tool

1. Create tool directory:
```bash
mkdir ~/dev/cm/tools/mytool
```

2. Create index.ts:
```typescript
// ~/dev/cm/tools/mytool/index.ts
import { createLogger } from "../../shared/logging.ts";
import { type ToolResult } from "../../shared/types.ts";

const log = createLogger("mytool");

export async function my_function(params: {
  input: string;
}): Promise<ToolResult> {
  log.info("my_function called", { input: params.input });
  return { success: true, result: "done" };
}
```

3. Add to server/index.ts:
```typescript
// Add import
import * as mytool from "../tools/mytool/index.ts";

// Add tool definition to tools array
{
  name: "mytool_my_function",
  description: "Does something",
  inputSchema: {
    type: "object",
    properties: {
      input: { type: "string", description: "Input value" },
    },
    required: ["input"],
  },
},

// Add handler
mytool_my_function: (args) => mytool.my_function(args),
```

4. Verify:
```bash
bun run typecheck
bun run server
```

### Testing a Tool

```bash
# Run server in one terminal
bun run server

# In another terminal, use Claude Code with /mcp to test
```

### Checking Tool Logs
```bash
# Real-time log for a tool
tail -f ~/dev/cm/logs/mytool.log
```

## Project Structure

```
~/dev/cm/
├── server/
│   └── index.ts          # MCP server with tool definitions
├── shared/
│   ├── logging.ts        # Logging utilities
│   ├── subprocess.ts     # CLI wrapper with timeout
│   └── types.ts          # ToolResult type
├── tools/
│   ├── gemini/           # Gemini AI integration
│   ├── council/          # Multi-agent queries
│   ├── beads/            # Issue tracking
│   ├── github/           # GitHub CLI wrapper
│   └── ...               # 27+ tool modules
├── package.json
└── tsconfig.json
```

## Differences from lootbox-bun

| Feature | lootbox-bun | cm |
|---------|-------------|-----|
| Architecture | WebSocket server + bridge | Direct stdio MCP |
| Startup | Manual server start | Auto-spawned by Claude |
| Workers | Isolated worker processes | Single process |
| Configuration | Complex env vars | Simple MCP config |
| Tool location | .lootbox/tools/*.ts | tools/*/index.ts |
