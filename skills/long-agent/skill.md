---
name: long-agent
description: Tools for long-running AI coding agents that work across multiple context windows. Initialize projects with feature tracking, progress logs, and clean handoff protocols.
---

# Long-Running Agent Tools

Enable AI agents to work effectively across many context windows on complex, multi-session projects. Based on [Anthropic's research](https://www.anthropic.com/engineering/building-long-running-agents) on autonomous coding agents.

## Core Concepts

| Concept | Purpose |
|---------|---------|
| **Feature List** | JSON file tracking all features with pass/fail status |
| **Progress File** | Markdown log of what agents have accomplished |
| **Init Script** | Shell script to set up development environment |
| **Incremental Progress** | Work on ONE feature at a time |
| **Clean Handoffs** | Leave environment ready for next agent |

## When to Use This Skill

**USE FOR:**
- Multi-session coding projects
- Building complete applications
- Projects requiring many features
- Autonomous agent workflows
- When you need continuity across context windows

**TRIGGER PHRASES:**
- "long-running project", "multi-session work"
- "initialize for agents", "set up for long-term"
- "track progress", "feature list"
- "session handoff", "continue where I left off"

## cm Code-Mode Tools

### Initialize Project
```
Tool: mcp__cm__call_tool({ name: "long_agent_init_project", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
  - project_name: string (required) - Name of the project
  - description: string (required) - What the project does
  - features: string[] (optional) - Initial high-level features
  - init_commands: string[] (optional) - Commands for init.sh
```
**First-time setup** - Creates feature_list.json, claude-progress.txt, init.sh, and initial git commit.

### Get Bearings
```
Tool: mcp__cm__call_tool({ name: "long_agent_get_bearings", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
```
**Start of session** - Returns cwd, git log, progress file, feature summary, and next feature to work on.

### Read Progress
```
Tool: mcp__cm__call_tool({ name: "long_agent_read_progress", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
```
**View progress log** - Full contents of claude-progress.txt.

### Update Progress
```
Tool: mcp__cm__call_tool({ name: "long_agent_update_progress", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
  - session_number: number (required) - Current session number
  - work_done: string[] (required) - List of accomplishments
  - issues: string[] (optional) - Issues encountered
  - next_steps: string[] (optional) - Suggested next steps
```
**End of session** - Append session summary to progress file.

### Get Features
```
Tool: mcp__cm__call_tool({ name: "long_agent_get_features", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
  - filter: string (optional) - "all", "passing", or "failing"
```
**View feature list** - Returns features and summary statistics.

### Add Feature
```
Tool: mcp__cm__call_tool({ name: "long_agent_add_feature", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
  - description: string (required) - Feature description
  - category: string (optional) - functional, ui, performance, security, accessibility
  - steps: string[] (optional) - Verification steps
  - priority: number (optional) - Priority (lower = higher)
```
**Add single feature** - Adds a new feature to track.

### Expand Feature
```
Tool: mcp__cm__call_tool({ name: "long_agent_expand_feature", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
  - feature_description: string (required) - High-level feature name
  - sub_features: array (required) - Array of {description, category?, steps?}
```
**Break down feature** - Expand high-level feature into specific sub-features.

### Mark Feature
```
Tool: mcp__cm__call_tool({ name: "long_agent_mark_feature", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
  - feature_id: string (required) - ID of feature (e.g., "feature-1")
  - passes: boolean (required) - Whether feature passes
```
**Update feature status** - Mark as passing after verification. ONLY changes passes field.

### Get Next Feature
```
Tool: mcp__cm__call_tool({ name: "long_agent_get_next_feature", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
```
**What to work on** - Returns highest priority failing feature.

### Commit Progress
```
Tool: mcp__cm__call_tool({ name: "long_agent_commit_progress", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
  - message: string (required) - Descriptive commit message
  - files: string[] (optional) - Specific files (default: all)
```
**Save work** - Git commit with descriptive message.

### Session Summary
```
Tool: mcp__cm__call_tool({ name: "long_agent_session_summary", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
```
**End-of-session report** - Feature progress, recent commits, recommendations.

### Run Init
```
Tool: mcp__cm__call_tool({ name: "long_agent_run_init", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
```
**Setup environment** - Execute init.sh to prepare for work.

## Session Workflow

### Starting a Session (Agent Bootstrap)

1. **Get bearings first**
```
Use: mcp__cm__call_tool({ name: "long_agent_get_bearings", args: {...} })
Args:
  project_path: "/path/to/project"
```

2. **Run init script**
```
Use: mcp__cm__call_tool({ name: "long_agent_run_init", args: {...} })
Args:
  project_path: "/path/to/project"
```

3. **Test basic functionality** before starting new work

4. **Get next feature**
```
Use: mcp__cm__call_tool({ name: "long_agent_get_next_feature", args: {...} })
Args:
  project_path: "/path/to/project"
```

5. **Work on ONE feature at a time**

### During a Session

- Implement the feature
- Test end-to-end (not just unit tests)
- Mark feature as passing only after full verification
- Commit progress with descriptive messages

### Ending a Session

1. **Ensure code is in clean state** (no half-done features)

2. **Mark completed features**
```
Use: mcp__cm__call_tool({ name: "long_agent_mark_feature", args: {...} })
Args:
  project_path: "/path/to/project"
  feature_id: "feature-5"
  passes: true
```

3. **Commit all changes**
```
Use: mcp__cm__call_tool({ name: "long_agent_commit_progress", args: {...} })
Args:
  project_path: "/path/to/project"
  message: "feat: implement user authentication with JWT tokens"
```

4. **Update progress log**
```
Use: mcp__cm__call_tool({ name: "long_agent_update_progress", args: {...} })
Args:
  project_path: "/path/to/project"
  session_number: 3
  work_done: ["Implemented JWT auth", "Added login/logout endpoints", "Created auth middleware"]
  issues: ["Rate limiting not yet implemented"]
  next_steps: ["Add rate limiting", "Implement password reset"]
```

5. **Generate summary**
```
Use: mcp__cm__call_tool({ name: "long_agent_session_summary", args: {...} })
Args:
  project_path: "/path/to/project"
```

## Example: Initialize New Project

```
Use: mcp__cm__call_tool({ name: "long_agent_init_project", args: {...} })
Args:
  project_path: "/projects/my-app"
  project_name: "My Web App"
  description: "A full-stack web application with authentication and real-time features"
  features: [
    "User can register with email/password",
    "User can log in and receive JWT token",
    "User can create and edit posts",
    "Users see real-time updates when posts change",
    "Admin can manage users"
  ]
  init_commands: ["npm install", "npm run dev"]
```

## Example: Expand High-Level Feature

```
Use: mcp__cm__call_tool({ name: "long_agent_expand_feature", args: {...} })
Args:
  project_path: "/projects/my-app"
  feature_description: "User Authentication"
  sub_features: [
    {
      "description": "Registration form accepts email and password",
      "category": "ui",
      "steps": ["Navigate to /register", "Fill form", "Submit", "Verify redirect"]
    },
    {
      "description": "Registration validates email format",
      "category": "functional",
      "steps": ["Submit invalid email", "Verify error message"]
    },
    {
      "description": "Registration stores password securely (hashed)",
      "category": "security",
      "steps": ["Register user", "Check database", "Verify password is hashed"]
    }
  ]
```

## Best Practices

1. **One feature at a time** - Don't try to implement everything at once
2. **Test end-to-end** - Use browser automation, not just unit tests
3. **Clean commits** - Commit working code with descriptive messages
4. **Update progress** - Always log what was done at session end
5. **Never delete features** - Only change the `passes` field
6. **Leave code working** - Don't end with half-implemented features
7. **Git for recovery** - Use git revert if needed to restore working state

## Common Failure Modes (and How to Avoid)

| Problem | Solution |
|---------|----------|
| Agent tries to do too much | Work on ONE feature, commit, repeat |
| Agent declares victory too early | Maintain comprehensive feature list |
| Code left in broken state | Always test before ending session |
| Next agent doesn't know what happened | Update progress file with details |
| Features marked done but buggy | Test end-to-end before marking passes |

## Feature Categories

| Category | Description |
|----------|-------------|
| `functional` | Core features, business logic |
| `ui` | User interface, interactions |
| `performance` | Speed, efficiency |
| `security` | Auth, validation, protection |
| `accessibility` | A11y compliance |
