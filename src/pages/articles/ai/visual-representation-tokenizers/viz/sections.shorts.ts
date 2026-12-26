import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** 본문 대응: #world-state — 같은 장면에서 action만 바꾼 쌍과 조명만 바꾼 쌍으로 표현을 검사한다. */
export const VIS_REP_STATE: ShortExplainerSpec = {
  id: "visrep-state",
  tag: "state 검사",
  question: "행동을 알아보나?",
  scenes: branchSteps([
    {
      label: "예측",
      title: "월드모델은 state와 action에서 다음 state를 낸다",
      subtitle: "한 장 생성과 다른 요구",
      add: [
        ["now", "지금 state", "같은 장면", 0, 0],
        ["pred", "예측기", "다음을 예측", 1, 1],
      ],
      link: [["now", "pred"]],
      focus: ["pred"],
      takeaway: "**예측기**는 action에 따른 변화를 내야 한다",
      narration: "예측기는 지금 state와 action을 받아 다음 state를 내놓는다. 그래서 reconstruction FID만으로는 표현을 고를 수 없다.",
    },
    {
      label: "행동 교체",
      title: "action만 바꾸면 예측이 달라져야 한다",
      subtitle: "push-left와 push-right",
      add: [["act", "action 교체", "left·right", 0, 1]],
      link: [["act", "pred"]],
      focus: ["act"],
      takeaway: "**action 교체**에는 다른 next state가 나와야 한다",
      narration: "같은 장면에서 action 교체만 하고 rollout 두 개를 만든다. 두 next state가 같다면 표현이 행동에 둔감한 것이다.",
    },
    {
      label: "조명 교체",
      title: "조명만 바꾸면 예측이 흔들리지 않아야 한다",
      subtitle: "무관한 차이 무시",
      add: [["light", "조명 교체", "행동은 같음", 1, 0]],
      link: [["light", "pred"]],
      focus: ["light"],
      takeaway: "**조명 교체**에는 안정적이어야 한다",
      narration: "물체와 action은 두고 조명 교체만 한 쌍에서는 예측이 쓸데없이 흔들리지 않아야 한다. 마지막에는 policy의 성공률과 closed-loop error까지 잇는다.",
    },
  ]),
};
