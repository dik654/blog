// 장면 1 overview, 장면 2 baseline, 장면 3 pair-audit, 장면 4 downstream, 장면 5 failure-recovery, 장면 6 decision
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["4권 만들기", "임베딩 검색", "대조 학습", "평가와 출시"], origin: { x: 66, y: 80 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
  { x: C[1], y: R[3] },
  { x: C[0], y: R[3] },
] as const;

/** 상자를 차례로 잇는다. active번째 상자가 이번 장면의 주인공이다. 상자가 둘뿐인 장면은 키를 키워 무대를 채운다. */
function scene(label: string, title: string, subtitle: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[], active = boxes.length - 1, zoom?: ShortZoom) {
  const nodes: ShortNode[] = boxes.map(([name, role], i) => ({ id: `n${i}`, label: name, role, x: SLOTS[i].x, y: SLOTS[i].y, h: boxes.length <= 2 ? 90 : undefined, tone: i === active ? "accent" : "base" }));
  const edges = boxes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` }));
  const pulses = active > 0 ? [{ ...edges[active - 1], kind: "request" as const }] : [];
  return { label, title, subtitle, diagram: { nodes, edges, pulses, zoom, highlight: [`n${active}`] }, takeaway, narration, mentions };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cev-art",
  tag: "10장 더 읽기",
  question: "언제 출시할까?",
  scenes: [
    scene("두 근거", "새 encoder는 두 근거를 모은 뒤 정한다", "1절 · 출시 질문", [["대조 학습", "10.2 본편"], ["새 encoder", "encoder-v8"]], "**새 encoder**는 loss만 보고 내보내지 않는다", "대조 학습 본편에서 갈라져, 새 encoder encoder-v8을 운영에 올릴지 따지는 길을 따라간다.", ["새 encoder", "대조 학습"], 1, ZOOM),
    scene("고정", "후보와 비교 조건부터 얼린다", "2절 · 유일한 writer", [["대조 학습", "10.2 본편"], ["새 encoder", "encoder-v8"], ["후보 고정", "버전 네 개"]], "**후보 고정**이 있어야 숫자를 다시 만든다", "새 encoder를 평가하기 전에 encoder, miner, index, filter의 버전 네 개를 한 기록으로 묶는 후보 고정이 먼저다.", ["후보 고정", "새 encoder"], 2, ZOOM),
    scene("감사", "구간마다 20개씩 pair를 검토한다", "3절 · 층화 감사", [["대조 학습", "10.2 본편"], ["새 encoder", "encoder-v8"], ["후보 고정", "버전 네 개"], ["pair 감사", "8·2·0 / 20"]], "**pair 감사**는 구간 비중을 반영해 읽는다", "후보 pair 감사에서 세 구간을 20개씩 보면 숨은 정답이 8개, 2개, 0개 나온다. 모두 설명용 가정이다.", ["pair 감사"], 3, ZOOM),
    scene("비교", "같은 split·seed에서 짝지어 뺀다", "4절 · paired 차이", [["대조 학습", "10.2 본편"], ["새 encoder", "encoder-v8"], ["후보 고정", "버전 네 개"], ["pair 감사", "8·2·0 / 20"], ["짝지은 비교", "평균 gain 0"]], "**짝지은 비교**의 평균 gain은 0이다", "기존 모델과 후보를 짝지은 비교로 다섯 seed의 차이를 모으면 평균 gain 0이 나온다.", ["짝지은 비교", "평균 gain 0"], 4, ZOOM),
    scene("실패", "계약이 깨진 결과는 근거에서 뺀다", "5절 · 격리와 재실행", [["대조 학습", "10.2 본편"], ["새 encoder", "encoder-v8"], ["후보 고정", "버전 네 개"], ["pair 감사", "8·2·0 / 20"], ["짝지은 비교", "평균 gain 0"], ["근거 격리", "틀린 결과 뺌"]], "**근거 격리** 뒤 올바른 단계부터 다시 돈다", "평가 중에 index가 바뀌는 식으로 계약이 깨지면 숫자를 보정하지 않고 근거 격리를 한 뒤 다시 실행한다.", ["근거 격리"], 5, ZOOM),
    scene("결정", "이 가정에서는 출시하지 않는다", "6절 · 판정", [["대조 학습", "10.2 본편"], ["새 encoder", "encoder-v8"], ["후보 고정", "버전 네 개"], ["pair 감사", "8·2·0 / 20"], ["짝지은 비교", "평균 gain 0"], ["근거 격리", "틀린 결과 뺌"], ["REVISE", "v7 유지"]], "**REVISE**로 기존 모델을 남긴다", "두 근거를 합친 판정은 REVISE다. encoder-v7을 그대로 두고 pair policy를 고친다.", ["REVISE", "v7"], 6, ZOOM),
  ],
};
