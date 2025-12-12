---
name: sentry
description: Monitor and diagnose errors using Sentry. Use for viewing error reports, analyzing stack traces, and diagnosing production issues.
---

# Sentry Error Monitoring

View and diagnose production errors from Sentry.

## Prerequisites

Sentry CLI or API access:
```bash
# Install CLI
npm install -g @sentry/cli

# Or use curl with auth token
export SENTRY_AUTH_TOKEN=your_token
export SENTRY_ORG=your-org
export SENTRY_PROJECT=your-project
```

Get token from: Sentry > Settings > Auth Tokens

## CLI Reference

### List Issues

```bash
# Recent issues
sentry-cli issues list

# With filters
sentry-cli issues list --status unresolved
sentry-cli issues list --query "is:unresolved"
```

### View Issue Details

```bash
sentry-cli issues show ISSUE_ID
```

## API Operations

### List Issues

```bash
curl -H "Authorization: Bearer $SENTRY_AUTH_TOKEN" \
  "https://sentry.io/api/0/projects/$SENTRY_ORG/$SENTRY_PROJECT/issues/" | jq '.[0:10]'
```

### Get Issue Details

```bash
ISSUE_ID="123456"
curl -H "Authorization: Bearer $SENTRY_AUTH_TOKEN" \
  "https://sentry.io/api/0/issues/$ISSUE_ID/" | jq
```

### Get Latest Events

```bash
curl -H "Authorization: Bearer $SENTRY_AUTH_TOKEN" \
  "https://sentry.io/api/0/issues/$ISSUE_ID/events/latest/" | jq
```

### Get Issue Hashes

```bash
curl -H "Authorization: Bearer $SENTRY_AUTH_TOKEN" \
  "https://sentry.io/api/0/issues/$ISSUE_ID/hashes/" | jq
```

### Resolve Issue

```bash
curl -X PUT \
  -H "Authorization: Bearer $SENTRY_AUTH_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status": "resolved"}' \
  "https://sentry.io/api/0/issues/$ISSUE_ID/"
```

### Ignore Issue

```bash
curl -X PUT \
  -H "Authorization: Bearer $SENTRY_AUTH_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status": "ignored"}' \
  "https://sentry.io/api/0/issues/$ISSUE_ID/"
```

## Query Patterns

### Unresolved Issues

```bash
curl -H "Authorization: Bearer $SENTRY_AUTH_TOKEN" \
  "https://sentry.io/api/0/projects/$SENTRY_ORG/$SENTRY_PROJECT/issues/?query=is:unresolved" | jq
```

### Recent Regressions

```bash
curl -H "Authorization: Bearer $SENTRY_AUTH_TOKEN" \
  "https://sentry.io/api/0/projects/$SENTRY_ORG/$SENTRY_PROJECT/issues/?query=is:regression" | jq
```

### By User

```bash
curl -H "Authorization: Bearer $SENTRY_AUTH_TOKEN" \
  "https://sentry.io/api/0/projects/$SENTRY_ORG/$SENTRY_PROJECT/issues/?query=user.email:user@example.com" | jq
```

### By Release

```bash
curl -H "Authorization: Bearer $SENTRY_AUTH_TOKEN" \
  "https://sentry.io/api/0/projects/$SENTRY_ORG/$SENTRY_PROJECT/issues/?query=release:1.0.0" | jq
```

## Diagnosis Workflow

### Quick Triage

```bash
#!/bin/bash
# sentry-triage.sh - Quick view of critical issues

echo "=== Unresolved Issues ==="
curl -sH "Authorization: Bearer $SENTRY_AUTH_TOKEN" \
  "https://sentry.io/api/0/projects/$SENTRY_ORG/$SENTRY_PROJECT/issues/?query=is:unresolved&limit=10" | \
  jq -r '.[] | "\(.shortId)\t\(.count)\t\(.title)"' | column -t -s $'\t'
```

### Analyze Issue with AI

```bash
#!/bin/bash
ISSUE_ID=$1

# Get issue details
ISSUE=$(curl -sH "Authorization: Bearer $SENTRY_AUTH_TOKEN" \
  "https://sentry.io/api/0/issues/$ISSUE_ID/")

# Get latest event
EVENT=$(curl -sH "Authorization: Bearer $SENTRY_AUTH_TOKEN" \
  "https://sentry.io/api/0/issues/$ISSUE_ID/events/latest/")

# Analyze with Gemini
gemini -m pro -o text -e "" "Analyze this Sentry error:

ISSUE:
$(echo $ISSUE | jq '{title, culprit, count, userCount, firstSeen, lastSeen}')

STACK TRACE:
$(echo $EVENT | jq '.entries[] | select(.type == "exception") | .data.values[0].stacktrace')

Provide:
1. Root cause analysis
2. Affected code paths
3. Likely fix
4. Testing recommendations"
```

### Compare Events

```bash
# Get multiple events
curl -sH "Authorization: Bearer $SENTRY_AUTH_TOKEN" \
  "https://sentry.io/api/0/issues/$ISSUE_ID/events/?limit=5" | \
  jq '.[] | {eventID, dateCreated, user, context}'
```

## Statistics

### Project Stats

```bash
curl -H "Authorization: Bearer $SENTRY_AUTH_TOKEN" \
  "https://sentry.io/api/0/projects/$SENTRY_ORG/$SENTRY_PROJECT/stats/" | jq
```

### Issue Activity

```bash
curl -H "Authorization: Bearer $SENTRY_AUTH_TOKEN" \
  "https://sentry.io/api/0/issues/$ISSUE_ID/activities/" | jq
```

## Release Management

### List Releases

```bash
sentry-cli releases list

# Via API
curl -H "Authorization: Bearer $SENTRY_AUTH_TOKEN" \
  "https://sentry.io/api/0/organizations/$SENTRY_ORG/releases/" | jq
```

### Create Release

```bash
VERSION="1.0.0"
sentry-cli releases new $VERSION
sentry-cli releases set-commits $VERSION --auto
sentry-cli releases finalize $VERSION
```

### Deploy Release

```bash
sentry-cli releases deploys $VERSION new -e production
```

## Source Maps

### Upload Source Maps

```bash
sentry-cli releases files $VERSION upload-sourcemaps ./dist
```

### Verify Source Maps

```bash
sentry-cli releases files $VERSION list
```

## Best Practices

1. **Set up alerts** - Get notified of new issues
2. **Use releases** - Track which version caused issues
3. **Upload source maps** - Get readable stack traces
4. **Tag events** - Add context like user, environment
5. **Use breadcrumbs** - Track actions before error
6. **Set user context** - Know who's affected
7. **Review regularly** - Don't let issues pile up
