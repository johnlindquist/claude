---
name: promptfoo
description: Test-Driven Development for AI prompts and agents. Evaluate prompts using Claude Code as the harness.
---

# Promptfoo Skill

Test-Driven Development for AI prompts and agents. Run evaluations using Claude Code as the execution harness, define assertions, and track prompt quality over time.

## When to Use This Skill

- Testing prompts before deploying to production
- Comparing different prompt variations
- Ensuring prompts don't regress with changes
- Evaluating agent behavior with assertions
- Building confidence in AI-powered features

**Trigger phrases:** "test prompt", "eval prompt", "promptfoo", "prompt testing", "prompt regression", "agent eval", "TDD for prompts"

## Prerequisites

```bash
npm install -g promptfoo
```

## Tools Reference

### init_eval
```
Tool: mcp__cm__call_tool({ name: "promptfoo_init_eval", args: {...} })
Args:
  - name: string (required) - Name of the evaluation project
  - directory: string (optional) - Directory to create project in
  - prompts: string[] (optional) - Initial prompts to test
```
Initialize a new promptfoo evaluation project with Claude Code provider.

### run_eval
```
Tool: mcp__cm__call_tool({ name: "promptfoo_run_eval", args: {...} })
Args:
  - config_path: string (required) - Path to promptfooconfig.yaml
  - output_path: string (optional) - Path for results output
  - filter: string (optional) - Only run tests matching pattern
  - verbose: boolean (optional) - Show verbose output
```
Run a promptfoo evaluation. Returns pass/fail summary.

### view_results
```
Tool: mcp__cm__call_tool({ name: "promptfoo_view_results", args: {...} })
Args:
  - results_path: string (optional) - Path to results.json
  - port: number (optional, default: 15500) - Port for viewer
```
Launch the promptfoo web UI to view results.

### add_test
```
Tool: mcp__cm__call_tool({ name: "promptfoo_add_test", args: {...} })
Args:
  - config_path: string (required) - Path to promptfooconfig.yaml
  - prompt: string (optional) - New prompt to test
  - expected_contains: string (optional) - Text that should be in output
  - expected_not_contains: string (optional) - Text that should NOT be in output
  - llm_rubric: string (optional) - LLM-graded assertion
  - vars: Record<string, string> (optional) - Variables for the test
```
Add a test case to an existing evaluation.

### get_results_summary
```
Tool: mcp__cm__call_tool({ name: "promptfoo_get_results_summary", args: {...} })
Args:
  - results_path: string (required) - Path to results.json
```
Get a detailed summary of evaluation results including failures.

### list_evals
```
Tool: mcp__cm__call_tool({ name: "promptfoo_list_evals", args: {...} })
Args:
  - directory: string (optional) - Directory to search
```
List all evaluation projects.

## Example Workflows

### Create and Run Your First Eval
```
1. init_eval with name: "my-agent-tests"
   → Creates project with Claude Code provider

2. add_test with:
   - prompt: "Write a Python function to reverse a string"
   - expected_contains: "def reverse"
   - llm_rubric: "Code should be syntactically correct"

3. run_eval with config_path
   → Runs tests using Claude Code as harness

4. get_results_summary
   → See pass/fail breakdown and failures
```

### Test Prompt Variations
```
1. init_eval with prompts:
   - "Explain X simply"
   - "Explain X like I'm 5"
   - "Give a technical explanation of X"

2. add_test with:
   - llm_rubric: "Explanation should be accurate and easy to understand"

3. run_eval
   → Compare which prompt variation works best
```

### Regression Testing
```
1. Create evals for critical prompts in your app
2. Run evals after each prompt change
3. Use get_results_summary to catch regressions
4. view_results for detailed analysis
```

## Assertion Types

| Type | Description | Example |
|------|-------------|---------|
| `contains` | Output contains text | `"def "` |
| `not-contains` | Output doesn't contain | `"error"` |
| `equals` | Exact match | `"42"` |
| `regex` | Regex match | `"\\d+ results"` |
| `llm-rubric` | LLM grades the output | `"Response should be helpful"` |
| `javascript` | Custom JS assertion | `"output.length < 1000"` |

## The Claude Code Provider

This skill uses a custom provider that wraps the `claude` CLI:

1. Receives prompt from promptfoo
2. Runs `claude --print` with the prompt
3. Captures output
4. Returns to promptfoo for assertion checking

This means you're testing prompts exactly as they'd run in Claude Code.

## Best Practices

1. **Start with contains assertions** - Simple and fast
2. **Add llm-rubric for quality** - Uses another model to grade
3. **Test edge cases** - Empty inputs, long inputs, special chars
4. **Run on CI** - Add `promptfoo eval` to your CI pipeline
5. **Version your configs** - Track prompt changes over time

## File Locations

- Eval projects: `~/.cm-evals/<name>/`
- Config: `promptfooconfig.yaml`
- Results: `results.json`
- Provider: `claude-code-provider.js`
