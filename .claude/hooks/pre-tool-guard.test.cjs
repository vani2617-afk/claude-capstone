const test = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const { join } = require("node:path");

const decide = (event) => {
  const run = spawnSync(process.execPath, [join(__dirname, "pre-tool-guard.mjs")], {
    input: JSON.stringify({ hook_event_name: "PreToolUse", ...event }),
    encoding: "utf8",
    timeout: 10000,
  });
  assert.ifError(run.error);
  assert.equal(run.status, 0, run.stderr);
  return run.stdout.trim() ? JSON.parse(run.stdout).hookSpecificOutput : null;
};
const bash = (command) => decide({ tool_name: "Bash", tool_input: { command } });
const write = (file_path, content = "x") => decide({ tool_name: "Write", tool_input: { file_path, content } });

test("PreToolUse guard denies destructive commands", () => {
  for (const command of [
    "rm -rf /",
    "rm -rf ~",
    "git push --force origin feature/x",
    "git push -f origin feature/x",
    "git push origin main",
    "git push origin HEAD:master",
    "git reset --hard HEAD~1",
    "git clean -fd",
    "gh pr merge 5 --squash",
  ]) {
    const result = bash(command);
    assert.equal(result?.permissionDecision, "deny", command);
    assert.equal(result.hookEventName, "PreToolUse");
    assert.match(result.permissionDecisionReason, /^Blocked:/);
  }
});

test("PreToolUse guard allows normal commands", () => {
  for (const command of [
    "git push -u origin feature/calculate-employee-annual-salary",
    "git push origin feature/main-fix",
    "rm -rf ./tmp-build",
    "git status --short",
    "node --test",
  ]) {
    assert.equal(bash(command), null, command);
  }
});

test("PreToolUse guard blocks .env writes and real-looking secrets only", () => {
  assert.equal(write(".env").permissionDecision, "deny");
  assert.equal(write("config/.env.local").permissionDecision, "deny");
  assert.equal(write("src/a.js", `const t = "ghp_${"a1".repeat(18)}";`).permissionDecision, "deny");
  assert.equal(write("src/a.js", `const k = "AKIA${"A".repeat(16)}";`).permissionDecision, "deny");
  assert.equal(write(".env.example", "TOKEN=placeholder"), null);
  assert.equal(write("src/a.js", `const t = "ghp_FAKE${"A".repeat(32)}";`), null);
  assert.equal(write("README.md", "No secrets here."), null);
});

test("PreToolUse guard ignores malformed input and other tools", () => {
  const run = spawnSync(process.execPath, [join(__dirname, "pre-tool-guard.mjs")], { input: "not json", encoding: "utf8" });
  assert.equal(run.status, 0);
  assert.equal(run.stdout, "");
  assert.equal(decide({ tool_name: "Read", tool_input: { file_path: ".env" } }), null);
});
