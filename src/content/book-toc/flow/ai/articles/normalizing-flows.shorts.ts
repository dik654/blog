// 장면 1 overview, 장면 2 change-of-variables, 장면 3 failure-boundary
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/normalizing-flows. 23장 흐름(flow-gen-basics)의 "생성 모델 지도" 칸에서 갈라진다.
 * 주인공은 기준 값 z 하나다. 숫자는 모두 글에 있는 값이다.
 */
const ZOOM = { path: ["1권 이론", "생성 모델의 출발점", "생성 모델 지도"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-normflow",
  tag: "가역 밀도",
  question: "밀도를 정확히 셀까?",
  scenes: branchSteps(
    [
      {
        label: "옮기기",
        title: "쉬운 분포의 z를 되돌릴 수 있는 함수로 x에 옮긴다",
        subtitle: "1절 · 23장에서 갈라짐",
        add: [
          ["map", "생성 모델 지도", "23장의 칸", 0, 0, "muted"],
          ["z", "기준 z", "쉬운 분포", 1, 0],
          ["f", "가역 함수", "x=2z", 1, 1],
        ],
        link: [["map", "z", "dashed"], ["z", "f"]],
        focus: ["f"],
        takeaway: "**가역 함수** 하나가 표본과 역추론을 잇는다",
        narration: "23장의 생성 모델 지도에서 갈라진 글이다. 밀도와 표본이 쉬운 기준 z를 가역 함수로 x에 옮긴다. x=2z라면 z=x/2로 거꾸로도 갈 수 있다.",
      },
      {
        label: "밀도 보정",
        title: "길이가 두 배로 늘면 밀도는 절반이 된다",
        subtitle: "2절 · 확률 질량 보존",
        add: [["px", "data 밀도", "pZ(x/2)/2", 0, 1]],
        link: [["f", "px"]],
        focus: ["px"],
        takeaway: "**data 밀도**는 늘어난 만큼 나눠 담은 값이다",
        narration: "같은 확률 질량이 두 배 넓은 구간에 퍼지므로 data 밀도는 pZ(x/2)/2다. 이 비율이 Jacobian 보정이다.",
      },
      {
        label: "접히면",
        title: "x=z²처럼 두 z가 한 x로 가면 이 식을 그대로 쓸 수 없다",
        subtitle: "3절 · 가역성의 대가",
        add: [["fold", "접는 함수", "x=z²", 0, 2, "warn"]],
        link: [["px", "fold", "dashed"]],
        focus: ["fold"],
        takeaway: "**접는 함수**는 한 갈래만 세면 질량을 잃는다",
        narration: "접는 함수 x=z²에서는 z와 −z가 같은 x로 간다. 역함수 하나만 골라 보정하면 다른 쪽 확률 질량이 빠진다. 정확한 가능도의 대가가 가역성 제약이다.",
      },
    ],
    ZOOM,
  ),
};
