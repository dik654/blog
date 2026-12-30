import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

// 공용 템플릿의 const c = CONFIG[article]과 <section id={c.firstId}>를 잇는다.
// 렌더하는 글의 리터럴만 읽는다. 계산식이나 다른 글의 항목을 추측하지 않는다.
function sectionNames(source, text, article) {
  const names = new Map();
  if (!article) return names;
  const binding = /\bconst\s+(\w+)\s*=\s*CONFIG\[article\]/.exec(text);
  if (!binding) return names;
  const file = ts.createSourceFile("template.tsx", source, ts.ScriptTarget.Latest, false, ts.ScriptKind.TSX);
  const table = file.statements.filter(ts.isVariableStatement)
    .flatMap((s) => Array.from(s.declarationList.declarations))
    .find((d) => ts.isIdentifier(d.name) && d.name.text === "CONFIG")?.initializer;
  if (!table || !ts.isObjectLiteralExpression(table)) return names;
  const row = table.properties.find((p) =>
    ts.isPropertyAssignment(p) && ts.isStringLiteral(p.name) && p.name.text === article,
  )?.initializer;
  if (!row || !ts.isObjectLiteralExpression(row)) return names;
  for (const field of row.properties) {
    if (!ts.isPropertyAssignment(field) || !ts.isIdentifier(field.name) || !ts.isStringLiteral(field.initializer)) continue;
    if (field.name.text.endsWith("Id")) names.set(binding[1] + "." + field.name.text, field.initializer.text);
  }
  return names;
}

/** 본문 절이 아닌 공통 끝 절 id(선수 개념·용어·개념 그래프·연습·예측 질문·근거). 장면 대상에서 뺀다. */
export const COMMON_END = /^(?:prerequisites?|prereq|terms?|glossary|concept-graph|exercises?|prediction-questions|sources|references|learning-contract)$/;

/**
 * 글 파일에서 본문 절 id를 렌더 순서대로 뽑는다(<section id> 바로 뒤에 <h2>나 머리 컴포넌트가 오는 것).
 * default export에서 시작해 JSX에 쓴 컴포넌트를 그 자리에서 따라 들어간다: 같은 파일의 함수,
 * 상대 경로("./", "../")에서 default import한 파일, `export { default } from` 재수출.
 */
export function mainSectionIds(articleFile) {
  const ids = [];
  const visited = new Set();
  const resolveFile = (from, target) => {
    const base = path.resolve(path.dirname(from), target);
    return [".tsx", ".ts", "/index.tsx"].map((ext) => base + ext).find((f) => fs.existsSync(f));
  };
  function visit(file, name, article) {
    const key = `${file}#${name ?? "default"}#${article ?? ""}`;
    if (visited.has(key)) return;
    visited.add(key);
    const source = fs.readFileSync(file, "utf8");
    const reexport = source.match(/export\s*\{\s*default\s*\}\s*from\s*["'](\.{1,2}\/[^"']+)["']/);
    if (!name && reexport) {
      const next = resolveFile(file, reexport[1]);
      if (next) visit(next, undefined, article);
      return;
    }
    const imports = new Map();
    for (const m of source.matchAll(/import\s+(\w+)\s*(?:,\s*\{[^}]*\}\s*)?\s+from\s+["'](\.{1,2}\/[^"']+)["']/g)) imports.set(m[1], m[2]);
    // 최상위 선언 단위로 잘라, 렌더되는 함수의 본문만 읽는다.
    const starts = [...source.matchAll(/^(export\s+default\s+)?(?:export\s+)?(?:function|const)\s+(\w+)/gm)];
    const blocks = starts.map((m, i) => ({
      name: m[2],
      isDefault: Boolean(m[1]),
      text: source.slice(m.index, starts[i + 1]?.index ?? source.length),
    }));
    const defaultName = source.match(/^export\s+default\s+(\w+)\s*;/m)?.[1];
    // import Body from "./Body"; export default Body; 도 실제 본문을 따라간다.
    if (!name && defaultName && imports.has(defaultName)) {
      const next = resolveFile(file, imports.get(defaultName));
      if (next) visit(next, undefined, article);
      return;
    }
    const block = name
      ? blocks.find((b) => b.name === name)
      : blocks.find((b) => b.isDefault || b.name === defaultName);
    const text = block?.text ?? source;
    const configuredIds = sectionNames(source, text, article);
    for (const m of text.matchAll(/<section\b[^>]*\bid=["{`']+([^"'`}]+)["'`}]|<LessonSection\s+id="([\w-]+)"|<([A-Z]\w*)\b/g)) {
      // LessonSection은 받은 id로 <section>과 h2를 그린다.
      if (m[2]) {
        if (!COMMON_END.test(m[2]) && !ids.includes(m[2])) ids.push(m[2]);
      } else if (m[1]) {
        const id = configuredIds.get(m[1]) ?? m[1];
        const after = text.slice(m.index + m[0].length, m.index + m[0].length + 600);
        const nextSection = after.search(/<section\b/);
        // 절 제목을 h2 대신 글 안의 머리 컴포넌트(SectionHead, Header 등)가 그리기도 한다.
        // 같은 파일의 지역 컴포넌트가 h2를 그리면 그 컴포넌트도 절 제목으로 본다.
        const drawsHeading = blocks.filter((b) => !b.isDefault && /^[A-Z]/.test(b.name) && /<h2\b/.test(b.text)).map((b) => b.name);
        const heading = after.search(new RegExp(`<(?:h2|[A-Za-z]*Head(?:er)?${drawsHeading.map((n) => `|${n}`).join("")})\\b`));
        // terms가 이용 조건을 가리키는 등 글쓴이가 본문으로 표시한 절은 공통 끝 절과 id가 같아도 포함한다.
        const opening = text.slice(m.index, text.indexOf(">", m.index) + 1);
        const main = !COMMON_END.test(id) || /\sdata-article-main(?=[\s>])/.test(opening);
        if (main && heading >= 0 && (nextSection < 0 || heading < nextSection) && !ids.includes(id)) ids.push(id);
      } else if (blocks.some((b) => b.name === m[3])) {
        visit(file, m[3]);
      } else if (imports.has(m[3])) {
        const next = resolveFile(file, imports.get(m[3]));
        const props = text.slice(m.index + m[0].length).split(">", 1)[0];
        const literal = /\sarticle\s*=\s*["']([\w-]+)["']/.exec(props)?.[1];
        if (next) visit(next, undefined, literal);
      }
    }
  }
  visit(articleFile);
  return ids;
}
