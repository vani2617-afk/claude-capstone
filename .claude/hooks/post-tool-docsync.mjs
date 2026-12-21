// PostToolUse: when source files change, mark docs as needing a docs-sync pass.
import { appendFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { isAbsolute, join, relative } from "node:path";

const raw = await new Promise((resolve) => {
  let data = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (chunk) => (data += chunk));
  process.stdin.on("end", () => resolve(data));
});

let event;
try {
  event = JSON.parse(raw);
} catch {
  process.exit(0);
}

if (!["Edit", "Write", "MultiEdit", "NotebookEdit"].includes(event.tool_name)) process.exit(0);

const input = event.tool_input ?? {};
const file = String(input.file_path ?? input.notebook_path ?? input.path ?? "");
if (!file) process.exit(0);

const root = process.env.CLAUDE_PROJECT_DIR || event.cwd || process.cwd();
const rel = (isAbsolute(file) ? relative(root, file) : file).replaceAll("\\", "/").replace(/^\.\//, "");

const isCalculatorFile = ["salary.js", "index.html", "styles.css"].includes(rel);
const isSourceDir = /^(src|scripts)\//.test(rel);
if (!isCalculatorFile && !isSourceDir) process.exit(0);

mkdirSync(join(root, ".sdlc"), { recursive: true });
const marker = join(root, ".sdlc", "pending-doc-sync.txt");
const known = existsSync(marker) ? readFileSync(marker, "utf8").split(/\r?\n/) : [];
if (!known.includes(rel)) appendFileSync(marker, `${rel}\n`);
process.exit(0);
