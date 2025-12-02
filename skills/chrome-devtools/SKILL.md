---
name: chrome-devtools
description: Control and inspect Chrome browser using Chrome DevTools Protocol - navigate pages, debug network requests, analyze performance, take screenshots, interact with elements, and automate browser tasks.
---

# Chrome DevTools Skill (Code-Mode)

Complete Chrome browser automation and debugging using the Chrome DevTools Protocol. This skill provides access to all Chrome DevTools capabilities for web development, testing, and debugging tasks via cm code-mode tools.

## When to Use This Skill

Activate this skill when the user:
- Asks to navigate to a website or take screenshots
- Wants to automate browser interactions (clicking, filling forms)
- Needs to debug network requests or console errors
- Wants to test page performance
- Asks to emulate mobile devices or test responsive designs
- Wants to inspect or analyze web pages

## cm Code-Mode Tools

### Navigation Tools

```
Tool: mcp__cm__call_tool({ name: "chrome_navigate_page", args: {...} })
Args:
  - url: string (required) - The URL to navigate to
  - pageId: string (optional) - Specific page/tab ID

Tool: mcp__cm__call_tool({ name: "chrome_new_page", args: {...} })
Args:
  - url: string (optional) - URL to open in new tab

Tool: mcp__cm__call_tool({ name: "chrome_close_page", args: {...} })
Args:
  - pageId: string (required) - Page/tab ID to close

Tool: mcp__cm__call_tool({ name: "chrome_list_pages", args: {...} })
Args: none - Returns all open tabs

Tool: mcp__cm__call_tool({ name: "chrome_select_page", args: {...} })
Args:
  - pageId: string (required) - Page/tab ID to focus

Tool: mcp__cm__call_tool({ name: "chrome_wait_for", args: {...} })
Args:
  - condition: string (required) - "load", "networkidle", or CSS selector
  - timeout: number (optional) - Max wait time in ms
  - pageId: string (optional)
```

### Interaction Tools

```
Tool: mcp__cm__call_tool({ name: "chrome_click", args: {...} })
Args:
  - selector: string (required) - CSS selector to click
  - button: string (optional) - "left", "right", "middle"
  - clickCount: number (optional) - 1 for single, 2 for double
  - pageId: string (optional)

Tool: mcp__cm__call_tool({ name: "chrome_fill", args: {...} })
Args:
  - selector: string (required) - CSS selector for input
  - value: string (required) - Text to enter
  - pageId: string (optional)

Tool: mcp__cm__call_tool({ name: "chrome_fill_form", args: {...} })
Args:
  - fields: object (required) - Map of selector to value
  - pageId: string (optional)

Tool: mcp__cm__call_tool({ name: "chrome_press_key", args: {...} })
Args:
  - key: string (required) - "Enter", "Tab", "Escape", etc.
  - modifiers: array (optional) - ["Control"], ["Shift"], ["Meta"]
  - pageId: string (optional)

Tool: mcp__cm__call_tool({ name: "chrome_hover", args: {...} })
Args:
  - selector: string (required) - CSS selector to hover
  - pageId: string (optional)

Tool: mcp__cm__call_tool({ name: "chrome_drag", args: {...} })
Args:
  - sourceSelector: string (required) - Element to drag from
  - targetSelector: string (required) - Element to drag to
  - pageId: string (optional)

Tool: mcp__cm__call_tool({ name: "chrome_upload_file", args: {...} })
Args:
  - selector: string (required) - File input selector
  - filePath: string (required) - Absolute path to file
  - pageId: string (optional)

Tool: mcp__cm__call_tool({ name: "chrome_handle_dialog", args: {...} })
Args:
  - action: string (required) - "accept" or "dismiss"
  - promptText: string (optional) - Text for prompt dialogs
  - pageId: string (optional)
```

### Debugging Tools

