---
name: chrome-devtools
description: Control and inspect Chrome browser using Chrome DevTools Protocol - navigate pages, debug network requests, analyze performance, take screenshots, interact with elements, and automate browser tasks.
---

# Chrome DevTools Skill (Code-Mode)

Complete Chrome browser automation and debugging using the Chrome DevTools Protocol. This skill provides access to all Chrome DevTools capabilities for web development, testing, and debugging tasks via cm code-mode tools.

## Prerequisites

**Chrome must be running with remote debugging enabled:**

```bash
# macOS
/Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome --remote-debugging-port=9222

# Linux
google-chrome --remote-debugging-port=9222

# Windows
"C:\Program Files\Google\Chrome\Application\chrome.exe" --remote-debugging-port=9222
```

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
Tool: mcp__cm__call_tool({ name: "chrome_navigate", args: {...} })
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
  - selector: string (optional) - CSS selector to wait for
  - timeout: number (optional) - Max wait time in ms (default 30000)
  - pageId: string (optional)
```

### Interaction Tools

```
Tool: mcp__cm__call_tool({ name: "chrome_click", args: {...} })
Args:
  - selector: string (required) - CSS selector to click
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
  - modifiers: array (optional) - ["ctrl", "alt", "shift", "meta"]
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
  - accept: boolean (required) - true to accept, false to dismiss
  - promptText: string (optional) - Text for prompt dialogs
  - pageId: string (optional)
```

### Debugging Tools

```
Tool: mcp__cm__call_tool({ name: "chrome_console_messages", args: {...} })
Args:
  - pageId: string (optional)
  - types: array (optional) - ["log", "warn", "error", "info"]

Tool: mcp__cm__call_tool({ name: "chrome_get_console_message", args: {...} })
Args:
  - index: number (required) - Message index
  - pageId: string (optional)

Tool: mcp__cm__call_tool({ name: "chrome_network_requests", args: {...} })
Args:
  - pageId: string (optional)
  - filter: string (optional) - URL pattern

Tool: mcp__cm__call_tool({ name: "chrome_get_network_request", args: {...} })
Args:
  - requestId: string (required) - Request ID
  - pageId: string (optional)

Tool: mcp__cm__call_tool({ name: "chrome_evaluate", args: {...} })
Args:
  - script: string (optional) - JavaScript code to execute
  - function: string (optional) - Function to call
  - args: string (optional) - Arguments for the function
  - pageId: string (optional)
```

### Visual Tools

```
Tool: mcp__cm__call_tool({ name: "chrome_screenshot", args: {...} })
Args:
  - pageId: string (optional)
  - fullPage: boolean (optional) - Capture full page

Tool: mcp__cm__call_tool({ name: "chrome_snapshot", args: {...} })
Args:
  - selector: string (optional) - CSS selector (default: body)
  - pageId: string (optional) - Capture DOM snapshot (HTML)
```

### Emulation Tools

```
Tool: mcp__cm__call_tool({ name: "chrome_emulate", args: {...} })
Args:
  - device: string (required) - Device name: "iphone", "iphone 12", "iphone 14", "ipad", "ipad pro", "desktop", "laptop", "pixel 5", "galaxy s21"
  - pageId: string (optional)

Tool: mcp__cm__call_tool({ name: "chrome_resize", args: {...} })
Args:
  - width: number (required) - Viewport width
  - height: number (required) - Viewport height
  - pageId: string (optional)
```

### Performance Tools

```
Tool: mcp__cm__call_tool({ name: "chrome_performance_start", args: {...} })
Args:
  - categories: array (optional) - Trace categories
  - pageId: string (optional)

Tool: mcp__cm__call_tool({ name: "chrome_performance_stop", args: {...} })
Args:
  - pageId: string (optional)

Tool: mcp__cm__call_tool({ name: "chrome_performance_analyze", args: {...} })
Args:
  - pageId: string (optional)
```

## Common Workflows

### Take a Screenshot
```
1. Navigate: mcp__cm__call_tool({ name: "chrome_navigate", args: { url: "https://example.com" } })
2. Wait: mcp__cm__call_tool({ name: "chrome_wait_for", args: { selector: "body" } })
3. Screenshot: mcp__cm__call_tool({ name: "chrome_screenshot", args: {} })
```

### Fill and Submit a Form
```
1. Navigate to form page
2. Fill form: mcp__cm__call_tool({ name: "chrome_fill_form", args: { fields: {"#email": "user@example.com", "#password": "pass123"} } })
3. Submit: mcp__cm__call_tool({ name: "chrome_click", args: { selector: "button[type='submit']" } })
4. Wait: mcp__cm__call_tool({ name: "chrome_wait_for", args: { selector: ".success-message" } })
```

### Debug Network Issues
```
1. Navigate to page
2. List requests: mcp__cm__call_tool({ name: "chrome_network_requests", args: {} })
3. Get details: mcp__cm__call_tool({ name: "chrome_get_network_request", args: { requestId: "<request-id>" } })
```

### Check Console Errors
```
1. Navigate to page
2. Get errors: mcp__cm__call_tool({ name: "chrome_console_messages", args: { types: ["error"] } })
```

### Test Mobile Viewport
```
1. Emulate: mcp__cm__call_tool({ name: "chrome_emulate", args: { device: "iphone 14" } })
2. Navigate to page
3. Screenshot: mcp__cm__call_tool({ name: "chrome_screenshot", args: {} })
```

### Performance Analysis
```
1. Start trace: mcp__cm__call_tool({ name: "chrome_performance_start", args: {} })
2. Navigate and interact with page
3. Stop trace: mcp__cm__call_tool({ name: "chrome_performance_stop", args: {} })
4. Analyze: mcp__cm__call_tool({ name: "chrome_performance_analyze", args: {} })
```

## Example Prompts That Trigger This Skill

- "Take a screenshot of example.com"
- "Navigate to google.com and search for 'claude'"
- "Fill out the login form on staging.example.com"
- "Check if there are any console errors on my site"
- "What network requests fail on the dashboard page?"
- "Test how my site looks on iPhone 14"
- "Analyze the performance of our homepage"
- "Click the submit button and take a screenshot"

## Troubleshooting

### "Unable to connect" Error

Chrome is not running with remote debugging. Start Chrome with:
```bash
/Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome --remote-debugging-port=9222
```

### "No browser page found" Error

Chrome is running but no tabs are open. Open a tab in Chrome first or use `chrome_new_page`.

## Best Practices

1. **Always wait after navigation** - Use `chrome_wait_for` with specific selectors
2. **Use specific CSS selectors** - Prefer IDs and data-testid attributes
3. **Take screenshots for verification** - Visual confirmation is valuable
4. **Check console after interactions** - Verify no errors occurred
5. **Handle timeouts gracefully** - Set appropriate timeout values
6. **Clean up tabs** - Close pages when done to free resources
