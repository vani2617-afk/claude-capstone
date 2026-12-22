# SDLC State
Story: Calculate Employee Annual Salary Based on Monthly Salary (user-story/user-story.txt, JIRA EPMCDMETST-80185)
Slug: annual-salary-calculator   Branch: feature/annual-salary-calculator 
Current stage: 8 Pull request   Status: COMPLETE (local draft; PR not created, nothing pushed)

## Stages
| Stage | Status | Approved at | Commit |
|-------|--------|-------------|--------|
| 0 Preflight | APPROVED | 2026-12-21 | see git log (G0 commit) |
| 1 Requirements | APPROVED | 2026-12-21 | see git log (G1 commit) |
| 2 Architecture | APPROVED | 2026-12-21 | see git log (G2 commit) |
| 3 Design review | APPROVED | 2026-12-21 | see git log (G3 commit) |
| 4 Implementation planning | APPROVED | 2026-12-21 | see git log (G4 commit) |
| 5 Implementation | APPROVED (P0-P3, all 28 tasks Done) 2026-12-21 | 2026-12-21 | see git log |
| 6 Code review | APPROVED | 2026-12-21 | see git log (G6 commit) |
| 7 Verification | APPROVED (PASS) | 2026-12-22 | see git log (G7 commit) |
| 8 Pull request | APPROVED (Phase A local draft; Phase B push/PR NOT run) | 2026-12-22 | see git log (G8 commit) |

## Retry counters
| Stage unit | Attempts used (max 2) | Status | Last failure reason |
|------------|-----------------------|--------|---------------------|
| 0 Preflight | 1 | SUCCEEDED | - |
| 1 Requirements | 1 of fresh budget (earlier 2 used, BLOCKED, human resume) | SUCCEEDED |
| 2 Architecture | 1 (+1 revision v2, loop-back) | SUCCEEDED | - |
| 3 Design review | 2 rounds (loop limit) | SUCCEEDED | - |
| 8 Pull request Phase A | 1 | SUCCEEDED | - |
| 7 Verification | 1 | SUCCEEDED | - |
| 6 Code review | 1 (0 remediation loops) | SUCCEEDED | - |
| 5 Implementation P3 | 1 | SUCCEEDED | - |
| 5 Implementation P2 | 1 | SUCCEEDED | - |
| 5 Implementation P1 | 1 | SUCCEEDED | - |
| 5 Implementation P0 | 1 | SUCCEEDED | - |
| docs-sync after 5 P0 | 2 (attempt 1 stalled 600s) | SUCCEEDED | - |
| 4 Implementation planning | 2 | SUCCEEDED | docs-sync found section 7 vs Covers drift in attempt 1 (fixed) | FR-16 acceptance criteria lacks a When clause |

## Decisions (human answers)
- [0] Use remote https://github.com/vani2617-afk/claude-capstone.git; run everything locally; do NOT push anything (no push, no PR creation) until the human says otherwise.
- [0] G0 approved. Baseline commit of the scaffold made on local `main` (33df773); branch `feature/annual-salary-calculator` created. `.gitignore` excludes `.env*`, `.claude/settings.local.json`, `.sdlc/logs/`.
- [1] docs-sync findings (SC range gaps, FR-11 vs SC-57, Based-on label) fixed in attempt 2. Remaining: FR-16 lacked When; fixed after human resume.
- [1] Human said resume: fresh 2-attempt budget granted to Stage 1 (logged).
- [1] G1 approved with analyst defaults A-1..A-12 (incl. comma thousands accepted, precedence order, trim whitespace). Remaining semantic notes accepted: CLAUDE.md G7 history absent; SC-76/A-7 has no FR; story Story/Objective lines unmapped in 3.2.
- [2] G2 approved. The 4 low docs-sync inconsistencies are forwarded to Stage 3 design review.
- [3] PROVISIONAL (reviewer-recommended defaults, to be confirmed by human at G3): DR-2 verify Enter/Tab structurally + requestSubmit, real keyboard as manual check; DR-4 runner temp dir inside workspace (gitignored), not OS temp; DR-6 package.json required (private, npm test, engines node>=20, no deps); DR-10 adopt minimal CSP meta (connect-src/form-action/base-uri/object-src none). DR-13: pass the classic-script deviation from code.md to code-reviewer and implementer briefs.
- [3] G3 approved (human said approve; DR-19 choice not stated, so default B applied): DR-19 = B, accept the deviation: SC-78 (Enter) verified structurally + requestSubmit, real keyboard Enter/Tab manual or not run; NFR-8 timing measured in Node. requirements.md NOT changed. Four provisional decisions DR-2, DR-4, DR-6, DR-10 confirmed. DR-20..DR-25 and docs-sync leftovers U1, U2, U4 passed to the planner as constraints.
- [4] G4 approved with orchestrator suggestions: (1) implementer owns the .gitignore edit (T-02); (2) docs-sync creates a placeholder-only .env.example stating there are no environment variables; (3) two extra test files (tests/salary.runner-safety.test.js, tests/salary.timing.test.js) accepted, delta vs architecture section 10 recorded here, architecture.md not edited; (4) DR-25: Node engines stays >=20. design-reviewer to correct DR-19 status to Resolved (option B, human decision at G3).
- [5 P0] G5 (P0) approved. Accepted: T-01..T-08 verified manually, automated tests land in P1; package.json keeps name/version beyond T14 list.
- [5 P1] G5 (P1) approved.
- [5 P2] G5 (P2) approved.
- [5 P3] G5 (P3) approved: Stage 5 complete. Accepted partial coverage handed to verification: NFR-6 (Firefox/Safari not automated, real keyboard Enter/Tab manual), NFR-8 (timing in Node), FR-20 (child-process test skipped on Windows; browser de-DE run is the evidence), NFR-5 (Space on button structural/manual).
- [6] G6 approved as is: CR-1..CR-6 (Minor) and CR-7..CR-13 (Suggestion) accepted as known limitations, not fixed; to be listed in the PR Known Limitations.
- [7] G7 approved (status PASS). Human accepted the limitations listed in docs/verification-report.md section Limitations and Accepted Decisions (items 1-8 incl. no coverage tool; manual checks M1-M10 remain NOT RUN by agents); story-acceptance test file delta vs architecture accepted. Stage 8 stops at local draft: no push, no gh pr create without explicit instruction.
- [8] G8 approved for the local draft only. Human has NOT authorised push or PR creation; no agent has contacted origin. Open decision for the human: how to publish given that the local main baseline commit is not on the remote.
- [8] Human explicitly asked to publish the entire project (2026-12-22). Branch feature/annual-salary-calculator published to origin and verified (remote SHA equals local HEAD 0584cda). Publishing the main branch was BLOCKED by the repo guard hook (pre-tool-guard); not bypassed. No PR created.
- [8] Human then said hooks were disabled and to proceed with publishing main, but rejected that tool call and redirected: do NOT publish main; instead create one combined document of all SDLC documents (docs/sdlc-documents.md, generated mechanically from the artifacts) and publish it to the feature branch. Main remains unpublished.
- [0] `git init -b main` and `git remote add origin <url>` run locally per the human's pasted commands (push commands excluded).

