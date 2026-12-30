import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(4권 12장). 부 그림의 12장 칸 확대이고, 장면은 도입 1(target null) + 본문 글 2편이다.
 * 본문 대응: lora-finetuning → lora-training-and-release.
 * 주인공 ‘학습 예시’는 분홍 원 점이고 이 장에서는 학습 예시 한 건의 모습이다. 더 읽기·사례 글은 주 흐름에 넣지 않는다.
 */
const ZOOM = { path: ["4권 만들기", "LLM 제품", "LoRA 맞춤"], origin: { x: 222, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "학습 예시", role: "원하는 답 형식", x: C[0], y: R[0] },
  { id: "a1", label: "LoRA 원리", role: "변화량만 학습", x: C[1], y: R[0] },
  { id: "a2", label: "학습과 배포", role: "묶음으로 승인", x: C[1], y: R[1] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. example은 이 글에서 다룰 대상과 시작값이다. */
function focus(active: number, example?: readonly [label: string, role: string]) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    label: i === 0 && example ? example[0] : slot.label,
    role: i === 0 && example ? example[1] : slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  const edges = SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const LORA_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-lora",
  tag: "12장 LoRA",
  question: "작게 맞추려면?",
  scenes: ([
    {
      label: "요구",
      title: "답하는 방식을 모델에 익히려 한다",
      subtitle: "원리에서 배포까지",
      diagram: focus(0),
      takeaway: "**학습 예시**로 모델이 답하는 방식을 바꾼다",
      narration: "모델이 요구한 형식으로 답하지 못한다. 원하는 형식의 답을 학습 예시로 준비한다. 큰 모델의 가중치를 전부 고치지 않고 맞추는 방법을 원리부터 배포까지 따라간다.",
      mentions: ["학습 예시"],
    },
    {
      label: "12.1",
      title: "큰 가중치는 두고 작은 두 행렬만 배운다",
      subtitle: "12.1 · rank와 정밀도",
      diagram: focus(1, ["학습 입력", "학습 step"]),
      takeaway: "**LoRA 원리**는 고정과 학습을 나눈다",
      narration: "7B base를 고정하고 20M짜리 adapter만 배운다고 하자. LoRA 원리는 큰 변화량을 작은 두 행렬로 대신하지만 base 계산은 그대로 남는다. 수치는 가정이다.",
      mentions: ["LoRA 원리"],
    },
    {
      label: "12.2",
      title: "adapter 파일 하나로는 배포할 수 없다",
      subtitle: "12.2 · 데이터에서 승인까지",
      diagram: focus(2, ["학습 대화", "대화 한 건"]),
      takeaway: "**학습과 배포**는 base와 함께 묶어 확인한다",
      narration: "대화 한 건이 token으로 바뀌는 데서 시작해 adapter를 저장한다. 학습과 배포는 base 판과 tokenizer까지 묶어 평가를 통과한 것만 내보낸다.",
      mentions: ["학습과 배포"],
    },
  ] satisfies ShortScene[]).map(withBranches("lora")),
};
