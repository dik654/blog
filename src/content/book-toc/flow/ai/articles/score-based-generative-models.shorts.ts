// 장면 1 overview, 장면 2 gaussian-score, 장면 3 noise-score
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/score-based-generative-models. 23장 흐름(flow-gen-basics)의 "생성 모델 지도" 칸에서 갈라진다.
 * 주인공은 점 x 하나와 그 점의 화살표다. 숫자는 모두 글에 있는 값이다.
 */
const ZOOM = { path: ["1권 이론", "생성 모델의 출발점", "생성 모델 지도"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-score",
  tag: "점수 방향",
  question: "어느 쪽이 더 높나?",
  scenes: branchSteps(
    [
      {
        label: "화살표",
        title: "밀도 값 대신 log 밀도가 커지는 방향을 점마다 둔다",
        subtitle: "1절 · 23장에서 갈라짐",
        add: [
          ["map", "생성 모델 지도", "23장의 칸", 0, 0, "muted"],
          ["x", "점 x", "지금 위치", 1, 0],
          ["score", "score", "커지는 방향", 1, 1],
        ],
        link: [["map", "x", "dashed"], ["x", "score"]],
        focus: ["score"],
        takeaway: "**score**는 정규화 상수 없이 방향을 알려 준다",
        narration: "23장의 생성 모델 지도에서 갈라진 글이다. score는 점 x에서 log 밀도가 가장 빠르게 커지는 방향이며, 정규화 상수는 미분하면 사라진다.",
      },
      {
        label: "정규분포",
        title: "표준 정규분포에서 x=2의 score는 −2다",
        subtitle: "2절 · s(x)=−x",
        add: [["gauss", "x=2에서", "score −2", 0, 1]],
        link: [["score", "gauss"]],
        focus: ["gauss"],
        takeaway: "**x=2에서** 화살표는 중심 0 쪽을 가리킨다",
        narration: "log 밀도의 −x²/2를 미분하면 −x가 남는다. 그래서 x=2에서 −2, x=−1에서 +1이고 둘 다 밀도가 높은 0을 향한다.",
      },
      {
        label: "잡음 예측",
        title: "예측한 잡음을 뒤집고 잡음 크기로 나누면 score가 된다",
        subtitle: "3절 · diffusion 연결",
        add: [["eps", "잡음 예측 .8", "σ=.5", 0, 2], ["out", "복원 방향", "−1.6", 1, 2, "store"]],
        link: [["gauss", "eps", "dashed"], ["eps", "out"]],
        focus: ["out"],
        takeaway: "**복원 방향**은 −.8/.5=−1.6이다",
        narration: "잡음 표준편차가 .5이고 잡음 예측 .8이라면 복원 방향 score는 −1.6이다. 부호는 되돌아가는 방향, 나눗셈은 잡음 크기에 맞춘 눈금이다.",
      },
    ],
    ZOOM,
  ),
};
