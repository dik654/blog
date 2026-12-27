// 쇼츠형 설명(ShortExplainer) 장면 데이터의 그림-설명 일치 감사.
//
//   node scripts/audit-short-explainer.mjs            # 오류만 실패, 경고는 출력
//   node scripts/audit-short-explainer.mjs --strict   # 경고도 실패
//
// src 아래 `*.shorts.ts` 파일의 export 가운데 ShortExplainerSpec 모양(id·tag·question·scenes)을 모두 검사한다.
// 검사 규칙은 브라우저 개발 모드 경고와 같은 src/components/viz/short-explainer-check.ts 를 쓴다.
// 또 `<ShortExplainer` 를 쓰는 파일이 `.shorts` 모듈에서 spec 을 가져오는지 확인해, 검사 밖 spec 이 생기지 않게 한다.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { ARTICLE_HEAD_SCENE_MAX, checkShortExplainer, shortSceneRef } from "../src/components/viz/short-explainer-check.ts";

const strict = process.argv.includes("--strict");
const root = path.resolve("src");

function walk(directory, out = []) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "codebase" || entry.name === "node_modules") continue;
      walk(full, out);
    } else if (/\.(?:ts|tsx)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

const files = walk(root);
const specFiles = files.filter((file) => file.endsWith(".shorts.ts"));
const usageFiles = files.filter(
  (file) => !file.endsWith("ShortExplainer.tsx") && fs.readFileSync(file, "utf8").includes("<ShortExplainer"),
);

const isSpec = (value) =>
  value && typeof value === "object" && typeof value.id === "string" && typeof value.question === "string" && Array.isArray(value.scenes);

let errors = 0;
let warnings = 0;
let specs = 0;
const seenIds = new Map();
const seenRefs = new Map();

for (const file of specFiles) {
  const module = await import(pathToFileURL(file).href);
  for (const [exportName, value] of Object.entries(module)) {
    if (!isSpec(value)) continue;
    specs += 1;
    const where = `${path.relative(process.cwd(), file)}#${exportName} (${value.id})`;
    if (seenIds.has(value.id)) {
      console.error(`ERROR  ${where}: id가 ${seenIds.get(value.id)}와 겹칩니다`);
      errors += 1;
    }
    seenIds.set(value.id, where);
    // 장면 참조 코드(S-<id>-<n>)도 사이트 전체에서 유일해야 대화에서 한 장면을 정확히 가리킨다.
    value.scenes.forEach((_, index) => {
      const ref = shortSceneRef(value.id, index);
      if (seenRefs.has(ref)) {
        console.error(`ERROR  ${where}: 장면 참조 ${ref}가 ${seenRefs.get(ref)}와 겹칩니다`);
        errors += 1;
      }
      seenRefs.set(ref, where);
    });
    // 참조 찾기 도구가 소스에서 id를 찾을 수 있게 spec 객체의 id는 문자열 리터럴이어야 한다.
    const source = fs.readFileSync(file, "utf8");
    const literal = new RegExp(`export const ${exportName}\\b[^=]*=\\s*\\{\\s*id:\\s*"${value.id}"`);
    if (!literal.test(source)) {
      console.error(`ERROR  ${where}: id가 spec 객체 첫 줄의 문자열 리터럴(id: "${value.id}")이 아닙니다`);
      errors += 1;
    }
    // 글 머리 큰 그림과 부 흐름 spec(경로 규칙)만 장면 수 상한이 절·장 수까지(24) 열려 있다. 일반 쇼츠는 그대로 9장면이다.
    const articleHead = /[\\/]book-toc[\\/]flow[\\/][\w-]+[\\/](?:articles[\\/][^\\/]+|part-[^\\/]+)\.shorts\.ts$/.test(file);
    for (const issue of checkShortExplainer(value, articleHead ? { maxScenes: ARTICLE_HEAD_SCENE_MAX } : {})) {
      const line = `${issue.level.toUpperCase()}  ${where} 장면 ${issue.scene}: ${issue.message}`;
      if (issue.level === "error") {
        errors += 1;
        console.error(line);
      } else {
        warnings += 1;
        console.warn(line);
      }
    }
  }
}

for (const file of usageFiles) {
  const source = fs.readFileSync(file, "utf8");
  const specProps = [...source.matchAll(/<ShortExplainer\b[^>]*\bspec=\{([A-Za-z0-9_$.]+)\}/g)].map((m) => m[1].split(".")[0]);
  for (const name of specProps) {
    // 책 목차 흐름 그림(FlowFigure)은 spec을 항목(entry.spec)으로 받는다. 그 spec은 flow/*.shorts.ts에 있어 위 반복에서 검사되고,
    // 원장과의 연결은 audit-book-flow가 확인한다.
    if (name === "entry" && source.includes("BookFlowEntry")) continue;
    // 글 머리(ArticleHead)는 spec을 flow/<카테고리>/articles/<slug>.shorts.ts에서 동적으로 불러온다. 그 파일들은 위 반복에서 검사되고 원장 연결은 audit-article-head가 본다.
    if (name === "spec" && source.includes("loadArticleSpec")) continue;
    const fromShorts = new RegExp(`import\\s*\\{[^}]*\\b${name}\\b[^}]*\\}\\s*from\\s*["'][^"']+\\.shorts(?:\\.ts)?["']`).test(source);
    if (!fromShorts) {
      console.error(`ERROR  ${path.relative(process.cwd(), file)}: spec={${name}}가 .shorts.ts 모듈에서 오지 않아 이 감사가 볼 수 없습니다`);
      errors += 1;
    }
  }
}

console.log(`short-explainer: spec ${specs}개, 장면 참조 ${seenRefs.size}개(파일 ${specFiles.length}개), 사용 파일 ${usageFiles.length}개, 오류 ${errors}, 경고 ${warnings}`);
if (errors > 0 || (strict && warnings > 0)) process.exit(1);
