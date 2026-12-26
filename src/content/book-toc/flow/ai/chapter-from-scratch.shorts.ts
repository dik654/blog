import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 흐름(4권 7부 29장). 7부 그림의 29장 칸 확대다: zoom.origin이 그 상자 가운데(222, 99)다.
 * 본문 대응: dezero-autodiff → dezero-nn → dezero-advanced. 장면은 도입 1(target null) + 글 3.
 * 주인공 ‘가중치 하나’는 분홍 원 점. 글마다 계산용 예시가 다르며 한 모델을 이어 학습한 것이 아니다.
 */
const ZOOM = { path: ["4권 만들기", "줄이고 짜기", "학습 엔진"], origin: { x: 222, y: 99 } } as const;
const SLOTS = [
  { id: "w", label: "가중치 하나", role: "바뀔 숫자", x: C[0], y: R[0] },
  { id: "a1", label: "자동 미분", role: "기울기 계산", x: C[1], y: R[0] },
  { id: "a2", label: "학습 루프", role: "층과 갱신", x: C[1], y: R[1] },
  { id: "a3", label: "기억하는 층", role: "이전 상태", x: C[0], y: R[1] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. roles는 이 장면에서 바뀌는 칸의 말이다. */
function focus(active: number, roles: Partial<Record<number, string>> = {}) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    role: roles[i] ?? slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  const edges = SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const FROM_SCRATCH_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-from-scratch",
  tag: "29장 학습 엔진",
  question: "가중치는 어떻게 바뀌나?",
  scenes: [
    {
      label: "숫자",
      title: "가중치 하나를 바꾸려면 무엇이 필요한가",
      subtitle: "세 편이 다루는 것",
      diagram: focus(0),
      takeaway: "**가중치 하나**를 고치는 코드를 직접 짠다",
      narration: "학습은 가중치 하나를 어느 쪽으로 얼마나 옮길지 정하는 일의 반복이다. 세 편은 그 계산을 Rust로 차례차례 만든다.",
      mentions: ["가중치 하나"],
    },
    {
      label: "29.1",
      title: "갈라진 두 경로의 기울기를 더해야 맞다",
      subtitle: "29.1 · y=x²+x² 예제",
      diagram: focus(1, { 0: "기울기가 필요", 1: "6 + 6 = 12" }),
      takeaway: "**자동 미분**은 계산 이력을 거꾸로 따라간다",
      narration: "자동 미분 예제에서 x가 3이면 두 제곱 경로가 6씩 돌려보낸다. 합친 12가 맞는 기울기이고, 하나를 덮어쓰면 6만 남는다.",
      mentions: ["자동 미분"],
    },
    {
      label: "29.2",
      title: "파라미터를 모아 한 번씩만 갱신한다",
      subtitle: "29.2 · 4×2 입력 예제",
      diagram: focus(2, { 0: "한 번 갱신" }),
      takeaway: "**학습 루프**는 기울기를 비우고 다시 채운다",
      narration: "학습 루프는 순전파, loss, 기울기 초기화, 역전파, 갱신 순서로 돈다. 예제는 2개 값을 가진 표본 4개를 출력 3개로 보낸다.",
      mentions: ["학습 루프"],
    },
    {
      label: "29.3",
      title: "이전 시점의 상태를 다음 호출로 넘긴다",
      subtitle: "29.3 · RNN과 LSTM",
      diagram: focus(3, { 0: "시간마다 씀" }),
      takeaway: "**기억하는 층**은 상태를 끊는 곳도 정한다",
      narration: "기억하는 층은 현재 입력과 함께 이전 상태를 받는다. 시퀀스가 새로 시작되면 상태를 0으로 되돌리고, 학습과 평가의 동작도 나눈다.",
      mentions: ["기억하는 층"],
    },
  ],
};
