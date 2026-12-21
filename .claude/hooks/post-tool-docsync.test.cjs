const test = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const { existsSync, mkdtempSync, readFileSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");

test("PostToolUse docsync hook", async (t) => {
  const workspace = mkdtempSync(join(tmpdir(), "docsync-hook-"));
  t.after(() => rmSync(workspace, { recursive: true, force: true }));
  const marker = join(workspace, ".sdlc", "pending-doc-sync.txt");
  const check = (event) => {
    const run = spawnSync(process.execPath, [join(__dirname, "post-tool-docsync.mjs")], {
      cwd: workspace,
      env: { ...process.env, CLAUDE_PROJECT_DIR: workspace },
      input: JSON.stringify({ cwd: workspace, hook_event_name: "PostToolUse", ...event }),
      encoding: "utf8",
      timeout: 10000,
    });
    assert.ifError(run.error);
    assert.equal(run.status, 0, run.stderr);
    assert.equal(run.stderr, "");
  };
  const lines = () => readFileSync(marker, "utf8").trim().split(/\r?\n/);

  await t.test("tracks root calculator files and suppresses duplicate entries", () => {
    for (const file of ["salary.js", "index.html", "styles.css"]) {
      for (const path of [file, `./${file}`, `.\\${file}`, join(workspace, file)]) {
        check({ tool_name: "Edit", tool_input: { file_path: path, new_string: "See src/example.js for details." } });
        check({ tool_name: "Write", tool_input: { file_path: path, content: "See src/example.js for details." } });
      }
    }
    check({ tool_name: "MultiEdit", tool_input: { file_path: "salary.js" } });
    assert.deepEqual(lines(), ["salary.js", "index.html", "styles.css"]);
    rmSync(marker);
  });

  await t.test("tracks source and script directories", () => {
    check({ tool_name: "Write", tool_input: { file_path: "src/example.js" } });
    check({ tool_name: "Edit", tool_input: { file_path: join(workspace, "scripts", "check.js") } });
    assert.deepEqual(lines(), ["src/example.js", "scripts/check.js"]);
    rmSync(marker);
  });

  await t.test("ignores unrelated files and non-edit tools", () => {
    for (const file_path of ["README.md", "salary.test.js", "nested/salary.js", "other-index.html", join(tmpdir(), "salary.js")]) {
      check({ tool_name: "Edit", tool_input: { file_path } });
    }
    check({ tool_name: "Read", tool_input: { file_path: "salary.js" } });
    assert.equal(existsSync(marker), false);
  });
});
