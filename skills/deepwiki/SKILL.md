---
name: deepwiki
description: Query DeepWiki for repository documentation and structure. Use to understand open source projects, find API docs, and explore codebases.
---

# DeepWiki - Repository Documentation

Query DeepWiki for automatically generated documentation about repositories.

## Overview

DeepWiki (devin.ai/deepwiki) provides AI-generated documentation for GitHub repositories, including:
- Repository structure
- API documentation
- Code explanations
- Architecture overviews

## API Access

Base URL: `https://api.devin.ai/deepwiki`

### Get Repository Structure

```bash
REPO="owner/repo"
curl -s "https://api.devin.ai/deepwiki/v1/repos/$REPO/structure" | jq
```

### Get Contents

```bash
curl -s "https://api.devin.ai/deepwiki/v1/repos/$REPO/contents" | jq
```

### Ask Questions

```bash
QUESTION="How does authentication work?"
curl -s "https://api.devin.ai/deepwiki/v1/repos/$REPO/ask" \
  -H "Content-Type: application/json" \
  -d "{\"question\": \"$QUESTION\"}" | jq
```

## Alternative: GitHub + AI

If DeepWiki is unavailable, use GitHub API with AI analysis:

### Get Repository Info

```bash
gh api repos/owner/repo | jq '{
  description,
  language,
  topics,
  default_branch,
  stargazers_count
}'
```

### Get README

```bash
gh api repos/owner/repo/readme --jq '.content' | base64 -d
```

### Get File Structure

```bash
gh api repos/owner/repo/git/trees/main?recursive=1 | \
  jq -r '.tree[] | select(.type == "blob") | .path' | head -50
```

### Analyze with AI

```bash
# Get key files
README=$(gh api repos/owner/repo/readme --jq '.content' | base64 -d)
PACKAGE=$(gh api repos/owner/repo/contents/package.json --jq '.content' | base64 -d 2>/dev/null)

gemini -m pro -o text -e "" "Analyze this repository:

README:
$README

package.json:
$PACKAGE

Provide:
1. What does this project do?
2. Key technologies used
3. How to get started
4. Main entry points
5. Architecture overview"
```

## Workflow Patterns

### Understand New Library

```bash
#!/bin/bash
REPO=$1

echo "=== Repository Overview ==="
gh api repos/$REPO | jq '{description, language, topics, stars: .stargazers_count}'

echo ""
echo "=== README ==="
gh api repos/$REPO/readme --jq '.content' | base64 -d | head -100

echo ""
echo "=== Key Files ==="
gh api repos/$REPO/git/trees/main?recursive=1 | \
  jq -r '.tree[] | select(.path | test("^(src/|lib/)?index\\.(ts|js|py)$|^main\\.(ts|js|py)$|^setup\\.py$|^Cargo\\.toml$")) | .path'
```

### Find Usage Examples

```bash
# Search for example files
gh api repos/$REPO/git/trees/main?recursive=1 | \
  jq -r '.tree[] | select(.path | test("example|demo|sample", "i")) | .path'

# Get example content
gh api repos/$REPO/contents/examples/basic.js --jq '.content' | base64 -d
```

### Understand API

```bash
# Find API-related files
gh api repos/$REPO/git/trees/main?recursive=1 | \
  jq -r '.tree[] | select(.path | test("api|routes|handlers|controllers", "i")) | .path' | head -20

# Get specific file
FILE="src/api/index.ts"
gh api repos/$REPO/contents/$FILE --jq '.content' | base64 -d
```

### Compare Versions

```bash
# List releases
gh release list -R owner/repo --limit 5

# Get changelog
gh api repos/owner/repo/contents/CHANGELOG.md --jq '.content' | base64 -d | head -100

# Compare tags
gh api repos/owner/repo/compare/v1.0.0...v2.0.0 | jq '.files | length'
```

## Documentation Search

### Find Docs

```bash
# Documentation files
gh api repos/$REPO/git/trees/main?recursive=1 | \
  jq -r '.tree[] | select(.path | test("docs/|README|CONTRIBUTING|\.md$", "i")) | .path'
```

### Search Code

```bash
# Search in repository
gh search code "function authenticate" --repo owner/repo --json path,textMatches

# Using GitHub search API
gh api search/code -X GET -f q="authenticate repo:owner/repo" | \
  jq '.items[] | {path, repository: .repository.full_name}'
```

## Quick Reference Lookup

```bash
#!/bin/bash
# lookup.sh REPO TOPIC

REPO=$1
TOPIC=$2

# Get relevant files
FILES=$(gh api repos/$REPO/git/trees/main?recursive=1 | \
  jq -r ".tree[] | select(.path | test(\"$TOPIC\", \"i\")) | .path" | head -5)

for file in $FILES; do
  echo "=== $file ==="
  gh api repos/$REPO/contents/$file --jq '.content' | base64 -d | head -50
  echo ""
done
```

## Best Practices

1. **Start with README** - Usually explains the basics
2. **Check examples** - Real usage patterns
3. **Read source** - When docs are lacking
4. **Check issues** - Common problems and solutions
5. **Use AI** - Summarize large codebases
6. **Cache responses** - API has rate limits
