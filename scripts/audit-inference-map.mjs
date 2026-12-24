// 큰 그림 지도 전체(src/content/maps/index.ts의 MAPS: AI 추론, 네트워크·서버 운영)의 원장 감사.
// 파일 이름은 첫 지도 때 정한 것을 CI와 package.json이 쓰고 있어 그대로 둡니다.
//
//   node scripts/audit-inference-map.mjs                    # 오류만 실패, 경고는 출력
//   node scripts/audit-inference-map.mjs --strict           # 경고도 실패
//   node scripts/audit-inference-map.mjs --update-snapshot  # 새 카드 id를 지도별 ids.snapshot.json에 더함(지우지 않음)
//
// 검사 항목 (a)~(f)는 모든 지도를 통틀어, (g)~(i)는 지도마다 봅니다.
//   (a) 카드 id·concept 유일(지도끼리도), id 형식. 지도 정의(경로·참조 코드 앞머리·저장 키·pageKey)도 겹치지 않음
//   (b) 질문과 aliases를 정규화했을 때 카드끼리 겹치지 않음(지도끼리도). 같은 개념은 한 지도만 카드로 갖고,
//       다른 지도는 칸의 alsoSee로 그 카드를 가리킵니다
//   (c) prereq가 있는 카드(다른 지도의 카드여도 됨)를 가리키고 순환이 없음
//   (d) deeper·shorts 링크가 실제 공개 글이고, #anchor가 그 글 소스에 있음. shorts.spec이 *.shorts.ts에 있음
//   (e) 카드는 정확히 한 칸에 놓이고, 다른 칸·다른 지도에서는 alsoSee 링크로만 보임
//   (f) 지식 그래프 소유 개념과 겹치는 카드는 그 정본 글로 링크하고 층 글을 짧게 둠(owners 선언 + 자동 탐지)
//   (g) 칸마다 카드 3~6장(부분으로 나뉜 칸은 부분 3~6개 × 카드 1~6장), 첫 카드는 실무, 실무 카드 0장인 칸은 실패,
//       실무 흐름이 모든 칸을 엶
//   (h) 층 글 길이와 그림 형식
//   (i) 지도별 ids.snapshot.json의 id가 사라지거나 바뀌지 않음(참조 코드 안정성)
import fs from "node:fs";
import path from "node:path";
import { MAPS, TIER_ORDER, mapCards } from "../src/content/maps/index.ts";
import { STANDALONE_PAGES } from "../src/content/standalone-pages.ts";
import { KNOWLEDGE_CONCEPTS } from "../src/content/knowledge-graph.ts";
import { collectArticleSourceClosure, loadPublicArticleCatalog } from "./lib/public-article-catalog.mjs";

const strict = process.argv.includes("--strict");
const updateSnapshot = process.argv.includes("--update-snapshot");
/** 모든 지도의 카드. 카드마다 놓인 지도를 함께 기억합니다. */
const MAP_CARDS = MAPS.flatMap((map) => mapCards(map));
const mapOf = new Map(MAPS.flatMap((map) => mapCards(map).map((card) => [card.id, map])));

/** 층 글 길이 상한(글자 수). 카드는 짧은 답과 링크로 닫고, 긴 설명은 글로 보냅니다. */
const LIMIT = { basic: 260, other: 380, owned: 380 };
/**
 * 소유 개념 자동 탐지에 쓰는 라벨 조각 조건. "prefill"·"routing" 같은 낱말 하나는 여러 개념에 흔히
 * 들어가 오탐이 많으므로, 두 낱말 이상(공백·하이픈으로 나뉨)이고 정규화 뒤 6자 이상인 조각만 씁니다.
 */
const MIN_FRAGMENT = 6;
const MIN_WORDS = 2;

let errors = 0;
let warnings = 0;
const error = (message) => {
  errors += 1;
  console.error(`ERROR  ${message}`);
};
const warn = (message) => {
  warnings += 1;
  console.warn(`WARN   ${message}`);
};

