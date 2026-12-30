import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 4권 7부 ‘줄이고, 직접 만든다’ 흐름. 권 그림의 7부 칸(C0·R3)의 확대다: zoom.origin이 그 상자 가운데(66, 247)다.
 * 본문 대응: 7부의 두 장(compression → from-scratch).
 * 주인공 ‘가중치 하나’는 분홍 원 점이다. 경량화에서는 줄이거나 지우는 대상이고, 직접 구현에서는 gradient를 받아 갱신되는 값이다.
 */
const ZOOM = { path: ["4권 만들기", "줄이고 짜기"], origin: { x: 66, y: 247 } } as const;
const SLOTS = [
  { id: "w", label: "가중치 하나", role: "모델 속 숫자", x: C[0], y: R[0] },
  { id: "c28", label: "모델 경량화", role: "폭·연결·크기", x: C[1], y: R[0] },
  { id: "c29", label: "학습 엔진", role: "Rust로 구현", x: C[1], y: R[1] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. roles는 이 장면에서 바뀌는 칸의 말이다. */
function focus(active: number, roles: Partial<Record<number, string>> = {}) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    role: roles[i] ?? slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  // 양자화한 0.5와 자동 미분 예시의 시작값 3은 다른 수다.
  const edges = active > 0 && active <= 2 ? [{ from: SLOTS[0].id, to: SLOTS[active].id }] : [];
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const BUILD_SHRINK_SCRATCH_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-build-p7",
  tag: "7부 줄이기",
  question: "줄이고 직접 짜면?",
  scenes: [
    {
      label: "숫자",
      title: "가중치를 작게 저장하는 일과 학습으로 고치는 일을 나눠 본다",
      subtitle: "부의 흐름: 두 장",
      diagram: focus(0),
      takeaway: "**가중치 하나**를 줄여 보고, 직접 고쳐 본다",
      narration: "마지막 부에서는 가중치 하나를 두 방향에서 살펴본다. 저장에 필요한 비트를 줄이는 예와 가중치를 바꿀 기울기를 직접 구하는 예를 따로 본다.",
      mentions: ["가중치 하나"],
    },
    {
      label: "28장",
      title: "숫자 폭을 줄이고 덜 쓰는 것을 덜어 낸다",
      subtitle: "다음 층에서 확대: 글 8편",
      diagram: focus(1, { 0: "가중치 0.7", 1: "0.5로 복원" }),
      takeaway: "**모델 경량화**는 품질을 다시 재야 끝난다",
      narration: "모델 경량화에서 양자화의 첫 예는 가중치 0.7이다. 눈금이 0.5이면 0.5로 복원돼 오차가 0.2다. 가지치기로 연결을 줄이고 증류로 작은 모델을 가르치는 방법도 있다. 단일 방법과 결합 후보를 같은 조건에서 비교한다.",
      mentions: ["모델 경량화"],
    },
    {
      label: "29장",
      title: "미분과 학습 루프를 Rust로 직접 만든다",
      subtitle: "다음 층에서 확대: 글 3편",
      diagram: focus(2, { 0: "시작값 3", 2: "기울기 6 + 6" }),
      takeaway: "**학습 엔진**을 짜면 갱신의 속이 보인다",
      narration: "학습 엔진의 자동 미분 예시에서 x는 3이다. x² + x²의 두 경로에서 기울기 6을 각각 얻고, 둘을 더해 12를 구한다. Rust로 층과 갱신 규칙을 만들고, 이전 상태를 기억하는 RNN까지 구현한다.",
      mentions: ["학습 엔진"],
    },
  ],
};
