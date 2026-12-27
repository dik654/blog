// 장면 1 overview, 장면 2 generation-contract, 장면 3 inheritance-audit, 장면 4 stop-gate
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/self-distillation(4권 7부 28장 곁가지). 값(+5%p, −1%p, 6%p)은 본문의 예시다. */
const ZOOM = { path: ["줄이고 짜기", "모델 경량화", "지식 증류", "Self-distillation"], origin: { x: 66, y: 250 } } as const;
type Box = readonly [label: string, role: string, x: number, y: number];
const BOXES: readonly Box[] = [
  ["이전 세대", "frozen teacher", C[0], R[1]],
  ["새 세대", "G1 학습", C[0], R[2]],
  ["상속 점검", "R = 6%p", C[0], R[3]],
  ["중단 판단", "승격·rollback", C[1], R[3]],
];

/** "지식 증류" 칸(C0·R0)에서 갈라져 절마다 상자 하나를 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(count: number) {
  const nodes: ShortNode[] = [{ id: "kd", label: "지식 증류", role: "갈라지는 칸", x: C[0], y: R[0], tone: "muted" }];
  BOXES.slice(0, count).forEach(([label, role, x, y], i) => nodes.push({ id: `s${i + 1}`, label, role, x, y, tone: i === count - 1 ? "accent" : "base" }));
  const edges = BOXES.slice(0, count).map((_, i) => ({ from: i === 0 ? "kd" : `s${i}`, to: `s${i + 1}` }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "payload" as const }] : [], zoom: ZOOM, highlight: [`s${count}`] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-selfkd",
  tag: "28.7 더 읽기",
  question: "자기를 선생 삼으면?",
  scenes: [
    {
      label: "세대",
      title: "teacher와 student를 세대로 나눈다",
      subtitle: "1절 · 같은 계열의 새 모델",
      diagram: scene(1),
      takeaway: "**이전 세대**를 얼려 teacher로 쓴다",
      narration: "지식 증류에서 갈라진 길이다. 같은 계열의 이전 세대를 freeze해 teacher로 삼는다.",
      mentions: ["지식 증류", "이전 세대"],
    },
    {
      label: "계약",
      title: "새로 시작한 student만 갱신한다",
      subtitle: "2절 · 정답과 soft target",
      diagram: scene(2),
      takeaway: "**새 세대**는 승인 뒤에 teacher가 된다",
      narration: "새 세대는 새 초기값에서 정답과 이전 세대 신호를 함께 배운다.",
      mentions: ["새 세대"],
    },
    {
      label: "점검",
      title: "닮음과 정답 품질을 따로 잰다",
      subtitle: "3절 · +5%p와 −1%p",
      diagram: scene(3),
      takeaway: "**상속 점검**의 예는 R=6%p다",
      narration: "teacher와의 일치가 5%p 오르고 accuracy가 1%p 내리면 상속 점검 값 R은 6%p다.",
      mentions: ["상속 점검"],
    },
    {
      label: "중단",
      title: "조건을 못 넘으면 직전 모델로 돌아간다",
      subtitle: "4절 · 평균·slice·R",
      diagram: scene(4),
      takeaway: "**중단 판단**은 세 조건으로 한다",
      narration: "평균 개선, 가장 나쁜 slice, R의 세 조건으로 중단 판단을 내린다.",
      mentions: ["중단 판단"],
    },
  ],
};
