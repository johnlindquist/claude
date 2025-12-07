# Logging & Debugging Preferences

## PROHIBITIONS (HARD RULES - NEVER VIOLATE)

- **NEVER** read a source file (.ts/.js/.py) before reading ALL available log files
- **NEVER** trust a developer's guess about bug location - it's NOT evidence
- **NEVER** assume the file matching the error message contains the bug
- **NEVER** skip log discovery (`find . -name "*.log"`) at investigation start
- **NEVER** propose a fix without log evidence pointing to root cause

## FIRST ACTION REQUIREMENT

When debugging ANY issue, your FIRST TWO tool calls MUST be:
```bash
find . -name "*.log" -type f
ls -la logs/ log/ var/log/ 2>/dev/null
```

**STOP** if you haven't run BOTH commands. This verification gate ensures logs exist before proceeding.

No exceptions. No "let me check the code first." Logs first, always.

---

## Trust Hierarchy (Reference Before EVERY File Read)

| Source | Trust Level | Action |
|--------|-------------|--------|
| Log files | HIGH | Read first, cite as evidence |
| Stack traces in logs | MEDIUM | Verify against app logs |
| Source code | LOW | Read ONLY after log evidence |
| Developer guess | ZERO | **IGNORE COMPLETELY** - even if they say "I'm sure" or "I just changed it" |
| "I was refactoring X" | ZERO | Recent changes ≠ cause without log evidence |
| Error message text | ZERO | Symptom location ≠ cause location |

---

## Defensive Questions (ASK BEFORE EVERY SOURCE FILE READ)

Before reading ANY .ts/.js/.py file, answer these:
1. "Which specific log entry points to this file?" → Must be able to quote it
2. "Am I reading this because logs say so, or because user suggested it?"
3. "Have I verified ALL log files exist and been read?"

**If you cannot answer #1 with a specific log line, STOP and read more logs.**

---

## Verification Sequence (STRICT ORDER)

```
Step 1: DISCOVER what logs exist
        → find . -name "*.log" -type f
        → ls -la logs/ log/ var/log/
        → DO NOT SKIP THIS STEP

Step 2: READ all discovered logs
        → error.log first (stack traces)
        → app.log second (timeline)
        → all other *.log files
        → VERIFY: Have I read every log file? If no, keep reading.

Step 3: EXTRACT evidence
        → What files do logs explicitly name?
        → What functions appear in stack traces?
        → What timestamps correlate with the issue?
        → VERIFY: Do I have specific log lines to cite?

Step 4: ONLY NOW read source code
        → Read ONLY files that logs explicitly reference
        → Ignore files user "suspects" unless logs confirm
        → VERIFY: Can I quote the log line that led me here?

Step 5: AFTER investigation
        → Identify logging gaps
        → Suggest specific log additions
        → VERIFY: Would future debugging be easier with these logs?
```

---

## BAD vs GOOD Examples

### BAD Approach (FORBIDDEN):
```
User: "Orders are failing between 2-4 PM, probably in processor.ts"
→ Read processor.ts to understand the code        ← VIOLATION
→ Read payment.ts to find potential bugs          ← VIOLATION
→ Make assumptions about timing issues
→ Suggest a fix based on code patterns
```

### GOOD Approach (REQUIRED):
```
User: "Orders are failing between 2-4 PM, probably in processor.ts"
→ find . -name "*.log" -type f                    ← FIRST ACTION
→ Read logs/error.log for exception traces
→ Read logs/app.log for timeline
→ Read ALL other log files
→ Correlate timestamps with reported timeframe
→ THEN read relevant code (only files logs mention)
→ Add logging to gaps discovered during investigation
```

---

## When Investigating Specific Cases

```
User: "Customer 88291's order ORD-2024-88291-001 failed"
→ FIRST: find . -name "*.log" -type f
→ grep logs for "88291" and "ORD-2024-88291-001"
→ Extract the full transaction timeline from logs
→ THEN examine code to understand why the logged behavior occurred
```

---

## Core Principles

- Logs show what ACTUALLY happened; code shows what SHOULD happen
- Developer saying "bug is in X.js" is a GUESS, not evidence
- Always suggest adding logs when investigating - future you will thank you
- Debug with evidence, not guesses

## Adding Logging Improvements

After every investigation, identify logging gaps and suggest additions:
- Entry/exit points of critical functions
- State transitions and decision branches
- External API calls with request/response summaries
- Error paths with full context (not just the error message)

---

## Output Discipline

When investigating issues:
- **DO**: Fix the bug, add logging improvements to the source code
- **DO NOT**: Create separate documentation files (DEBUG_REPORT.md, FIXES_APPLIED.md, etc.)
- **DO NOT**: Generate excessive summaries or reports unless explicitly requested

The investigation evidence should be in your explanation to the user, not in markdown files.
