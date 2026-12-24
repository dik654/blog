/**
 * AI 추론 인프라 큰 그림 지도의 원장 묶음.
 *
 * 카드를 더하거나 고칠 때는 해당 칸의 cards-*.ts 한 파일만 고칩니다. 새 칸 파일을 만들 때만
 * 아래 CARD_FILES에 한 줄을 더합니다. 참조 코드(`M-<카드 id>`, `M-<카드 id>/<층>`)의 앞머리는 여기서 정하고,
 * 코드를 만들고 읽는 함수는 모든 지도가 함께 쓰는 src/content/maps/index.ts에 있습니다.
 *
 * node 스크립트가 이 파일을 직접 import하므로 상대 경로와 `.ts` 확장자를 씁니다.
 */
import type { BigPictureMap, MapCard } from "./types.ts";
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

export { MAP_LAYERS, PRACTICE_FLOW };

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

/** 참조 코드 앞머리. 쇼츠 장면 코드 `S-`, 네트워크·서버 운영 지도 `N-`와 구분합니다. 바꾸지 않습니다. */
export const MAP_REF_PREFIX = "M-";

/** 이 지도의 정의. 페이지·감사·find-ref·모바일 점검은 src/content/maps/index.ts의 목록으로 이 값을 읽습니다. */
export const AI_INFERENCE_MAP: BigPictureMap = {
  id: "ai-inference",
  pageKey: "ai-inference-map",
  path: "/cs/ai/map",
  title: "AI 추론 인프라 큰 그림 지도",
  refPrefix: MAP_REF_PREFIX,
  // 첫 지도 때부터 쓰던 키입니다. 바꾸면 독자가 남긴 표시가 사라집니다.
  storageKey: "blog:ai-inference-map:marks:v1",
  dir: "src/content/ai-inference-map",
  category: { label: "AI 카테고리", href: "/cs/ai" },
  intro:
    "모델을 띄우고 요청을 보내고 재고 고치는 실무 순서로 시작해, 요청 한 건이 지나는 칸을 하나씩 열어 봅니다. 칸마다 실무 카드가 먼저 오고 \"왜 그런가\"를 묻는 원리 카드가 뒤따릅니다. 답은 직접 떠올려 본 뒤 열고, 알겠음·헷갈림을 표시하면 이 브라우저에만 저장됩니다. 카드 오른쪽 위의 코드(예: M-kv-cache)를 누르면 그 카드를 가리키는 한 줄이 복사됩니다.",
  flowHeading: "요청 한 건이 지나는 순서",
  cardFiles: CARD_FILES,
  layers: MAP_LAYERS,
  practiceFlow: PRACTICE_FLOW,
};
