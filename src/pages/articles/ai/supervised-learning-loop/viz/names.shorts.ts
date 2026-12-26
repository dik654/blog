import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { big, box } from "./shortKit.ts";

/**
 * 본문 대응: #names — 앞 절의 역할에 표준 이름을 붙인다(입력 1·2 → Input feature, 정답 2·4 → Target, 공통 수 θ → Parameter, 이동 크기 0.1 → Hyperparameter).
 */
const L = [box("t1", "입력 1, 2", "답을 만들 때", 0, 0), box("t2", "정답 2, 4", "채점할 때", 0, 1), box("t3", "공통 수 θ", "고쳐지는 수", 0, 2), box("t4", "이동 크기", "0.1", 0, 3)];
const N = [box("n1", "Input", "모델이 받는 x", 1, 0, "accent"), box("n2", "Target", "비교할 정답 y", 1, 1, "accent"), box("n3", "Parameter", "학습이 고침", 1, 2, "accent"), box("n4", "Hyperparam", "학습 규칙 설정", 1, 3, "accent")];
const upTo = (k: number) => (k === 1 ? [big(L[0]), big(N[0])] : [...L.slice(0, k), ...N.slice(0, k).map((n, i) => (i === k - 1 ? n : { ...n, tone: "muted" as const }))]);
const edgesTo = (k: number) => N.slice(0, k).map((_, i) => ({ from: `t${i + 1}`, to: `n${i + 1}` }));

export const SL_NAMES_SHORT: ShortExplainerSpec = {
  id: "sl-names",
  tag: "지도학습 · 용어",
  question: "이미 본 역할에는 어떤 이름이 붙나?",
  scenes: [
    {
      label: "입력",
      title: "답을 만들 때 주어지는 값은 입력 특징이다",
      subtitle: "Input feature",
      diagram: { nodes: upTo(1), edges: edgesTo(1), highlight: ["n1"] },
      takeaway: "모델이 실제로 받는 관측값이 **Input**이다",
      narration: "답을 만들 때 주어지는 입력 1, 2는 모델이 실제로 받는 관측값 x이고, 이것을 Input feature라고 부른다.",
      mentions: ["입력 1, 2", "Input"],
    },
    {
      label: "정답",
      title: "채점할 때 비교하는 값은 타깃이다",
      subtitle: "Target",
      diagram: { nodes: upTo(2), edges: edgesTo(2), highlight: ["n2"] },
      takeaway: "예측과 비교할 정답 y가 **Target**이다",
      narration: "채점할 때 비교하는 정답 2, 4는 예측과 비교할 정답 y이며 Target이라고 부른다.",
      mentions: ["정답 2, 4", "Target"],
    },
    {
      label: "공통 수",
      title: "학습으로 고쳐지는 공통 수는 매개변수다",
      subtitle: "Parameter",
      diagram: { nodes: upTo(3), edges: edgesTo(3), highlight: ["n3"] },
      takeaway: "현재 답을 만드는 조절 가능한 숫자가 **Parameter**다",
      narration: "입력에 곱하는 공통 수 θ는 학습으로 직접 고치는 조절 가능한 숫자이고, 이것을 Parameter라고 부른다.",
      mentions: ["공통 수 θ", "Parameter"],
    },
    {
      label: "이동 크기",
      title: "이동 크기 0.1은 θ와 다른 설정이다",
      subtitle: "Hyperparameter",
      diagram: { nodes: upTo(4), edges: edgesTo(4), highlight: ["n4"] },
      takeaway: "학습 규칙을 정하는 설정은 **θ와 다르다**",
      narration: "이동 크기 0.1은 학습 규칙을 정하는 설정인 Hyperparameter다. 이번 계산에서 직접 미분해 고치는 θ와 다르다.",
      mentions: ["이동 크기", "Hyperparam"],
    },
  ],
};
