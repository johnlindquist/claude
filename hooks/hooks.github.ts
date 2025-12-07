import { runBashApprovalHook } from "./hooks.base";

const allow = `
Bash
Skill
Write
Read
Edit
`;

// SECURITY FIX: Use startsWith instead of includes to prevent command injection
// e.g., "gh issue" with includes would match "gh issue delete" or worse
const startsWith = `
gh issue create
gh issue list
gh issue view
gh issue edit
gh issue comment
gh issue close
gh issue reopen
gh issue develop
gh label create
gh label list
gh label edit
gh pr create
gh pr list
gh pr view
gh pr merge
gh pr ready
gh pr comment
gh project item-add
gh project item-edit
gh project field-list
gh release create
gh auth status
gh auth refresh
node -p
`;

const denyBash = `
rm -rf
sudo
--force
`

await runBashApprovalHook({ startsWith, allow, denyBash });

