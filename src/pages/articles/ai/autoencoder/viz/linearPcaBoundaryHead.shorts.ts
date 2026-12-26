import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림: #boundary(정리의 경계). 같은 길에 상자를 하나씩 더해 간다.
 * 값은 본문에 있는 것만 쓴다: 정리의 네 전제(중심화, 선형, rank-k, 제곱 오차), ReLU·BCE·중심화 생략, 곡면 표현과 생성 요인의 구별, 논문의 범위.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string, mentions: readonly string[]];

const ITEMS: readonly Item[] = [
  ["네 전제", "네 가지 조건"],
  ["하나가 바뀜", "ReLU·BCE·비중심", "warn"],
  ["다른 최적화", "정리를 못 씀", "warn"],
  ["곡면 표현", "생성 요인과 별개", "warn"],
  ["논문 범위", "선형 망·제곱 오차"],
];

const BEATS: readonly Beat[] = [
  [3, "전제", "네 전제 중 하나가 바뀌면 다른 문제가 된다", "4절 · ReLU, BCE, 중심화 생략", "하나가 바뀌면 **다른 최적화**이다", "정리는 중심화, 선형 map, rank-k 통로, 제곱 오차의 네 전제를 모두 갖출 때 성립한다. ReLU를 넣거나 BCE를 쓰거나 자료를 중심화하지 않으면 하나가 바뀌고, 최적화 문제가 달라져 선형일 때의 일치를 그대로 쓸 수 없다.", ["네 전제", "하나가 바뀜", "다른 최적화"]],
  [4, "표현", "곡면을 표현해도 생성 요인을 찾는 것은 아니다", "4절 · 두 주장의 구별", "**곡면 표현**과 생성 요인 발견은 별개의 주장이다", "비선형 모델이 곡면(curved manifold)을 표현할 수 있다는 사실과 latent가 실제 생성 요인을 찾는다는 주장은 서로 다르다. 앞의 것이 참이어도 뒤의 것이 따라오지는 않는다.", ["다른 최적화", "곡면 표현"]],
  [5, "논문", "논문은 선형 망의 제곱 오차만 다룬다", "4절 · Baldi & Hornik의 범위", "**논문 범위**는 선형 자기연상 망까지이다", "Baldi와 Hornik은 linear auto-associative network의 quadratic error landscape와 principal subspace를 분석한다. nonlinear network·다른 loss·finite-sample generalization까지 같은 정리라고 주장하지는 않는다.", ["곡면 표현", "논문 범위"]],
];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

export const LINEAR_PCA_BOUNDARY_HEAD_SHORT: ShortExplainerSpec = {
  id: "lpca-head-boundary",
  tag: "정리의 경계",
  question: "전제가 하나 바뀌면 정리는 어디까지 쓸 수 있을까?",
  scenes: BEATS.map(([use, label, title, subtitle, takeaway, narration, mentions], k) => {
    const nodes: ShortNode[] = ITEMS.slice(0, use).map(([l, role, tone], i) => ({
      id: `n${i}`,
      label: l,
      role,
      x: SLOTS[i].x,
      y: SLOTS[i].y,
      tone: tone ?? (i === use - 1 ? "accent" : "base"),
    }));
    const diagram: ShortDiagram = {
      nodes,
      edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
      pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }],
      highlight: nodes.slice(k === 0 ? 0 : BEATS[k - 1][0]).map((n) => n.id),
    };
    const text = norm(takeaway + narration);
    return { label, title, subtitle, diagram, takeaway, narration, mentions: mentions.filter((m) => text.includes(norm(m))) };
  }),
};
