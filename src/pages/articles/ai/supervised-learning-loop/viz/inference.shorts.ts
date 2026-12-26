import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { big, box, dim } from "./shortKit.ts";

/**
 * 본문 대응: #inference — θ=1.25를 고정하고 입력 3을 넣으면 3.75. 정답·backward·update 불필요. 이어 학습하려면 checkpoint가 필요하다.
 * Deep Learning 5.1.4절 107쪽 식 (5.13) ŷ = wᵀx + b, w=1.25, x=3, b=0.
 */
const fixed = box("fixed", "고정한 θ", "1.25", 0, 0, "store");
const newIn = box("newin", "새 입력", "3", 1, 0);
const out = box("out", "새 답", "3.75", 0, 1, "accent");
const skip = box("skip", "필요 없는 것", "정답, backward, 갱신", 0, 2, "muted", true);
const ckpt = box("ckpt", "checkpoint", "θ와 설정을 저장", 0, 3, "store");
const notTwo = box("nottwo", "2배 미달", "1.25는 2가 아님", 1, 3, "warn");

export const SL_INFERENCE_SHORT: ShortExplainerSpec = {
  id: "sl-inference",
  tag: "지도학습 · 학습 뒤",
  question: "학습을 멈추면 무엇이 남나?",
  scenes: [
    {
      label: "θ 고정",
      title: "갱신한 θ=1.25를 고정한다",
      subtitle: "학습을 멈춘 상태",
      diagram: { nodes: [big(fixed, true)], edges: [], highlight: ["fixed"] },
      takeaway: "학습으로 얻은 **θ는 더 바뀌지 않는다**",
      narration: "한 번 갱신한 값을 고정한 θ로 둔다. θ=1.25이고, parameter를 고정하고 답을 계산하는 사용을 inference라고 한다.",
      mentions: ["고정한 θ"],
    },
    {
      label: "새 답",
      title: "새 입력 3을 넣으면 3.75가 나온다",
      subtitle: "w=1.25, x=3, b=0",
      diagram: { nodes: [fixed, newIn, out], edges: [{ from: "fixed", to: "out" }, { from: "newin", to: "out" }], pulses: [{ from: "newin", to: "out", kind: "payload" }], highlight: ["out"] },
      takeaway: "답은 **1.25 × 3 = 3.75**다",
      narration: "Deep Learning 5.1.4절 107쪽의 식 (5.13)은 예측을 ŷ=wᵀx+b로 쓴다. 새 입력 3은 입력 한 칸인 이 예에서 w=1.25, x=3, b=0을 넣어 새 답 3.75를 낸다.",
      mentions: ["새 입력", "새 답"],
    },
    {
      label: "빠지는 것",
      title: "정답, backward, 갱신은 필요하지 않다",
      subtitle: "forward만 쓴다",
      diagram: { nodes: [dim(fixed), dim(out), skip], edges: [], highlight: ["skip"] },
      takeaway: "예측만 하므로 **정답이 필요 없다**",
      narration: "이 계산에서 필요 없는 것은 정답, backward, optimizer update다. forward만 쓰기 때문이다.",
      mentions: ["필요 없는 것"],
    },
    {
      label: "이어 학습",
      title: "학습을 이어 하려면 저장할 것이 더 있다",
      subtitle: "checkpoint",
      diagram: { nodes: [dim(fixed), ckpt], edges: [{ from: "fixed", to: "ckpt" }], highlight: ["ckpt"] },
      takeaway: "θ만이 아니라 **설정과 상태**도 보존한다",
      narration: "어떤 두 행을 어떤 순서로 썼는지, θ의 저장값, 손실 정의와 평균 방식, 이동 크기, optimizer의 추가 상태를 보존해야 한다. 저장한 parameter 묶음을 checkpoint라고 부른다.",
      mentions: ["checkpoint"],
    },
    {
      label: "한계",
      title: "한 번 학습했다고 정답 규칙에 닿은 것은 아니다",
      subtitle: "정답 규칙은 2배",
      diagram: { nodes: [dim(out), dim(ckpt), notTwo], edges: [{ from: "out", to: "nottwo", dashed: true }], highlight: ["nottwo"] },
      takeaway: "θ=1.25는 정답 규칙의 **2에 못 미친다**",
      narration: "한 번 학습한 θ=1.25는 2배 미달이다. 정답 규칙인 2배에 도달했다는 뜻이 아니다. 긴 문장을 생성할 때 쌓이는 KV cache처럼 실행 중 변하는 상태도 남을 수 있다.",
      mentions: ["2배 미달"],
    },
  ],
};
