// Static validation of the Claude Code SDLC configuration. Run from the repository root:
//   node scripts/validate-sdlc-config.mjs
// Checks agent/skill/rule/command frontmatter, references, retry and gate documentation,
// the code-review checklist, PR disclosure, hook registration, leftover Copilot paths and secret-like strings.
// Exit code 1 on any failure. docs/sdlc/orchestrator.md is a short overview, so its per-stage tables are not checked.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const failures = [];
const passes = [];
const check = (name, ok, detail = "") => (ok ? passes : failures).push(detail ? `${name}: ${detail}` : name);
const read = (p) => readFileSync(p, "utf8").replace(/\r\n/g, "\n");

function frontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return null;
  const fields = {};
  let listKey = null;
  for (const line of match[1].split("\n")) {
    const item = line.match(/^\s+-\s+(.+)$/);
    if (item && listKey) {
      fields[listKey].push(item[1].replace(/^"(.*)"$/, "$1"));
      continue;
    }
    const kv = line.match(/^([A-Za-z-]+):\s*(.*)$/);
    if (!kv) continue;
    listKey = kv[2] === "" ? kv[1] : null;
    fields[kv[1]] = kv[2] === "" ? [] : kv[2];
  }
  return fields;
}

const agentFiles = readdirSync(".claude/agents").filter((f) => f.endsWith(".md"));
const agentFm = {};
for (const file of agentFiles) {
  const fm = frontmatter(read(join(".claude/agents", file)));
  check(`agent ${file} has frontmatter`, fm !== null);
  if (!fm) continue;
  for (const key of ["name", "description", "tools", "model"]) check(`agent ${file} has ${key}`, Boolean(fm[key]));
  check(`agent ${file} name matches file`, fm.name === file.replace(".md", ""), fm.name);
  agentFm[fm.name] = fm;
}

const orchestratorText = read(".claude/agents/sdlc-orchestrator.md");
const spawnable = (orchestratorText.match(/^tools:.*Agent\(([^)]*)\)/m)?.[1] ?? "").split(",").map((s) => s.trim()).filter(Boolean);
check("orchestrator tools list spawnable agents", spawnable.length > 0);
for (const name of spawnable) check(`orchestrator can spawn existing agent ${name}`, name in agentFm);
for (const name of Object.keys(agentFm)) {
  if (name !== "sdlc-orchestrator") check(`orchestrator can spawn ${name}`, spawnable.includes(name));
}

const skillDirs = readdirSync(".claude/skills").filter((d) => statSync(join(".claude/skills", d)).isDirectory());
const skillNames = new Set();
for (const dir of skillDirs) {
  const file = join(".claude/skills", dir, "SKILL.md");
  check(`skill ${dir} has SKILL.md`, existsSync(file));
  if (!existsSync(file)) continue;
  const fm = frontmatter(read(file));
  check(`skill ${dir} frontmatter name/description`, Boolean(fm?.name && fm?.description));
  check(`skill ${dir} name matches folder`, fm?.name === dir, fm?.name);
  skillNames.add(dir);
}

const ruleFiles = readdirSync(".claude/rules").filter((f) => f.endsWith(".md"));
for (const file of ruleFiles) {
  const fm = frontmatter(read(join(".claude/rules", file)));
  if (file === "security.md") check("rule security.md applies to all files (no paths)", !fm?.paths);
  else check(`rule ${file} has paths`, Array.isArray(fm?.paths) && fm.paths.length > 0);
}

const commandFiles = readdirSync(".claude/commands").filter((f) => f.endsWith(".md"));
for (const file of commandFiles) {
  const fm = frontmatter(read(join(".claude/commands", file)));
  check(`command ${file} has description`, Boolean(fm?.description));
}
for (const file of ["run-sdlc.md", "sync-docs.md", "resume-sdlc.md"]) check(`command ${file} exists`, commandFiles.includes(file));

// Hook registration: every registered script exists, every script is registered.
const settings = JSON.parse(read(".claude/settings.json"));
const registered = new Set();
for (const entries of Object.values(settings.hooks ?? {})) {
  for (const entry of entries) {
    for (const hook of entry.hooks ?? []) {
      const script = hook.command?.match(/\.claude\/hooks\/[\w.-]+\.mjs/)?.[0];
      check(`hook command references a .claude/hooks script`, Boolean(script), hook.command);
      if (script) {
        registered.add(script);
        check(`hook script ${script} exists`, existsSync(script));
      }
    }
  }
}
for (const event of ["SessionStart", "PreToolUse", "PostToolUse", "SessionEnd"]) check(`settings.json registers ${event}`, Boolean(settings.hooks?.[event]));
for (const file of readdirSync(".claude/hooks").filter((f) => f.endsWith(".mjs"))) {
  check(`hook script .claude/hooks/${file} is registered`, registered.has(`.claude/hooks/${file}`));
}

