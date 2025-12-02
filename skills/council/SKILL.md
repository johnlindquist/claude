---
name: council
description: Ask multiple AI agents (Claude Opus, Codex GPT-5.1, Gemini 2.5 Pro) the same question in parallel and compare their responses. Use for diverse perspectives, validating answers by consensus, debate mode, devil's advocate, or exploring different solution strategies.
---

# Council Skill - Multi-Agent Consultation

Query Claude (Opus 4.5), Codex (GPT-5.1-Codex-Max), and Gemini (2.5 Pro) simultaneously to get diverse AI perspectives on any question. **NEW:** Now with debate mode, consensus detection, devil's advocate, and specialized role presets!

## When to Use This Skill

**USE COUNCIL FOR:**
- **Diverse perspectives** - Get multiple viewpoints on complex problems
- **Validation by consensus** - See if multiple models agree on an answer
- **Architecture decisions** - Compare reasoning approaches for design choices
- **Code review diversity** - Get different perspectives on code quality
- **Problem exploration** - Explore solution strategies from different angles
- **Important decisions** - Cross-validate critical technical decisions
- **Debate mode** - Have agents critique each other's answers
- **Devil's advocate** - Stress-test ideas with contrarian analysis
- **Role-based queries** - Use specialized personas (security audit, code review, etc.)

**TRIGGER PHRASES:**
- "ask the council", "council opinion", "what do all the AIs think"
- "get multiple perspectives", "compare AI responses"
- "ask claude, codex, and gemini", "consult all models"
- "diverse opinions on", "validate with multiple AIs"
- "cross-check with other models"
- "debate this", "have them critique each other"
- "devil's advocate", "stress test this idea"
- "find consensus on", "where do they agree/disagree"

## Available Council Members

| Agent | Model | Strengths |
|-------|-------|-----------|
| **Claude** | Opus + ultrathink | Best for coding, agents, extended reasoning |
| **Codex** | GPT-5.1-Codex-Max (xhigh) | Best for autonomous software engineering |
| **Gemini** | Pro | Best for reasoning, 1M context window |

## cm Code-Mode Tools

### Ask the Council
```
Tool: mcp__cm__call_tool({ name: "council_ask", args: {...} })
Args:
  - question: string (required) - The question to ask all agents
  - agents: array (optional) - Which agents to query ["claude", "codex", "gemini"] (defaults to all)
  - timeout_seconds: number (optional) - Timeout per agent in seconds (default: 120)
  - include_summary: boolean (optional) - Include comparison summary (default: false)
  - role_preset: string (optional) - Use preset roles: "software", "security", "review", "creative", "architecture"
  - roles: object (optional) - Custom roles per agent: { claude: "...", codex: "...", gemini: "..." }
```
Query multiple agents in parallel and get all responses. **NEW:** Now supports role presets for specialized perspectives!

### Compare Responses (Formatted)
```
Tool: mcp__cm__call_tool({ name: "council_compare", args: {...} })
Args:
  - question: string (required) - The question to ask all agents
  - agents: array (optional) - Which agents to query (defaults to all)
  - timeout_seconds: number (optional) - Timeout per agent in seconds (default: 120)
```
Get a formatted markdown comparison of all agent responses.

### List Available Agents
```
Tool: mcp__cm__call_tool({ name: "council_list_agents", args: {...} })
Args: none
```
Get information about available council agents.

### Query Single Agent
```
Tool: mcp__cm__call_tool({ name: "council_query_single", args: {...} })
Args:
  - agent: string (required) - Which agent to query: "claude", "codex", or "gemini"
  - question: string (required) - The question to ask
  - timeout_seconds: number (optional) - Timeout in seconds (default: 120)
```
Query a single agent (useful for testing or when you only need one perspective).

---

## 🆕 Advanced Council Features

### Debate Mode (Multi-Round Critique)
```
Tool: mcp__cm__call_tool({ name: "council_debate", args: {...} })
Args:
  - question: string (required) - The question to debate
  - agents: array (optional) - Which agents to include (defaults to all)
  - rounds: number (optional) - Number of debate rounds: 1-3 (default: 2)
  - timeout_seconds: number (optional) - Timeout per query (default: 120)
```
**Multi-round debate where agents critique each other's answers:**
- **Round 1:** Initial answers from all agents
- **Round 2:** Each agent critiques the others' answers
- **Round 3:** Final synthesis with refined positions

Great for stress-testing ideas and finding edge cases!

### Consensus Detection
```
Tool: mcp__cm__call_tool({ name: "council_consensus", args: {...} })
Args:
  - question: string (required) - The question to analyze
  - agents: array (optional) - Which agents to query (defaults to all)
  - timeout_seconds: number (optional) - Timeout per query (default: 120)
```
**Structured analysis identifying:**
- `consensus[]` - Points all agents agree on
- `disputed[]` - Points where agents disagree
- `unique_insights{}` - Unique points per agent
- `confidence` - "high", "medium", or "low" based on agreement level

### Devil's Advocate Mode
```
Tool: mcp__cm__call_tool({ name: "council_devils_advocate", args: {...} })
Args:
  - question: string (required) - The idea/proposal to stress-test
  - contrarian: string (optional) - Which agent should be devil's advocate (default: random)
  - agents: array (optional) - Which agents to include (defaults to all)
  - timeout_seconds: number (optional) - Timeout per query (default: 120)
```
**One agent plays contrarian to stress-test ideas:**
- Contrarian agent finds flaws, edge cases, risks, and counterarguments
- Other agents analyze constructively
- Perfect for validating important decisions!

