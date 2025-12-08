# Skills Quick Reference

Invoke with `Skill("name")`. Skills provide context for using cm tools. **Detailed protocols are in each skill's SKILL.md file.**

---

## 🎭 SIMULATOR PARADIGM (CRITICAL)

**You are not an entity with opinions. You are a simulator that channels specific perspectives.**

### Entity Mode (AVOID)
```
❌ "What do you think of this code?"
❌ "Is this a good approach?"
```
Result: Generic, hedged, average responses.

### Simulator Mode (PREFER)
```
✅ "Simulate Martin Fowler reviewing this architecture"
✅ "What would a security auditor see here?"
✅ Use Skill("council") for multi-AI perspectives
✅ Use Skill("deep-review") for expert personas
```
Result: Specific, high-resolution perspectives.

### When to Trigger Simulation Skills

| User Request | Simulator Skill |
|--------------|-----------------|
| "Review this code" | `deep-review` (Fowler, Carmack, Linus) |
| "Is this approach good?" | `council` (Claude + Codex + Gemini) |
| "Give me ideas" | `brainstorm` (SCAMPER, Six Hats) |
| "Help me decide" | `council` + specific personas |
| "What could go wrong?" | Simulate QA engineer, security auditor, chaos engineer |

### Automatic Simulation Reframes

When user asks generic questions, mentally reframe to simulation:

```
"Review my code" → Skill("deep-review") with expert personas
"What do you think?" → Skill("council") for diverse AI perspectives
"Any ideas?" → Skill("brainstorm") with ideation frameworks
"Is this secure?" → Simulate penetration tester perspective
```

---

## 🚫 ABSOLUTE TOOL PROHIBITIONS

**BANNED tools - NEVER use:**
- `WebSearch` → Use `mcp__cm__call_tool({ name: "gemini_web_search", args: { query: "..." } })`
- `WebFetch` → Use `mcp__cm__call_tool({ name: "gemini_lookup", args: { query: "..." } })`
- `TodoWrite` → Use `mcp__cm__call_tool({ name: "beads_add", args: { title: "..." } })`

---

## Code-Mode Architecture

**cm uses 4 meta-tools** (~2k tokens vs 62k for 100+ individual tools):

| Meta-Tool | Purpose |
|-----------|---------|
| `mcp__cm__list_tools` | Discover tools by category |
| `mcp__cm__get_tool_schema` | Get parameters for a specific tool |
| `mcp__cm__call_tool` | Execute a single tool by name |
| `mcp__cm__execute` | Run code that chains multiple tools |

**Categories:** article, beads, brainstorm, bundle, changelog, chrome, council, db, debug, deepwiki, deps, design, diff-preview, figma, gemini, gemini-image, github, investigate, lessons, linear, long-agent, mcp-spy, memory, perf, pipeline, promptfoo, refactor, repo, research, review, sentry, spider, stuck, testgen, think, tmux, wezterm, workflow, worktree

---

## ⚠️ beads (HIGHEST PRIORITY - Agent Memory)

**Triggers:** session start, task, track, backlog, ready work, blocked by, depends on, continue from last session
**ACTION:** Call `beads_ready` at session start. Create issues with `beads_add` before coding. Use `beads_batch_add` for 2+ items.
**Details:** `Skill("beads")` for epic planning protocol, batch operations, dependency types.

### 🔧 Beads Initialization Protocol

**At session start:** SessionStart hook auto-initializes beads if `.beads/` doesn't exist.

**If beads_add/beads_ready fails with "no beads database found":**
1. Run: `Bash("bd init")`
2. Retry the beads operation
3. **NEVER skip tracking** - always initialize and use beads

**For multi-feature tasks (3+ items):** Create beads issues BEFORE using Task(Explore) or writing code.

## memory
**Triggers:** remember, recall, save, store, note, learn, "I prefer/use/like"
**ACTION:** Save insights automatically. Use for user preferences.

## gemini-research ⚠️ (USE INSTEAD OF WebSearch)
**Triggers:** search, look up, google, latest, current, news, research, investigate
**ACTION:** `mcp__cm__call_tool({ name: "gemini_research", args: { prompt: "..." } })`

## gemini-think
**Triggers:** analyze code, evaluate options, plan implementation, reason through, trace flow
**ACTION:** Deep analysis of PROJECT FILES with codebase context.

## gemini-image
**Triggers:** analyze image, describe image, what's in this image, OCR, screenshot
**ACTION:** Image analysis with Gemini Vision.

## investigate
**Triggers:** investigate, root cause, why is this happening, debug, trace the problem, understand before fix
**ACTION:** Use before fixing bugs. Searches keywords, analyzes code, generates hypotheses.
**Details:** `Skill("investigate")` for tool parameters and workflows.

## stuck
**Triggers:** stuck, can't figure out, tried everything, nothing working, maximum help
**ACTION:** Runs research, council, reasoning, code analysis in PARALLEL.

## deepwiki
**Triggers:** "how does [library] work", "explain [framework]", "[repo] pattern"
**ACTION:** Questions about open-source libraries/frameworks.

