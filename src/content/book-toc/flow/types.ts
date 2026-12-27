import type { ShortExplainerSpec } from "../../../components/viz/short-explainer-types.ts";

/**
 * 책 목차의 층(책·권·부·장)마다 하나씩 두는 흐름 애니메이션의 원장 형식이다.
 *
 * 한 장면은 아래 층의 항목 하나에 대응한다.
 * - book 층의 장면은 권 하나, volume 층의 장면은 부 하나, part 층의 장면은 장 하나를 가리킨다.
 * - chapter 층의 장면은 그 장의 본문 절(글) 하나를 가리킨다.
 * target이 null인 장면은 처음의 도입 장면이나 마지막 정리 장면이고, 맨 앞이나 맨 뒤에만 둘 수 있다.
 * (감사 scripts/audit-book-flow.mjs가 장의 본문 절과 장면이 어긋나면 실패시킨다.)
 */
export type FlowLayer = "book" | "volume" | "part" | "chapter";

export interface FlowScene {
  /**
   * book·volume·part 층: 아래 층 항목의 id(권 id, 부 id, 장 id).
   * chapter 층: 절의 route("slug" 또는 "카테고리/slug", 책 목차 원장과 같은 표기).
   * 도입·정리 장면은 null.
   */
  target: string | null;
  /** 여러 칸이 켜져 있거나 장의 결과와 글의 출발점이 다를 때 확대할 상자 id. */
  originNode?: string;
  /** 글로 내려갈 때 장 그림에서 확대할 일과 그 앞뒤의 데이터. 목차 제목에서 추측하지 않는다. */
  position?: { input: string; label: string; output: string };
}

export interface BookFlowEntry {
  layer: FlowLayer;
  /** book이면 카테고리 slug, 나머지는 책 목차 원장의 권·부·장 id */
  id: string;
  /** spec.scenes[i]와 scenes[i]는 같은 장면이다(길이가 같아야 한다). */
  spec: ShortExplainerSpec;
  scenes: readonly FlowScene[];
}

export function flowKey(layer: FlowLayer, id: string): string {
  return `${layer}:${id}`;
}
