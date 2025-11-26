---
name: chrome-devtools
description: Control and inspect Chrome browser using Chrome DevTools Protocol - navigate pages, debug network requests, analyze performance, take screenshots, interact with elements, and automate browser tasks.
---

@~/.claude/lootbox-debug.md

# Chrome DevTools Skill (Code-Mode)

Complete Chrome browser automation and debugging using the Chrome DevTools Protocol. This skill provides access to all Chrome DevTools capabilities for web development, testing, and debugging tasks via lootbox code-mode tools.

## When to Use This Skill

Activate this skill when the user:
- Asks to navigate to a website or take screenshots
- Wants to automate browser interactions (clicking, filling forms)
- Needs to debug network requests or console errors
- Wants to test page performance
- Asks to emulate mobile devices or test responsive designs
- Wants to inspect or analyze web pages

## Lootbox Code-Mode Tools

### Navigation Tools

```
Tool: mcp__lootbox__chrome_devtools__navigate_page
Args:
  - url: string (required) - The URL to navigate to
  - pageId: string (optional) - Specific page/tab ID

Tool: mcp__lootbox__chrome_devtools__new_page
Args:
  - url: string (optional) - URL to open in new tab

Tool: mcp__lootbox__chrome_devtools__close_page
Args:
  - pageId: string (required) - Page/tab ID to close

Tool: mcp__lootbox__chrome_devtools__list_pages
Args: none - Returns all open tabs

Tool: mcp__lootbox__chrome_devtools__select_page
Args:
  - pageId: string (required) - Page/tab ID to focus

Tool: mcp__lootbox__chrome_devtools__wait_for
Args:
  - condition: string (required) - "load", "networkidle", or CSS selector
  - timeout: number (optional) - Max wait time in ms
  - pageId: string (optional)
```

### Interaction Tools

```
Tool: mcp__lootbox__chrome_devtools__click
Args:
  - selector: string (required) - CSS selector to click
  - button: string (optional) - "left", "right", "middle"
  - clickCount: number (optional) - 1 for single, 2 for double
  - pageId: string (optional)

Tool: mcp__lootbox__chrome_devtools__fill
Args:
  - selector: string (required) - CSS selector for input
  - value: string (required) - Text to enter
  - pageId: string (optional)

Tool: mcp__lootbox__chrome_devtools__fill_form
Args:
  - fields: object (required) - Map of selector to value
  - pageId: string (optional)

Tool: mcp__lootbox__chrome_devtools__press_key
Args:
  - key: string (required) - "Enter", "Tab", "Escape", etc.
  - modifiers: array (optional) - ["Control"], ["Shift"], ["Meta"]
  - pageId: string (optional)

Tool: mcp__lootbox__chrome_devtools__hover
Args:
  - selector: string (required) - CSS selector to hover
  - pageId: string (optional)

Tool: mcp__lootbox__chrome_devtools__drag
Args:
  - sourceSelector: string (required) - Element to drag from
  - targetSelector: string (required) - Element to drag to
  - pageId: string (optional)

Tool: mcp__lootbox__chrome_devtools__upload_file
Args:
  - selector: string (required) - File input selector
  - filePath: string (required) - Absolute path to file
  - pageId: string (optional)

Tool: mcp__lootbox__chrome_devtools__handle_dialog
Args:
  - action: string (required) - "accept" or "dismiss"
  - promptText: string (optional) - Text for prompt dialogs
  - pageId: string (optional)
```

### Debugging Tools

```
Tool: mcp__lootbox__chrome_devtools__list_console_messages
Args:
  - pageId: string (optional)
  - types: array (optional) - ["log", "warn", "error", "info"]

Tool: mcp__lootbox__chrome_devtools__get_console_message
Args:
  - messageId: string (required) - Message ID or index
  - pageId: string (optional)

Tool: mcp__lootbox__chrome_devtools__list_network_requests
Args:
  - pageId: string (optional)
  - filter: string (optional) - URL pattern, "status:4xx", etc.

Tool: mcp__lootbox__chrome_devtools__get_network_request
Args:
  - requestId: string (required) - Request ID
  - pageId: string (optional)

Tool: mcp__lootbox__chrome_devtools__evaluate_script
Args:
  - script: string (required) - JavaScript code to execute
  - returnByValue: boolean (optional) - Return result value
  - pageId: string (optional)
```

