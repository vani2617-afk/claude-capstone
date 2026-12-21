# Hooks

Registered in `.claude/settings.json` under `hooks`. Each hook is one cross-platform Node.js script (Node is already required for the project tests), so there is no separate PowerShell/bash pair. Claude Code passes the event as JSON on stdin and sets `CLAUDE_PROJECT_DIR`.

| Event | Script | Purpose |
|-------|--------|---------|
| `SessionStart` | `session-start.mjs` | Creates `.sdlc/logs`, `docs/`, `user-story/`; tells Claude whether a pipeline run can be resumed (`/resume-sdlc`) and whether source changed since the last docs-sync. |
| `PreToolUse` | `pre-tool-guard.mjs` | **Denies** force-push, push to main/master, `git reset --hard`, `git clean -f`, broad recursive deletes, `gh pr merge`, writes to `.env` files, and edits containing real-looking secrets (GitHub/AWS/Slack tokens, private keys). Fake tokens containing `FAKE` are allowed for tests. Matches `Bash`, `PowerShell`, `Edit`, `Write`, `MultiEdit`, `NotebookEdit`. |
| `PostToolUse` | `post-tool-docsync.mjs` | When `salary.js`, `index.html`, or `styles.css` at the repository root, or a file under `src/` or `scripts/`, is edited, records it in `.sdlc/pending-doc-sync.txt` so docs can be synced. |
| `SessionEnd` | `session-end.mjs` | Logs the end of the session; warns on stderr if source changed since the last docs-sync. |

`docs-sync` clears `.sdlc/pending-doc-sync.txt` after a clean run.

Deny output format (exit code 0, JSON on stdout):
`{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"deny","permissionDecisionReason":"..."}}`.

`.claude/settings.json` also declares `permissions.deny` for the same destructive commands and `permissions.ask` for `git push` and `gh pr create/edit/comment`, so the rules hold even if a hook fails to run.

Hook commands use `"$CLAUDE_PROJECT_DIR"`, which expands under bash (Git Bash on Windows).

Run the hook regression checks from the repository root:
`node --test .claude/hooks/`.
