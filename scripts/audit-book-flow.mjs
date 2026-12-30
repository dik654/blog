// 책 목차 흐름 그림(src/content/book-toc/flow)과 책 목차 원장의 정합 감사.
//
//   node scripts/audit-book-flow.mjs            # 오류만 실패, 경고는 출력
//   node scripts/audit-book-flow.mjs --strict   # 경고도 실패
//   npm run audit:book-flow -- --strict
//
// 규칙(기존 쇼츠 감사 audit-short-explainer.mjs와 별개로 더한다. 거기서 spec 모양·그림-설명 일치를 이미 검사한다):
//   1. 원장 키 `layer:id`가 항목의 layer·id와 같고, id가 책 목차에 실제로 있다.
//   2. spec.scenes와 scenes의 길이가 같다.
//   3. book 층은 권 전부, volume 층은 그 권의 부 전부, part 층은 그 부의 장 전부가 target으로 한 번씩 순서대로 나온다.
//      chapter 층은 그 장 본문 절(main)의 route가 한 번씩 순서대로 나온다. 책 목차가 바뀌어 어긋나면 실패한다.
//   4. target이 null인 장면(도입·정리)은 맨 앞이나 맨 뒤에만 있다.
//   5. flow 폴더의 *.shorts.ts가 내보낸 spec은 모두 원장에 연결돼 있다(연결 안 된 spec 금지).
//   6. 화면 글(제목·부제·결론·낭독문·각주)은 평서체다. "~습니다/~합니다/~세요/~까요?"로 끝나는 문장은 경고.
//   7. 같은 id의 쇼츠 spec이 원장 안에서 두 번 쓰이지 않는다.
//   8. AI 책의 권·부·장 그림은 바로 위 확대 경로에 해당 이름 하나를 붙인다.
// --ledger <module>: 원장 모듈(기본 src/content/book-toc/flow/index.ts) 대신 다른 모듈을 검사한다(시험용).
import fs from "node:fs";
import path from "node:path";
import { createServer } from "vite";
import { zoomPathIssues } from "./lib/book-positions.mjs";

const strict = process.argv.includes("--strict");
const ledgerIndex = process.argv.indexOf("--ledger");
const ledgerModule = ledgerIndex >= 0 ? process.argv[ledgerIndex + 1] : "/src/content/book-toc/flow/index.ts";

const errors = [];
const warnings = [];
const fail = (message) => errors.push(message);
const warn = (message) => warnings.push(message);

function walk(directory, out = []) {
  if (!fs.existsSync(directory)) return out;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      // 글 머리 큰 그림 spec(flow/<카테고리>/articles)은 audit-article-head.mjs가 맡는다.
      if (entry.name !== "articles") walk(full, out);
    } else if (entry.name.endsWith(".shorts.ts")) out.push(full);
  }
  return out;
}