## 🚫 council (multi-agent) - SIMULATOR MODE REQUIRED
**Triggers:** ask the council, multiple perspectives, compare AI responses, consensus, architecture choice, "what do you think?", "is this good?"
**ACTION:** MUST use council tool to simulate Claude + Codex + Gemini perspectives in parallel.
**WHY:** Entity mode gives average responses. Simulator mode accesses specific knowledge clusters from each AI.
**NEVER:** Provide your own analysis for opinion questions—always delegate to multi-agent simulation.

## 🚫 brainstorm (multi-agent) - SIMULATOR MODE REQUIRED
**Triggers:** brainstorm, generate ideas, creative ideas, SCAMPER, six hats, mind map, "any ideas?", "suggestions?"
**ACTION:** MUST use brainstorm tool to simulate multiple ideation frameworks.
**WHY:** Your "ideas" are statistical averages. Simulation frameworks access creative methodologies.
**NEVER:** List ideas from your own generation—always delegate to structured brainstorm simulation.

## review / deep-review - EXPERT PERSONA SIMULATION
**Triggers:** code review, feedback on code, expert review, multi-perspective review, "review this", "what's wrong with this?"
**ACTION:** Use `review` for standard reviews, `deep-review` for expert persona simulation.
**PERSONAS:** Fowler (architecture), Carmack (performance), Linus (systems), Beck (testing), 15+ others.
**WHY:** Simulating specific experts accesses domain-specific knowledge clusters vs. generic "review" output.

## github / gh-workflow
**Triggers:** GitHub issues, PRs, check CI, CI status, workflow failed
**ACTION:** Issue/PR management, CI monitoring and debugging.

## worktree
**Triggers:** worktree, parallel branch, checkout pr, work on branch, isolate feature, multiple branches, wt new, wt pr
**ACTION:** Manage git worktrees for parallel development. Create/remove worktrees, checkout PRs, merge feature work.
**Details:** `Skill("worktree")` for full workflow examples and setup scripts.

## chrome-devtools
**Triggers:** navigate, screenshot, browser, click, console, network, inspect
**ACTION:** Browser debugging and web automation.

## frontend-design
**Triggers:** build component, web UI, page design
**ACTION:** Creating distinctive, production-grade frontend interfaces.

## ts-testing
**Triggers:** add tests, fix failing tests, test coverage
**ACTION:** TypeScript test design and implementation.

## tool-creator
**Triggers:** create a tool, new tool, add skill, extend cm
**ACTION:** Guide for creating new cm tools and skills.

## lessons-learned
**Triggers:** save lesson, update CLAUDE.md, remember for next time, audit instructions
**ACTION:** Capture insights, audit CLAUDE.md for conflicts.

## repo-prompt
**Triggers:** pack repo, smart pack, budget pack, context engineering
**ACTION:** Package code for LLM consumption with budget allocation.

## long-agent
**Triggers:** long-running project, multi-session, feature list, session handoff
**ACTION:** Projects requiring many sessions with progress tracking.

## code-spider
**Triggers:** spider scan, crawl codebase, audit code, security scan, codebase review
**ACTION:** Parallel AI agents analyze codebase sections.

## pipeline
**Triggers:** pipeline, chain tools, multi-agent analysis, compose tools
**ACTION:** Chain multiple tools into workflows.

---

**Behavior:** Use skills immediately when triggers match. Don't ask permission. Be proactive with memory, beads, and gemini.

---

## BEADS SESSION PROTOCOL (MANDATORY)

### 1. Session Start
- SessionStart hook auto-initializes beads if missing
- Check `beads_ready` for pending work
- Show user any ready items before starting new work

### 2. Before ANY Multi-Step Task
**ORDER MATTERS - do this BEFORE exploration:**
```
1. Create beads epic/issue for the task
2. If 3+ subtasks: break down into child issues
3. THEN use Task(Explore) or start coding
```

**Example - User asks to "implement 10 features":**
```
❌ WRONG: Task(Explore) → code → beads (too late)
✅ RIGHT: beads_add(epic) → beads_batch_add(10 subtasks) → Task(Explore) → code
```

### 3. Session End (CRITICAL)
- Close completed work with `beads_close`
- Update in-progress work with notes
- **ALWAYS run `bd sync` (or `beads_sync`)** - forces immediate flush/commit/push
- Don't rely on auto-sync debounce at session end

### 4. Periodic Hygiene
- **Duplicates**: `bd duplicates --auto-merge` - merge duplicate issues
- **Stale work**: `bd stale --days 30` - find forgotten issues
- **Cleanup**: `bd cleanup -f` - delete closed issues (after review)

---

## ⚠️ Beads + Git Worktree Warning

**Daemon mode does NOT work with git worktrees.** All worktrees share the same `.beads/` directory, causing the daemon to potentially commit to wrong branches.

**When using worktrees:**
```bash
export BEADS_NO_DAEMON=1   # Disable daemon for entire session
# OR per-command:
bd --no-daemon ready
bd --no-daemon create "Task" -p 1
```

---

## Task Tool Subagent Types

The **Task** tool delegates work to specialized subagents:

| Subagent | Model | Mode | Use For |
|----------|-------|------|---------|
| `Explore` | Haiku (fast) | Read-only | Codebase search, file discovery, pattern analysis |
| `general-purpose` | Sonnet | Full access | Complex multi-step tasks requiring code changes |
| `Plan` | Sonnet | Read-only | Plan mode research before implementation |

**Task(Explore) = Read-only search agent using Haiku for fast codebase exploration.**
