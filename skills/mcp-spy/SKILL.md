---
name: mcp-spy
description: Debug and inspect MCP protocol traffic. Use when developing MCP tools, debugging tool calls, or analyzing latency.
---

# MCP Spy Skill

Debug and inspect MCP (Model Context Protocol) JSON-RPC traffic. Essential for developing MCP tools, understanding protocol behavior, and troubleshooting tool failures.

## When to Use This Skill

- Debugging MCP tool calls that are failing
- Understanding latency and performance of MCP servers
- Replaying failed requests with modified parameters
- Analyzing traffic patterns across MCP servers
- Exporting traffic logs for external analysis

**Trigger phrases:** "debug mcp", "mcp traffic", "tool call failed", "mcp latency", "replay request", "inspect mcp"

## Tools Reference

### record_request
```
Tool: mcp__cm__call_tool({ name: "mcp_spy_record_request", args: {...} })
Args:
  - server: string (required) - Name/identifier of the MCP server
  - method: string (required) - JSON-RPC method (e.g., "tools/call")
  - tool_name: string (optional) - Name of the tool being called
  - params: unknown (optional) - Request parameters
  - request_id: string|number (optional) - JSON-RPC request ID
```
Record an outgoing MCP request for later analysis.

### record_response
```
Tool: mcp__cm__call_tool({ name: "mcp_spy_record_response", args: {...} })
Args:
  - server: string (required) - Name/identifier of the MCP server
  - request_id: string|number (optional) - JSON-RPC request ID
  - result: unknown (optional) - Response result if successful
  - error: string (optional) - Error message if failed
```
Record an incoming MCP response. Automatically calculates latency.

### get_traffic
```
Tool: mcp__cm__call_tool({ name: "mcp_spy_get_traffic", args: {...} })
Args:
  - server: string (optional) - Filter by server name
  - tool_name: string (optional) - Filter by tool name
  - method: string (optional) - Filter by method
  - direction: "request"|"response" (optional) - Filter by direction
  - limit: number (optional, default: 50) - Max messages to return
  - errors_only: boolean (optional) - Only show failed responses
```
Get recent MCP traffic history with optional filters.

### get_message
```
Tool: mcp__cm__call_tool({ name: "mcp_spy_get_message", args: {...} })
Args:
  - message_id: string (required) - The message ID to retrieve
```
Get a specific message by ID.

### get_request_pair
```
Tool: mcp__cm__call_tool({ name: "mcp_spy_get_request_pair", args: {...} })
Args:
  - server: string (required) - Server name
  - request_id: string|number (required) - JSON-RPC request ID
```
Get a matched request-response pair with latency info.

### get_latency_stats
```
Tool: mcp__cm__call_tool({ name: "mcp_spy_get_latency_stats", args: {...} })
Args:
  - server: string (optional) - Filter by server name
  - tool_name: string (optional) - Filter by tool name
```
Get latency statistics: avg, min, max, p50, p95, and error rate.

### get_server_summary
```
Tool: mcp__cm__call_tool({ name: "mcp_spy_get_server_summary", args: {...} })
Args: none
```
Get summary of all servers and their traffic counts.

### find_failed_requests
```
Tool: mcp__cm__call_tool({ name: "mcp_spy_find_failed_requests", args: {...} })
Args:
  - server: string (optional) - Filter by server
  - limit: number (optional, default: 20) - Max results
```
Find failed requests that can be retried.

### get_replay_request
```
Tool: mcp__cm__call_tool({ name: "mcp_spy_get_replay_request", args: {...} })
Args:
  - message_id: string (required) - The request message ID
```
Get request parameters formatted for replay/modification.

### clear_traffic
```
Tool: mcp__cm__call_tool({ name: "mcp_spy_clear_traffic", args: {...} })
Args:
  - clear_files: boolean (optional) - Also delete persisted logs
  - server: string (optional) - Only clear for specific server
```
Clear traffic history.

### load_traffic
```
Tool: mcp__cm__call_tool({ name: "mcp_spy_load_traffic", args: {...} })
Args:
  - server: string (optional) - Only load specific server
```
Load traffic history from persisted log files.

### export_traffic
```
Tool: mcp__cm__call_tool({ name: "mcp_spy_export_traffic", args: {...} })
Args:
  - output_path: string (required) - Path to write export file
  - server: string (optional) - Only export specific server
  - format: "json"|"jsonl" (optional, default: "json")
```
Export traffic to a file for external analysis.

## Example Workflows

### Debug a Failing Tool Call
```
1. get_traffic with errors_only: true → See recent failures
2. find_failed_requests → Get list of failed requests with error messages
3. get_request_pair → See full request/response for a failure
4. get_replay_request → Get params to modify and retry
```

### Analyze Performance
```
1. get_latency_stats → See overall latency stats
2. get_latency_stats with tool_name filter → Identify slow tools
3. get_server_summary → See which servers have most traffic
```

### Export for Analysis
```
1. export_traffic with format: "json" → Create analysis file
2. Use external tools to visualize traffic patterns
```

## Best Practices

1. **Record both request and response** - Always pair them for accurate latency
2. **Use consistent server names** - Makes filtering easier
3. **Load persisted traffic on startup** - Call `load_traffic` to restore history
4. **Export before clearing** - Don't lose valuable debug data
5. **Filter aggressively** - Traffic can grow quickly

## Log Location

Traffic logs are persisted to: `~/.cm-logs/mcp-traffic/<server>.jsonl`