### Visual Tools

```
Tool: mcp__lootbox__chrome_devtools__take_screenshot
Args:
  - pageId: string (optional)
  - fullPage: boolean (optional) - Capture full page

Tool: mcp__lootbox__chrome_devtools__take_snapshot
Args:
  - pageId: string (optional) - Capture DOM snapshot
```

### Emulation Tools

```
Tool: mcp__lootbox__chrome_devtools__emulate
Args:
  - device: string (required) - Device name (e.g., "iPhone 13")
  - pageId: string (optional)

Tool: mcp__lootbox__chrome_devtools__resize_page
Args:
  - width: number (required) - Viewport width
  - height: number (required) - Viewport height
  - pageId: string (optional)
```

### Performance Tools

```
Tool: mcp__lootbox__chrome_devtools__performance_start_trace
Args:
  - pageId: string (optional)

Tool: mcp__lootbox__chrome_devtools__performance_stop_trace
Args:
  - pageId: string (optional)

Tool: mcp__lootbox__chrome_devtools__performance_analyze_insight
Args:
  - pageId: string (optional)
```

## Common Workflows

### Take a Screenshot
```
1. Navigate: mcp__lootbox__chrome_devtools__navigate_page
     url: "https://example.com"
2. Wait: mcp__lootbox__chrome_devtools__wait_for
     condition: "networkidle"
3. Screenshot: mcp__lootbox__chrome_devtools__take_screenshot
```

### Fill and Submit a Form
```
1. Navigate to form page
2. Fill form: mcp__lootbox__chrome_devtools__fill_form
     fields: {"#email": "user@example.com", "#password": "pass123"}
3. Submit: mcp__lootbox__chrome_devtools__click
     selector: "button[type='submit']"
4. Wait: mcp__lootbox__chrome_devtools__wait_for
     condition: "networkidle"
```

### Debug Network Issues
```
1. Navigate to page
2. List requests: mcp__lootbox__chrome_devtools__list_network_requests
     filter: "status:4xx,5xx"
3. Get details: mcp__lootbox__chrome_devtools__get_network_request
     requestId: <failed-request-id>
```

### Check Console Errors
```
1. Navigate to page
2. Get errors: mcp__lootbox__chrome_devtools__list_console_messages
     types: ["error"]
```

### Test Mobile Viewport
```
1. Emulate: mcp__lootbox__chrome_devtools__emulate
     device: "iPhone 13"
2. Navigate to page
3. Screenshot: mcp__lootbox__chrome_devtools__take_screenshot
```

### Performance Analysis
```
1. Start trace: mcp__lootbox__chrome_devtools__performance_start_trace
2. Navigate and interact with page
3. Stop trace: mcp__lootbox__chrome_devtools__performance_stop_trace
4. Analyze: mcp__lootbox__chrome_devtools__performance_analyze_insight
```

## Example Prompts That Trigger This Skill

- "Take a screenshot of example.com"
- "Navigate to google.com and search for 'claude'"
- "Fill out the login form on staging.example.com"
- "Check if there are any console errors on my site"
- "What network requests fail on the dashboard page?"
- "Test how my site looks on iPhone 13"
- "Analyze the performance of our homepage"
- "Click the submit button and take a screenshot"

## Best Practices

1. **Always wait after navigation** - Use `wait_for` with "networkidle" or specific selectors
2. **Use specific CSS selectors** - Prefer IDs and data-testid attributes
3. **Take screenshots for verification** - Visual confirmation is valuable
4. **Check console after interactions** - Verify no errors occurred
5. **Handle timeouts gracefully** - Set appropriate timeout values
6. **Clean up tabs** - Close pages when done to free resources
