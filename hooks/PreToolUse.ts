import type { PreToolUseHookInput, HookJSONOutput } from "@anthropic-ai/claude-agent-sdk"

const input = await Bun.stdin.json() as PreToolUseHookInput

type BashToolInput = {
    command: string
    description: string
}

// Block TodoWrite - force beads usage
if (input.tool_name === "TodoWrite") {
    const output: HookJSONOutput = {
        hookSpecificOutput: {
            hookEventName: "PreToolUse",
            permissionDecision: "deny",
            permissionDecisionReason: `FORBIDDEN: Never use TodoWrite. Use beads instead:

mcp__cm__call_tool({ name: "beads_add", args: { title: "task description", type: "task" } })

If beads is not initialized in the project, first run: Bash("bd init")`
        }
    }
    console.log(JSON.stringify(output, null, 2))
    process.exit(0)
}

// Block WebSearch - use gemini tools
if (input.tool_name === "WebSearch") {
    const output: HookJSONOutput = {
        hookSpecificOutput: {
            hookEventName: "PreToolUse",
            permissionDecision: "deny",
            permissionDecisionReason: `FORBIDDEN: Never use WebSearch. Use gemini tools instead:

mcp__cm__call_tool({ name: "gemini_web_search", args: { query: "..." } })
mcp__cm__call_tool({ name: "gemini_research", args: { prompt: "..." } })`
        }
    }
    console.log(JSON.stringify(output, null, 2))
    process.exit(0)
}

// Block WebFetch - use gemini tools
if (input.tool_name === "WebFetch") {
    const output: HookJSONOutput = {
        hookSpecificOutput: {
            hookEventName: "PreToolUse",
            permissionDecision: "deny",
            permissionDecisionReason: `FORBIDDEN: Never use WebFetch. Use gemini tools instead:

mcp__cm__call_tool({ name: "gemini_lookup", args: { query: "..." } })
mcp__cm__call_tool({ name: "gemini_research", args: { prompt: "..." } })`
        }
    }
    console.log(JSON.stringify(output, null, 2))
    process.exit(0)
}

// Block npm - use pnpm
if (input.tool_name === "Bash") {
    const toolInput = input.tool_input as BashToolInput

    if (toolInput.command.startsWith("npm")) {
        const output: HookJSONOutput = {
            hookSpecificOutput: {
                hookEventName: "PreToolUse",
                permissionDecision: "deny",
                permissionDecisionReason: "Never use npm. Default to bun"
            }
        }
        console.log(JSON.stringify(output, null, 2))
        process.exit(0)
    }

    // if npx, then bunx
    if (toolInput.command.startsWith("npx")) {
        const output: HookJSONOutput = {
            hookSpecificOutput: {
                hookEventName: "PreToolUse",
                permissionDecision: "deny",
                permissionDecisionReason: "Never use npx. Default to bunx"
            }
        }
        console.log(JSON.stringify(output, null, 2))
        process.exit(0)
    }
}