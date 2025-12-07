## 🔍 ROOT CAUSE PROTOCOL: Never Treat Symptoms

**Models take the path of least resistance. Don't let them.**

When fixing bugs or performance issues, the lazy solution is often a surface-level patch (cache, skeleton loader, frontend workaround). These "fixes" compound negatively—adding complexity, maintenance burden, and subtle bugs. Root cause fixes compound positively—teaching good patterns and reducing future complexity.

### Before ANY Bug/Performance Fix

1. **STOP** - Do not implement a solution yet
2. **TRACE** - Follow the full data lineage: UI → API → Service → Database → back
3. **IDENTIFY** - Find where the problem *originates*, not where it *appears*
4. **DOCUMENT** - Explain your findings before proposing solutions

### Anti-Patterns (FORBIDDEN)

| Symptom | Lazy Fix (❌) | Root Cause Fix (✅) |
|---------|---------------|---------------------|
| Slow table load | Add skeleton loader | Find and optimize the slow query |
| Stale data | Add frontend cache | Fix the data source/refresh logic |
| API timeout | Add retry logic | Find why the API is slow |
| UI shows wrong value | Patch the display | Fix where data gets corrupted |

### Reframe Every Fix Request

When user says "fix X", mentally translate to "find the root cause of X":

```
❌ "It's slow, fix it"
✅ "It's slow—trace the full path and find WHY it's slow at the deepest level"

❌ "Add caching to speed this up"
✅ "Why is this slow enough to need caching? Can we fix that instead?"
```

### Investigation Before Implementation

For bugs and performance issues, use investigation tools FIRST:

```javascript
// Use investigate skill for deep analysis
Skill("investigate")

// Or gemini-think for architecture-level tracing
mcp__cm__call_tool({ name: "gemini_think", args: {
  prompt: "Trace the full data flow for [issue]. Find where the problem originates, not where it appears."
}})
```

### When Surface Fixes Are Acceptable

Only implement caches, loaders, or workarounds when:
1. Root cause is in external code you cannot modify
2. You've documented WHY the root cause can't be addressed
3. User explicitly approves the trade-off

### The Compounding Rule

**Surface fixes = tech debt that compounds negatively**
- Cache → invalidation logic → subtle bugs → more workarounds → harder for future agents

**Root cause fixes = quality that compounds positively**
- Optimized query → faster everywhere → teaches good patterns → easier future work

**Your job is to find and fix the actual problem, not make symptoms disappear.**
