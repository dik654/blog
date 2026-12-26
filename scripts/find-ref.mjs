#!/usr/bin/env node
// 화면의 참조 코드로 고칠 데이터 위치를 찾습니다.
//
//   node scripts/find-ref.mjs M-kv-cache            # AI 추론 지도 카드
//   node scripts/find-ref.mjs M-kv-cache/깊게       # 지도 카드의 층(기본·쉽게·깊게·그림)
//   node scripts/find-ref.mjs N-subnet-split/그림   # 네트워크·서버 운영 지도 카드(지도마다 앞머리가 다름)
//   node scripts/find-ref.mjs S-kv-cache-2          # 쇼츠 묶음(spec id)의 2번째 장면
//   node scripts/find-ref.mjs '[지도 M-kv-cache/깊게] GPU 메모리 › KV 캐시 — "…"'   # 복사한 한 줄 그대로
//
// 출력: 데이터가 있는 파일 경로:줄 번호, 연결된 그림(figure·쇼츠 spec)의 파일:줄, 그 spec을 쓰는 화면 파일.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { REF_PREFIXES, TIER_LABEL, cardById, layerOfCard, mapOfCard, parseRefCode } from "../src/content/maps/index.ts";

const input = process.argv.slice(2).join(" ").trim();
if (!input) {
  console.error(`사용법: node scripts/find-ref.mjs <${REF_PREFIXES.join("|")}카드id[/층] | S-spec id-장면번호 | 복사한 한 줄>`);
  process.exit(2);
}
const prefixLetters = [...REF_PREFIXES.map((prefix) => prefix[0]), "S"].join("");
const code = input.match(new RegExp(`\\b([${prefixLetters}]-[a-z0-9-]+(?:\\/[가-힣]+)?)`))?.[1];
if (!code) {
  console.error(`참조 코드를 찾지 못했습니다: ${input}`);
  process.exit(1);
}

const rel = (file) => path.relative(process.cwd(), file);
const lines = (file) => fs.readFileSync(file, "utf8").split("\n");
/** from 줄부터 아래로 pattern에 맞는 첫 줄 번호(1부터). until 줄 번호를 넘으면 찾지 않습니다. */
function findLine(fileLines, pattern, from = 0, until = fileLines.length) {
  for (let index = from; index < Math.min(until, fileLines.length); index += 1) {
    if (pattern.test(fileLines[index])) return index + 1;
  }
  return undefined;
}
/** start 줄(1부터)에서 시작하는 객체의 닫는 줄 번호를 같은 들여쓰기의 `},`로 찾습니다. */
function blockEnd(fileLines, start) {
  const indent = fileLines[start - 1].match(/^\s*/)[0];
  for (let index = start; index < fileLines.length; index += 1) {
    if (fileLines[index].startsWith(`${indent}}`)) return index + 1;
  }
  return fileLines.length;
}

function walkShorts(directory, out = []) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "codebase" && entry.name !== "node_modules") walkShorts(full, out);
    } else if (entry.name.endsWith(".shorts.ts")) out.push(full);
  }
  return out;
}

/** spec id로 *.shorts.ts의 위치(파일, 줄, export 이름)를 찾습니다. */
function findSpec(specId) {
  for (const file of walkShorts(path.resolve("src"))) {
    const fileLines = lines(file);
    const idLine = findLine(fileLines, new RegExp(`^\\s{2}id:\\s*"${specId.replace(/[-]/g, "\\-")}"`));
    if (!idLine) continue;
    let exportName;
    for (let index = idLine - 1; index >= 0; index -= 1) {
      const match = fileLines[index].match(/^export const (\w+)/);
      if (match) {
        exportName = match[1];
        break;
      }
    }
    return { file, idLine, exportName, fileLines };
  }
  return undefined;
}

function usageFiles(exportName) {
  if (!exportName) return [];
  const found = [];
  const walk = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const full = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== "codebase" && entry.name !== "node_modules") walk(full);
      } else if (/\.tsx$/.test(entry.name)) {
        const fileLines = lines(full);
        const line = findLine(fileLines, new RegExp(`spec=\\{${exportName}\\}`));
        if (line) found.push(`${rel(full)}:${line}`);
      }
    }
  };
  walk(path.resolve("src"));
  return found;
}

/** 책 목차 흐름 원장(src/content/book-toc/flow/*.ts, *.shorts.ts 제외)에서 spec을 쓰는 항목의 위치와 층·id를 찾습니다. */
function flowLedgerUsage(exportName) {
  if (!exportName) return [];
  const dir = path.resolve("src/content/book-toc/flow");
  const found = [];
  const walk = (directory) => {
    if (!fs.existsSync(directory)) return;
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const full = path.join(directory, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith(".ts") && !entry.name.endsWith(".shorts.ts")) {
        const fileLines = lines(full);
        fileLines.forEach((text, index) => {
          if (new RegExp(`\\bspec:\\s*${exportName}\\b`).test(text)) {
            const head = fileLines.slice(Math.max(0, index - 4), index + 1).join("\n");
            const key = head.match(/layer:\s*"(\w+)"[\s\S]*?id:\s*"([^"]+)"/);
            found.push(`${rel(full)}:${index + 1}${key ? `  (${key[1]}:${key[2]})` : ""}`);
          }
        });
      }
    }
  };
  walk(dir);
  return found;
}

