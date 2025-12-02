---
name: tmux
description: "Programmatic control of tmux sessions for parallel task observation. Create, manage, and orchestrate multiple terminal sessions. Use when running tasks in parallel, monitoring long-running processes, or managing interactive CLIs."
---



# Tmux Skill

Programmatically control tmux sessions to run and observe tasks in parallel. A master AI agent can orchestrate multiple sessions, send commands, and capture output - perfect for parallel builds, tests, or monitoring.

## When to Use This Skill

- Running multiple tasks in parallel (builds, tests, deployments)
- Monitoring long-running processes
- Orchestrating multiple agents working simultaneously
- Interactive CLI control (Python REPL, debuggers, etc.)
- Visual observation of parallel work

**Trigger phrases:** "run in parallel", "tmux", "multiple terminals", "watch output", "parallel tasks", "monitor session"

## cm Code-Mode Tools

### Session Management

#### create_session
```
Tool: mcp__cm__call_tool({ name: "tmux_create_session", args: {...} })
Args:
  - session_name: string (required) - Alphanumeric name (e.g., "agent-1", "build-task")
  - window_name: string (optional, default: "main") - Name for initial window
  - start_command: string (optional) - Command to run when session starts
  - working_dir: string (optional) - Working directory for the session
  - socket_path: string (optional) - Custom socket path
  - visible: boolean (optional, default: true) - Open in a new terminal window
```
Create a new tmux session. **By default opens in a visible terminal window** using iTerm2 or Terminal.app.

#### attach_session
```
Tool: mcp__cm__call_tool({ name: "tmux_attach_session", args: {...} })
Args:
  - session_name: string (required) - Session to attach to
  - socket_path: string (optional) - Custom socket path
```
Open an existing session in a new visible terminal window.

#### list_sessions
```
Tool: mcp__cm__call_tool({ name: "tmux_list_sessions", args: {...} })
Args:
  - socket_path: string (optional) - Custom socket path
  - filter: string (optional) - Filter session names
```
List all active sessions with status.

#### kill_session
```
Tool: mcp__cm__call_tool({ name: "tmux_kill_session", args: {...} })
Args:
  - session_name: string (required) - Session to kill
  - socket_path: string (optional) - Custom socket path
```
Close a specific session.

#### kill_all_sessions
```
Tool: mcp__cm__call_tool({ name: "tmux_kill_all_sessions", args: {...} })
Args:
  - socket_path: string (optional) - Custom socket path
```
Clean up all claude-managed sessions.

### Command Execution

#### send_keys
```
Tool: mcp__cm__call_tool({ name: "tmux_send_keys", args: {...} })
Args:
  - session_name: string (required) - Target session
  - keys: string (required) - Keys or command to send
  - literal: boolean (optional, default: false) - Send literally, no interpretation
  - enter: boolean (optional, default: true) - Append Enter key
  - target: string (optional, default: "0.0") - Window.pane target
  - socket_path: string (optional) - Custom socket path
```
Send commands or keystrokes to a session.

#### send_control_key
```
Tool: mcp__cm__call_tool({ name: "tmux_send_control_key", args: {...} })
Args:
  - session_name: string (required) - Target session
  - control_key: string (required) - Key to send (e.g., "C-c", "C-d", "Escape")
  - target: string (optional) - Window.pane target
  - socket_path: string (optional) - Custom socket path
```
Send control sequences (interrupt, EOF, etc.).

### Output Capture

#### capture_output
```
Tool: mcp__cm__call_tool({ name: "tmux_capture_output", args: {...} })
Args:
  - session_name: string (required) - Target session
  - lines: number (optional, default: 200) - History lines to capture
  - target: string (optional) - Window.pane target
  - socket_path: string (optional) - Custom socket path
```
Capture current output from a pane.

#### wait_for_text
```
Tool: mcp__cm__call_tool({ name: "tmux_wait_for_text", args: {...} })
Args:
  - session_name: string (required) - Target session
  - pattern: string (required) - Regex pattern to wait for
  - timeout_seconds: number (optional, default: 30) - Timeout
  - poll_interval: number (optional, default: 0.5) - Poll interval
  - lines: number (optional, default: 1000) - History lines to search
  - target: string (optional) - Window.pane target
  - socket_path: string (optional) - Custom socket path
```
Wait for specific text/pattern to appear.

### Window/Pane Management

#### create_window
```
Tool: mcp__cm__call_tool({ name: "tmux_create_window", args: {...} })
Args:
  - session_name: string (required) - Target session
  - window_name: string (required) - Name for new window
  - start_command: string (optional) - Command to run
  - socket_path: string (optional) - Custom socket path
```
Create a new window in a session.

#### split_pane
```
Tool: mcp__cm__call_tool({ name: "tmux_split_pane", args: {...} })
Args:
  - session_name: string (required) - Target session
  - direction: "horizontal" | "vertical" (required) - Split direction
  - target: string (optional) - Window.pane to split
  - start_command: string (optional) - Command for new pane
  - socket_path: string (optional) - Custom socket path
```
Split a pane horizontally or vertically.

#### list_panes
```
Tool: mcp__cm__call_tool({ name: "tmux_list_panes", args: {...} })
Args:
  - session_name: string (required) - Target session
  - socket_path: string (optional) - Custom socket path
```
List all panes in a session.

