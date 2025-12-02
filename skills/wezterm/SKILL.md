---
name: wezterm
description: "Generate, manage, and optimize WezTerm terminal configurations. Create keybindings, layouts, themes, SSH domains, and get optimization tips. Use when configuring WezTerm, adding features, or troubleshooting."
---

# WezTerm Skill

Generate, customize, and optimize WezTerm terminal emulator configurations. WezTerm is a GPU-accelerated, cross-platform terminal with Lua scripting, built-in multiplexing, and extensive customization options.

## When to Use This Skill

- Configuring WezTerm from scratch or customizing existing config
- Adding keybindings, layouts, or themes
- Setting up SSH domains for remote work
- Optimizing WezTerm performance
- Learning WezTerm features and best practices

**Trigger phrases:** "wezterm", "terminal config", "wezterm keybindings", "wezterm theme", "wezterm ssh", "wezterm layout", "wezterm performance"

## WezTerm Overview

**Config Location:**
- macOS/Linux: `~/.config/wezterm/wezterm.lua` (preferred)
- Alternative: `~/.wezterm.lua`

**Key Features:**
- Hot-reload configuration (no restart needed)
- Built-in multiplexer (tabs, panes, workspaces)
- 700+ built-in color schemes
- Lua 5.4 scripting
- SSH domains for persistent remote sessions
- Image protocol support (iTerm2, Kitty, Sixel)

**Debug Overlay:** Press `CTRL+SHIFT+L` for Lua REPL and logs

## cm Code-Mode Tools

### Configuration Generation

#### generate_config
```
Tool: mcp__cm__call_tool({ name: "wezterm_generate_config", args: {...} })
Args:
  - color_scheme: string (optional, default: "Catppuccin Mocha")
  - font: string (optional, default: "JetBrains Mono")
  - font_size: number (optional, default: 14)
  - leader_key: string (optional, default: "a")
  - style: "minimal" | "fancy" | "default" (optional, default: "minimal")
  - include_keybindings: boolean (optional, default: true)
  - include_status_bar: boolean (optional, default: true)
```
Generate a complete WezTerm configuration with specified preferences.

#### generate_keybindings
```
Tool: mcp__cm__call_tool({ name: "wezterm_generate_keybindings", args: {...} })
Args:
  - style: "tmux" | "vim" | "emacs" | "minimal" (optional, default: "tmux")
  - leader: string (optional, default: "a")
  - leader_mod: "CTRL" | "ALT" | "CMD" (optional, default: "CTRL")
```
Generate keybindings based on preferred style.

#### generate_ssh_domain
```
Tool: mcp__cm__call_tool({ name: "wezterm_generate_ssh_domain", args: {...} })
Args:
  - name: string (required) - Domain name
  - host: string (required) - Remote hostname or IP
  - username: string (required) - SSH username
  - port: number (optional, default: 22)
  - multiplexing: boolean (optional, default: false) - Enable WezTerm multiplexing
```
Generate SSH domain configuration for persistent remote sessions.

### Snippets & Templates

#### get_snippet
```
Tool: mcp__cm__call_tool({ name: "wezterm_get_snippet", args: {...} })
Args:
  - name: string (required) - Snippet name
```
Get a specific configuration snippet.

**Available Snippets:**
- `basic_structure` - Basic config with config_builder
- `font_config` - Font configuration with fallbacks
- `minimal_ui` - Minimal UI with no title bar
- `transparency` - Window transparency and blur
- `background_gradient` - Gradient background effect
- `background_image` - Background image configuration
- `leader_key` - Leader key configuration (tmux-style)
- `pane_navigation` - Vim-style pane navigation
- `pane_splitting` - Pane splitting keybindings
- `pane_resizing` - Pane resizing with Alt+Shift
- `tab_management` - Tab management keybindings
- `launchers` - Fuzzy finders and launchers
- `copy_mode` - Copy mode (vim-style selection)
- `performance_webgpu` - Performance for modern GPUs
- `performance_legacy` - Performance for older hardware
- `ssh_domain` - SSH domain configuration
- `unix_domain` - Unix domain socket for multiplexing
- `tab_bar_config` - Tab bar appearance
- `status_bar` - Custom right status bar
- `tab_titles` - Custom tab titles
- `dynamic_theme` - Auto-switch theme based on macOS appearance
- `gui_startup` - Auto-create layout on startup
- `shell_integration` - Shell integration for semantic zones
- `image_protocol` - Enable inline image display
- `cursor_config` - Cursor appearance and behavior
- `scrollback_editor` - Open scrollback in editor
- `workspace_management` - Workspace creation and switching
- `quick_select` - Quick select mode for URLs, hashes

#### list_snippets
```
Tool: mcp__cm__call_tool({ name: "wezterm_list_snippets", args: {...} })
```
List all available configuration snippets with descriptions.

#### get_layout
```
Tool: mcp__cm__call_tool({ name: "wezterm_get_layout", args: {...} })
Args:
  - name: string (required) - Layout name
```
Get a layout template.

**Available Layouts:**
- `dev` - Editor (60%) + Terminal stack (40%)
- `editor` - Full editor + bottom terminal
- `three_col` - Three equal columns
- `quad` - Four equal panes in a grid
- `main_vertical` - Main pane left (60%) with stack on right

#### list_layouts
```
Tool: mcp__cm__call_tool({ name: "wezterm_list_layouts", args: {...} })
```
List all available layout templates.

### Color Schemes

#### list_color_schemes
```
Tool: mcp__cm__call_tool({ name: "wezterm_list_color_schemes", args: {...} })
Args:
  - style: "dark" | "light" | "all" (optional, default: "all")
```
List popular color schemes with descriptions.

