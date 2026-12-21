// SessionStart: prepare SDLC folders and tell Claude (stdout becomes context) whether a run can be resumed.
import { appendFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
for (const dir of [".sdlc/logs", "docs", "user-story"]) mkdirSync(join(root, dir), { recursive: true });
appendFileSync(join(root, ".sdlc", "logs", "sessions.log"), `${new Date().toISOString()} session started\n`);

const statePath = join(root, ".sdlc", "state.md");
if (existsSync(statePath)) {
  const stage = readFileSync(statePath, "utf8").split(/\r?\n/).find((line) => line.startsWith("Current stage:"));
  console.log(`SDLC state found. ${stage ?? "Current stage: Not Found"}. Run /resume-sdlc to continue.`);
} else {
  console.log("No SDLC state yet. Drop a user story in user-story/ and run /run-sdlc.");
}

const marker = join(root, ".sdlc", "pending-doc-sync.txt");
if (existsSync(marker) && statSync(marker).size > 0) {
  const count = readFileSync(marker, "utf8").split(/\r?\n/).filter(Boolean).length;
  console.log(`WARNING: ${count} source file(s) changed since the last docs-sync. Run /sync-docs before opening the PR.`);
}
process.exit(0);
