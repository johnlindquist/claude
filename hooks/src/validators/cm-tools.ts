/**
 * CM Tools validation with fuzzy matching
 *
 * Validates tool names and suggests alternatives for typos.
 * Lazy-loads cm-tools.json only when needed (on error path).
 */

import { PATHS } from "../config"

interface ToolData {
  generated: string
  total: number
  categories: string[]
  tools: Record<string, { description: string; category: string }>
}

// Lazy-loaded tool data
let cachedToolData: ToolData | null = null

/**
 * Load tool data (lazy, cached)
 */
async function loadToolData(): Promise<ToolData> {
  if (cachedToolData) return cachedToolData

  try {
    const file = Bun.file(PATHS.CM_TOOLS_JSON)
    cachedToolData = await file.json()
    return cachedToolData!
  } catch {
    // Return empty data if file doesn't exist
    cachedToolData = { generated: "", total: 0, categories: [], tools: {} }
    return cachedToolData
  }
}

/**
 * Check if a tool name is valid (without loading full data for valid tools)
 */
export async function isValidCmTool(toolName: string): Promise<boolean> {
  const data = await loadToolData()
  return toolName in data.tools
}

/**
 * Levenshtein distance for typo detection
 */
function levenshtein(a: string, b: string): number {
  const matrix: number[][] = []
  for (let i = 0; i <= b.length; i++) matrix[i] = [i]
  for (let j = 0; j <= a.length; j++) matrix[0]![j] = j

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      matrix[i]![j] = b[i - 1] === a[j - 1]
        ? matrix[i - 1]![j - 1]!
        : Math.min(
            matrix[i - 1]![j - 1]! + 1,
            matrix[i]![j - 1]! + 1,
            matrix[i - 1]![j]! + 1
          )
    }
  }

  return matrix[b.length]![a.length]!
}

/**
 * Find similar tools using fuzzy matching
 */
export async function findSimilarTools(searchTerm: string, limit = 5): Promise<string[]> {
  const data = await loadToolData()
  const validTools = Object.keys(data.tools)
  const term = searchTerm.toLowerCase()
  const scored: { tool: string; score: number }[] = []

  for (const tool of validTools) {
    const toolLower = tool.toLowerCase()
    let score = 0

    // Exact match
    if (toolLower === term) {
      score = 100
    }
    // Starts with search term
    else if (toolLower.startsWith(term)) {
      score = 80
    }
    // Search term starts with tool prefix
    else if (term.startsWith(toolLower.split("_")[0] ?? "")) {
      score = 70
    }
    // Contains search term
    else if (toolLower.includes(term)) {
      score = 60
    }
    // Same category (first part before underscore)
    else if ((toolLower.split("_")[0] ?? "") === (term.split("_")[0] ?? "")) {
      score = 50
    }
    // Levenshtein distance for typo detection
    else {
      const distance = levenshtein(term, toolLower)
      if (distance <= 3) {
        score = 40 - distance * 5
      } else {
        // Check parts separately
        const termParts = term.split("_")
        const toolParts = toolLower.split("_")
        for (const tp of termParts) {
          for (const toolPart of toolParts) {
            if (toolPart.includes(tp) || tp.includes(toolPart)) {
              score += 10
            }
            const partDist = levenshtein(tp, toolPart)
            if (partDist <= 2 && partDist < Math.min(tp.length, toolPart.length)) {
              score += 15 - partDist * 3
            }
          }
        }
      }
    }

    if (score > 0) {
      scored.push({ tool, score })
    }
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(s => s.tool)
}

/**
 * Get tool description
 */
export async function getToolDescription(toolName: string): Promise<string | undefined> {
  const data = await loadToolData()
  return data.tools[toolName]?.description
}

/**
 * Get all tools in a category
 */
export async function getToolsInCategory(category: string): Promise<string[]> {
  const data = await loadToolData()
  return Object.keys(data.tools).filter(t => t.startsWith(category + "_"))
}

/**
 * Build error message for invalid tool name
 */
export async function buildInvalidToolError(toolName: string): Promise<string> {
  const suggestions = await findSimilarTools(toolName)
  const data = await loadToolData()

  let suggestionList = ""
  if (suggestions.length > 0) {
    const suggestionLines = suggestions.map(s =>
      `  - ${s}: ${data.tools[s]?.description ?? ""}`
    )
    suggestionList = `\n\nDid you mean one of these?\n${suggestionLines.join("\n")}`
  } else {
    suggestionList = "\n\nUse mcp__cm__list_tools to see available tools by category."
  }

  // Get category hint
  const category = toolName.split("_")[0]
  const categoryTools = await getToolsInCategory(category ?? "")
  let categoryHint = ""
  if (categoryTools.length > 0) {
    const categoryLines = categoryTools.map(t =>
      `  - ${t}: ${data.tools[t]?.description ?? ""}`
    )
    categoryHint = `\n\nAll tools in '${category}' category:\n${categoryLines.join("\n")}`
  }

  return `TOOL NOT FOUND: "${toolName}" is not a valid cm tool.${suggestionList}${categoryHint}

Full reference: https://gist.github.com/johnlindquist/89df6ea9acec3b2889fda1fdeb3bd9c9`
}
