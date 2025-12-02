---
name: design-system
description: Iteratively build design systems with progressive layers (Foundation → Primitives → Components → Patterns → Pages). Track design decisions, generate CSS/Tailwind output, and preview visually.
---

# Design System Tools

Build complete design systems iteratively, following a progressive workflow inspired by Storybook and design token standards. Like `long_agent` for code, this toolset tracks design decisions across sessions.

## Core Concepts

| Concept | Purpose |
|---------|---------|
| **Design Tokens** | JSON structure tracking all design decisions |
| **Progressive Layers** | Foundation → Primitives → Components → Patterns → Pages |
| **Iterations** | History of changes for review/rollback |
| **Outputs** | Generated CSS variables, Tailwind config, JSON tokens |
| **Validation** | Check consistency before finalizing layers |

## Progressive Layer Workflow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌──────────┐     ┌───────┐
│ Foundation  │ ──► │ Primitives  │ ──► │ Components  │ ──► │ Patterns │ ──► │ Pages │
└─────────────┘     └─────────────┘     └─────────────┘     └──────────┘     └───────┘
     │                    │                   │                  │              │
  colors              buttons              cards             navigation    dashboard
  typography          inputs               modals            sidebar       settings
  spacing             badges               dropdowns         forms         list/detail
  borders             icons                tooltips          layouts
  shadows
