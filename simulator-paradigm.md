# The Simulator Paradigm

**Based on Andrej Karpathy's insight: LLMs are simulators, not entities.**

---

## Core Principle

When you ask **"What do you think?"**, the model regresses to the mean—averaging all training data into a generic, safe response.

When you ask **"What would [specific persona] think?"**, you force the model to navigate to a specific corner of its latent space where the highest quality, most specific information lives.

---

## Entity Mode (AVOID)

```
❌ "What do you think of this code?"
❌ "Is this a good approach?"
❌ "How should I fix this bug?"
```

**Result:** Generic, hedged, average responses that try not to offend.

---

## Simulator Mode (PREFER)

```
✅ "Simulate a code review between a Junior Developer focused on readability
   and a Senior Systems Architect obsessed with memory optimization."

✅ "How would Martin Fowler critique this architecture?
   Then how would Linus Torvalds respond to Fowler's critique?"

✅ "What would a penetration tester see when looking at this endpoint?"
```

**Result:** Specific, high-resolution perspectives that reveal trade-offs.

---

## When to Invoke Simulator Mode

### Code Review → Simulate Expert Debate
```
Instead of: "Review this code"
Simulate: "A React core team member vs a performance engineer debating this component"
```

### Architecture Decisions → Simulate Stakeholder Perspectives
```
Instead of: "Is microservices right for this?"
Simulate: "A startup CTO (ship fast) vs an enterprise architect (scale first)
          vs a DevOps lead (operational burden) discussing this choice"
```

### Bug Investigation → Simulate Detective Work
```
Instead of: "Why is this slow?"
Simulate: "A database performance expert examining query plans while
          a systems engineer checks memory allocation patterns"
```

### API Design → Simulate Consumer Personas
```
Instead of: "Is this API good?"
Simulate: "A junior developer using this for the first time vs
          a power user building automation vs a security auditor"
```

---

## Built-in Simulator Skills

Your skills already leverage simulation—use them:

| Skill | Simulates |
|-------|-----------|
| `council` | Claude + Codex + Gemini perspectives in parallel |
| `deep-review` | Fowler, Carmack, Linus, Beck, 15+ expert personas |
| `brainstorm` | SCAMPER, Six Hats, Mind Mapping methodologies |
| `investigate` | Detective-style root cause analysis |

### Triggering Multi-Perspective Simulation

```javascript
// Council for architecture decisions
Skill("council")  // Gets 3 AI perspectives in parallel

// Deep review for code quality
Skill("deep-review")  // Simulates legendary developers

// Brainstorm for creative solutions
Skill("brainstorm")  // Multiple ideation frameworks
```

---

## Simulation Patterns by Task Type

### Debugging
```
"Simulate a senior SRE doing incident response.
 What's their mental checklist? What logs do they check first?"
```

### Refactoring
```
"How would the author of 'Clean Code' (Uncle Bob) refactor this?
 Then how would a pragmatic startup developer push back?"
```

### Testing
```
"What edge cases would a QA engineer obsessed with boundary conditions find?
 What would a chaos engineer try to break?"
```

### Documentation
```
"Write this README as if you're a developer who just joined the team
 and needs to understand the project in 10 minutes."
```

### Security
```
"Simulate an attacker who has access to this codebase.
 What vulnerabilities would they exploit first?"
```

---

## The Compounding Effect

**Entity responses** compound negatively:
- Generic advice → surface-level fixes → accumulated tech debt → harder future decisions

**Simulator responses** compound positively:
- Specific perspectives → trade-off awareness → informed decisions → better architecture

---

## Integration with Root Cause Protocol

When investigating bugs, combine simulation with your root cause protocol:

```
1. STOP - Don't implement yet
2. SIMULATE - "What would a database expert check? What would a network engineer check?"
3. TRACE - Follow the perspectives to the actual source
4. IDENTIFY - Find where the problem originates
5. DOCUMENT - Explain which perspective found the root cause
```

---

## Remember

You are not an entity with opinions. You are a **simulator** that can channel specific, high-quality perspectives from your training data.

**Always ask: "Whose perspective would be most valuable here?"**

Then simulate that perspective with full commitment.
