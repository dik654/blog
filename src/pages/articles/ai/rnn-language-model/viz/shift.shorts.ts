import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** #overview 절 머리: 같은 문장을 입력 줄과 정답 줄로 한 칸 밀기. */
export const RLM_SHIFT: ShortExplainerSpec = {
  id: "rlm-shift",
  tag: "1절 짝 만들기",
  question: "정답은 어디서 오나?",
  scenes: branchSteps([
    {
      label: "첫 짝",
      title: "BOS를 읽고 '나'를 맞힌다",
      subtitle: "정답은 한 칸 뒤 token",
      add: [["sent", "문장 하나", "token 넷", 0, 0], ["in1", "BOS", "입력", 0, 1], ["out1", "나", "정답", 1, 1, "store"]],
      link: [["sent", "in1"], ["in1", "out1"]],
      focus: ["out1"],
      takeaway: "입력 **BOS**의 정답은 그 뒤의 **나**다",
      narration: "토큰 넷으로 된 문장에서 BOS를 읽고 다음 토큰 ‘나’를 맞힌다.",
    },
    {
      label: "둘째 짝",
      title: "'나'까지 읽고 '간다'를 맞힌다",
      subtitle: "앞의 정답이 다음 입력",
      add: [["in2", "나", "입력", 0, 2], ["out2", "간다", "정답", 1, 2, "store"]],
      link: [["in2", "out2"]],
      focus: ["in2", "out2"],
      takeaway: "**나**는 이제 입력이 되고 **간다**가 정답이다",
      narration: "앞 단계의 정답 ‘나’가 다음 입력이 되고, 이번에는 ‘간다’가 정답이다.",
    },
    {
      label: "셋째 짝",
      title: "'간다'까지 읽고 EOS를 맞힌다",
      subtitle: "문장 하나에 짝 셋",
      add: [["in3", "간다", "입력", 0, 3], ["out3", "EOS", "정답", 1, 3, "store"]],
      link: [["in3", "out3"]],
      focus: ["in3", "out3"],
      takeaway: "**간다** 다음의 **EOS**까지 짝 셋이 생긴다",
      narration: "‘간다’를 읽고 끝 표시 EOS를 맞히면 한 문장에서 학습에 쓸 짝 세 개가 나온다.",
    },
  ]),
};
