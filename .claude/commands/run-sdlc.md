---
description: Start the full Agentic SDLC for the user story in user-story/ — requirements to Pull Request, with human approval at every gate.
argument-hint: "[story source — file, pasted text, or JIRA/Confluence key; blank to auto-detect in user-story/]"
---

Act as the `sdlc-orchestrator`. Read `.claude/agents/sdlc-orchestrator.md` first and follow it exactly. You are the main session, so delegate each stage to its specialist with the `Agent` tool.

Run the full Agentic SDLC pipeline now.

1. Find the user story. Story source from the user: `$ARGUMENTS`. If that is blank, check `user-story/` and ask which file to use if there is more than one candidate.
2. Execute stages 0-8 in order via the specialist subagents, running `docs-sync` after every stage.
3. Stop and ask me at every gate (G0-G8). Do not proceed without my explicit approval.
4. Relay any clarifying questions from the subagents to me and pass my answers back.
5. Keep `.sdlc/state.md` current so I can resume later with `/resume-sdlc`.
