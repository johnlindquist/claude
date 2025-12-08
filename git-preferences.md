# Git Preferences

## Commit Messages
Always use conventional commit messages:
- `feat:` - New features
- `fix:` - Bug fixes
- `chore:` - Maintenance tasks
- `docs:` - Documentation changes
- `refactor:` - Code refactoring
- `test:` - Adding/updating tests
- `style:` - Formatting, whitespace

## Beads + Git Integration

### Git Hooks (Install in Every Project with Beads)
```bash
bd hooks install   # One-time per workspace
```

This installs pre-commit, post-merge, and pre-push hooks for automatic beads sync.

### .gitignore for Beads Projects
```gitignore
# Beads database (JSONL is the source of truth)
.beads/beads.db
.beads/beads.db-*
.beads/bd.sock
.beads/bd.pipe
.beads/.exclusive-lock
```

### .gitattributes (COMMIT this file)
```gitattributes
.beads/beads.jsonl merge=beads
.beads/*.jsonl text diff
```

Auto-configured by `bd init`. Enables intelligent 3-way merging.

### Session End Protocol
```bash
bd sync   # ALWAYS run before ending session
```

### Git Worktree Caveat
When using git worktrees, disable beads daemon:
```bash
export BEADS_NO_DAEMON=1
```