// Reference resolution: every backticked `.claude/...` path and every skill name mentioned must exist.
const docsToScan = [
  ...agentFiles.map((f) => join(".claude/agents", f)),
  ...ruleFiles.map((f) => join(".claude/rules", f)),
  ...commandFiles.map((f) => join(".claude/commands", f)),
  ...skillDirs.map((d) => join(".claude/skills", d, "SKILL.md")),
  ".claude/hooks/README.md",
  "CLAUDE.md",
];
for (const file of docsToScan) {
  const text = read(file);
  for (const m of text.matchAll(/`(\.claude\/[A-Za-z0-9_\-./]+)`/g)) {
    const ref = m[1];
    if (ref.endsWith("/")) continue;
    check(`${file} reference ${ref} resolves`, existsSync(ref));
  }
  for (const m of text.matchAll(/(?:skills\/|`)(requirements-analysis|architecture-design|js-implementation|code-review|testing-strategy|verification|pr-authoring|docs-sync-check|user-story-intake)(?:\/SKILL\.md)?`?/g)) {
    check(`${file} skill ${m[1]} exists`, skillNames.has(m[1]));
  }
  check(`${file} has no leftover Copilot/.github reference`, !/\.github\/|copilot|\.agent\.md|\.instructions\.md|applyTo/i.test(text));
}

// Every agent must reference its skills, preload them, and handle retries.
const requiredSkillRefs = {
  "requirements-analyst": ["requirements-analysis"],
  architect: ["architecture-design"],
  "design-reviewer": ["architecture-design"],
  "implementation-planner": ["architecture-design", "requirements-analysis"],
  implementer: ["js-implementation", "testing-strategy"],
  "code-reviewer": ["code-review"],
  verifier: ["verification", "testing-strategy"],
  "docs-sync": ["docs-sync-check"],
  "pr-creator": ["pr-authoring"],
};
for (const [agent, skills] of Object.entries(requiredSkillRefs)) {
  const text = read(`.claude/agents/${agent}.md`);
  for (const skill of skills) {
    check(`agent ${agent} references skill ${skill}`, text.includes(skill));
    check(`agent ${agent} preloads skill ${skill}`, agentFm[agent]?.skills?.includes(skill));
  }
  check(`agent ${agent} handles RETRY CONTEXT`, text.includes("RETRY CONTEXT"));
}

// Orchestrator gates, validation table and retry documentation.
for (const gate of ["G0", "G1", "G2", "G3", "G4", "G5", "G6", "G7", "G8"]) check(`orchestrator agent defines ${gate}`, orchestratorText.includes(gate));
for (const unit of ["0 Preflight", "1 Requirements", "2 Architecture", "3 Design review", "4 Planning", "5 Implementation", "6 Code review", "7 Verify", "8 PR, Phase A", "8 PR, Phase B", "docs-sync"]) {
  check(`orchestrator validation criteria cover ${unit}`, orchestratorText.includes(`| ${unit}`));
}
for (const phrase of ["Maximum attempts: 2", "RETRY CONTEXT", ".sdlc/retry-log.md", "Controlled revision cycle", "idempotent", "BLOCKED", "Limitation"]) {
  check(`orchestrator agent mentions '${phrase}'`, orchestratorText.includes(phrase));
}
check(".sdlc/retry-log.md exists", existsSync(".sdlc/retry-log.md"));

// Code review checklist: 15 areas and severity scale.
const reviewSkill = read(".claude/skills/code-review/SKILL.md");
for (let i = 1; i <= 15; i += 1) check(`code-review skill checklist row ${i}`, new RegExp(`^\\| ${i} \\|`, "m").test(reviewSkill));
for (const sev of ["Blocker", "Major", "Minor", "Suggestion"]) check(`code-review skill defines ${sev}`, reviewSkill.includes(`**${sev}**`));
check("code-review skill forbids editing production code", /never fix|Report, never fix/i.test(reviewSkill));
check("code-reviewer agent cannot silently modify code", read(".claude/agents/code-reviewer.md").includes("never modify production code"));

// PR disclosure.
const disclosureLines = [
  "AI-Assisted Pull Request",
  "This pull request was created with the assistance of an AI-driven SDLC workflow.",
  "AI assistance was used for requirements analysis, planning, design, implementation and supporting documentation, as applicable to this PR.",
  "Human Review Required:",
  "All generated changes and supporting evidence must be reviewed and validated by a human before approval and merging.",
];
for (const file of [".claude/agents/pr-creator.md", ".claude/skills/pr-authoring/SKILL.md"]) {
  const text = read(file);
  for (const line of disclosureLines) check(`${file} contains disclosure text '${line.slice(0, 40)}'`, text.includes(line));
}
check("pr-creator never merges", /never merge the PR/.test(read(".claude/agents/pr-creator.md")));
check("pr-creator uses idempotent comment marker", read(".claude/agents/pr-creator.md").includes("<!-- ai-sdlc-disclosure -->"));

// Secrets scan over the files this check covers.
const secretPattern = /ghp_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{40,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|xox[abp]-[A-Za-z0-9-]{10,}/;
for (const file of [...docsToScan, ".claude/settings.json", ".mcp.json"]) check(`no secret-like string in ${file}`, !secretPattern.test(read(file)));

for (const line of passes) console.log(`PASS  ${line}`);
for (const line of failures) console.log(`FAIL  ${line}`);
console.log(`\n${passes.length} passed, ${failures.length} failed`);
process.exit(failures.length === 0 ? 0 : 1);