```

**Rule: Complete and finalize each layer before moving to the next.**

## cm Code-Mode Tools

### Initialize Design System
```
Tool: mcp__cm__call_tool({ name: "design_system_init_design_system", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
  - name: string (required) - Name of the design system
  - description: string (optional) - Description
```
Creates `design_tokens.json`, `design-progress.txt`, and `output/` directory.

### Get Design Status
```
Tool: mcp__cm__call_tool({ name: "design_system_get_design_status", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
```
Returns current layer, progress summary, and what to do next.

### Define Colors
```
Tool: mcp__cm__call_tool({ name: "design_system_define_colors", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
  - colors: object (required) - Color definitions {name: {value, description?, category?}}
  - notes: string (optional) - Notes about this change
```
Add/update color palette. Categories: `primitive`, `semantic`, `component`.

### Define Typography
```
Tool: mcp__cm__call_tool({ name: "design_system_define_typography", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
  - typography: object (required) - Typography definitions
  - notes: string (optional) - Notes about this change
```
Add/update typography scale (fontFamily, fontSize, fontWeight, lineHeight, letterSpacing).

### Define Spacing
```
Tool: mcp__cm__call_tool({ name: "design_system_define_spacing", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
  - spacing: object (required) - Spacing definitions {name: {value, description?}}
  - notes: string (optional) - Notes about this change
```
Add/update spacing scale.

### Define Foundation Tokens
```
Tool: mcp__cm__call_tool({ name: "design_system_define_foundation_tokens", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
  - category: string (required) - "borders" | "shadows" | "animation"
  - tokens: object (required) - Token definitions {name: value}
  - notes: string (optional) - Notes about this change
```
Add borders, shadows, or animation tokens.

### Add Component
```
Tool: mcp__cm__call_tool({ name: "design_system_add_component", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
  - layer: string (required) - "primitives" | "components" | "patterns"
  - name: string (required) - Component name
  - component: object (required) - {description?, variants?, states?, tokens}
  - notes: string (optional) - Notes about this component
```
Add component to the specified layer.

### Finalize Layer
```
Tool: mcp__cm__call_tool({ name: "design_system_finalize_layer", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
  - layer: string (required) - Layer to finalize
  - notes: string (optional) - Notes about finalizing
```
Mark layer complete and progress to next. **Validates layer has required content.**

### Generate Output
```
Tool: mcp__cm__call_tool({ name: "design_system_generate_output", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
  - formats: string[] (optional) - ["css", "tailwind", "json"] (default: all)
```
Generate CSS variables, Tailwind config, and/or JSON tokens.

### Generate Preview
```
Tool: mcp__cm__call_tool({ name: "design_system_generate_preview", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
```
Generate HTML preview page showing all design tokens visually.

### Validate Tokens
```
Tool: mcp__cm__call_tool({ name: "design_system_validate_tokens", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
```
Check for consistency issues (missing tokens, unit mismatches, etc.).

### Get Iterations
```
Tool: mcp__cm__call_tool({ name: "design_system_get_iterations", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
  - limit: number (optional) - Max iterations to return (default: 20)
```
Get history of design changes.

### Update Design Progress
```
Tool: mcp__cm__call_tool({ name: "design_system_update_design_progress", args: {...} })
Args:
  - project_path: string (required) - Path to project directory
  - session_number: number (required) - Session number
  - work_done: string[] (required) - Work completed
  - decisions: string[] (optional) - Design decisions made
  - next_steps: string[] (optional) - Suggested next steps
```
Update the progress file for session handoff.

## Example Workflow

### 1. Initialize Project
```
Use: mcp__cm__call_tool({ name: "design_system_init_design_system", args: {...} })
Args:
  project_path: "/projects/my-app/design-system"
  name: "MyApp Design System"
  description: "Design tokens for MyApp web application"
```

### 2. Define Foundation - Colors
```
Use: mcp__cm__call_tool({ name: "design_system_define_colors", args: {...} })
Args:
  project_path: "/projects/my-app/design-system"
  colors: {
    "gray-50": {"value": "#f9fafb", "category": "primitive"},
    "gray-100": {"value": "#f3f4f6", "category": "primitive"},
    "gray-900": {"value": "#111827", "category": "primitive"},
    "blue-500": {"value": "#3b82f6", "category": "primitive"},
    "background": {"value": "#ffffff", "category": "semantic"},
    "foreground": {"value": "#111827", "category": "semantic"},
    "primary": {"value": "#3b82f6", "category": "semantic"},
    "muted": {"value": "#f3f4f6", "category": "semantic"}
  }
  notes: "Initial color palette based on Tailwind defaults"
```

### 3. Define Foundation - Typography
```
Use: mcp__cm__call_tool({ name: "design_system_define_typography", args: {...} })
Args:
  project_path: "/projects/my-app/design-system"
  typography: {
    "sans": {"fontFamily": "Inter, system-ui, sans-serif"},
    "mono": {"fontFamily": "JetBrains Mono, monospace"},
    "xs": {"fontSize": "0.75rem", "lineHeight": "1rem"},
    "sm": {"fontSize": "0.875rem", "lineHeight": "1.25rem"},
    "base": {"fontSize": "1rem", "lineHeight": "1.5rem"},
    "lg": {"fontSize": "1.125rem", "lineHeight": "1.75rem"},
    "xl": {"fontSize": "1.25rem", "lineHeight": "1.75rem"},
    "2xl": {"fontSize": "1.5rem", "lineHeight": "2rem"}
  }
```

### 4. Define Foundation - Spacing
```
Use: mcp__cm__call_tool({ name: "design_system_define_spacing", args: {...} })
Args:
  project_path: "/projects/my-app/design-system"
  spacing: {
    "0": {"value": "0"},
    "1": {"value": "0.25rem", "description": "4px"},
    "2": {"value": "0.5rem", "description": "8px"},
    "3": {"value": "0.75rem", "description": "12px"},
    "4": {"value": "1rem", "description": "16px"},
    "6": {"value": "1.5rem", "description": "24px"},
    "8": {"value": "2rem", "description": "32px"},
    "12": {"value": "3rem", "description": "48px"}
  }
```

### 5. Validate and Preview
```
Use: mcp__cm__call_tool({ name: "design_system_validate_tokens", args: {...} })
Args:
  project_path: "/projects/my-app/design-system"

Use: mcp__cm__call_tool({ name: "design_system_generate_preview", args: {...} })
Args:
  project_path: "/projects/my-app/design-system"
```

### 6. Finalize Foundation Layer
```
Use: mcp__cm__call_tool({ name: "design_system_finalize_layer", args: {...} })
Args:
  project_path: "/projects/my-app/design-system"
  layer: "foundation"
  notes: "Foundation complete with colors, typography, and spacing"
```

### 7. Add Primitives
```
Use: mcp__cm__call_tool({ name: "design_system_add_component", args: {...} })
Args:
  project_path: "/projects/my-app/design-system"
  layer: "primitives"
  name: "button"
  component: {
    "description": "Button primitive with variants",
    "variants": {
      "primary": {"background": "var(--color-primary)", "color": "white"},
      "secondary": {"background": "var(--color-muted)", "color": "var(--color-foreground)"},
      "ghost": {"background": "transparent", "color": "var(--color-foreground)"}
    },
    "states": {
      "hover": {"opacity": "0.9"},
      "disabled": {"opacity": "0.5", "cursor": "not-allowed"}
    },
    "tokens": {
      "padding": "var(--spacing-2) var(--spacing-4)",
      "border-radius": "var(--border-md)",
      "font-size": "var(--text-sm)",
      "font-weight": "500"
    }
  }
```

### 8. Generate Final Outputs
```
Use: mcp__cm__call_tool({ name: "design_system_generate_output", args: {...} })
Args:
  project_path: "/projects/my-app/design-system"
  formats: ["css", "tailwind", "json"]
```

## File Structure Created

```
design-system/
├── design_tokens.json    # All design decisions
├── design-progress.txt   # Session history
└── output/
    ├── variables.css     # CSS custom properties
    ├── tailwind.config.js # Tailwind theme extension
    ├── tokens.json       # Raw JSON export
    └── preview.html      # Visual preview
```

## Best Practices

1. **Progressive Layers** - Complete foundation before primitives, primitives before components
2. **Semantic Naming** - Use `primary`, `background`, `muted` not `blue-500`
3. **Document Decisions** - Add descriptions and notes explaining choices
4. **Validate Early** - Run `validate_tokens` before finalizing
5. **Preview Often** - Generate preview after major changes
6. **Consistent Units** - Stick to rem or px, don't mix
7. **Session Handoff** - Update progress file before ending session

## Trigger Phrases

Use this skill when user mentions:
- "design system", "design tokens"
- "color palette", "typography scale"
- "spacing scale", "build a theme"
- "tailwind config", "css variables"
- "component library foundations"
- "storybook tokens"
