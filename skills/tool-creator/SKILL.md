---
name: tool-creator
description: Guide for creating new lootbox tools and skills. Use when user wants to create a tool, add a new capability, extend lootbox, or asks how to create tools/skills.
---

# Tool Creator Skill

A step-by-step guide for creating new lootbox tools and skills. This skill emphasizes **learning from existing examples** rather than static templates.

## When to Use This Skill

Activate when user wants to:
- Create a new tool or skill
- Add new capability to lootbox
- Understand how tools/skills work
- Extend lootbox functionality

**Trigger phrases:** "create a tool", "make a tool", "new tool", "create a skill", "add lootbox tool", "extend lootbox", "how to create tool"

---

## The 4-Step Process

### Step 1: Study Existing Tools

**BEFORE writing any code**, read these files to understand the patterns:

| File | Purpose |
|------|---------|
| `.lootbox/tools/gemini.ts` | Complete tool example with all patterns |
| `.lootbox/tools/shared/logging.ts` | Shared logging utilities |
| `.lootbox/tools/shared/types.ts` | Common types (ProgressCallback, etc.) |
| `.lootbox/tools/basic_memory.ts` | CLI tool integration example |
| `.lootbox/tools/chrome_devtools.ts` | WebSocket/process management example |

**Key patterns to observe:**
```typescript
// 1. Import shared utilities
import { createLogger, extractErrorMessage, type ProgressCallback } from "./shared/index.ts";

// 2. Create logger for this tool
const log = createLogger("tool_name");

// 3. Optional: Progress callback for long operations
let globalProgressCallback: ProgressCallback | null = null;
export function setProgressCallback(callback: ProgressCallback | null): void {
  globalProgressCallback = callback;
}

// 4. Export async functions with typed args and returns
export async function my_function(args: {
  required_param: string;
  optional_param?: number;
}): Promise<{ success: boolean; result?: string; error?: string }> {
  log.call("my_function", args);
  const { required_param, optional_param } = args;

  try {
    // Implementation
    const result = await doWork(required_param);
    log.success("my_function", result);
    return { success: true, result };
  } catch (error) {
    const err = extractErrorMessage(error);
    log.error("my_function", err);
    return { success: false, error: err };
  }
}
```

### Step 2: Create the Tool File

**Location:** `.lootbox/tools/<tool_name>.ts`

1. Create the file following patterns from Step 1
2. Use snake_case for:
   - Filename: `my_tool.ts`
   - Function names: `do_something()`
   - Parameter names: `file_path`, `output_format`
3. Every function must:
   - Be `async` and `export`ed
   - Take a single typed argument object
   - Return `{ success: boolean; ...result fields; error?: string }`
   - Call `log.call()` at start
   - Call `log.success()` or `log.error()` before returning

### Step 3: Create the Skill

**BEFORE writing**, read these skill examples:

| File | Learn About |
|------|-------------|
| `~/.claude/skills/gemini-research/SKILL.md` | Tool documentation format |
| `~/.claude/skills/gemini-think/SKILL.md` | When-to-use patterns |
| `~/.claude/skills/memory/SKILL.md` | Trigger patterns |
| `~/.claude/skills-rules.md` | Quick reference format |

**Create:** `~/.claude/skills/<skill_name>/SKILL.md`

**Required structure:**
```markdown
---
name: skill-name
description: Brief description with trigger keywords for discovery.
---

# Skill Name

Brief overview.

## When to Use This Skill

- Trigger phrases and scenarios
- When NOT to use

## Tools Reference

### tool_name
` ` `
Tool: mcp__lootbox__namespace__tool_name
Args:
  - arg_name: type (required/optional) - description
` ` `
Brief description.

## Example Workflows

[Show common usage patterns]

## Best Practices

[Tips and guidelines]
```

### Step 4: Register the Skill

**Two files must be updated:**

#### 4a. Add permission in `~/.claude/settings.json`

Add to the `permissions.allow` array:
```json
{
  "permissions": {
    "allow": [
      "Skill(existing-skill)",
      "Skill(your-new-skill)",  // <-- Add this
      "mcp__lootbox"
    ]
  }
}
```

#### 4b. Add to `~/.claude/skills-rules.md`

Add an entry following this format:
```markdown
## skill-name (brief category)
**Triggers:** keyword1, keyword2, "phrase trigger", action words
**When:** Description of when to use this skill.
```

---

## Quick Reference: Tool Structure

```
.lootbox/tools/
├── shared/
│   ├── index.ts         # Re-exports all shared utilities
│   ├── logging.ts       # createLogger() function
│   └── types.ts         # ProgressCallback, common types
├── gemini.ts            # Example: API/CLI integration
├── basic_memory.ts      # Example: CLI tool wrapper
├── chrome_devtools.ts   # Example: WebSocket management
└── your_tool.ts         # Your new tool
```

## Quick Reference: Skill Structure

```
~/.claude/skills/
├── your-skill/
│   └── SKILL.md         # Main skill documentation
├── gemini-research/     # Example: web search skill
├── gemini-think/        # Example: analysis skill
└── memory/              # Example: state management skill
```

## Checklist

Before considering the tool/skill complete:

- [ ] Tool file created in `.lootbox/tools/`
- [ ] Uses `createLogger()` from shared
- [ ] All functions export async with typed args/returns
- [ ] Error handling with `extractErrorMessage()`
- [ ] `log.call()`, `log.success()`, `log.error()` in each function
- [ ] SKILL.md created with proper frontmatter
- [ ] Tool documentation with Args format
- [ ] Permission added to `settings.json`
- [ ] Entry added to `skills-rules.md`
- [ ] Tested the tool works via skill invocation

---

## Example: Creating a "weather" Tool

### 1. Study existing tools
```
Read .lootbox/tools/gemini.ts
Read .lootbox/tools/shared/logging.ts
```

### 2. Create `.lootbox/tools/weather.ts`
```typescript
import { createLogger, extractErrorMessage } from "./shared/index.ts";

const log = createLogger("weather");

export async function get_forecast(args: {
  location: string;
  days?: number;
}): Promise<{ success: boolean; forecast?: string; error?: string }> {
  log.call("get_forecast", args);
  const { location, days = 3 } = args;

  try {
    // Implementation here
    const forecast = await fetchWeather(location, days);
    log.success("get_forecast", forecast);
    return { success: true, forecast };
  } catch (error) {
    const err = extractErrorMessage(error);
    log.error("get_forecast", err);
    return { success: false, error: err };
  }
}
```

### 3. Create `~/.claude/skills/weather/SKILL.md`
```markdown
---
name: weather
description: Get weather forecasts. Use when user asks about weather, forecast, temperature.
---

# Weather Skill

## Tools Reference

### get_forecast
` ` `
Tool: mcp__lootbox__weather__get_forecast
Args:
  - location: string (required) - City or location name
  - days: number (optional, default: 3) - Days to forecast
` ` `
```

### 4. Register
- Add `"Skill(weather)"` to `settings.json`
- Add weather entry to `skills-rules.md`
