---
name: gemini-image
description: Analyze images using Gemini Pro's vision capabilities. Use when user wants to describe, analyze, extract text from, or ask questions about images. Supports local files and URLs.
---

# Gemini Image Analysis Skill

Analyze images using Gemini Pro's powerful vision capabilities. Supports both local files and remote URLs.

## When to Use This Skill

**USE THIS SKILL FOR:**
- Describing or analyzing images in detail
- Extracting text (OCR) from images
- Identifying objects, people, logos, or text in images
- Comparing two images
- Answering questions about image content
- Analyzing screenshots, photos, diagrams, or any visual content

**Trigger phrases:**
- "analyze this image", "describe this image", "what's in this image"
- "extract text from", "OCR this image", "read the text in"
- "identify objects in", "what objects are in", "who is in this image"
- "compare these images", "what's different between"
- "look at this screenshot", "analyze this diagram"

## cm Tools

### analyze_image
```
Tool: mcp__cm__call_tool({ name: "gemini_image_analyze_image", args: {...} })
Args:
  - image_path: string (required) - Local file path or URL to the image
  - instructions: string (optional) - Custom analysis instructions (defaults to detailed description)
```
The primary tool for image analysis. By default, provides an explicit detailed description including:
- Overall scene and composition
- Main subjects and positions
- Colors, lighting, atmosphere
- Background elements
- Text, symbols, notable features
- Mood and emotional tone

### extract_text
```
Tool: mcp__cm__call_tool({ name: "gemini_image_extract_text", args: {...} })
Args:
  - image_path: string (required) - Local file path or URL to the image
  - format: string (optional) - Output format: "plain", "structured", "json"
```
Extract text from images using OCR capabilities. Great for screenshots, documents, signs, etc.

### identify_elements
```
Tool: mcp__cm__call_tool({ name: "gemini_image_identify_elements", args: {...} })
Args:
  - image_path: string (required) - Local file path or URL to the image
  - focus: string (optional) - What to identify: "objects", "people", "text", "logos", "all"
```
Identify specific types of elements in an image.

### compare_images
```
Tool: mcp__cm__call_tool({ name: "gemini_image_compare_images", args: {...} })
Args:
  - image_path_1: string (required) - First image path or URL
  - image_path_2: string (required) - Second image path or URL
  - comparison_type: string (optional) - "differences", "similarities", "both"
```
Compare two images and describe their similarities and/or differences.

### ask_about_image
```
Tool: mcp__cm__call_tool({ name: "gemini_image_ask_about_image", args: {...} })
Args:
  - image_path: string (required) - Local file path or URL to the image
  - question: string (required) - Specific question about the image
```
Ask any specific question about an image.

## Example Workflows

### Describe an Image in Detail
```
Use: mcp__cm__call_tool({ name: "gemini_image_analyze_image", args: {...} })
Args:
  image_path: "/path/to/photo.jpg"
```
(Uses default detailed description)

### Analyze with Custom Instructions
```
Use: mcp__cm__call_tool({ name: "gemini_image_analyze_image", args: {...} })
Args:
  image_path: "https://example.com/image.png"
  instructions: "Analyze the UI design of this screenshot. Comment on layout, color scheme, typography, and usability."
```

### Extract Text from a Screenshot
```
Use: mcp__cm__call_tool({ name: "gemini_image_extract_text", args: {...} })
Args:
  image_path: "/path/to/screenshot.png"
  format: "structured"
```

### Identify Logos in an Image
```
Use: mcp__cm__call_tool({ name: "gemini_image_identify_elements", args: {...} })
Args:
  image_path: "/path/to/photo.jpg"
  focus: "logos"
```

### Compare Two Versions of a Design
```
Use: mcp__cm__call_tool({ name: "gemini_image_compare_images", args: {...} })
Args:
  image_path_1: "/path/to/design_v1.png"
  image_path_2: "/path/to/design_v2.png"
  comparison_type: "differences"
```

### Ask a Specific Question
```
Use: mcp__cm__call_tool({ name: "gemini_image_ask_about_image", args: {...} })
Args:
  image_path: "/path/to/diagram.png"
  question: "What data flow does this architecture diagram show?"
```

## Supported Image Sources

- **Local files**: Any image on disk (PNG, JPG, GIF, WebP, etc.)
- **Remote URLs**: Images accessible via HTTP/HTTPS

## Best Practices

1. **Use default for general analysis** - The default detailed description is comprehensive
2. **Custom instructions for specific needs** - UI analysis, technical diagrams, etc.
3. **Use extract_text for OCR** - Better than analyze_image for text-heavy images
4. **Use identify_elements for lists** - When you need a categorized list of elements
5. **Compare for A/B testing** - Great for design comparisons or finding changes
