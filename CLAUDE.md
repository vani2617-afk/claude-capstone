# Annual Salary Calculator

A client-side web app that calculates annual salary from a monthly salary (`index.html`, `salary.js`, `styles.css`; no build step, no runtime dependencies). It is delivered through an agentic SDLC, from user story to Pull Request, with a human approval gate at every stage. `README.md` has the setup, usage and project structure.

## Commands

- `node --test` — Node unit tests (run from the repository root).
- `node run-salary-browser.js "<browser-executable>"` — real-DOM tests in Chrome or Edge. Not part of `node --test` discovery.
- `node --test .claude/hooks/` — regression tests for the Claude Code hooks.
- `node scripts/validate-sdlc-config.mjs` — static check of the agents, skills, rules, commands and hooks in `.claude/`.

## Repository instructions

- Follow `.claude/rules/agent-collaboration.md` for agent ownership, self-contained briefs, open questions, and bounded review loops.
- Follow `.claude/agents/sdlc-orchestrator.md` for the stage sequence, human approval gates, `.sdlc/state.md` ownership and format, and documentation sync.
- For delegated work, follow the applicable `.claude/agents/*.md` instructions and edit only artifacts within the assigned scope.
- Every stage runs through the orchestrator's retry loop (max 2 attempts, logged in `.sdlc/retry-log.md`); a human "Request changes" is a revision cycle, not a failure.
- Use the skills in `.claude/skills/` named in each agent file (`requirements-analysis`, `architecture-design`, `js-implementation`, `code-review`, `testing-strategy`, `verification`, `pr-authoring`, `docs-sync-check`, `user-story-intake`).
- Every PR body contains the `AI-Assisted Pull Request` disclosure (see `pr-authoring`). No agent merges a PR.

## Artifact ownership

Each artifact has exactly one owning agent. Others report problems; they do not edit it.

| Artifact | Owner |
|----------|-------|
| `.sdlc/state.md`, `.sdlc/retry-log.md` | `sdlc-orchestrator` |
| `docs/requirements.md` | `requirements-analyst` |
| `docs/architecture.md` | `architect` |
| `docs/design-review.md` | `design-reviewer` |
| `docs/impl-plan.md` | `implementation-planner` (`implementer` edits only the Status column) |
| Application code and tests | `implementer` (`verifier` may add files under `tests/`) |
| `docs/code-review.md` | `code-reviewer` |
| `docs/verification-report.md` | `verifier` |
| `docs/traceability.md`, `README.md`, `.env.example`, `[Unreleased]` in `CHANGELOG.md` | `docs-sync` |
| `docs/pr-description.md`, release entry in `CHANGELOG.md` | `pr-creator` |

## Running the pipeline

The orchestrator must run as the main session, because Claude Code subagents cannot spawn other subagents.

- `claude --agent sdlc-orchestrator`, or `/run-sdlc [story source]` in a normal session. Drop the story in `user-story/` first.
- `/resume-sdlc` continues from the stage recorded in `.sdlc/state.md`.
- `/sync-docs [final-scope | stage-scope <stage>]` runs a documentation pass at any time.

## Claude Code configuration

| Path | Purpose |
|------|---------|
| `CLAUDE.md` | This file |
| `.claude/rules/` | Path-scoped coding, testing, documentation and collaboration rules; `security.md` always applies |
| `.claude/agents/` | The orchestrator and nine specialist subagents |
| `.claude/skills/` | Reusable domain knowledge, preloaded into the agents that name them |
| `.claude/commands/` | `/run-sdlc`, `/resume-sdlc`, `/sync-docs` |
| `.claude/hooks/` | Guard, docs-sync tracking and session hooks (see its `README.md`) |
| `.claude/settings.json` | Hook registration and permissions |
| `.mcp.json` | Optional JIRA MCP server for reading user stories (needs `JIRA_PERSONAL_TOKEN` in the environment) |

## Repository notes

- Application code lives at the repository root, not in `src/`. The code rule and the docs-sync hook cover both layouts.
- `docs/sdlc/orchestrator.md` is a short overview. The orchestrator agent file is the runtime source.
- `.sdlc/` and `docs/` hold the recorded pipeline history for the calculator story, including the accepted G7 exception (NFR-5 and NFR-6 remain BLOCKED). Do not rewrite that history.
