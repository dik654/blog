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
import { checkShortExplainer } from "../src/components/viz/short-explainer-check.ts";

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
    for (const issue of checkShortExplainer(value)) {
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
    const fromShorts = new RegExp(`import\\s*\\{[^}]*\\b${name}\\b[^}]*\\}\\s*from\\s*["'][^"']+\\.shorts(?:\\.ts)?["']`).test(source);
    if (!fromShorts) {
      console.error(`ERROR  ${path.relative(process.cwd(), file)}: spec={${name}}가 .shorts.ts 모듈에서 오지 않아 이 감사가 볼 수 없습니다`);
      errors += 1;
    }
  }
}

console.log(`short-explainer: spec ${specs}개(파일 ${specFiles.length}개), 사용 파일 ${usageFiles.length}개, 오류 ${errors}, 경고 ${warnings}`);
if (errors > 0 || (strict && warnings > 0)) process.exit(1);
