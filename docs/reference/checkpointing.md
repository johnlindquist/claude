---
title: Checkpointing
source: https://code.claude.com/docs/en/checkpointing
extracted: 2025-11-12
---

# Checkpointing Documentation Summary

Claude Code's checkpointing feature provides automatic session-level version tracking. The system creates snapshots before each edit, enabling users to recover from unwanted changes.

## Key Functionality

The system captures code states automatically, with "every user prompt" generating a new checkpoint. Users can rewind using `Esc` twice or the `/rewind` command to restore conversations, code, or both.

## Important Limitations

**Bash commands aren't captured**: Operations like `rm`, `mv`, and `cp` executed through bash cannot be undone via rewind.

**External modifications aren't tracked**: "Checkpointing only tracks files that have been edited within the current session," meaning manual file changes outside Claude Code lack checkpoint protection.

**Not a Git replacement**: The documentation emphasizes checkpoints serve as "local undo" functionality, while version control systems handle permanent history and collaboration needs.

## Practical Applications

Users benefit from checkpointing when exploring implementation approaches, recovering from bugs, or iterating on features—scenarios where quick state restoration prevents lost work.

The feature persists across resumed conversations but undergoes automatic cleanup after 30 days, making it suitable for temporary recovery rather than long-term version management.
