import path from "node:path";
import ts from "typescript";

function arrayLength(data, name, filename) {
  const property = data.properties.find((p) => p.name?.text === name);
  if (!property && name === "formulas") return 0;
  if (!property || !ts.isPropertyAssignment(property) || !ts.isArrayLiteralExpression(property.initializer)
    || !property.initializer.elements.every(ts.isObjectLiteralExpression)) {
    throw new Error(filename + "에서 " + name + "의 항목을 확인할 수 없다");
  }
  return property.initializer.elements.length;
}

// 여러 글을 담은 모듈에서 현재 글이 사용하는 선언과 공통 코드를 남긴다.
// 다른 글에 절을 추가해도 이 글의 구조 검토가 무효가 되어서는 안 된다.
export function selectDerivativeSource(source, name, filename) {
  const module = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true);
  const parts = [];
  let counts;
  for (const stmt of module.statements) {
    const decl = ts.isVariableStatement(stmt) && stmt.declarationList.declarations.length === 1
      ? stmt.declarationList.declarations[0] : undefined;
    let data = decl?.initializer;
    while (data && (ts.isAsExpression(data) || ts.isSatisfiesExpression(data) || ts.isParenthesizedExpression(data))) {
      data = data.expression;
    }
    const article = data && ts.isObjectLiteralExpression(data)
      && data.properties.some((p) => p.name?.text === "sections");
    if (article && decl.name.getText() !== name) continue;
    if (article) {
      counts = {
        sections: arrayLength(data, "sections", filename),
        formulas: arrayLength(data, "formulas", filename),
      };
    }
    parts.push(stmt.getFullText());
  }
  if (!counts || counts.sections === 0) throw new Error(filename + "에서 " + name + "의 본문을 찾지 못했다");
  return { ...counts, source: parts.join("") };
}

// DerivativeDeepArticle은 한 컴포넌트를 반복해서 렌더링하므로 JSX 태그 수와
// 독자가 보는 절·수식 수가 다르다. 현재 글에서 가져온 데이터로 두 수를 센다.
export function derivativeArticleSource(entry, sources) {
  const source = sources.get(path.resolve(entry));
  if (!source || (!source.includes("./derivative-") && !source.includes("<DerivativeDeepArticle"))) return null;
  const shared = /<DerivativeDeepArticle\b/.test(source);
  const prop = shared
    ? source.match(/<DerivativeDeepArticle\b[^>]*\bdata=\{(\w+)\}/)?.[1]
    : source.match(/\b(\w+)\.sections\.map\(/)?.[1];
  if (!prop && !shared) return null;
  const tree = ts.createSourceFile(entry, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  for (const stmt of tree.statements) {
    if (!ts.isImportDeclaration(stmt) || !ts.isStringLiteral(stmt.moduleSpecifier)) continue;
    const target = stmt.moduleSpecifier.text;
    if (!/^\.\/derivative-(?:[\w-]+-)?data$/.test(target)) continue;
    const bindings = stmt.importClause?.namedBindings;
    if (!bindings || !ts.isNamedImports(bindings)) continue;
    const item = bindings.elements.find((b) => b.name.text === prop);
    if (!item) continue;
    const name = (item.propertyName ?? item.name).text;
    const filename = path.resolve(path.dirname(entry), target + ".ts");
    if (!sources.has(filename)) throw new Error(filename + "이 글의 의존 파일에 없다");
    const { source: body, ...counts } = selectDerivativeSource(sources.get(filename), name, filename);
    return { filename, body, shared, ...counts };
  }
  if (shared || source.includes("./derivative-")) throw new Error(entry + "의 파생상품 본문 경로를 찾지 못했다");
  return null;
}
