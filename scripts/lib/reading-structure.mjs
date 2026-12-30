import ts from "typescript";

// 선택자에 쓰인 문자열과 주석은 DOM에 추가된 요소가 아니다. JSX에 실제로 선언한 순서를 읽는다.
function inspect(source, visit) {
  const file = ts.createSourceFile("article.tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const walk = (node) => {
    if (ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) {
      const attr = (key) => node.attributes.properties.find((a) => ts.isJsxAttribute(a) && a.name.getText(file) === key);
      visit(node.tagName.getText(file), attr, node.getStart(file));
    }
    ts.forEachChild(node, walk);
  };
  walk(file);
}

export function readingPositions(source) {
  const order = { onboardingIndex: -1, bodyIndex: -1, primerIndex: -1, reviewIndex: -1 };
  inspect(source, (tag, attr, index) => {
    if (tag === "ArticleOnboarding" && order.onboardingIndex < 0) order.onboardingIndex = index;
    if (attr("data-article-body") && order.bodyIndex < 0) order.bodyIndex = index;
    if (tag === "ArticleLessonPrimer" && order.primerIndex < 0) order.primerIndex = index;
    if (tag === "ArticleLearningContractView" && order.reviewIndex < 0) order.reviewIndex = index;
  });
  return order;
}

// 제목은 자연스러운 한국어로 고쳐도 된다. 자료의 식별 정보와 결제 항목은 서로 다른 칸에서 찾을 수 있어야 한다.
export function cloudTermsSeparated(source) {
  const panels = [];
  inspect(source, (tag, attr) => {
    if (tag !== "TermBreakdown") return;
    const title = attr("title")?.initializer;
    const items = attr("items")?.initializer?.expression;
    if (!title || !ts.isStringLiteral(title) || !title.text.trim() || !items || !ts.isArrayLiteralExpression(items)) return;
    const terms = new Set();
    for (const item of items.elements) {
      if (!ts.isObjectLiteralExpression(item)) continue;
      const term = item.properties.find((p) => ts.isPropertyAssignment(p) && p.name.text === "term")?.initializer;
      if (term && ts.isStringLiteral(term)) terms.add(term.text);
    }
    panels.push(terms);
  });
  const hasAll = (terms, required) => required.every((term) => terms.has(term));
  return panels.length >= 4 && panels.some((fields) =>
    hasAll(fields, ["Dataset ID", "Ordered piece entries", "Provider ID"]) &&
    panels.some((payment) => payment !== fields &&
      hasAll(payment, ["Deposit", "Operator allowance", "Variable rate", "Fixed lockup", "settledUpTo"])),
  );
}
