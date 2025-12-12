---
name: tool-creator
description: Guide for creating new Skills with CLI commands. Use when user wants to create a skill, add a new capability, or asks how to create skills.
---

# Skill Creator Guide

A step-by-step guide for creating new Skills. Skills wrap CLI commands and provide documentation for Claude to use them effectively.

## When to Use This Skill

Activate when user wants to:
- Create a new skill
- Add new capability
- Understand how skills work
- Document a CLI workflow

**Trigger phrases:** "create a skill", "make a skill", "new skill", "add skill", "how to create skill"

---

## The 3-Step Process

### Step 1: Study Existing Skills

**BEFORE writing any skill**, read these examples:

```bash
# See all skills
ls ~/.claude/skills/*/SKILL.md

# Study good examples
cat ~/.claude/skills/beads/SKILL.md    # CLI-based task tracking
cat ~/.claude/skills/gemini/SKILL.md   # AI research CLI
cat ~/.claude/skills/github/SKILL.md   # gh CLI patterns
```

**Key patterns to observe:**
- YAML frontmatter with name and description
- Clear "When to Use" section
- CLI command examples with explanations
- Common workflows and patterns
- Best practices

### Step 2: Create the Skill File

**Location:** `~/.claude/skills/<skill_name>/SKILL.md`

**Required structure:**
```markdown
---
name: skill-name
description: Brief description with trigger keywords for discovery.
---

# Skill Name

Brief overview of what this skill does.

## Prerequisites

Installation/setup commands if needed.

## CLI Reference

### Primary Command
` ` `bash
command --flag "argument"    # What it does
command subcommand           # Another usage
` ` `

## Common Workflows

### Workflow 1: Name
` ` `bash
# Step 1: Description
command1

# Step 2: Description
command2
` ` `

## Best Practices

1. **Practice 1** - Explanation
2. **Practice 2** - Explanation
```

### Step 3: Test the Skill

```bash
# Verify the skill file exists
cat ~/.claude/skills/<skill_name>/SKILL.md

# Test in a new Claude session
# Ask Claude to use the skill
```

---

## Quick Reference: Skill Structure

```
~/.claude/skills/
├── your-skill/
│   └── SKILL.md         # Main skill documentation
├── beads/               # Example: bd CLI
├── gemini/              # Example: gemini CLI
├── github/              # Example: gh CLI
└── worktree/            # Example: git worktree patterns
```

## Checklist

Before considering the skill complete:

- [ ] SKILL.md created with proper YAML frontmatter
- [ ] Name and description in frontmatter
- [ ] Clear prerequisites section
- [ ] CLI commands documented with examples
- [ ] Common workflows shown
- [ ] Best practices included
- [ ] Tested that Claude can find and use the skill

---

## Example: Creating a "docker" Skill

### 1. Study existing skills
```bash
cat ~/.claude/skills/beads/SKILL.md
cat ~/.claude/skills/gemini/SKILL.md
```

### 2. Create `~/.claude/skills/docker/SKILL.md`
```markdown
---
name: docker
description: Manage Docker containers and images. Use when working with containers, building images, or managing Docker services.
---

# Docker Skill

Manage Docker containers, images, and services.

## Prerequisites

` ` `bash
# Verify Docker is installed
docker --version

# Ensure Docker daemon is running
docker info
` ` `

## CLI Reference

### Container Management
` ` `bash
docker ps                           # List running containers
docker ps -a                        # List all containers
docker run -d -p 8080:80 nginx      # Run container in background
docker stop <container>             # Stop container
docker rm <container>               # Remove container
` ` `

### Image Management
` ` `bash
docker images                       # List images
docker build -t myapp .             # Build image
docker pull nginx                   # Pull image
docker rmi <image>                  # Remove image
` ` `

## Common Workflows

### Build and Run
` ` `bash
# Build image from Dockerfile
docker build -t myapp:latest .

# Run the container
docker run -d -p 3000:3000 --name myapp myapp:latest

# View logs
docker logs -f myapp
` ` `

## Best Practices

1. **Use tags** - Always tag images with versions
2. **Clean up** - Remove unused images: `docker image prune`
3. **Use volumes** - Persist data with `-v` flag
4. **Check logs** - Debug with `docker logs -f`
```

### 3. Test it
```bash
# Verify file exists
cat ~/.claude/skills/docker/SKILL.md

# In a new Claude session, ask:
# "Help me build a Docker image for my Node.js app"
```
