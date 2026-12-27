// 글 머리 큰 그림(src/content/book-toc/flow/ai-articles.ts 원장)의 정합 감사.
//
//   node scripts/audit-article-head.mjs            # 오류만 실패, 경고는 출력
//   node scripts/audit-article-head.mjs --strict   # 경고도 실패
//   npm run audit:article-head -- --strict
//
// 원장에 있는 글마다:
//   1. 글 파일(src/pages/articles/<카테고리>/<slug>.tsx)과 spec 파일(flow/<카테고리>/articles/<slug>.shorts.ts)이 있고 spec이 나온다.
//   2. spec.scenes와 원장 scenes의 길이가 같고, 글 큰 그림에는 null 장면을 두지 않는다(장·부 그림의 도입 장면과 다르다).
//   3. null이 아닌 장면 수 = 글의 본문 절(<section id=…><h2>) 수. 공통 끝 절(선수 개념·용어·그래프·연습·근거)은 글 파일에 없으므로 세지 않는다.
//   4. 장면 target이 그 글의 실제 절 id이고 절 순서와 같다(중복 금지).
//   5. spec id가 짧고(24자 이하) 원장 안에서, 그리고 책 목차 흐름 원장의 spec id와도 겹치지 않는다.
//   6. 이 글이 속한 장의 장 흐름 그림이 있고 이 글이 그 장면에 들어 있다(위치 띠가 그릴 수 있어야 한다).
//   7. spec 화면 글이 평서체다(~습니다/~합니다/~세요/~까요?로 끝나는 문장은 경고).
//   8. flow/<카테고리>/articles/*.shorts.ts 가운데 원장에 없는 파일이 없다.
// "첫 화면 안에 큰 그림이 있나"는 브라우저 측정(scripts/measure-article-head.mjs)이 강제한다.
// --ledger <module>: 원장 모듈(기본 flow/article-flow-loader.ts) 대신 다른 모듈을 검사한다(시험용). 그 모듈은 ARTICLE_FLOWS와 loadArticleSpec을 내보낸다.
import fs from "node:fs";
import path from "node:path";
import { createServer } from "vite";

const strict = process.argv.includes("--strict");
const ledgerIndex = process.argv.indexOf("--ledger");
const ledgerModule = ledgerIndex >= 0 ? process.argv[ledgerIndex + 1] : "/src/content/book-toc/flow/article-flow-loader.ts";
const errors = [];
const warnings = [];
const fail = (message) => errors.push(message);
const warn = (message) => warnings.push(message);

