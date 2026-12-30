// 장면 1 overview, 장면 2 composition, 장면 3 update-magnitude, 장면 4 failure-boundary
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/warmup-scheduling. 5장 곁가지(더 읽기). 구체물은 학습률을 따라 갱신되는 자료 한 행이고, 값(1,000·100·900·.01)은 본문의 설명용 가정이다. */
const ZOOM = { path: ["4권 만들기", "학습 돌리기", "학습률 일정", "Warmup"], origin: { x: 66, y: 82 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 자료 한 행에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, row: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[], zoom?: ShortZoom) {
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: row, x: C[0], y: R[0], tone: boxes.length ? "base" : "accent" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom, highlight: [last ? last.to : "row"] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-warm-art",
  tag: "5.3 더 읽기",
  question: "시작은 어떻게 올릴까?",
  scenes: [
    scene("두 구간", "앞 100번은 올리고 900번은 본 일정", "1절 · 이어 붙이기", "처음 갱신", [["warmup 100", "start→peak"]], "**warmup 100**번 동안 보폭을 올린다", "자료 한 행이 처음 갱신에 실릴 때는 LR가 작고, warmup 100번이 지나 peak에 닿는다.", ["warmup 100"], ZOOM),
    scene("내부 시계", "처음 100번의 갱신이 끝나면 본 일정의 시작점에 도달한다", "2절 · T−W", "경계 t=100", [["warmup 100", "start→peak"], ["시작점 k=0", "길이 900"]], "전체 위치 t=100에서 본 일정은 **시작점 k=0**에 놓인다", "총 1,000번 중 처음 100번은 학습률을 올리는 데 쓴다. 전체 위치 t에서 100을 빼면 본 일정의 위치 k가 된다. 경계 t=100에서는 시작점 k=0이고 남은 길이는 900이다.", ["시작점 k=0"], ZOOM),
    scene("실제 이동", "LR가 아니라 움직인 거리를 잰다", "3절 · 상대 갱신", "갱신 하나", [["warmup 100", "start→peak"], ["시작점 k=0", "길이 900"], ["ρ=0.01", "0.5÷50"]], "**ρ=0.01**은 이동을 크기로 나눈 값", "자료 한 행이 만든 갱신의 norm이 0.5이고 parameter norm이 50이면 ρ=0.01이다.", ["ρ=0.01"], ZOOM),
    scene("한계", "NaN의 원인은 warmup이 못 고친다", "4절 · 원인 분리", "손상됐을 수도", [["warmup 100", "start→peak"], ["시작점 k=0", "길이 900"], ["ρ=0.01", "0.5÷50"], ["원인 격리", "data·scale"]], "**원인 격리**가 W 늘리기보다 먼저", "자료 한 행이 손상됐거나 loss scale이 틀렸다면 W를 늘리지 않고 원인 격리부터 한다.", ["원인 격리"], ZOOM),
  ],
};