**Popular Schemes:**
- Catppuccin Mocha/Latte
- Dracula
- Tokyo Night
- Gruvbox Dark/Light
- Nord
- One Dark
- Solarized Dark/Light
- rose-pine
- Kanagawa

### Help & Documentation

#### get_help
```
Tool: mcp__cm__call_tool({ name: "wezterm_get_help", args: {...} })
Args:
  - topic: "events" | "actions" | "fonts" | "colors" | "ssh" | "multiplexing" | "plugins" | "overview"
```
Get detailed help for a specific WezTerm topic.

#### get_optimization_tips
```
Tool: mcp__cm__call_tool({ name: "wezterm_get_optimization_tips", args: {...} })
Args:
  - platform: "macos" | "linux" | "windows" (optional, default: "macos")
```
Get platform-specific performance optimization tips.

### Configuration Management

#### read_config
```
Tool: mcp__cm__call_tool({ name: "wezterm_read_config", args: {...} })
```
Read the current WezTerm configuration file.

---

## Example Workflows

### Create a New Configuration

```typescript
// Generate a complete config with custom preferences
const result = await mcp__cm__call_tool({ name: "wezterm_generate_config", args: {...} })({
  color_scheme: "Tokyo Night",
  font: "Fira Code",
  font_size: 13,
  style: "minimal",
  include_keybindings: true,
  include_status_bar: true
});

// Save to file: ~/.config/wezterm/wezterm.lua
```

### Add Vim-Style Keybindings

```typescript
// Generate vim-style keybindings
const bindings = await mcp__cm__call_tool({ name: "wezterm_generate_keybindings", args: {...} })({
  style: "vim",
  leader: "a",
  leader_mod: "CTRL"
});
```

### Set Up SSH Domain

```typescript
// Generate SSH domain for dev server
const ssh = await mcp__cm__call_tool({ name: "wezterm_generate_ssh_domain", args: {...} })({
  name: "dev-server",
  host: "192.168.1.100",
  username: "ubuntu",
  multiplexing: true
});
```

### Add Specific Features

```typescript
// Get a dynamic theme snippet
const theme = await mcp__cm__call_tool({ name: "wezterm_get_snippet", args: {...} })({
  name: "dynamic_theme"
});

// Get status bar configuration
const status = await mcp__cm__call_tool({ name: "wezterm_get_snippet", args: {...} })({
  name: "status_bar"
});

// Get performance settings
const perf = await mcp__cm__call_tool({ name: "wezterm_get_snippet", args: {...} })({
  name: "performance_webgpu"
});
```

### Learn About Features

```typescript
// Get overview of WezTerm
const overview = await mcp__cm__call_tool({ name: "wezterm_get_help", args: {...} })({
  topic: "overview"
});

// Learn about multiplexing
const mux = await mcp__cm__call_tool({ name: "wezterm_get_help", args: {...} })({
  topic: "multiplexing"
});

// Get optimization tips for macOS
const tips = await mcp__cm__call_tool({ name: "wezterm_get_optimization_tips", args: {...} })({
  platform: "macos"
});
```

---

## Key Concepts

### Leader Key (tmux-style)

A leader key avoids conflicts with shell shortcuts. Press Leader, then the action key:

```lua
config.leader = { key = 'a', mods = 'CTRL', timeout_milliseconds = 2000 }
-- CTRL+a then h → navigate left pane
-- CTRL+a then - → split vertical
```

### Workspaces vs Tabs vs Panes

- **Workspace**: Collection of windows (like tmux session)
- **Window**: OS-level window
- **Tab**: Tab within a window
- **Pane**: Split within a tab

### SSH Domains vs Regular SSH

- Regular `ssh`: Session dies when connection drops
- SSH Domain: Runs WezTerm daemon on remote, session persists

### Performance Frontend Options

- `WebGpu`: Modern (Metal/Vulkan/DX12) - fastest
- `OpenGL`: Legacy GPU - fallback for compatibility
- `Software`: CPU rendering - slowest

---

## Common Actions Reference

| Action | Description |
|--------|-------------|
| `act.SplitVertical` | Split pane top/bottom |
| `act.SplitHorizontal` | Split pane left/right |
| `act.ActivatePaneDirection` | Navigate to adjacent pane |
| `act.CloseCurrentPane` | Close active pane |
| `act.TogglePaneZoomState` | Maximize/restore pane |
| `act.SpawnTab` | Create new tab |
| `act.ActivateTab(n)` | Switch to tab n (0-indexed) |
| `act.ShowLauncher` | Open launcher menu |
| `act.ActivateCommandPalette` | Open command palette |
| `act.ActivateCopyMode` | Enter vim-style copy mode |
| `act.QuickSelect` | Quick select URLs/paths |
| `act.PaneSelect` | Show pane number overlay |

---

## Useful Commands

```bash
# List available fonts
wezterm ls-fonts --list-system

# Show current keybindings
wezterm show-keys

# Display image inline
wezterm imgcat /path/to/image.png

# Connect to unix domain
wezterm connect unix

# Connect to SSH domain
wezterm connect my-server
```

---

## Best Practices

1. **Use config_builder()** - Provides better error messages for typos
2. **Hot reload** - Save config file to test changes instantly
3. **Start minimal** - Add features incrementally
4. **Use leader key** - Avoid conflicts with shell shortcuts
5. **Set scrollback limits** - High values increase memory usage
6. **Use WebGpu** - Best performance on modern systems
7. **Name workspaces** - Organize by project or task
