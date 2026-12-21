// SessionEnd: log the end of the session and warn if source changed since the last docs-sync.
import { appendFileSync, existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
if (existsSync(join(root, ".sdlc", "logs"))) {
  appendFileSync(join(root, ".sdlc", "logs", "sessions.log"), `${new Date().toISOString()} session ended\n`);
}

const marker = join(root, ".sdlc", "pending-doc-sync.txt");
if (existsSync(marker) && statSync(marker).size > 0) {
  const count = readFileSync(marker, "utf8").split(/\r?\n/).filter(Boolean).length;
  console.error(`WARNING: ${count} source file(s) changed since the last docs-sync. Run /sync-docs before opening the PR.`);
}
process.exit(0);