## Assumptions accepted
- [1] Requirements assumptions A-1..A-12 (docs/requirements.md section 6) accepted at G1.
- [3] Accepted deviation DR-19 (option B): NFR-6 acceptance text says SC-01..78 automated in Chrome/Edge, NFR-8 says timing measured in Chrome; the verification report must state these two items as Not run automated / measured in Node.

## Docs-sync log
- [0] n/a (no artifacts yet)
- [1] stage-scope run 1: created docs/traceability.md; 5 findings reported; 3 fixed by analyst; 
- [1] stage-scope run 2: in sync for mechanical items; 3 unresolved semantic notes (CLAUDE.md G7 history absent; SC-76/A-7 has no FR; story Story/Objective lines unmapped in 3.2)
- [2] stage-scope: traceability Architecture column filled; 4 low unresolved items for architect (FR-19 result-area text vs hidden label span; render() signature mismatch; page heading undefined in DOM contract; section 4 Covers vs section 12 gaps) - forwarded to Stage 3 design review
- [3] stage-scope: traceability rebuilt (v2); 4 unresolved: U1 section 4 tests-row Covers omits FR-14/15/21/22/NFR-3 (architect); U2 no evidence for Space on button, NFR-5 (architect); U3 DR-19 NFR-6/NFR-8 acceptance text vs T15 structural SC-78 and Node timing (human); U4 FR-20 de-DE only (architect, note)
- [4] stage-scope run 2: traceability v4 in sync with plan; 4 unresolved: extra test files not in architecture section 10 (architect/human); DR-19 shows Open in design-review.md though state records option B (design-reviewer/orchestrator); .env.example vs security.md (human); .gitignore ownership (human)
- [5 P0] stage-scope: README.md, CHANGELOG.md created; traceability v5; 2 unresolved: package.json has name/version beyond T14 list (implementer remove or architect amend); T-01..T-08 Done with only manual evidence, automated tests sit in P1 tasks T-13..T-21
- [5 P1] stage-scope: traceability v6, README testing section, CHANGELOG updated; 5 unresolved semantic: T-24 plan status Todo although LOCALE-NOT-APPLIED check exists from spike; DR-21..DR-24 still Open in design-review.md though implemented (design-reviewer to close after P2); U1/U2/U4 + extra test files (architect); .gitignore ownership accepted at G4
- [5 P2] stage-scope: traceability v7 (28 Covered, 6 Partly), README, CHANGELOG; unresolved: DR-20/22/23 still Open in design-review.md though implemented (design-reviewer to close); NFR-8 requirements text says measured in Chrome vs Node timing (accepted DR-19 B); empty .tmp-browser-run/ at root (gitignored, T-28 scrub); fake ghp_ token fixture in tests/salary.runner-safety.test.js:151 to be built at runtime in T-28
- [5 P3] stage-scope: traceability v8 (30 Covered / 4 Partly), README last-verified, CHANGELOG; DR-20..DR-24 closed/accepted by design-reviewer; .env.example to document JIRA_PERSONAL_TOKEN name only; docs/verification-report.md is Stage 7 (verifier), NFR-6 Firefox/Safari note goes there
- [6] stage-scope: traceability v9 (CR-1..CR-6 listed Open); unresolved: CR-1..CR-6 (implementer fix or accept), docs/code-review.md wrong line ref run-salary-browser.js:70-71 for nonce/lang (code-reviewer), CR-11 README sentence (human)
- [7] stage-scope: traceability v10, README 516 tests, CHANGELOG; unresolved: story-acceptance test file not in architecture sections 9/10/12 (architect, accepted delta); .env.example lacks CLAUDE_PROJECT_DIR read by .claude hooks (docs-sync, final-scope pass); verification-report.md metadata cites traceability v9, now v10 (verifier, cosmetic)
- [8] final-scope docs-sync: in sync (CHANGELOG [Unreleased] reset after 1.0.0 entry reconciled). Note: .claude/ and scripts/ are in the local main baseline commit, not in the PR diff; remote main may not contain that baseline.
