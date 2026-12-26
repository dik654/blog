import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { big, box, dim } from "./shortKit.ts";

/**
 * 본문 대응: #overview — 입력 1·2, 정답 2·4, 곱하는 수 θ=1에서 시작해 θ′=1.25가 되는 한 바퀴.
 * 숫자: 답 1·2, 평균 ½제곱오차 1.25, 평균 변화율 −2.5, 이동 크기 0.1, θ′ = 1−0.1×(−2.5) = 1.25.
 */
const input = box("input", "입력", "1, 2", 0, 0);
const target = box("target", "정답", "2, 4", 1, 0);
const theta = box("theta", "곱하는 수", "θ = 1", 0, 1);
const answer = box("answer", "현재 답", "1, 2", 1, 1, "accent");
const loss = box("loss", "틀린 정도", "평균 1.25", 1, 2, "accent");
const slope = box("slope", "변화 방향", "−2.5", 0, 2, "accent");
const next = box("next", "새 곱하는 수", "θ′ = 1.25", 0, 3, "store");
const step = box("step", "이동 크기", "0.1", 1, 3);

export const SL_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "sl-overview",
  tag: "지도학습 · 한 바퀴",
  question: "곱하는 수 1은 어떻게 1.25가 되나?",
  scenes: [
    {
      label: "두 문제",
      title: "입력 두 개와 정답 두 개를 받는다",
      subtitle: "(1, 2), (2, 4)",
      diagram: { nodes: [big({ ...input, tone: "accent" }), big({ ...target, tone: "accent" })], edges: [], highlight: ["input", "target"] },
      takeaway: "문제는 **입력 1, 2**이고 정답은 **2, 4**다",
      narration: "입력 1에는 2를, 입력 2에는 4를 답해야 한다. 이 입력과 정답은 계산을 확인하려고 둔 가정이다.",
      mentions: ["입력", "정답"],
    },
    {
      label: "현재 답",
      title: "곱하는 수 1로 답하면 1과 2가 나온다",
      subtitle: "답 = 입력 × θ",
      diagram: {
        nodes: [dim(input), dim(target), theta, answer],
        edges: [{ from: "input", to: "answer" }, { from: "theta", to: "answer" }],
        pulses: [{ from: "theta", to: "answer", kind: "payload" }],
        highlight: ["answer"],
      },
      takeaway: "정답 2, 4보다 두 답 모두 **작다**",
      narration: "처음 곱하는 수를 1로 두면 입력 1, 2에서 현재 답 1, 2가 나온다. 정답 2, 4보다 모두 작다.",
      mentions: ["곱하는 수", "현재 답"],
    },
    {
      label: "틀린 정도",
      title: "차이를 제곱해 절반으로 줄이고 평균한다",
      subtitle: "(0.5 + 2) ÷ 2",
      diagram: {
        nodes: [dim(input), target, dim(theta), dim(answer), loss],
        edges: [{ from: "answer", to: "loss" }],
        highlight: ["loss"],
      },
      takeaway: "두 문제의 점수 0.5와 2를 평균해 **1.25**를 얻는다",
      narration: "답과 정답의 차이를 제곱해 절반으로 줄이면 0.5와 2가 되고, 이 둘을 평균한 틀린 정도가 1.25다.",
      mentions: ["틀린 정도"],
    },
    {
      label: "변화 방향",
      title: "곱하는 수를 움직일 방향을 구한다",
      subtitle: "(−1 + −4) ÷ 2",
      diagram: {
        nodes: [dim(theta), dim(answer), dim(loss), slope],
        edges: [{ from: "loss", to: "slope" }],
        highlight: ["slope"],
      },
      takeaway: "변화 방향 **−2.5**는 θ를 키우라는 뜻이다",
      narration: "두 문제의 기여 −1과 −4를 평균하면 변화 방향이 −2.5다. 음수이므로 θ를 키우면 틀린 정도가 줄어든다.",
      mentions: ["변화 방향"],
    },
    {
      label: "새 곱하는 수",
      title: "이동 크기 0.1만큼 반대로 움직인다",
      subtitle: "θ′ = 1 − 0.1 × (−2.5)",
      diagram: {
        nodes: [dim(theta), dim(loss), slope, step, next],
        edges: [{ from: "slope", to: "next" }, { from: "step", to: "next" }],
        pulses: [{ from: "slope", to: "next", kind: "payload" }],
        highlight: ["next"],
      },
      takeaway: "곱하는 수가 **1에서 1.25**로 한 번 바뀐다",
      narration: "이동 크기 0.1에 변화 방향 −2.5를 곱해 빼면 새 곱하는 수는 1.25다. 이 값은 틀린 정도 1.25와 우연히 같을 뿐이다.",
      mentions: ["이동 크기", "새 곱하는 수"],
    },
  ],
};