### List Role Presets
```
Tool: mcp__cm__call_tool({ name: "council_list_role_presets", args: {...} })
Args: none
```
Get all available role presets with their descriptions.

---

## Available Role Presets

| Preset | Claude Role | Codex Role | Gemini Role |
|--------|-------------|------------|-------------|
| **software** | Senior Architect | Implementation Engineer | QA/Security |
| **security** | Security Architect | Penetration Tester | Compliance Auditor |
| **review** | Martin Fowler (patterns) | Performance Engineer | Junior Dev (readability) |
| **creative** | Creative Writer | Editor | Fact-Checker |
| **architecture** | Distributed Systems | Data Modeling | DevOps/Ops |

## Example Workflows

### Get Diverse Perspectives on Architecture
```
Use: mcp__cm__call_tool({ name: "council_compare", args: {...} })
Args:
  question: "What's the best way to implement a caching layer for a high-traffic API? Consider Redis, Memcached, and in-memory options."
```

### Validate a Technical Decision
```
Use: mcp__cm__call_tool({ name: "council_ask", args: {...} })
Args:
  question: "Is it a good idea to use microservices for a team of 3 developers building an MVP?"
  include_summary: true
```

### Code Review from Multiple Perspectives
```
Use: mcp__cm__call_tool({ name: "council_compare", args: {...} })
Args:
  question: "Review this function for potential issues:\n\nfunction processUser(user) {\n  const data = JSON.parse(user);\n  db.query(`SELECT * FROM users WHERE id = ${data.id}`);\n  return data;\n}"
```

### Quick Check with Specific Agents
```
Use: mcp__cm__call_tool({ name: "council_ask", args: {...} })
Args:
  question: "What's the time complexity of this algorithm?"
  agents: ["claude", "gemini"]
```

### 🆕 Debate an Architecture Decision
```
Use: mcp__cm__call_tool({ name: "council_debate", args: {...} })
Args:
  question: "Should we use microservices or a monolith for our e-commerce platform?"
  rounds: 2
```
Agents will provide initial answers, then critique each other's reasoning.

### 🆕 Find Consensus on Best Practices
```
Use: mcp__cm__call_tool({ name: "council_consensus", args: {...} })
Args:
  question: "What are the essential security practices for a REST API?"
```
Returns structured agreement/disagreement analysis with confidence level.

### 🆕 Stress-Test a Proposal with Devil's Advocate
```
Use: mcp__cm__call_tool({ name: "council_devils_advocate", args: {...} })
Args:
  question: "We should migrate our database from PostgreSQL to MongoDB for better scalability."
  contrarian: "gemini"
```
Gemini will argue against the proposal while others analyze constructively.

### 🆕 Security Audit with Role Preset
```
Use: mcp__cm__call_tool({ name: "council_ask", args: {...} })
Args:
  question: "Review this authentication flow for security issues: [code here]"
  role_preset: "security"
```
Each agent uses their security-focused persona (architect, pentester, compliance).

### 🆕 Code Review with Expert Personas
```
Use: mcp__cm__call_tool({ name: "council_ask", args: {...} })
Args:
  question: "Review this React component for best practices"
  role_preset: "review"
```
Get perspectives from Fowler-style patterns, performance, and readability angles.

## Response Format

The `ask` tool returns:
```json
{
  "success": true,
  "question": "Your question here",
  "responses": [
    {
      "agent": "Claude (Opus 4.5)",
      "model": "claude",
      "success": true,
      "response": "Claude's response...",
      "duration_ms": 5432
    },
    {
      "agent": "Codex (GPT-5.1-Codex-Max)",
      "model": "codex",
      "success": true,
      "response": "Codex's response...",
      "duration_ms": 8234
    },
    {
      "agent": "Gemini (2.5 Pro)",
      "model": "gemini",
      "success": true,
      "response": "Gemini's response...",
      "duration_ms": 3245
    }
  ],
  "total_duration_ms": 8234,
  "summary": "Council of 3 agents consulted. 3 responded successfully..."
}
```

## Best Practices

1. **Use for important decisions** - The council is most valuable when you need high confidence
2. **Compare reasoning, not just answers** - Look at HOW each model approaches the problem
3. **Consider timeouts** - Long prompts may need increased timeout (default is 120s)
4. **Partial success is OK** - If one agent fails, you still get responses from others
5. **Use formatted compare** - The `compare` tool gives you a nice markdown diff
6. **Check consensus** - When all three agree, you can be more confident in the answer

## Interpreting Results

- **Full consensus**: All three models agree - high confidence answer
- **2/3 agreement**: Two models agree - consider the dissenting opinion carefully
- **No consensus**: All three disagree - the problem may have multiple valid solutions or need clarification
- **Speed differences**: Faster responses aren't necessarily better; some models think longer

## Limitations

- Each query runs all models in parallel, which takes time (typically 5-30 seconds total)
- Token costs apply for each model queried
- Very long prompts may hit context limits on some models
- Agent availability depends on CLI tools being installed and authenticated
