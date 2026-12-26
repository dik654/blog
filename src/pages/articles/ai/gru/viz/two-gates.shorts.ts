import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** #overview 절 머리: reset은 후보 쪽, update는 최종 상태 쪽에 작용한다. */
export const GRU_GATES: ShortExplainerSpec = {
  id: "gru-gates",
  tag: "1절 두 게이트",
  question: "게이트는 어디 쓰나?",
  scenes: branchSteps([
    {
      label: "거르기",
      title: "reset이 후보가 볼 과거를 거른다",
      subtitle: "(2, −1)에 (0, 0.5)",
      add: [["prev", "이전 상태", "(2, −1)", 0, 0], ["reset", "reset", "(0, 0.5)", 0, 1]],
      link: [["prev", "reset"]],
      focus: ["reset"],
      takeaway: "**reset**은 최종 상태를 직접 지우지 않는다",
      narration: "이전 상태 (2, −1)에 reset (0, 0.5)를 곱하면 후보가 볼 과거는 (0, −0.5)다.",
    },
    {
      label: "후보",
      title: "거른 과거와 지금 입력으로 후보를 만든다",
      subtitle: "아직 최종 상태가 아니다",
      add: [["cand", "후보 상태", "새 내용", 1, 1]],
      link: [["reset", "cand"]],
      focus: ["cand"],
      takeaway: "**후보 상태**는 새로 쓸 내용의 초안이다",
      narration: "걸러진 과거와 지금 입력을 합쳐 후보 상태를 만든다.",
    },
    {
      label: "섞기",
      title: "update가 이전 상태와 후보의 비율을 정한다",
      subtitle: "0이면 유지, 1이면 교체",
      add: [["mix", "update 섞기", "두 값의 보간", 1, 2, "store"]],
      link: [["cand", "mix"]],
      focus: ["mix"],
      takeaway: "**update 섞기**의 결과가 다음 상태다",
      narration: "update 섞기는 이전 상태와 후보 상태를 좌표마다 보간한다. 이 글의 표기에서 0이면 유지하고 1이면 후보로 바꾼다.",
    },
  ]),
};
