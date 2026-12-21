// PreToolUse guard: blocks destructive git/shell commands, .env writes, and real-looking secrets.
import { basename } from "node:path";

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

const deny = (reason) => {
  console.log(JSON.stringify({
    hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: reason },
  }));
  process.exit(0);
};

const tool = String(event.tool_name ?? "");
const input = event.tool_input ?? {};

if (["Bash", "PowerShell"].includes(tool) && typeof input.command === "string") {
  const cmd = input.command;
  if (/\brm\s+-[a-z]*r[a-z]*f?\s+(\/|~|\*|\.\s*$)|Remove-Item\s+.*-Recurse.*[\\/]\s*$/i.test(cmd)) deny("Blocked: recursive delete of a broad path. Ask the human first.");
  if (/\bgit\s+push\b.*(--force|--force-with-lease|\s-f\b)/.test(cmd)) deny("Blocked: force push is not allowed.");
  if (/\bgit\s+push\b.*(?:^|[\s:])(?:refs\/heads\/)?(?:main|master)(?:\s|$)/.test(cmd)) deny("Blocked: pushing to main/master is not allowed. Use the feature branch and a PR.");
  if (/\bgit\s+reset\s+--hard|\bgit\s+clean\s+-[a-z]*f/.test(cmd)) deny("Blocked: destructive git command. Ask the human first.");
  if (/\bgh\s+pr\s+merge\b/.test(cmd)) deny("Blocked: merging a PR is a human action.");
}

if (["Edit", "Write", "MultiEdit", "NotebookEdit"].includes(tool)) {
  const path = String(input.file_path ?? input.notebook_path ?? input.path ?? "");
  if (/^\.env(\.(local|prod|production|dev))?$/i.test(basename(path.replaceAll("\\", "/")))) {
    deny("Blocked: do not write .env files. Use .env.example with placeholders.");
  }
  const secretPattern = /ghp_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{40,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|xox[abp]-[A-Za-z0-9-]{10,}/g;
  const hits = JSON.stringify(input).match(secretPattern) ?? [];
  if (hits.some((hit) => !hit.includes("FAKE"))) deny("Blocked: content looks like a real secret. Use an environment variable and a placeholder.");
}

process.exit(0);
