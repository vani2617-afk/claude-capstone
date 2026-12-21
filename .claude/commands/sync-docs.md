---
description: Run a documentation sync pass at any time (README, CHANGELOG, traceability, docs/*).
argument-hint: "[final-scope | stage-scope <stage>]"
---

Delegate to the `docs-sync` subagent with the `Agent` tool.

Run `docs-sync` in `$ARGUMENTS` mode (use `final-scope` if that is blank). Apply mechanical fixes, report semantic conflicts, rebuild `docs/traceability.md`, and print the DOCS-SYNC REPORT.

Give the subagent a self-contained brief: the mode, the contents of `.sdlc/pending-doc-sync.txt` if it exists, and the reminder that it must not commit.