### Utility

#### get_info
```
Tool: mcp__cm__call_tool({ name: "tmux_get_info", args: {...} })
Args:
  - socket_path: string (optional) - Custom socket path
```
Get socket info and server status.

#### run_and_wait
```
Tool: mcp__cm__call_tool({ name: "tmux_run_and_wait", args: {...} })
Args:
  - session_name: string (required) - Session name
  - command: string (required) - Command to run
  - completion_pattern: string (optional, default: "\\$\\s*$") - Pattern indicating done
  - timeout_seconds: number (optional, default: 300) - Timeout
  - working_dir: string (optional) - Working directory
  - socket_path: string (optional) - Custom socket path
  - visible: boolean (optional, default: true) - Open in a visible terminal window
```
Run a command and wait for completion. Great for builds/tests. **Opens in visible window by default.**

---

## Example Workflows

### Parallel Build Tasks

```typescript
// Create sessions for parallel builds
await mcp__cm__call_tool({ name: "tmux_create_session", args: {...} })({
  session_name: "build-frontend",
  working_dir: "/project/frontend",
  start_command: "npm run build"
});

await mcp__cm__call_tool({ name: "tmux_create_session", args: {...} })({
  session_name: "build-backend",
  working_dir: "/project/backend",
  start_command: "cargo build --release"
});

// Monitor progress
await mcp__cm__call_tool({ name: "tmux_wait_for_text", args: {...} })({
  session_name: "build-frontend",
  pattern: "Build complete|error",
  timeout_seconds: 120
});
```

### Interactive Python Session

```typescript
// Create session with Python REPL
await mcp__cm__call_tool({ name: "tmux_create_session", args: {...} })({
  session_name: "python-repl",
  start_command: "PYTHON_BASIC_REPL=1 python3 -q"
});

// Wait for prompt
await mcp__cm__call_tool({ name: "tmux_wait_for_text", args: {...} })({
  session_name: "python-repl",
  pattern: "^>>>",
  timeout_seconds: 10
});

// Send code
await mcp__cm__call_tool({ name: "tmux_send_keys", args: {...} })({
  session_name: "python-repl",
  keys: "print('Hello from Python!')",
  literal: true
});

// Capture output
const result = await mcp__cm__call_tool({ name: "tmux_capture_output", args: {...} })({
  session_name: "python-repl"
});
```

### Run Tests in Parallel

```typescript
// Run multiple test suites
const suites = ["unit", "integration", "e2e"];

for (const suite of suites) {
  await mcp__cm__call_tool({ name: "tmux_create_session", args: {...} })({
    session_name: `test-${suite}`,
    start_command: `npm run test:${suite}`
  });
}

// Wait for all to complete
for (const suite of suites) {
  await mcp__cm__call_tool({ name: "tmux_wait_for_text", args: {...} })({
    session_name: `test-${suite}`,
    pattern: "Tests:.*passed|failed",
    timeout_seconds: 300
  });

  const output = await mcp__cm__call_tool({ name: "tmux_capture_output", args: {...} })({
    session_name: `test-${suite}`
  });
  console.log(`${suite} results:`, output);
}

// Cleanup
await mcp__cm__call_tool({ name: "tmux_kill_all_sessions", args: {...} })({});
```

### Debugging Session

```typescript
// Start lldb session
await mcp__cm__call_tool({ name: "tmux_create_session", args: {...} })({
  session_name: "debug",
  start_command: "lldb ./myapp"
});

// Wait for lldb prompt
await mcp__cm__call_tool({ name: "tmux_wait_for_text", args: {...} })({
  session_name: "debug",
  pattern: "\\(lldb\\)",
  timeout_seconds: 10
});

// Set breakpoint
await mcp__cm__call_tool({ name: "tmux_send_keys", args: {...} })({
  session_name: "debug",
  keys: "breakpoint set -n main"
});

// Run
await mcp__cm__call_tool({ name: "tmux_send_keys", args: {...} })({
  session_name: "debug",
  keys: "run"
});

// Interrupt if needed
await mcp__cm__call_tool({ name: "tmux_send_control_key", args: {...} })({
  session_name: "debug",
  control_key: "C-c"
});
```

---

## User Monitoring

After creating sessions, **always tell the user** how to monitor:

```
To monitor this session yourself:
  tmux -S "/tmp/claude-tmux-sockets/claude.sock" attach -t session-name

To capture output once:
  tmux -S "/tmp/claude-tmux-sockets/claude.sock" capture-pane -p -J -t session-name:0.0 -S -200
```

---

## Security Notes

- All sessions are isolated to the claude socket directory
- Never touches user's personal tmux sessions
- Socket path: `${TMPDIR}/claude-tmux-sockets/claude.sock`
- Session names must be alphanumeric with dashes/underscores

---

## Best Practices

1. **Name sessions descriptively** - Use names like `build-frontend`, `test-unit`
2. **Always capture output** - Before killing sessions, capture final output
3. **Use wait_for_text** - Don't assume commands complete instantly
4. **Clean up** - Call `kill_all_sessions` when done with parallel work
5. **Set timeouts appropriately** - Long builds need longer timeouts
6. **Use literal mode** - When sending code, use `literal: true` to avoid interpretation
