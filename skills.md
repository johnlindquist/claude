# Skills

Skills provide specialized capabilities. **Always load a skill before using it.**

## How to Use Skills

```
Skill("skill-name")  # Load the skill, then follow its instructions
```

**Do not guess CLI commands.** Load the skill first to get the correct syntax.

---

## Available Skills

### Task Tracking
| Skill | Purpose |
|-------|---------|
| `beads` | Issue tracking with dependencies (replaces TodoWrite) |

### AI & Research
| Skill | Purpose |
|-------|---------|
| `gemini` | AI research, analysis, web search |
| `think` | Structured reasoning |
| `council` | Multi-agent perspectives |
| `research` | Deep research |
| `brainstorm` | Idea generation |

### Code Quality
| Skill | Purpose |
|-------|---------|
| `ubs` | Bug scanning |
| `review` | Code review personas |
| `testgen` | Test generation |
| `refactor` | Code modernization |

### Debugging
| Skill | Purpose |
|-------|---------|
| `investigate` | Debug investigation |
| `debug` | Root cause debugging |
| `stuck` | Getting unstuck |

### GitHub & Git
| Skill | Purpose |
|-------|---------|
| `github` | GitHub issues |
| `workflow` | CI/CD workflows |
| `worktree` | Parallel branches |
| `changelog` | Release notes |
| `diff-preview` | Diff analysis |

### Session History
| Skill | Purpose |
|-------|---------|
| `cass` | Search coding agent sessions |
| `cass-memory` | Learning playbook |
| `memory` | Persistent knowledge |
| `lessons` | Capture learnings |

### Development
| Skill | Purpose |
|-------|---------|
| `deps` | Dependency management |
| `perf` | Performance profiling |
| `promptfoo` | Prompt testing |
| `db` | Database operations |

### Services
| Skill | Purpose |
|-------|---------|
| `linear` | Linear issues |
| `sentry` | Error monitoring |
| `chrome` | Browser automation |
| `figma` | Figma integration |

### Utilities
| Skill | Purpose |
|-------|---------|
| `tmux` | Terminal sessions |
| `bundle` | Code bundling |
| `spider` | Web crawling |
| `repo` | Repository context |
| `article` | Article generation |
| `design` | Design tokens |
| `gemini-image` | Image analysis with Gemini or optional Atlas Cloud vision |

### Session Management
| Skill | Purpose |
|-------|---------|
| `long-agent` | Extended sessions |
| `pipeline` | Multi-step workflows |
| `deepwiki` | Repository docs |
| `agent-mail` | Multi-agent coordination |

---

## Skill Discovery

To see all available skills:
```bash
ls ~/.claude/skills/*/SKILL.md
```

To manually read a skill (if Skill() unavailable):
```bash
cat ~/.claude/skills/<name>/SKILL.md
```
