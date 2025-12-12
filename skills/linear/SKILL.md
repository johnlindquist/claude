---
name: linear
description: Manage Linear issues and workflows. Use for viewing, creating, and updating Linear issues, and integrating with development workflow.
---

# Linear Issue Manager

Manage Linear issues for project tracking.

## Prerequisites

Linear API key is required. Set in environment:
```bash
export LINEAR_API_KEY=lin_api_xxxxx
```

Get your API key from: Linear Settings > API > Personal API keys

## GraphQL API

Linear uses GraphQL. All operations go through:
```
https://api.linear.app/graphql
```

### Basic Query

```bash
curl -X POST https://api.linear.app/graphql \
  -H "Authorization: $LINEAR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query": "{ viewer { id name email } }"}'
```

## Issue Operations

### List My Issues

```bash
curl -X POST https://api.linear.app/graphql \
  -H "Authorization: $LINEAR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "{ viewer { assignedIssues(first: 20) { nodes { identifier title state { name } priority } } } }"
  }' | jq '.data.viewer.assignedIssues.nodes'
```

### Get Issue Details

```bash
ISSUE_ID="ENG-123"
curl -X POST https://api.linear.app/graphql \
  -H "Authorization: $LINEAR_API_KEY" \
  -H "Content-Type: application/json" \
  -d "{
    \"query\": \"{ issue(id: \\\"$ISSUE_ID\\\") { id identifier title description state { name } priority estimate labels { nodes { name } } } }\"
  }" | jq '.data.issue'
```

### Search Issues

```bash
QUERY="bug"
curl -X POST https://api.linear.app/graphql \
  -H "Authorization: $LINEAR_API_KEY" \
  -H "Content-Type: application/json" \
  -d "{
    \"query\": \"{ issueSearch(query: \\\"$QUERY\\\", first: 10) { nodes { identifier title state { name } } } }\"
  }" | jq '.data.issueSearch.nodes'
```

### Create Issue

```bash
curl -X POST https://api.linear.app/graphql \
  -H "Authorization: $LINEAR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation { issueCreate(input: { teamId: \"TEAM_ID\", title: \"Issue title\", description: \"Description here\", priority: 2 }) { success issue { identifier url } } }"
  }' | jq '.data.issueCreate'
```

### Update Issue

```bash
ISSUE_ID="issue-uuid"
curl -X POST https://api.linear.app/graphql \
  -H "Authorization: $LINEAR_API_KEY" \
  -H "Content-Type: application/json" \
  -d "{
    \"query\": \"mutation { issueUpdate(id: \\\"$ISSUE_ID\\\", input: { stateId: \\\"STATE_ID\\\" }) { success issue { identifier state { name } } } }\"
  }"
```

### Add Comment

```bash
ISSUE_ID="issue-uuid"
BODY="Comment text here"
curl -X POST https://api.linear.app/graphql \
  -H "Authorization: $LINEAR_API_KEY" \
  -H "Content-Type: application/json" \
  -d "{
    \"query\": \"mutation { commentCreate(input: { issueId: \\\"$ISSUE_ID\\\", body: \\\"$BODY\\\" }) { success } }\"
  }"
```

## Get Reference IDs

### List Teams

```bash
curl -X POST https://api.linear.app/graphql \
  -H "Authorization: $LINEAR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query": "{ teams { nodes { id key name } } }"}' | jq '.data.teams.nodes'
```

### List States (for a team)

```bash
curl -X POST https://api.linear.app/graphql \
  -H "Authorization: $LINEAR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query": "{ workflowStates { nodes { id name team { key } } } }"}' | jq '.data.workflowStates.nodes'
```

### List Labels

```bash
curl -X POST https://api.linear.app/graphql \
  -H "Authorization: $LINEAR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query": "{ issueLabels { nodes { id name } } }"}' | jq '.data.issueLabels.nodes'
```

## Workflow Integration

### Start Work on Issue

```bash
#!/bin/bash
ISSUE_ID=$1

# Get issue details
ISSUE=$(curl -sX POST https://api.linear.app/graphql \
  -H "Authorization: $LINEAR_API_KEY" \
  -H "Content-Type: application/json" \
  -d "{\"query\": \"{ issue(id: \\\"$ISSUE_ID\\\") { identifier title branchName } }\"}" | jq -r '.data.issue')

BRANCH=$(echo $ISSUE | jq -r '.branchName')
TITLE=$(echo $ISSUE | jq -r '.title')

echo "Starting work on: $TITLE"
echo "Creating branch: $BRANCH"

git checkout -b "$BRANCH"
```

### Link Commit to Issue

Mention issue ID in commit message:
```bash
git commit -m "feat: implement feature

Fixes ENG-123"
```

### Create PR with Issue Link

```bash
ISSUE_ID="ENG-123"
gh pr create --title "feat: implement feature" --body "Closes $ISSUE_ID"
```

## Helper Scripts

### Quick Create Issue

```bash
#!/bin/bash
# linear-create.sh TEAM_KEY "Title" "Description"
TEAM_KEY=$1
TITLE=$2
DESC=${3:-""}

# Get team ID
TEAM_ID=$(curl -sX POST https://api.linear.app/graphql \
  -H "Authorization: $LINEAR_API_KEY" \
  -H "Content-Type: application/json" \
  -d "{\"query\": \"{ team(id: \\\"$TEAM_KEY\\\") { id } }\"}" | jq -r '.data.team.id')

# Create issue
curl -sX POST https://api.linear.app/graphql \
  -H "Authorization: $LINEAR_API_KEY" \
  -H "Content-Type: application/json" \
  -d "{
    \"query\": \"mutation { issueCreate(input: { teamId: \\\"$TEAM_ID\\\", title: \\\"$TITLE\\\", description: \\\"$DESC\\\" }) { success issue { identifier url } } }\"
  }" | jq '.data.issueCreate.issue'
```

### List My Todo

```bash
#!/bin/bash
# linear-todo.sh
curl -sX POST https://api.linear.app/graphql \
  -H "Authorization: $LINEAR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "{ viewer { assignedIssues(filter: { state: { type: { in: [\"backlog\", \"unstarted\", \"started\"] } } }, first: 20) { nodes { identifier title state { name } priority } } } }"
  }' | jq -r '.data.viewer.assignedIssues.nodes[] | "\(.identifier)\t\(.state.name)\t\(.title)"' | column -t -s $'\t'
```

## Priority Values

| Value | Meaning |
|-------|---------|
| 0 | No priority |
| 1 | Urgent |
| 2 | High |
| 3 | Medium |
| 4 | Low |

## Best Practices

1. **Use issue IDs** - Reference ENG-123 in commits/PRs
2. **Create branches from Linear** - Use suggested branch names
3. **Update status** - Move issues through workflow
4. **Link PRs** - Connect code to issues
5. **Add estimates** - Track velocity
6. **Use labels** - Categorize for filtering