async function reportSpec(specId, sceneNumber) {
  const spec = findSpec(specId);
  if (!spec) {
    console.log(`  쇼츠 spec "${specId}"를 src/**/*.shorts.ts에서 찾지 못했습니다`);
    return false;
  }
  console.log(`  쇼츠 spec  ${rel(spec.file)}:${spec.idLine}  (${spec.exportName ?? "export 이름 모름"} · id "${specId}")`);
  if (sceneNumber !== undefined) {
    let scene;
    try {
      const module = await import(pathToFileURL(spec.file).href);
      scene = module[spec.exportName]?.scenes?.[sceneNumber - 1];
      const count = module[spec.exportName]?.scenes?.length;
      if (!scene) console.log(`  장면 ${sceneNumber}이 없습니다(장면 ${count ?? "?"}개)`);
    } catch (error) {
      console.log(`  spec 모듈을 읽지 못했습니다(${String(error).slice(0, 120)}). 파일에서 직접 찾습니다`);
    }
    if (scene) {
      const escaped = scene.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const titleLine = findLine(spec.fileLines, new RegExp(`title:\\s*"${escaped}"`), spec.idLine - 1)
        ?? findLine(spec.fileLines, new RegExp(`title:\\s*"${escaped}"`));
      console.log(`  장면 ${sceneNumber}   ${titleLine ? `${rel(spec.file)}:${titleLine}` : rel(spec.file)}  「${scene.label}」 ${scene.title}`);
    }
  }
  for (const usage of usageFiles(spec.exportName)) console.log(`  화면 사용  ${usage}`);
  for (const usage of flowLedgerUsage(spec.exportName)) console.log(`  책 목차 흐름  ${usage}`);
  const articleHead = spec.file.replace(/\\/g, "/").match(/\/flow\/(\w+)\/articles\/([^/]+)\.shorts\.ts$/);
  if (articleHead) console.log(`  글 머리 큰 그림  ${articleHead[1]}/${articleHead[2]}  (원장 src/content/book-toc/flow/ai-articles.ts, 화면 /cs/${articleHead[1]}/${articleHead[2]} 맨 위)`);
  return true;
}

if (!code.startsWith("S-")) {
  const parsed = parseRefCode(code);
  const card = parsed && cardById(parsed.cardId);
  if (!card || mapOfCard(card).id !== parsed.map.id) {
    const owner = card ? mapOfCard(card) : undefined;
    console.error(`지도 카드가 없습니다: ${code}${owner ? ` (이 id는 ${owner.title}의 카드입니다: ${owner.refPrefix}${card.id})` : ""}`);
    process.exit(1);
  }
  const map = mapOfCard(card);
  const entry = map.cardFiles.find((candidate) => candidate.cards.some((item) => item.id === card.id));
  const file = path.resolve(map.dir, entry.file);
  const fileLines = lines(file);
  const start = findLine(fileLines, new RegExp(`^\\s{4}id:\\s*"${card.id}",`)) - 1;
  const end = blockEnd(fileLines, start);
  console.log(`${code}  ${map.title} › ${layerOfCard(card).short} › ${card.concept} — "${card.question}"`);
  console.log(`  카드       ${rel(file)}:${start}  (카드 한 장이 이 객체 하나에 모여 있습니다: ${start}~${end}줄)`);
  if (parsed.tier) {
    const tierLine = findLine(fileLines, new RegExp(`^\\s{6}${parsed.tier}:\\s*\\{`), start - 1, end);
    if (!tierLine) {
      console.log(`  층 "${TIER_LABEL[parsed.tier]}"(${parsed.tier})이 아직 없습니다. tiers 안(${rel(file)}:${start}~${end})에 ${parsed.tier}: { text: "…" }를 더합니다`);
    } else {
      const tierEnd = blockEnd(fileLines, tierLine);
      console.log(`  층 ${TIER_LABEL[parsed.tier]}    ${rel(file)}:${tierLine}`);
      const figureLine = findLine(fileLines, /^\s{8}figure:\s*\{/, tierLine, tierEnd);
      if (figureLine) console.log(`  그림       ${rel(file)}:${figureLine}`);
    }
  } else {
    for (const [tier, label] of Object.entries(TIER_LABEL)) {
      const tierLine = findLine(fileLines, new RegExp(`^\\s{6}${tier}:\\s*\\{`), start - 1, end);
      if (tierLine) console.log(`  층 ${label}    ${rel(file)}:${tierLine}`);
    }
  }
  if (card.shorts) await reportSpec(card.shorts.spec);
  console.log(`  확인       node scripts/audit-inference-map.mjs --strict`);
} else {
  const match = code.match(/^S-(.+)-(\d+)$/);
  if (!match) {
    console.error(`쇼츠 장면 코드는 S-<spec id>-<장면 번호> 형식입니다: ${code}`);
    process.exit(1);
  }
  console.log(`${code}`);
  const ok = await reportSpec(match[1], Number(match[2]));
  if (!ok) process.exit(1);
  console.log(`  확인       npm run audit:short-explainer -- --strict`);
}
