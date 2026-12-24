/**
 * AI 추론 인프라 큰 그림 지도의 원장 묶음.
 *
 * 카드를 더하거나 고칠 때는 해당 칸의 cards-*.ts 한 파일만 고칩니다. 새 칸 파일을 만들 때만
 * 아래 CARD_FILES에 한 줄을 더합니다. 참조 코드(`M-<카드 id>`, `M-<카드 id>/<층>`)는 여기서 만듭니다.
 *
 * node 스크립트가 이 파일을 직접 import하므로 상대 경로와 `.ts` 확장자를 씁니다.
 */
import type { CardKind, CardTierId, MapCard, MapLayer, MapLayerId, MapPart, PracticeStep } from "./types.ts";
import { TIER_LABEL, TIER_ORDER } from "./types.ts";
import { MAP_LAYERS, PRACTICE_FLOW } from "./layers.ts";
import { REQUEST_CARDS } from "./cards-request.ts";
import { SERVER_CARDS } from "./cards-server.ts";
import { SCHEDULER_CARDS } from "./cards-scheduler.ts";
import { MODEL_CARDS } from "./cards-model.ts";
import { MEMORY_CARDS } from "./cards-memory.ts";
import { GPU_LINK_CARDS } from "./cards-gpu-link.ts";
import { NETWORK_CARDS } from "./cards-network.ts";
import { CLUSTER_CARDS } from "./cards-cluster.ts";
import { SIDE_CARDS } from "./cards-side.ts";
import { PIPELINE_CARDS } from "./cards-pipeline.ts";

export { MAP_LAYERS, PRACTICE_FLOW, TIER_LABEL, TIER_ORDER };
export type { CardKind, CardTierId, MapCard, MapLayer, MapLayerId, MapPart, PracticeStep };

/** 카드 파일 목록. find-ref와 감사가 같은 목록으로 파일 위치를 찾습니다. */
export const CARD_FILES = [
  { file: "cards-request.ts", cards: REQUEST_CARDS },
  { file: "cards-server.ts", cards: SERVER_CARDS },
  { file: "cards-scheduler.ts", cards: SCHEDULER_CARDS },
  { file: "cards-model.ts", cards: MODEL_CARDS },
  { file: "cards-memory.ts", cards: MEMORY_CARDS },
  { file: "cards-gpu-link.ts", cards: GPU_LINK_CARDS },
  { file: "cards-network.ts", cards: NETWORK_CARDS },
  { file: "cards-cluster.ts", cards: CLUSTER_CARDS },
  { file: "cards-side.ts", cards: SIDE_CARDS },
  { file: "cards-pipeline.ts", cards: PIPELINE_CARDS },
] as const;

export const MAP_CARDS: readonly MapCard[] = CARD_FILES.flatMap((entry) => entry.cards);

/** 참조 코드 앞머리. 쇼츠 장면 코드 `S-…`와 구분합니다. */
export const MAP_REF_PREFIX = "M-";

export function layerById(id: MapLayerId): MapLayer {
  const layer = MAP_LAYERS.find((candidate) => candidate.id === id);
  if (!layer) throw new Error(`지도 칸이 없습니다: ${id}`);
  return layer;
}

export function cardById(id: string): MapCard | undefined {
  return MAP_CARDS.find((card) => card.id === id);
}

export function cardsInLayer(id: MapLayerId): readonly MapCard[] {
  return MAP_CARDS.filter((card) => card.layer === id);
}

/** 카드에 실제로 있는 층만 정해진 순서대로 */
export function tiersOf(card: MapCard): readonly CardTierId[] {
  return TIER_ORDER.filter((tier) => card.tiers[tier] !== undefined);
}

/** `M-kv-cache` 또는 `M-kv-cache/깊게` */
export function refCode(cardId: string, tier?: CardTierId): string {
  return tier ? `${MAP_REF_PREFIX}${cardId}/${TIER_LABEL[tier]}` : `${MAP_REF_PREFIX}${cardId}`;
}

/**
 * 클립보드에 넣는 한 줄.
 * 예: [지도 M-kv-cache/깊게] GPU 메모리 › KV 캐시 — "KV 캐시에는 언제 무엇이 쌓일까?"
 */
export function refLine(card: MapCard, tier?: CardTierId): string {
  return `[지도 ${refCode(card.id, tier)}] ${layerById(card.layer).short} › ${card.concept} — "${card.question}"`;
}

/** `M-kv-cache/깊게` → { cardId: "kv-cache", tier: "deep" }. 형식이 틀리면 undefined. */
export function parseRefCode(code: string): { cardId: string; tier?: CardTierId } | undefined {
  if (!code.startsWith(MAP_REF_PREFIX)) return undefined;
  const [cardId, tierLabel] = code.slice(MAP_REF_PREFIX.length).split("/");
  if (!cardId) return undefined;
  if (tierLabel === undefined) return { cardId };
  const tier = TIER_ORDER.find((candidate) => TIER_LABEL[candidate] === tierLabel);
  return tier ? { cardId, tier } : undefined;
}