/** 본문 절이 아닌 공통 끝 절 id(선수 개념·용어·개념 그래프·연습·예측 질문·근거). 장면 대상에서 뺀다. */
const COMMON_END = /^(?:prerequisites?|prereq|terms?|glossary|concept-graph|exercises?|prediction-questions|sources|references|learning-contract)$/;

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
  function visit(file, name) {
    const key = `${file}#${name ?? "default"}`;
    if (visited.has(key)) return;
    visited.add(key);
    const source = fs.readFileSync(file, "utf8");
    const reexport = source.match(/export\s*\{\s*default\s*\}\s*from\s*["'](\.{1,2}\/[^"']+)["']/);
    if (!name && reexport) {
      const next = resolveFile(file, reexport[1]);
      if (next) visit(next);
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
      if (next) visit(next);
      return;
    }
    const block = name
      ? blocks.find((b) => b.name === name)
      : blocks.find((b) => b.isDefault || b.name === defaultName);
    const text = block?.text ?? source;
    for (const m of text.matchAll(/<section\b[^>]*\bid=["{`']+([^"'`}]+)["'`}]|<LessonSection\s+id="([\w-]+)"|<([A-Z]\w*)\b/g)) {
      // LessonSection은 받은 id로 <section>과 h2를 그린다.
      if (m[2]) {
        if (!COMMON_END.test(m[2]) && !ids.includes(m[2])) ids.push(m[2]);
      } else if (m[1]) {
        const after = text.slice(m.index + m[0].length, m.index + m[0].length + 600);
        const nextSection = after.search(/<section\b/);
        // 절 제목을 h2 대신 글 안의 머리 컴포넌트(SectionHead, Header 등)가 그리기도 한다.
        // 같은 파일의 지역 컴포넌트가 h2를 그리면 그 컴포넌트도 절 제목으로 본다.
        const drawsHeading = blocks.filter((b) => !b.isDefault && /^[A-Z]/.test(b.name) && /<h2\b/.test(b.text)).map((b) => b.name);
        const heading = after.search(new RegExp(`<(?:h2|[A-Za-z]*Head(?:er)?${drawsHeading.map((n) => `|${n}`).join("")})\\b`));
        if (heading >= 0 && (nextSection < 0 || heading < nextSection) && !COMMON_END.test(m[1]) && !ids.includes(m[1])) ids.push(m[1]);
      } else if (blocks.some((b) => b.name === m[3])) {
        visit(file, m[3]);
      } else if (imports.has(m[3])) {
        const next = resolveFile(file, imports.get(m[3]));
        if (next) visit(next);
      }
    }
  }
  visit(articleFile);
  return ids;
}

const STYLE_BAD = /(?:습니다|합니다|입니다|세요|까요)[.?!]?(?:\*\*)?$/;
function proseLines(spec) {
  const out = [spec.question];
  for (const s of spec.scenes) out.push(s.title, s.subtitle, s.takeaway, s.narration, s.footnote ?? "");
  return out.flatMap((text) => text.replace(/\*\*/g, "").split(/(?<=[.?!])\s+/)).map((x) => x.trim()).filter(Boolean);
}

const server = await createServer({ appType: "custom", logLevel: "silent", server: { middlewareMode: true } });
let count = 0;
let sceneCount = 0;
try {
  const { ARTICLE_FLOWS, loadArticleSpec } = await server.ssrLoadModule(ledgerModule);
  const { BOOK_FLOWS } = await server.ssrLoadModule("/src/content/book-toc/flow/index.ts");
  const { chapterOrigin } = await server.ssrLoadModule("/src/content/book-toc/flow/article-origin.ts");
  const { BOOK_BRANCHES: branches } = await server.ssrLoadModule("/src/content/book-toc/flow/branches.ts");
  const { findBookNeighbors } = await server.ssrLoadModule("/src/content/book-toc/resolve.ts");
  const bookSpecIds = new Set(Object.values(BOOK_FLOWS).flatMap((entries) => Object.values(entries).map((e) => e.spec.id)));
  const seen = new Map();
  for (const [category, entries] of Object.entries(ARTICLE_FLOWS)) {
    for (const [slug, entry] of Object.entries(entries)) {
      count += 1;
      const where = `${category}/${slug}`;
      const articleFile = findArticleFile(category, slug);
      if (!fs.existsSync(articleFile)) {
        fail(`${where}: 글 파일 ${path.relative(".", articleFile)}이 없다`);
        continue;
      }
      let spec;
      try {
        spec = await loadArticleSpec(category, slug, entry);
      } catch (error) {
        fail(`${where}: spec을 불러오지 못했다(${String(error.message ?? error).slice(0, 120)})`);
        continue;
      }
      if (spec.id.length > 24) fail(`${where}: spec id "${spec.id}"가 24자보다 길다`);
      if (seen.has(spec.id)) fail(`${where}: spec id "${spec.id}"가 ${seen.get(spec.id)}에서도 쓰인다`);
      seen.set(spec.id, where);
      if (bookSpecIds.has(spec.id)) fail(`${where}: spec id "${spec.id}"가 책 목차 흐름 spec과 겹친다`);
      if (spec.scenes.length !== entry.scenes.length) {
        fail(`${where}: spec 장면 ${spec.scenes.length}개와 원장 scenes ${entry.scenes.length}개의 길이가 다르다`);
        continue;
      }
      sceneCount += entry.scenes.length;
      entry.scenes.forEach((scene, i) => {
        if (scene.target === null) fail(`${where}: 글 큰 그림은 모든 장면이 본문 절로 가야 한다(장면 ${i + 1}에 target이 없다)`);
      });
      const targets = entry.scenes.map((s) => s.target).filter((t) => t !== null);
      let sections = mainSectionIds(articleFile);
      // 절을 data.sections로 그리는 글은 글 파일에 <section id>가 없어 데이터에서 읽는다.
      if (!sections.length) sections = await dataSectionIds(server, articleFile);
      // 데이터 절 뒤에 글 파일이 절을 덧붙이는 글(공용 템플릿, data.sections.map)은 둘을 이어 읽는다.
      else if (/<CloudCertificationArticle\b|\bdata\.sections\.map\(/.test(fs.readFileSync(articleFile, "utf8"))) {
        const fromData = await dataSectionIds(server, articleFile);
        if (!sections.some((id) => fromData.includes(id))) sections = [...fromData, ...sections];
      }
      if (targets.length !== sections.length) {
        fail(`${where}: 장면(target 있는 것) ${targets.length}개와 본문 절 ${sections.length}개(${sections.join(", ")})가 다르다`);
      }
      const unknown = targets.filter((t) => !sections.includes(t));
      for (const t of unknown) fail(`${where}: 장면 target "${t}"가 이 글의 절 id가 아니다`);
      if (new Set(targets).size !== targets.length) fail(`${where}: 같은 절이 두 장면에 나온다`);
      if (!unknown.length && targets.length === sections.length && targets.some((t, i) => t !== sections[i])) {
        fail(`${where}: 장면 순서(${targets.join(", ")})가 절 순서(${sections.join(", ")})와 다르다`);
      }
      const found = findBookNeighbors(route(category, slug));
      const chapterEntry = found ? BOOK_FLOWS[found.book.category]?.[`chapter:${found.chapter.id}`] : undefined;
      if (!found) warn(`${where}: 책 목차에 없는 글이라 위치 띠를 그릴 수 없다`);
      else if (!chapterEntry) fail(`${where}: ${found.chapter.number}장 "${found.chapter.title}"의 장 흐름 그림이 없다(먼저 만들어야 한다)`);
      else {
        const scene = chapterEntry.scenes.find(({ target }) =>
          target !== null && (target.includes("/") ? target : `${found.book.category}/${target}`) === route(category, slug),
        );
        // 곁가지 글은 장면 대신 곁가지 원장(flow/ai-branches.ts)에 위치를 둔다.
        const branch = scene ? undefined : branches[route(category, slug)];
        const position = scene?.position ?? branch?.position;
        const expected = chapterOrigin(chapterEntry, found.book.category, where);
        const zoom = spec.scenes[0]?.diagram.zoom;
        const actual = zoom?.origin;
        if (!expected) fail(where + ": 장 그림에서 확대할 칸을 하나로 정할 수 없다");
        else if (!actual || actual.x !== expected.x || actual.y !== expected.y ||
                 ["x","y","w","h"].some((key) => zoom.sourceView?.[key] !== expected.sourceView[key]))
          fail(where + ": 첫 장면이 장 그림의 해당 칸 중심에서 시작하지 않는다");
        if (!scene && !branch) fail(`${where}: 장 흐름 그림 "${chapterEntry.id}"에 이 글 장면도 곁가지 위치도 없다`);
        else if (branch && !found.chapter.main.some((s) => s.route === branch.parent)) {
          fail(`${where}: 곁가지 원장의 parent "${branch.parent}"가 이 장의 본문 글이 아니다`);
        } else if (!position?.input?.trim() || !position.label?.trim() || !position.output?.trim()) {
          fail(`${where}: 장 위치 그림에 입력, 현재 글이 맡은 일, 출력이 모두 필요하다`);
        }
      }
      for (const line of proseLines(spec)) if (STYLE_BAD.test(line)) warn(`${where}: 평서체가 아닌 문장 "${line.slice(0, 40)}"`);
    }
    // 8. 원장에 없는 spec 파일
    const dir = path.resolve(`src/content/book-toc/flow/${category}/articles`);
    if (fs.existsSync(dir)) {
      for (const file of fs.readdirSync(dir)) {
        if (!file.endsWith(".shorts.ts")) continue;
        const slug = file.replace(/\.shorts\.ts$/, "");
        if (!entries[slug]) fail(`${category}/${slug}: ${file}이 원장(ai-articles.ts)에 연결돼 있지 않다`);
      }
    }
  }
} finally {
  await server.close();
}
/** 카탈로그의 component import 경로를 먼저 따르고(gpu 분류는 hw/ 폴더를 쓴다), 없으면 분류 폴더를 본다. */
function findArticleFile(category, slug) {
  const dir = path.resolve(`src/content/${category}`);
  const catalog = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".ts")).map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n") : "";
  const listed = catalog.split(/(?=slug:\s*["'])/).find((part) => part.startsWith(`slug: "${slug}"`))?.match(/import\(\s*["']@\/pages\/articles\/([^"']+)["']/)?.[1];
  const bases = [listed, `${category}/${slug}`, category === "gpu" ? `hw/${slug}` : undefined].filter(Boolean);
  for (const base of bases) {
    for (const ext of [".tsx", "/index.tsx"]) {
      const file = path.resolve(`src/pages/articles/${base}${ext}`);
      if (fs.existsSync(file)) return file;
    }
  }
  return path.resolve(`src/pages/articles/${category}/${slug}.tsx`);
}
async function dataSectionIds(server, articleFile) {
  const source = fs.readFileSync(articleFile, "utf8");
  // `data={{ ...원본, figures }}`처럼 펼쳐 넘기는 글은 원본 이름을 읽는다.
  let name = source.match(/\bdata=\{(\w+)\}/)?.[1] ?? source.match(/\bdata=\{\{\s*\.\.\.(\w+)\s*,/)?.[1];
  // `const { 일부, ...data } = 원본;`처럼 나눠 넘기면 원본 이름을 따라간다.
  name = (name && source.match(new RegExp(`const\\s*\\{[^}]*\\.\\.\\.${name}\\s*\\}\\s*=\\s*(\\w+)`))?.[1]) || name;
  // `const data = { ...원본, figures }`도 원본을 따라간다.
  name = (name && source.match(new RegExp(`const\\s+${name}(?:\\s*:\\s*\\w+)?\\s*=\\s*\\{\\s*\\.\\.\\.(\\w+)`))?.[1]) || name;
  const target = name && source.match(new RegExp(`import\\s*\\{[^}]*\\b${name}\\b[^}]*\\}\\s*from\\s*["'](\\.[^"']+)["']`))?.[1];
  if (!name && /\bdata\.sections\.map\(/.test(source)) name = "data";
  // 글 파일 안에 `const data = { sections: [...] }`로 둔 글은 그 자리의 절 id를 읽는다.
  if (!target) {
    if (!name || !new RegExp(`const\\s+${name}\\b`).test(source)) return [];
    return [...source.matchAll(/\{\s*id:\s*["']([\w-]+)["'],\s*level:/g)].map((m) => m[1]).filter((id) => !COMMON_END.test(id));
  }
  const module = await server.ssrLoadModule(`/${path.relative(".", path.resolve(path.dirname(articleFile), target))}.ts`);
  return (module[name]?.sections ?? []).map((section) => section.id).filter((id) => !COMMON_END.test(id));
}
function route(category, slug) {
  return `${category}/${slug}`;
}
for (const w of warnings) console.log(`경고: ${w}`);
for (const e of errors) console.log(`오류: ${e}`);
console.log(`article-head: 글 ${count}편, 장면 ${sceneCount}개, 오류 ${errors.length}, 경고 ${warnings.length}`);
process.exit(errors.length || (strict && warnings.length) ? 1 : 0);
