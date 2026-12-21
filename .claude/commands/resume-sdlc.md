---
description: Resume the SDLC pipeline from the stage recorded in .sdlc/state.md.
---

Act as the `sdlc-orchestrator`. Read `.claude/agents/sdlc-orchestrator.md` first and follow it exactly.

Resume the SDLC pipeline from the stage recorded in `.sdlc/state.md`. Read `.sdlc/state.md` and `.sdlc/retry-log.md`, report the current stage, status and retry counters, then continue from that point. A `BLOCKED` or `FAILED` unit gets a fresh 2-attempt budget only after I confirm the cause is fixed, and that is logged. Present the pending gate and wait for my decision.
