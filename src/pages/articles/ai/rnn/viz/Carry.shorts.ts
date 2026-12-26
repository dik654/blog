import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { learningDiagrams } from "../../../../../content/book-toc/flow/ai/learning-diagrams.ts";

const { compare } = learningDiagrams({ path: ["20장", "상태 갱신"] });
const before = ["이전 상태", "약 0.462"] as const;
const reset = ["초기화", "이전 상태 0"] as const;
const both = ["같은 입력", "0 × 0.5 = 0"] as const;
export const CARRY: ShortExplainerSpec = {
  id: "rnn-carry", tag: "두 번째 입력",
  question: "처음부터 0을 읽을 때와 1 다음에 0을 읽을 때 무엇이 달라질까?",
  scenes: [
    {
      label: "준비", title: "앞의 값을 남긴 경우와 지운 경우를 나란히 놓는다", subtitle: "첫 입력 1을 읽은 직후",
      diagram: compare([before, ["유지", "약 0.462"]], [reset, ["처음과 같음", "0"]]),
      takeaway: "**이전 상태**를 유지하거나 0으로 되돌려 보자",
      narration: "첫 입력이 1이라면 이전 상태는 약 0.462다. 위에서는 이 값을 유지한다. 아래에서는 초기화로 상태를 다시 0으로 만든다.",
      mentions: ["이전 상태", "유지", "초기화"],
    },
    {
      label: "곱셈", title: "새 입력이 0이라 앞의 값에 0.8을 곱한 항만 남는다", subtitle: "두 계산 모두 편향은 0",
      diagram: compare([both, ["입력의 몫", "두 경우 모두 0"]], [before, ["상태의 몫", "약 0.370"]], [reset, ["상태의 몫", "0"]]),
      takeaway: "**입력의 몫**이 같아도 **상태의 몫**은 다르다",
      narration: "같은 입력 0에 0.5를 곱하면 입력의 몫은 0이다. 이전 상태가 약 0.462라면 상태의 몫은 약 0.370이고, 초기화를 거치면 0이다.",
      mentions: ["같은 입력", "이전 상태", "초기화", "상태의 몫"],
    },
    {
      label: "비교", title: "같은 함수에 넣어도 새 상태가 달라진다", subtitle: "표시는 소수 셋째 자리까지",
      diagram: compare([["유지", "tanh(약 0.370)"], ["새 상태", "약 0.354"]], [["초기화", "tanh(0)"], ["새 상태", "0"]]),
      takeaway: "앞의 값을 **유지**한 쪽에만 약 0.354가 남는다",
      narration: "이전 값을 유지하면 합은 약 0.370이고 tanh를 거친 새 상태는 약 0.354다. 초기화한 쪽은 tanh에 0을 넣어서 0을 얻는다.",
      mentions: ["유지", "새 상태", "초기화", "tanh"],
    },
  ],
};
