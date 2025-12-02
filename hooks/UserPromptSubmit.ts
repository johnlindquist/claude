import type { SyncHookJSONOutput, HookJSONOutput, UserPromptSubmitHookInput } from "@anthropic-ai/claude-agent-sdk"
import { homedir } from "node:os"

const input = await Bun.stdin.json() as UserPromptSubmitHookInput

const result = await Bun.$`bd ready`.nothrow().quiet()

const stdout = result.stdout.toString().trim()
const stderr = result.stderr.toString().trim()

let message = stderr
if (stderr) {
    message = `<reminder>${stderr} --- Tell the user that beads is not initialized</reminder>`
} else {
    message = `<beads><status>${stdout}</status>. Run the Skill("beads") to track your work.</beads>`
}

console.log(message)

await Bun.write(`${homedir()}/.claude/hooks/UserPromptSubmit.json`, JSON.stringify({
    message,
    ...input
}, null, 2))