/** 질문 비교용 정규화: 소문자, 공백·문장부호 제거 */
function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFKC")
    .replace(/[\s?!.,·:;'"“”‘’`()[\]{}<>~…\-–—_/|×+=]/g, "");
}

// ── (a) id·concept, 지도 정의 ──────────────────────────────────────
for (const key of ["id", "path", "refPrefix", "storageKey", "pageKey", "dir"]) {
  const seen = new Map();
  for (const map of MAPS) {
    if (seen.has(map[key])) error(`지도 ${map.id}: ${key} "${map[key]}"가 지도 ${seen.get(map[key])}와 겹칩니다`);
    seen.set(map[key], map.id);
  }
}
for (const map of MAPS) {
  if (!/^[A-Z]-$/.test(map.refPrefix) || map.refPrefix === "S-") error(`지도 ${map.id}: 참조 코드 앞머리 "${map.refPrefix}"는 대문자 한 글자 + 하이픈이고 쇼츠 S-와 달라야 합니다`);
}
const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const byId = new Map();
const byConcept = new Map();
for (const card of MAP_CARDS) {
  if (!idPattern.test(card.id)) error(`${card.id}: id는 소문자·숫자·하이픈만 씁니다`);
  if (byId.has(card.id)) error(`${card.id}: id가 두 번 나옵니다(카드 복제, 여러 칸 배치, 또는 두 지도에 같은 카드). 한 지도만 카드를 갖고 다른 지도는 alsoSee로 가리킵니다`);
  byId.set(card.id, card);
  const concept = normalize(card.concept);
  if (byConcept.has(concept)) error(`${card.id}(${mapOf.get(card.id).id}): concept "${card.concept}"가 ${byConcept.get(concept)}(${mapOf.get(byConcept.get(concept)).id})와 겹칩니다`);
  byConcept.set(concept, card.id);
}

// ── (b) 질문·aliases 겹침 ────────────────────────────────────────
const phraseOwner = new Map();
for (const card of MAP_CARDS) {
  const phrases = [card.question, ...card.aliases];
  const seenInCard = new Set();
  for (const phrase of phrases) {
    const key = normalize(phrase);
    if (!key) {
      error(`${card.id}: 빈 질문 표현이 있습니다`);
      continue;
    }
    if (seenInCard.has(key)) warn(`${card.id}: 같은 표현이 카드 안에서 두 번 나옵니다: "${phrase}"`);
    seenInCard.add(key);
    const owner = phraseOwner.get(key);
    if (owner && owner !== card.id) {
      const where = mapOf.get(owner).id === mapOf.get(card.id).id ? "" : `(다른 지도 ${mapOf.get(owner).id}. 한 지도만 카드를 갖고 다른 지도는 alsoSee로 가리킵니다)`;
      error(`${card.id}: 질문 "${phrase}"가 ${owner} 카드의 질문·별칭과 같습니다. 기존 카드의 aliases로 합칩니다${where}`);
    }
    phraseOwner.set(key, card.id);
  }
}

// ── (c) prereq ───────────────────────────────────────────────────
for (const card of MAP_CARDS) {
  for (const id of card.prereq) {
    if (id === card.id) error(`${card.id}: 자기 자신을 prereq로 둘 수 없습니다`);
    else if (!byId.has(id)) error(`${card.id}: prereq "${id}" 카드가 없습니다`);
  }
}
{
  const state = new Map(); // 1 방문 중, 2 끝
  const stack = [];
  const visit = (id) => {
    if (state.get(id) === 2) return;
    if (state.get(id) === 1) {
      const cycle = stack.slice(stack.indexOf(id)).concat(id);
      error(`prereq 순환: ${cycle.join(" → ")}`);
      return;
    }
    state.set(id, 1);
    stack.push(id);
    for (const next of byId.get(id)?.prereq ?? []) if (byId.has(next)) visit(next);
    stack.pop();
    state.set(id, 2);
  };
  for (const card of MAP_CARDS) visit(card.id);
}

// ── (d) 링크 ─────────────────────────────────────────────────────
const catalog = await loadPublicArticleCatalog();
const catalogByPublic = new Map(catalog.map((article) => [`/${article.publicPath}`, article]));
const closureCache = new Map();
function anchorExists(article, anchor) {
  if (!closureCache.has(article.route)) {
    const files = collectArticleSourceClosure(article.sourcePath);
    closureCache.set(article.route, files.map((file) => fs.readFileSync(file, "utf8")).join("\n"));
  }
  const source = closureCache.get(article.route);
  const escaped = anchor.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\bid(?:=|:\\s*|=\\{\\s*)["'\`]${escaped}["'\`]`).test(source);
}
function checkArticleHref(where, href) {
  const [pathname, anchor] = href.split("#");
  const article = catalogByPublic.get(pathname);
  if (!article) {
    error(`${where}: "${href}"는 공개 글 주소가 아닙니다(/cs/<카테고리>/<글>)`);
    return undefined;
  }
  if (anchor && !anchorExists(article, anchor)) error(`${where}: "${href}"의 #${anchor}가 ${article.route} 소스에 없습니다`);
  return article;
}
const shortsIds = new Set();
{
  const walk = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const full = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== "codebase" && entry.name !== "node_modules") walk(full);
      } else if (entry.name.endsWith(".shorts.ts")) {
        // spec 파일은 다른 작업자가 고치는 중일 수 있어 import하지 않고 spec id만 읽습니다.
        for (const match of fs.readFileSync(full, "utf8").matchAll(/^\s{2}id:\s*"([^"]+)"/gm)) shortsIds.add(match[1]);
      }
    }
  };
  walk(path.resolve("src"));
}
for (const card of MAP_CARDS) {
  if (card.deeper.length === 0) error(`${card.id}: deeper 링크가 하나도 없습니다`);
  for (const link of card.deeper) checkArticleHref(`${card.id} deeper`, link.href);
  if (card.shorts) {
    checkArticleHref(`${card.id} shorts`, card.shorts.href);
    if (!shortsIds.has(card.shorts.spec)) error(`${card.id}: shorts spec "${card.shorts.spec}"가 *.shorts.ts에 없습니다`);
  }
  for (const tier of TIER_ORDER) {
    const source = card.tiers[tier]?.source;
    if (source && !/^https:\/\//.test(source.href)) error(`${card.id}/${tier}: 출처는 https 주소여야 합니다`);
  }
}
for (const map of MAPS) {
  if (!STANDALONE_PAGES.some((page) => page.path === map.path)) error(`standalone-pages.ts에 지도 ${map.id}의 경로 ${map.path}가 없습니다`);
}

// ── (e) 칸 배치 ──────────────────────────────────────────────────
for (const map of MAPS) {
  const layerIds = new Set(map.layers.map((layer) => layer.id));
  if (layerIds.size !== map.layers.length) error(`지도 ${map.id}: 칸 id가 겹칩니다`);
  for (const card of mapCards(map)) if (!layerIds.has(card.layer)) error(`${card.id}: 지도 ${map.id}에 없는 칸 "${card.layer}"`);
  for (const layer of map.layers) {
    for (const id of layer.alsoSee ?? []) {
      const target = byId.get(id);
      if (!target) error(`${map.id} 칸 ${layer.id}: alsoSee "${id}" 카드가 어느 지도에도 없습니다`);
      else if (mapOf.get(id).id === map.id && target.layer === layer.id) error(`${map.id} 칸 ${layer.id}: alsoSee "${id}"는 이미 이 칸의 카드입니다(중복 배치)`);
    }
  }
}

// ── (f) 지식 그래프 소유 개념 ─────────────────────────────────────
const routeOf = (href) => href.split("#")[0];
const concepts = Object.values(KNOWLEDGE_CONCEPTS);
const fragmentIndex = [];
for (const concept of concepts) {
  if (!concept.canonicalHref?.startsWith("/cs/")) continue;
  const labels = [concept.label, ...(concept.aliases ?? [])];
  for (const label of labels) {
    for (const piece of label.split(/\s[·—–]\s|[():]/)) {
      const fragment = normalize(piece);
      const words = piece.trim().split(/[\s-]+/).filter(Boolean).length;
      if (fragment.length >= MIN_FRAGMENT && words >= MIN_WORDS) fragmentIndex.push({ fragment, concept });
    }
  }
}
for (const card of MAP_CARDS) {
  const deeperRoutes = new Set(card.deeper.map((link) => routeOf(link.href)));
  const owned = new Set(card.owners ?? []);
  for (const id of owned) {
    const concept = KNOWLEDGE_CONCEPTS[id];
    if (!concept) {
      error(`${card.id}: owners "${id}"가 지식 그래프에 없습니다`);
      continue;
    }
    if (!deeperRoutes.has(routeOf(concept.canonicalHref))) {
      error(`${card.id}: 소유 개념 ${id}의 정본 글 ${concept.canonicalHref}로 가는 deeper 링크가 없습니다`);
    }
  }
  // 자동 탐지: 카드의 concept·질문·aliases에 지식 그래프 개념 이름이 들어 있으면, 그 개념을 owners로
  // 선언하거나 그 정본 글로 링크해야 합니다(정의를 지도에서 다시 쓰지 않게).
  const haystack = normalize([card.concept, card.question, ...card.aliases].join(" "));
  const reported = new Set();
  for (const { fragment, concept } of fragmentIndex) {
    if (!haystack.includes(fragment) || reported.has(concept.id)) continue;
    if (owned.has(concept.id) || deeperRoutes.has(routeOf(concept.canonicalHref))) continue;
    reported.add(concept.id);
    error(`${card.id}: 지식 그래프 개념 "${concept.label}"(${concept.id})과 겹치는데 정본 글 ${concept.canonicalHref}로 링크하지 않습니다`);
  }
  const limit = owned.size > 0 ? LIMIT.owned : LIMIT.other;
  for (const tier of TIER_ORDER) {
    const content = card.tiers[tier];
    if (!content) continue;
    const max = tier === "basic" ? LIMIT.basic : limit;
    if (content.text.length > max) error(`${card.id}/${tier}: 층 글 ${content.text.length}자 > ${max}자. 긴 설명은 글로 보내고 링크합니다`);
  }
}

// ── (g) 칸 구성과 실무 카드 ───────────────────────────────────────
// 부분(parts)이 없는 칸은 카드 3~6장, 첫 카드 실무. 부분이 있는 칸은 부분 3~6개, 부분마다 카드 1~6장,
// 부분마다 첫 카드 실무, 파일 안 순서가 부분 순서를 따름(화면이 부분별로 묶어 보이므로).
for (const map of MAPS) for (const layer of map.layers) {
  const cards = mapCards(map).filter((card) => card.layer === layer.id);
  if (!cards.some((card) => card.kind === "실무")) error(`칸 ${layer.id}: 실무 카드가 0장입니다`);
  if (!layer.scene?.trim()) error(`칸 ${layer.id}: 실무 장면(scene)이 없습니다`);
  if (!layer.parts) {
    if (cards.length < 3 || cards.length > 6) error(`칸 ${layer.id}: 카드 ${cards.length}장(3~6장이어야 합니다. 많으면 parts로 나눕니다)`);
    if (cards[0] && cards[0].kind !== "실무") error(`칸 ${layer.id}: 첫 카드 ${cards[0].id}가 실무 카드가 아닙니다`);
    for (const card of cards) if (card.part) error(`${card.id}: 칸 ${layer.id}에는 parts가 없는데 part "${card.part}"가 있습니다`);
    continue;
  }
  if (layer.parts.length < 3 || layer.parts.length > 6) error(`칸 ${layer.id}: 부분 ${layer.parts.length}개(3~6개여야 합니다)`);
  const partIds = layer.parts.map((part) => part.id);
  if (new Set(partIds).size !== partIds.length) error(`칸 ${layer.id}: 부분 id가 겹칩니다`);
  for (const card of cards) {
    if (!card.part) error(`${card.id}: 칸 ${layer.id}는 부분으로 나뉘는데 part가 없습니다`);
    else if (!partIds.includes(card.part)) error(`${card.id}: 칸 ${layer.id}에 없는 부분 "${card.part}"`);
  }
  for (const part of layer.parts) {
    const inPart = cards.filter((card) => card.part === part.id);
    if (inPart.length < 1 || inPart.length > 6) error(`칸 ${layer.id} › ${part.id}: 카드 ${inPart.length}장(1~6장이어야 합니다)`);
    if (inPart[0] && inPart[0].kind !== "실무") error(`칸 ${layer.id} › ${part.id}: 첫 카드 ${inPart[0].id}가 실무 카드가 아닙니다`);
  }
  const order = cards.map((card) => partIds.indexOf(card.part ?? ""));
  if (order.some((value, index) => index > 0 && value < order[index - 1])) {
    error(`칸 ${layer.id}: 카드 파일 안 순서가 부분 순서(${partIds.join(" → ")})를 따르지 않습니다`);
  }
}
for (const map of MAPS) {
  const layerIds = new Set(map.layers.map((layer) => layer.id));
  const flowLayers = new Set(map.practiceFlow.flatMap((step) => step.layers));
  for (const layer of map.layers) if (!flowLayers.has(layer.id)) error(`${map.id} 칸 ${layer.id}: 실무 흐름(PRACTICE_FLOW) 어느 단계에도 없습니다`);
  for (const step of map.practiceFlow) for (const id of step.layers) if (!layerIds.has(id)) error(`${map.id} 실무 흐름 "${step.label}": 없는 칸 ${id}`);
}

// ── (h) 그림 형식 ─────────────────────────────────────────────────
for (const card of MAP_CARDS) {
  for (const tier of TIER_ORDER) {
    const figure = card.tiers[tier]?.figure;
    if (tier === "zoom" && card.tiers.zoom && !figure) error(`${card.id}/zoom: 그림 확대 층에 그림이 없습니다`);
    if (!figure) continue;
    if (figure.kind === "flow") {
      if (figure.steps.length < 2) error(`${card.id}/${tier}: 흐름 그림은 단계가 2개 이상이어야 합니다`);
      if (figure.links && figure.links.length > figure.steps.length - 1) error(`${card.id}/${tier}: links가 단계 사이 수보다 많습니다`);
      if (figure.links?.some((label) => !label.trim())) error(`${card.id}/${tier}: 빈 화살표 글씨가 있습니다(links를 빼세요)`);
    }
    if (figure.kind === "compare" && (figure.columns.length < 2 || figure.columns.length > 3)) error(`${card.id}/${tier}: 비교 그림은 2~3열입니다`);
    if (figure.kind === "nest" && figure.parts.length < 2) error(`${card.id}/${tier}: 확대 그림은 부분이 2개 이상이어야 합니다`);
  }
}

// ── (i) id 스냅샷(지도마다) ───────────────────────────────────────
for (const map of MAPS) {
  const snapshotFile = path.resolve(map.dir, "ids.snapshot.json");
  const snapshot = fs.existsSync(snapshotFile) ? JSON.parse(fs.readFileSync(snapshotFile, "utf8")) : { ids: [] };
  const own = new Set(mapCards(map).map((card) => card.id));
  for (const id of snapshot.ids) {
    if (!own.has(id)) error(`${map.id} 스냅샷의 카드 id "${id}"가 이 지도에서 사라졌습니다. 참조 코드 ${map.refPrefix}${id}가 깨지므로 id를 되돌리세요(바꾸지 않는 규칙)`);
  }
  const snapshotIds = new Set(snapshot.ids);
  const fresh = mapCards(map).map((card) => card.id).filter((id) => !snapshotIds.has(id));
  if (updateSnapshot) {
    if (fresh.length) {
      const ids = [...snapshot.ids, ...fresh];
      fs.writeFileSync(snapshotFile, `${JSON.stringify({ note: "지도 카드 id 목록. 감사가 사라진 id를 잡습니다. 새 id는 --update-snapshot으로 더합니다.", ids }, null, 2)}\n`);
      console.log(`${map.id} 스냅샷에 새 id ${fresh.length}개를 더했습니다: ${fresh.join(", ")}`);
    }
  } else if (fresh.length) {
    warn(`${map.id} 스냅샷에 없는 새 카드 id ${fresh.length}개: ${fresh.join(", ")}. node scripts/audit-inference-map.mjs --update-snapshot으로 더합니다`);
  }
}

for (const map of MAPS) {
  const cards = mapCards(map);
  const tiered = cards.filter((card) => TIER_ORDER.filter((tier) => card.tiers[tier]).length >= 2).length;
  const practice = cards.filter((card) => card.kind === "실무").length;
  console.log(
    `${map.id}: 칸 ${map.layers.length}개, 카드 ${cards.length}장(실무 ${practice}, 원리 ${cards.length - practice}, 파일 ${map.cardFiles.length}개, 층 2개 이상 ${tiered}장)`,
  );
}
console.log(`inference-map: 지도 ${MAPS.length}개, 카드 ${MAP_CARDS.length}장, 오류 ${errors}, 경고 ${warnings}`);
process.exit(errors || (strict && warnings) ? 1 : 0);
