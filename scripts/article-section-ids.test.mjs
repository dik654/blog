import test from "node:test";
import assert from "node:assert/strict";
import os from "node:os";
import fs from "node:fs";
import path from "node:path";
import { mainSectionIds } from "./lib/article-section-ids.mjs";

test("공용 템플릿에서 실제로 렌더하는 글의 절만 순서대로 읽는다", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "article-sections-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const entry = path.join(dir, "entry.tsx");
  fs.writeFileSync(path.join(dir, "Template.tsx"), `
const CONFIG = {
  "other": { firstId: "bogus", secondId: "from-another-page" },
  "demo": { secondId: "last", firstId: "first", unusedId: "ignored" },
};
export default function Template({ article }) {
  const config = CONFIG[article];
  return <article>
    <section id="intro"><h2>제목</h2></section>
    <section id={config.firstId}><header><h2>첫 절</h2></header></section>
    <section id={config.secondId}><h2>끝 절</h2></section>
    <section id="glossary"><h2>용어</h2></section>
  </article>;
}`);
  fs.writeFileSync(path.join(dir, "Shared.tsx"), 'export { default } from "./Template";');
  for (const [key, expected] of [
    ["demo", ["intro", "first", "last"]],
    ["other", ["intro", "bogus", "from-another-page"]],
  ]) {
    fs.writeFileSync(entry, `import Shared from "./Shared";
export default function One() { return <Shared article="${key}" />; }`);
    assert.deepEqual(mainSectionIds(entry), expected);
  }
  fs.writeFileSync(entry, `import Shared from "./Shared";
export default function One() { return <Shared article={unknown} />; }`);
  assert.deepEqual(mainSectionIds(entry), ["intro", "config.firstId", "config.secondId"]);
});

test("두 공용 템플릿의 절을 본문에서 읽는다", () => {
  for (const [slug, ids] of [
    ["isms-security-infra", ["overview", "zone-flow-policy", "detect-enforce-observe", "infra-release"]],
    ["isms-incident-response", ["overview", "triage-containment", "evidence-recovery", "incident-release"]],
    ["isms-backup-recovery", ["overview", "bia-rpo-rto", "backup-restore", "recovery-release"]],
    ["isms-encryption", ["overview", "data-password-boundary", "key-lifecycle", "release-gate"]],
    ["isms-dev-security", ["overview", "secure-development", "build-deploy-gate", "change-release"]],
  ]) assert.deepEqual(mainSectionIds(path.resolve("src/pages/articles/isms-aml/" + slug + ".tsx")), ids);
});
