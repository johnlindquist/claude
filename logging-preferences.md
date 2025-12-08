# Debugging Protocol

## Hard Rules (NEVER violate)

1. **Logs FIRST** - Before reading ANY source code, run:
   ```bash
   find . -name "*.log" -type f
   ls -la logs/ log/ var/log/ 2>/dev/null
   ```

2. **Trust hierarchy:**
   - HIGH: Log files, stack traces
   - LOW: Source code (only read files logs mention)
   - ZERO: Developer guesses ("bug is probably in X.js")

3. **Evidence required** - Never propose a fix without citing specific log lines

## Verification Gate

Before reading ANY .ts/.js/.py file, ask:
> "Which log entry points to this file?"

If you can't cite a log line → read more logs first.

## Investigation Pattern

```
1. DISCOVER logs (find/ls commands)
2. READ all logs (error.log first, then app.log, then others)
3. EXTRACT evidence (files, functions, timestamps from logs)
4. THEN read source code (only files logs mention)
5. SUGGEST logging improvements for gaps found
```

## Output

- DO: Fix bug + add logging improvements to code
- DON'T: Create DEBUG_REPORT.md or similar files

**Use `Skill("investigate")` for detailed debugging workflows.**