const server = await createServer({ appType: "custom", logLevel: "silent", server: { middlewareMode: true } });
let entryCount = 0;
let sceneCount = 0;
try {
  const { BOOK_FLOWS } = await server.ssrLoadModule(ledgerModule);
  const { resolveCategoryBook } = await server.ssrLoadModule("/src/content/book-toc/resolve.ts");

  const used = new Set();
  const usedIds = new Map();
  for (const [category, entries] of Object.entries(BOOK_FLOWS)) {
    const book = resolveCategoryBook(category);
    if (!book) {
      fail(`${category}: 책 목차가 없는 카테고리의 흐름 원장입니다`);
      continue;
    }
    for (const problem of book.problems) fail(`${category} 책 목차 자체의 문제: ${problem}`);

    if (category === "ai") {
      for (const issue of zoomPathIssues(entries)) fail(category + " " + issue);
    }

    const volumes = book.volumes;
    const parts = volumes.flatMap((volume) => volume.parts);
    const chapters = parts.flatMap((part) => part.chapters);
    const toRoute = (target) => (target.includes("/") ? target : `${category}/${target}`);

    for (const [key, entry] of Object.entries(entries)) {
      entryCount += 1;
      const where = `${category} ${key}`;
      used.add(entry.spec);
      if (key !== `${entry.layer}:${entry.id}`) fail(`${where}: 키가 항목의 layer·id(${entry.layer}:${entry.id})와 다릅니다`);
      if (usedIds.has(entry.spec.id)) fail(`${where}: spec id "${entry.spec.id}"가 ${usedIds.get(entry.spec.id)}에서도 쓰입니다`);
      usedIds.set(entry.spec.id, where);

      if (entry.spec.scenes.length !== entry.scenes.length) {
        fail(`${where}: spec 장면 ${entry.spec.scenes.length}개와 scenes ${entry.scenes.length}개의 길이가 다릅니다`);
        continue;
      }
      sceneCount += entry.scenes.length;

      let expected;
      let owner;
      if (entry.layer === "book") {
        if (entry.id !== category) fail(`${where}: book 층의 id는 카테고리 slug(${category})여야 합니다`);
        owner = book;
        expected = volumes.map((volume) => volume.id);
      } else if (entry.layer === "volume") {
        owner = volumes.find((volume) => volume.id === entry.id);
        expected = owner?.parts.map((part) => part.id);
      } else if (entry.layer === "part") {
        owner = parts.find((part) => part.id === entry.id);
        expected = owner?.chapters.map((chapter) => chapter.id);
      } else if (entry.layer === "chapter") {
        owner = chapters.find((chapter) => chapter.id === entry.id);
        expected = owner?.main.map((section) => section.route);
      } else {
        fail(`${where}: 알 수 없는 layer "${entry.layer}"`);
        continue;
      }
      if (!owner || !expected) {
        fail(`${where}: 책 목차에 ${entry.layer} "${entry.id}"가 없습니다`);
        continue;
      }

      // 권·부·장 번호를 그림에 넣었다면 독자가 목차에서 누른 번호와 같아야 한다.
      const unit = { volume: "권", part: "부", chapter: "장" }[entry.layer];
      const tag = entry.spec.tag ?? "";
      const number = unit && tag.match(new RegExp("(\\d+)\\s*" + unit));
      if (number && Number(number[1]) !== owner.number) {
        fail(where + " 그림의 " + number[0] + "과 목차의 " + owner.number + unit + "이 다르다");
      }

      // null 장면은 맨 앞이나 맨 뒤에만
      const last = entry.scenes.length - 1;
      entry.scenes.forEach((scene, index) => {
        if (scene.target === null && index !== 0 && index !== last) fail(`${where}: 장면 ${index + 1}이 target null인데 맨 앞·맨 뒤가 아닙니다`);
      });
      const targets = entry.scenes.filter((scene) => scene.target !== null).map((scene) => (entry.layer === "chapter" ? toRoute(scene.target) : scene.target));
      const seen = new Set();
      for (const target of targets) {
        if (seen.has(target)) fail(`${where}: target "${target}"가 두 번 나옵니다`);
        seen.add(target);
      }
      for (const target of targets) if (!expected.includes(target)) fail(`${where}: target "${target}"는 이 ${entry.layer}의 아래 항목이 아닙니다`);
      for (const item of expected) if (!seen.has(item)) fail(`${where}: 책 목차의 "${item}"에 해당하는 장면이 없습니다(목차가 바뀌었다면 그림에 장면을 더해야 합니다)`);
      if (targets.length === expected.length && targets.every((target) => expected.includes(target)) && targets.some((target, i) => target !== expected[i])) {
        fail(`${where}: 장면 순서가 책 목차 순서(${expected.join(" → ")})와 다릅니다`);
      }

      // 평서체
      entry.spec.scenes.forEach((scene, index) => {
        for (const field of ["title", "subtitle", "takeaway", "narration", "footnote"]) {
          const text = (scene[field] ?? "").replaceAll("**", "");
          for (const sentence of text.split(/(?<=[.?!])\s+/)) {
            if (/(습니다|입니다|합니다|됩니다|세요|까요|십시오)[.?!]?$/.test(sentence.trim())) {
              warn(`${where} 장면 ${index + 1} ${field}: 평서체가 아닙니다 "${sentence.trim().slice(0, 30)}"`);
            }
          }
        }
      });
    }
  }

  // flow 폴더의 spec이 모두 원장에 연결돼 있는지
  const specModuleFiles = walk(path.resolve("src/content/book-toc/flow"));
  for (const file of specModuleFiles) {
    const module = await server.ssrLoadModule(`/${path.relative(process.cwd(), file)}`);
    for (const [name, value] of Object.entries(module)) {
      if (value && typeof value === "object" && typeof value.id === "string" && Array.isArray(value.scenes) && !used.has(value)) {
        fail(`${path.relative(process.cwd(), file)}#${name} (${value.id}): 원장(flow/ai.ts 등)에 연결되지 않은 spec입니다`);
      }
    }
  }
} finally {
  await server.close();
}

for (const line of errors) console.error(`ERROR  ${line}`);
for (const line of warnings) console.warn(`WARN   ${line}`);
console.log(`book-flow: 항목 ${entryCount}개, 장면 ${sceneCount}개, 오류 ${errors.length}, 경고 ${warnings.length}`);
if (errors.length > 0 || (strict && warnings.length > 0)) process.exit(1);
