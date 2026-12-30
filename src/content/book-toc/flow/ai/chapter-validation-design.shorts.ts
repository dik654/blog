import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(4권 1부 3장). 1부 그림의 3장 칸 확대다: zoom.origin이 그 상자 가운데(66, 99)다.
 * 본문 대응: cross-validation → fold-local-validation → oof-risk-estimation. 장면은 도입 1(target null) + 글 3.
 * 주인공 ‘자료 한 행’은 분홍 원 점. 글마다 계산용 예시가 다르며 그 값은 각 글의 가정이다.
 */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "검증 설계"], origin: { x: 66, y: 99 } } as const;
const SLOTS = [
  { id: "row", label: "자료 한 행", role: "예측할 행", x: C[0], y: R[0] },
  { id: "a1", label: "새 대상 분리", role: "사람을 통째로", x: C[1], y: R[0] },
  { id: "a2", label: "전처리 경계", role: "학습만 배움", x: C[1], y: R[1] },
  { id: "a3", label: "빠진 행 예측", role: "자리를 바꿈", x: C[0], y: R[1] },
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

export const VALIDATION_DESIGN_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-validation",
  tag: "3장 검증 설계",
  question: "무엇을 숨기고 시험하나?",
  scenes: ([
    {
      label: "한 행",
      title: "시험할 행은 학습이 보지 못해야 한다",
      subtitle: "세 편이 막는 것",
      diagram: focus(0),
      takeaway: "**자료 한 행**이 학습 쪽인지 평가 쪽인지 정한다",
      narration: "자료 한 행을 학습에 둘지 평가에 둘지에 따라 점수의 뜻이 달라진다. 세 편은 나누는 단위, 전처리의 경계, 모든 행의 예측을 본다.",
      mentions: ["자료 한 행"],
    },
    {
      label: "3.1",
      title: "처음 만날 대상을 학습에서 통째로 뺀다",
      subtitle: "3.1 · 환자 A~D 예시",
      diagram: focus(1, { 0: "평가에 남음", 1: "C·D를 격리" }),
      takeaway: "**새 대상 분리**는 배포 질문에서 나눌 단위를 정한다",
      narration: "A·B의 기록으로 학습하고 처음 보는 C·D로 평가한다. 새 대상 분리를 정할 때 행마다 평균낼지 사람마다 평균낼지도 함께 고른다.",
      mentions: ["새 대상 분리"],
    },
    {
      label: "3.2",
      title: "평균을 구하는 일도 학습에 들어간다",
      subtitle: "3.2 · 학습 [2,4], 평가 [8,10]",
      diagram: focus(2, { 0: "평균 3을 적용", 2: "평균 3 고정" }),
      takeaway: "**전처리 경계** 안에서 배운 상태를 평가에 적용한다",
      narration: "학습 값 [2,4]의 평균은 3이지만 전체로 구하면 6이 된다. 전처리 경계를 지키면 평가 값은 저장한 평균으로 바꾸기만 한다.",
      mentions: ["전처리 경계"],
    },
    {
      label: "3.3",
      title: "각 행에는 그 행을 학습에서 뺀 모델의 답을 붙인다",
      subtitle: "3.3 · 20행과 80행",
      diagram: focus(3, { 0: "학습에서 뺀 행", 3: "36/100 = 0.36" }),
      takeaway: "**빠진 행 예측**의 손실은 행 단위로 다시 합친다",
      narration: "20행과 80행을 번갈아 평가하면 손실 합이 4와 32다. 빠진 행 예측에 대해 구한 손실을 더하면 36이다. 이를 전체 100행으로 나누면 평균 손실은 0.36이다.",
      mentions: ["빠진 행 예측"],
    },
  ] satisfies ShortScene[]).map(withBranches("validation-design")),
};
