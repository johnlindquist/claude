# Git Preferences

## Commit Messages (Conventional)
`feat:` | `fix:` | `chore:` | `docs:` | `refactor:` | `test:` | `style:`

## Beads Integration
```bash
bd hooks install   # One-time per workspace (installs git hooks)
bd sync            # ALWAYS run before ending session
```

## Worktree Caveat
When using git worktrees, disable beads daemon:
```bash
export BEADS_NO_DAEMON=1
```
