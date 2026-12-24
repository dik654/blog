/**
 * 큰 그림 지도 목록과, 모든 지도가 함께 쓰는 조회·참조 코드 함수.
 *
 * 새 지도를 더할 때는 자기 폴더에 layers.ts·cards-*.ts·index.ts(BigPictureMap 하나를 내보냄)·
 * ids.snapshot.json을 만들고 아래 MAPS에 한 줄을 더합니다. 카드 id는 모든 지도를 통틀어 유일하므로
 * 카드 id 하나로 어느 지도의 카드인지 바로 찾습니다. 참조 코드는 지도마다 앞머리가 다릅니다
 * (AI 추론 `M-`, 네트워크·서버 운영 `N-`).
 *
 * node 스크립트가 이 파일을 직접 import하므로 상대 경로와 `.ts` 확장자를 씁니다.
 */
import type { BigPictureMap, CardTierId, MapCard, MapLayer } from "./types.ts";
import { TIER_LABEL, TIER_ORDER } from "./types.ts";
import { AI_INFERENCE_MAP } from "../ai-inference-map/index.ts";
import { NETOPS_MAP } from "../netops-map/index.ts";

export type { BigPictureMap, CardKind, CardTierId, MapCard, MapFigure, MapLayer, MapPart, PracticeStep } from "./types.ts";
export { TIER_LABEL, TIER_ORDER };
export { AI_INFERENCE_MAP, NETOPS_MAP };

/** 화면 순서가 아니라 등록 순서입니다. 감사와 점검이 이 순서로 지도를 돕니다. */
export const MAPS: readonly BigPictureMap[] = [AI_INFERENCE_MAP, NETOPS_MAP];

export function mapCards(map: BigPictureMap): readonly MapCard[] {
  return map.cardFiles.flatMap((entry) => entry.cards);
}

const CARD_INDEX = new Map<string, { map: BigPictureMap; card: MapCard }>();
for (const map of MAPS) {
  for (const card of mapCards(map)) {
    // 같은 id가 두 지도에 있으면 먼저 등록된 쪽을 씁니다. 감사가 이 겹침을 오류로 잡습니다.
    if (!CARD_INDEX.has(card.id)) CARD_INDEX.set(card.id, { map, card });
  }
}

export function mapById(id: string): BigPictureMap | undefined {
  return MAPS.find((map) => map.id === id);
}

/** 모든 지도에서 카드 id로 카드를 찾습니다. */
export function cardById(id: string): MapCard | undefined {
  return CARD_INDEX.get(id)?.card;
}

/** 카드가 놓인 지도 */
export function mapOfCard(card: Pick<MapCard, "id">): BigPictureMap {
  const found = CARD_INDEX.get(card.id);
  if (!found) throw new Error(`어느 지도에도 없는 카드입니다: ${card.id}`);
  return found.map;
}

export function layerById(map: BigPictureMap, id: string): MapLayer {
  const layer = map.layers.find((candidate) => candidate.id === id);
  if (!layer) throw new Error(`${map.title}에 칸이 없습니다: ${id}`);
  return layer;
}

/** 카드가 놓인 칸 */
export function layerOfCard(card: MapCard): MapLayer {
  return layerById(mapOfCard(card), card.layer);
}

export function cardsInLayer(map: BigPictureMap, id: string): readonly MapCard[] {
  return mapCards(map).filter((card) => card.layer === id);
}

/** 카드에 실제로 있는 층만 정해진 순서대로 */
export function tiersOf(card: MapCard): readonly CardTierId[] {
  return TIER_ORDER.filter((tier) => card.tiers[tier] !== undefined);
}

/** `M-kv-cache`, `N-subnet-split/그림`처럼 지도 앞머리 + 카드 id + 층 이름 */
export function refCode(card: Pick<MapCard, "id">, tier?: CardTierId): string {
  const prefix = mapOfCard(card).refPrefix;
  return tier ? `${prefix}${card.id}/${TIER_LABEL[tier]}` : `${prefix}${card.id}`;
}

/**
 * 클립보드에 넣는 한 줄.
 * 예: [지도 M-kv-cache/깊게] GPU 메모리 › KV 캐시 — "KV 캐시에는 언제 무엇이 쌓일까?"
 */
export function refLine(card: MapCard, tier?: CardTierId): string {
  return `[지도 ${refCode(card, tier)}] ${layerOfCard(card).short} › ${card.concept} — "${card.question}"`;
}

/** 참조 코드에 쓰이는 앞머리 글자들. find-ref가 이 목록으로 코드를 알아봅니다. */
export const REF_PREFIXES: readonly string[] = MAPS.map((map) => map.refPrefix);

/** `M-kv-cache/깊게` → { map, cardId: "kv-cache", tier: "deep" }. 형식이 틀리거나 앞머리가 없으면 undefined. */
export function parseRefCode(code: string): { map: BigPictureMap; cardId: string; tier?: CardTierId } | undefined {
  const map = MAPS.find((candidate) => code.startsWith(candidate.refPrefix));
  if (!map) return undefined;
  const [cardId, tierLabel] = code.slice(map.refPrefix.length).split("/");
  if (!cardId) return undefined;
  if (tierLabel === undefined) return { map, cardId };
  const tier = TIER_ORDER.find((candidate) => TIER_LABEL[candidate] === tierLabel);
  return tier ? { map, cardId, tier } : undefined;
}

/** 카드로 가는 주소. 그 카드가 놓인 지도의 칸을 열고 카드로 스크롤합니다. 다른 지도의 카드여도 됩니다. */
export function cardHref(card: Pick<MapCard, "id" | "layer">): string {
  return `${mapOfCard(card).path}?layer=${card.layer}&card=${card.id}`;
}

/** 다른 지도에 놓인 카드면 그 지도의 짧은 이름을 붙인 경로 글씨 */
export function cardPathLabel(card: MapCard, from: BigPictureMap): string {
  const map = mapOfCard(card);
  const base = `${layerOfCard(card).short} › ${card.concept}`;
  return map.id === from.id ? base : `${map.title.replace(/ 큰 그림 지도$/, "")} 지도 › ${base}`;
}
