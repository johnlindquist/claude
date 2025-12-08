# Debugging Protocol

**Logs FIRST, code SECOND.** Never read source until you've read logs.

## Rules
1. Find logs: `find . -name "*.log" -type f`
2. Trust hierarchy: Logs > Stack traces > Source code > Developer guesses
3. Evidence required: No fix without citing specific log lines
4. Gate: "Which log entry points to this file?" → If none, read more logs

## Output
- DO: Fix bug + add logging improvements
- DON'T: Create DEBUG_REPORT.md files

**Detailed workflow → `Skill("investigate")`**
