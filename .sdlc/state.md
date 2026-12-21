# SDLC State
Story: Calculate Employee Annual Salary Based on Monthly Salary (user-story/user-story.txt, JIRA EPMCDMETST-80185)
Slug: annual-salary-calculator   Branch: feature/annual-salary-calculator 
Current stage: 3 Design review   Status: IN_PROGRESS

## Stages
| Stage | Status | Approved at | Commit |
|-------|--------|-------------|--------|
| 0 Preflight | APPROVED | 2026-12-21 | see git log (G0 commit) |
| 1 Requirements | APPROVED | 2026-12-21 | see git log (G1 commit) |
| 2 Architecture | APPROVED | 2026-12-21 | see git log (G2 commit) |
| 3 Design review | IN_PROGRESS | - | - |

## Retry counters
| Stage unit | Attempts used (max 2) | Status | Last failure reason |
|------------|-----------------------|--------|---------------------|
| 0 Preflight | 1 | SUCCEEDED | - |
| 1 Requirements | 1 of fresh budget (earlier 2 used, BLOCKED, human resume) | SUCCEEDED |
| 2 Architecture | 1 | SUCCEEDED | - | FR-16 acceptance criteria lacks a When clause |

## Decisions (human answers)
- [0] Use remote https://github.com/vani2617-afk/claude-capstone.git; run everything locally; do NOT push anything (no push, no PR creation) until the human says otherwise.
- [0] G0 approved. Baseline commit of the scaffold made on local `main` (33df773); branch `feature/annual-salary-calculator` created. `.gitignore` excludes `.env*`, `.claude/settings.local.json`, `.sdlc/logs/`.
- [1] docs-sync findings (SC range gaps, FR-11 vs SC-57, Based-on label) fixed in attempt 2. Remaining: FR-16 lacked When; fixed after human resume.
- [1] Human said resume: fresh 2-attempt budget granted to Stage 1 (logged).
- [1] G1 approved with analyst defaults A-1..A-12 (incl. comma thousands accepted, precedence order, trim whitespace). Remaining semantic notes accepted: CLAUDE.md G7 history absent; SC-76/A-7 has no FR; story Story/Objective lines unmapped in 3.2.
- [2] G2 approved. The 4 low docs-sync inconsistencies are forwarded to Stage 3 design review.
- [0] `git init -b main` and `git remote add origin <url>` run locally per the human's pasted commands (push commands excluded).

## Assumptions accepted
- [1] Requirements assumptions A-1..A-12 (docs/requirements.md section 6) accepted at G1.

## Docs-sync log
- [0] n/a (no artifacts yet)
- [1] stage-scope run 1: created docs/traceability.md; 5 findings reported; 3 fixed by analyst; 
- [1] stage-scope run 2: in sync for mechanical items; 3 unresolved semantic notes (CLAUDE.md G7 history absent; SC-76/A-7 has no FR; story Story/Objective lines unmapped in 3.2)
- [2] stage-scope: traceability Architecture column filled; 4 low unresolved items for architect (FR-19 result-area text vs hidden label span; render() signature mismatch; page heading undefined in DOM contract; section 4 Covers vs section 12 gaps) - forwarded to Stage 3 design review
