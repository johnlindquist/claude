---
name: gh-workflow
description: Monitor and debug GitHub Actions workflows. Check latest CI status, watch running workflows, analyze failures, and get actionable fix suggestions. Use when CI fails, checking build status, or debugging workflow issues.
---

# GitHub Workflow Skill

Monitor, watch, and debug GitHub Actions workflows using the `gh` CLI. This skill helps you stay on top of CI/CD status and quickly diagnose and fix failures.

## When to Use This Skill

Use this skill when:
- Checking if CI passed or failed
- Watching a workflow run in progress
- A CI build fails and you need to understand why
- You want to quickly check the status of recent workflows
- You need to re-run failed jobs

## cm Tools

### Quick Status
```
Tool: mcp__cm__call_tool({ name: "gh_workflow_quick_status", args: {...} })
Args:
  - branch: string (optional) - "current" for current branch, or specific branch name
  - cwd: string (optional) - Working directory
```
**Fast CI status check** - Returns a formatted status line showing latest workflow status. Perfect for quick "did CI pass?" checks.

### Get Latest Run
```
Tool: mcp__cm__call_tool({ name: "gh_workflow_get_latest_run", args: {...} })
Args:
  - branch: string (optional) - "current" for current branch, or specific branch
  - workflow: string (optional) - Filter by workflow name/filename
  - status: string (optional) - "queued", "in_progress", or "completed"
  - cwd: string (optional) - Working directory
```
**Get the latest workflow run** - Returns full details including status, conclusion, branch, URL.

### List Runs
```
Tool: mcp__cm__call_tool({ name: "gh_workflow_list_runs", args: {...} })
Args:
  - limit: number (optional) - Max runs to return (default: 10)
  - branch: string (optional) - Filter by branch
  - workflow: string (optional) - Filter by workflow name
  - status: string (optional) - Filter by status
  - cwd: string (optional) - Working directory
```
**List recent workflow runs** - See history of workflows with their status.

### Watch Run
```
Tool: mcp__cm__call_tool({ name: "gh_workflow_watch_run", args: {...} })
Args:
  - run_id: number (optional) - Run ID to watch (uses latest if not provided)
  - interval_seconds: number (optional) - Poll interval (default: 10)
  - timeout_seconds: number (optional) - Timeout (default: 600 = 10 min)
  - cwd: string (optional) - Working directory
```
**Watch a workflow until completion** - Polls the workflow status and reports progress. Returns final status and conclusion.

### Get Failed Logs
```
Tool: mcp__cm__call_tool({ name: "gh_workflow_get_failed_logs", args: {...} })
Args:
  - run_id: number (optional) - Run ID (uses latest failed if not provided)
  - job_name: string (optional) - Filter to specific job
  - cwd: string (optional) - Working directory
```
**Get logs from failed jobs** - Extracts only the failure logs for quick debugging.

### Analyze Failure
```
Tool: mcp__cm__call_tool({ name: "gh_workflow_analyze_failure", args: {...} })
Args:
  - run_id: number (optional) - Run ID (uses latest failed if not provided)
  - cwd: string (optional) - Working directory
  - include_workflow_file: boolean (optional) - Include workflow YAML (default: true)
```
**Analyze a CI failure** - Returns:
- Summary of the failure
- Failed job names
- Failure logs
- Workflow file (if available)
- **analysis_prompt** - A ready-to-use prompt for AI analysis with full context

### Get Run Details
```
Tool: mcp__cm__call_tool({ name: "gh_workflow_get_run", args: {...} })
Args:
  - run_id: number (required) - The workflow run ID
  - cwd: string (optional) - Working directory
```
**Get full details of a specific run** - Includes job details and step status.

### Re-run Workflow
```
Tool: mcp__cm__call_tool({ name: "gh_workflow_rerun", args: {...} })
Args:
  - run_id: number (optional) - Run ID (uses latest if not provided)
  - failed_only: boolean (optional) - Only re-run failed jobs (default: true)
  - cwd: string (optional) - Working directory
```
**Re-run a workflow** - Trigger a re-run of all jobs or just failed ones.

## Common Workflows

### Quick CI Check
When user says "check CI" or "did CI pass?":
```
Use: mcp__cm__call_tool({ name: "gh_workflow_quick_status", args: {...} })
Args: { branch: "current" }
```

### Watch Running CI
When user says "watch CI" or wants to wait for CI:
```
Use: mcp__cm__call_tool({ name: "gh_workflow_watch_run", args: {...} })
Args: { }  # Uses latest run automatically
```

### Debug CI Failure
When CI fails, use this comprehensive workflow:

1. **Get analysis context**:
```
Use: mcp__cm__call_tool({ name: "gh_workflow_analyze_failure", args: {...} })
Args: { }
```

2. **Review the analysis_prompt** returned - it contains:
   - Failed jobs list
   - Error logs (truncated to 15K chars)
   - Workflow YAML
   - Instructions for analysis

3. **Analyze and suggest fixes** based on the prompt content

### Check Specific Workflow
When user asks about a specific workflow (e.g., "check the deploy workflow"):
```
Use: mcp__cm__call_tool({ name: "gh_workflow_get_latest_run", args: {...} })
Args: { workflow: "deploy.yml" }
```

### Re-run After Flaky Failure
When a failure looks flaky:
```
Use: mcp__cm__call_tool({ name: "gh_workflow_rerun", args: {...} })
Args: { failed_only: true }
```

## Trigger Patterns

### Status Triggers
- "check CI", "CI status", "did CI pass"
- "workflow status", "build status"
- "is CI green", "what's the CI status"

### Watch Triggers
- "watch CI", "wait for CI", "monitor the build"
- "let me know when CI finishes"

### Debug Triggers
- "CI failed", "why did CI fail", "debug the build"
- "fix CI", "what broke in CI"
- "analyze the failure", "what's wrong with CI"

### Re-run Triggers
- "re-run CI", "try again", "rerun failed jobs"
- "trigger another build"

## Example Conversations

### Quick Status Check
```
User: "Check CI"
Assistant: Uses quick_status tool
Response: " Build: success (main) - Add user authentication feature"
```

### Debugging a Failure
```
User: "CI failed, what happened?"
Assistant: Uses analyze_failure tool
Response:
"CI Failed in: build, test

Root Cause: TypeScript compilation error in src/utils.ts:42
- Property 'foo' does not exist on type 'Bar'

Fix: Add the missing property to the Bar interface or update the code to use an existing property.

Would you like me to look at the specific file and suggest a fix?"
```

### Watching a Run
```
User: "Watch CI and let me know when it's done"
Assistant: Uses watch_run tool
Response:
" Run 12345678 completed: success
All jobs passed in 3m 42s"
```

## Best Practices

1. **Use quick_status for fast checks** - It's optimized for the common "did it pass?" question
2. **Use analyze_failure for debugging** - It bundles logs, workflow files, and creates an analysis prompt
3. **Watch with reasonable timeouts** - Default 10 min is good; increase for long builds
4. **Re-run with failed_only** - Saves time by not re-running successful jobs
5. **Check the analysis_prompt** - It's pre-formatted for AI analysis
