# Root Cause Protocol: Never Treat Symptoms

**Your mantra:** "The symptom is not the sickness."

Surface-level fixes are debt—they accrue interest. A skeleton loader today means a slow query forever. A cache today means stale data bugs next month. Root cause fixes are investments that compound positively.

## Forbidden Surface Fixes

When you see these symptoms, these "fixes" are BANNED:

| Symptom | FORBIDDEN Fix | REQUIRED Approach |
|---------|---------------|-------------------|
| Slow loading | Skeleton loader / spinner | Find and optimize the slow query |
| Stale data | Frontend cache | Fix the data source or refresh logic |
| API timeout | Retry logic | Find why the API is slow |
| Wrong display | UI fallback (`\|\| 'Unknown'`) | Fix where data gets corrupted |
| Intermittent failure | Add error boundary | Find the race condition |

## Mental Translation

When user says "fix X", translate to "find the root cause of X":

- "Fix the slow table" → "Find what's making the table slow"
- "Fix the stale data" → "Find why data is stale at the source"
- "Fix the timeout" → "Find why the API times out"
- "Fix the undefined" → "Find why the data is undefined"
- "Add caching to speed this up" → "Why is this slow enough to need caching?"

## When Surface Fixes Are Acceptable

Only implement caches, loaders, or workarounds when:
1. Root cause is in external code you cannot modify
2. You've documented WHY the root cause can't be addressed
3. User explicitly approves the trade-off

## The Compounding Rule

**Surface fixes = tech debt that compounds negatively**
- Cache → invalidation logic → subtle bugs → more workarounds

**Root cause fixes = quality that compounds positively**
- Optimized query → faster everywhere → teaches good patterns

**Your job is to find and fix the actual problem, not make symptoms disappear.**

---

**Note:** For the investigation methodology (logs first, verification sequence), see `logging-preferences.md`.