```
Tool: mcp__cm__call_tool({ name: "chrome_list_console_messages", args: {...} })
Args:
  - pageId: string (optional)
  - types: array (optional) - ["log", "warn", "error", "info"]

Tool: mcp__cm__call_tool({ name: "chrome_get_console_message", args: {...} })
Args:
  - messageId: string (required) - Message ID or index
  - pageId: string (optional)

Tool: mcp__cm__call_tool({ name: "chrome_list_network_requests", args: {...} })
Args:
  - pageId: string (optional)
  - filter: string (optional) - URL pattern, "status:4xx", etc.

Tool: mcp__cm__call_tool({ name: "chrome_get_network_request", args: {...} })
Args:
  - requestId: string (required) - Request ID
  - pageId: string (optional)

Tool: mcp__cm__call_tool({ name: "chrome_evaluate_script", args: {...} })
Args:
  - script: string (required) - JavaScript code to execute
  - returnByValue: boolean (optional) - Return result value
  - pageId: string (optional)
```

### Visual Tools

```
Tool: mcp__cm__call_tool({ name: "chrome_take_screenshot", args: {...} })
Args:
  - pageId: string (optional)
  - fullPage: boolean (optional) - Capture full page

Tool: mcp__cm__call_tool({ name: "chrome_take_snapshot", args: {...} })
Args:
  - pageId: string (optional) - Capture DOM snapshot
```

### Emulation Tools

```
Tool: mcp__cm__call_tool({ name: "chrome_emulate", args: {...} })
Args:
  - device: string (required) - Device name (e.g., "iPhone 13")
  - pageId: string (optional)

Tool: mcp__cm__call_tool({ name: "chrome_resize_page", args: {...} })
Args:
  - width: number (required) - Viewport width
  - height: number (required) - Viewport height
  - pageId: string (optional)
```

### Performance Tools

```
Tool: mcp__cm__call_tool({ name: "chrome_performance_start_trace", args: {...} })
Args:
  - pageId: string (optional)

Tool: mcp__cm__call_tool({ name: "chrome_performance_stop_trace", args: {...} })
Args:
  - pageId: string (optional)

Tool: mcp__cm__call_tool({ name: "chrome_performance_analyze_insight", args: {...} })
Args:
  - pageId: string (optional)
```

## Common Workflows

### Take a Screenshot
```
1. Navigate: mcp__cm__call_tool({ name: "chrome_navigate_page", args: {...} })
     url: "https://example.com"
2. Wait: mcp__cm__call_tool({ name: "chrome_wait_for", args: {...} })
     condition: "networkidle"
3. Screenshot: mcp__cm__call_tool({ name: "chrome_take_screenshot", args: {...} })
```

### Fill and Submit a Form
```
1. Navigate to form page
2. Fill form: mcp__cm__call_tool({ name: "chrome_fill_form", args: {...} })
     fields: {"#email": "user@example.com", "#password": "pass123"}
3. Submit: mcp__cm__call_tool({ name: "chrome_click", args: {...} })
     selector: "button[type='submit']"
4. Wait: mcp__cm__call_tool({ name: "chrome_wait_for", args: {...} })
     condition: "networkidle"
```

### Debug Network Issues
```
1. Navigate to page
2. List requests: mcp__cm__call_tool({ name: "chrome_list_network_requests", args: {...} })
     filter: "status:4xx,5xx"
3. Get details: mcp__cm__call_tool({ name: "chrome_get_network_request", args: {...} })
     requestId: <failed-request-id>
```

### Check Console Errors
```
1. Navigate to page
2. Get errors: mcp__cm__call_tool({ name: "chrome_list_console_messages", args: {...} })
     types: ["error"]
```

### Test Mobile Viewport
```
1. Emulate: mcp__cm__call_tool({ name: "chrome_emulate", args: {...} })
     device: "iPhone 13"
2. Navigate to page
3. Screenshot: mcp__cm__call_tool({ name: "chrome_take_screenshot", args: {...} })
```

### Performance Analysis
```
1. Start trace: mcp__cm__call_tool({ name: "chrome_performance_start_trace", args: {...} })
2. Navigate and interact with page
3. Stop trace: mcp__cm__call_tool({ name: "chrome_performance_stop_trace", args: {...} })
4. Analyze: mcp__cm__call_tool({ name: "chrome_performance_analyze_insight", args: {...} })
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
