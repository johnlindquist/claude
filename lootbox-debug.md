# Lootbox MCP - Debugging & Recovery

## Common Issues & Fixes

**"Not connected" or RPC timeout errors:**
```bash
# Check if server is running
curl -s http://localhost:3456/health

# Restart server (kills all lootbox processes first)
pkill -9 -f "lootbox" && sleep 2 && cd ~/dev/lootbox-bun && bun run src/lootbox-cli.ts server --port 3456 &
```

**Check running processes:**
```bash
ps aux | grep -E "(lootbox|mcp-bridge)" | grep -v grep
```

**View tool logs for debugging:**
```bash
cat ~/.lootbox-logs/gemini.log      # Gemini tool logs
cat ~/.lootbox-logs/deepwiki.log    # DeepWiki logs
cat ~/.lootbox-logs/basic_memory.log # Memory logs
cat ~/.lootbox-logs/chrome_devtools.log
```

## Architecture
- **Server:** `~/dev/lootbox-bun` running on port 3456
- **MCP Bridge:** `mcp-bridge.ts` - connects Claude Code to lootbox server
- **Workers:** Each tool (gemini, deepwiki, etc.) runs in its own worker process
- **Hot reload:** Touch `.lootbox/tools/*.ts` files to trigger worker restart

## Port Conflicts
If port 3456 is in use:
```bash
lsof -i :3456  # See what's using the port
pkill -9 -f "lootbox"  # Kill existing processes
```

## Gemini Streaming
Gemini tools now support progress streaming to prevent timeouts on slow operations. Progress updates every 5s reset the timeout.

## Timeout Recovery
**If a tool times out (especially gemini), follow these steps:**
1. **Check logs first** to see if the operation was actually running:
   ```bash
   tail -20 ~/.lootbox-logs/gemini.log
   ```
2. **If logs show no `setProgressCallback` call**, the worker is running stale code. Restart:
   ```bash
   pkill -9 -f "lootbox" && sleep 2 && cd ~/dev/lootbox-bun && bun run src/lootbox-cli.ts server --port 3456 &
   ```
3. **Retry the operation** - after restart, workers load fresh code with streaming support.

**Key insight:** Workers don't auto-reload after code changes. If streaming was just implemented or code was modified, a server restart ensures workers pick up the new code.
