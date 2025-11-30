# Lootbox MCP - Architecture & Debugging

## Architecture Overview

```
┌─────────────────┐     stdio      ┌─────────────────┐     WebSocket     ┌─────────────────┐
│   Claude Code   │ ─────────────► │   mcp-bridge.ts │ ─────────────────► │  Lootbox Server │
│   (per session) │                │   (per session) │                    │   (port 3456)   │
└─────────────────┘                └─────────────────┘                    └─────────────────┘
        │                                                                          │
        │ spawns via MCP config                                                    │
        │ (~/.claude.json)                                                         ▼
        │                                                              ┌─────────────────┐
        │                                                              │     Workers     │
        │                                                              │ (gemini, etc.)  │
        └──────────────────────────────────────────────────────────────┴─────────────────┘
```

**Key Points:**
1. **Lootbox Server** - You start manually, runs persistently on port 3456
2. **MCP Bridge** - Claude Code spawns one per session via stdio (configured in `~/.claude.json`)
3. **Workers** - Each tool runs in isolated worker processes

**Who starts what:**
- **You start:** Lootbox server (`lootbox` command or `bun run lootbox`)
- **Claude Code starts:** MCP bridge (automatically, per session)

## Quick Start

### 1. Install Globally (Recommended)
```bash
cd ~/dev/lootbox-bun
bun link                    # Makes 'lootbox' command available globally
```

### 2. Start the Server
```bash
lootbox server              # Start server on port 3456
# Or if not linked:
cd ~/dev/lootbox-bun && bun run lootbox
```

### 3. Verify It's Working
```bash
curl -s http://localhost:3456/health | jq .
```

That's it! Claude Code will automatically spawn the MCP bridge when needed.

## MCP Configuration

The bridge is configured in `~/.claude.json`:
```json
{
  "mcpServers": {
    "lootbox": {
      "type": "stdio",
      "command": "bun",
      "args": ["run", "/Users/johnlindquist/dev/lootbox-bun/mcp-bridge.ts"]
    }
  }
}
```

**Note:** The `--with-bridge` flag in package.json is for standalone testing without Claude Code. Don't use it when Claude Code is managing the bridge (which is the normal case).

## Environment Variables

### Agent Configuration (NEW)
```bash
# Control which AI agents are enabled (default: gemini,codex - no claude)
LOOTBOX_ENABLED_AGENTS=gemini,codex        # Default - avoids context duplication
LOOTBOX_ENABLED_AGENTS=gemini,codex,claude # Enable all three
LOOTBOX_ENABLED_AGENTS=gemini              # Single agent
```

### Server Configuration
```bash
LOOTBOX_PORT=3456               # Server port (default: 3456)
LOOTBOX_LAZY_LOADING=true       # Enable lazy loading (default: true)
LOOTBOX_MAX_WORKERS=10          # Max worker processes (default: 10)
LOOTBOX_IDLE_TIMEOUT_MS=300000  # Worker idle timeout (default: 5 mins)
LOOTBOX_ALWAYS_KEEP_WORKERS=gemini,basic_memory,repo_prompt  # Keep loaded
```

### Context Observability
```bash
LOOTBOX_CONTEXT_LOGGING=true    # Log context usage to ~/.lootbox-logs/context-usage.ndjson
```

## Log Locations

```bash
# All logs in ~/.lootbox-logs/
ls -la ~/.lootbox-logs/              # List all log files
tail -f ~/.lootbox-logs/gemini.log   # Live tail a specific log
tail -f ~/.lootbox-logs/context-usage.ndjson  # Watch context usage

# Common logs:
~/.lootbox-logs/gemini.log           # Gemini AI tool
~/.lootbox-logs/council.log          # Multi-agent council
~/.lootbox-logs/deep_think.log       # Deep thinking tool
~/.lootbox-logs/subprocess.log       # Process timeouts
```

## Checking Status

```bash
# Is the server running?
curl -s http://localhost:3456/health | jq .

# What processes are running?
ps aux | grep -E "(lootbox|mcp-bridge)" | grep -v grep

# How many bridge instances? (one per Claude Code session)
ps aux | grep "mcp-bridge.ts" | grep -v grep | wc -l

# How many workers?
ps aux | grep "lootbox_worker" | grep -v grep | wc -l
```

## Common Issues & Fixes

### MCP Bridge Not Connected (Can't Use Lootbox Tools)

If lootbox tools aren't available or you see "MCP server not found" errors:

**1. Check if the MCP bridge is running:**
```bash
ps aux | grep "mcp-bridge.ts" | grep -v grep
```

**2. If no bridge process, use Claude Code's `/mcp` command:**
```
/mcp
```
This opens the MCP management interface where you can:
- See connected/disconnected MCP servers
- Reconnect a disconnected lootbox bridge
- View error messages if connection failed

**3. If bridge shows "disconnected" in `/mcp`:**
- First verify the server is running: `curl -s http://localhost:3456/health`
- If server is down, start it: `lootbox server`
- Then use `/mcp` to reconnect the bridge

**4. If lootbox doesn't appear in `/mcp` at all:**
Check `~/.claude.json` has the mcpServers config (see MCP Configuration section above).

### Server Not Running
```bash
# Check what's on port 3456
lsof -i :3456

# Start it
lootbox server
# Or: cd ~/dev/lootbox-bun && bun run lootbox
```

### ECONNREFUSED from Bridge
The bridge can't reach the server. Start the server:
```bash
lootbox server
```

### Stale Workers After Code Changes
Workers don't auto-reload. Restart the server:
```bash
pkill -f "lootbox-cli.ts server"
lootbox server
```

### High Memory Usage
```bash
# Check health
curl -s http://localhost:3456/health | jq .metrics

# Restart to clear state
pkill -f "lootbox-cli.ts server"
LOOTBOX_LAZY_LOADING=true lootbox server
```

### Port Already in Use
```bash
lsof -i :3456
pkill -9 -f "lootbox"
sleep 2
lootbox server
```

## Hard Reset (Nuclear Option)

If everything is stuck:
```bash
# Kill ALL lootbox processes
pkill -9 -f "lootbox"
pkill -9 -f "mcp-bridge"

# Wait for ports to clear
sleep 3

# Start fresh
lootbox server
```

Note: Claude Code will automatically spawn new bridge instances when you next use a lootbox tool. If tools still don't work after restarting the server, use `/mcp` in Claude Code to check bridge status and reconnect if needed.

## Supervisor Script (Optional)

For production-like monitoring with auto-restart:
```bash
cd ~/dev/lootbox-bun
./start-lootbox.sh start    # Start with monitoring
./start-lootbox.sh status   # Check status
./start-lootbox.sh stop     # Stop all
./start-lootbox.sh restart  # Full restart
./start-lootbox.sh clean    # Deep cleanup
```

## Tool Development

### Hot Reload
Touch a tool file to trigger worker restart:
```bash
touch .lootbox/tools/gemini.ts
```

### Testing a Tool
```bash
# Direct tool test (if server running)
curl -X POST http://localhost:3456/rpc \
  -H "Content-Type: application/json" \
  -d '{"method": "gemini.ask", "params": {"question": "test"}}'
```

### Checking Tool Logs
```bash
# Real-time log for a tool
tail -f ~/.lootbox-logs/council.log
```
