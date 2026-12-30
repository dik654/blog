import assert from "node:assert/strict";
import test from "node:test";
import { cloudTermsSeparated, readingPositions } from "./lib/reading-structure.mjs";

test("선택자와 주석을 건너뛰고 실제 JSX에서 본문과 앞뒤 설명을 찾는다", () => {
  const source = [
    'const selector = "[data-article-body]"; // <ArticleLessonPrimer />',
    "const view = <><ArticleOnboarding /><div ref={ref} data-article-body>내용</div>",
    "<ArticleLessonPrimer /><ArticleLearningContractView /></>;",
  ].join("\n");
  const { onboardingIndex, bodyIndex, primerIndex, reviewIndex } = readingPositions(source);
  assert.ok(0 <= onboardingIndex && onboardingIndex < bodyIndex && bodyIndex < primerIndex && primerIndex < reviewIndex);
  assert.equal(readingPositions('const selector = "[data-article-body]";').bodyIndex, -1);
  const reversed = readingPositions("const x = <><div data-article-body /><ArticleOnboarding /></>;");
  assert.ok(reversed.bodyIndex < reversed.onboardingIndex);
});

test("필드와 지급 내역을 각각 찾는다. 제목만 맞고 항목이 없거나 두 목록을 합치면 실패한다", () => {
  const panel = (title, terms) => '<TermBreakdown title="' + title + '" items={' +
    JSON.stringify(terms.map((term) => ({ term }))) + '} />';
  const a = ["Dataset ID", "Ordered piece entries", "Provider ID"];
  const b = ["Deposit", "Operator allowance", "Variable rate", "Fixed lockup", "settledUpTo"];
  const view = (left, right) => "const x = <>" + panel("보관 기록", left) + panel("정산 항목", right) +
    panel("고객", ["이름"]) + panel("자료", ["번호"]) + "</>;";
  assert.equal(cloudTermsSeparated(view(a, b)), true);
  assert.equal(cloudTermsSeparated(view(a, b.slice(1))), false);
  assert.equal(cloudTermsSeparated(view([...a, ...b], [])), false);
  assert.equal(cloudTermsSeparated(view([], [])), false);
});
