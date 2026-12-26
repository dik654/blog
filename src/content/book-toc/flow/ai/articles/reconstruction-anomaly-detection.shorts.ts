// 장면 1 overview, 장면 2 threshold, 장면 3 failure, 장면 4 release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/reconstruction-anomaly-detection. 21장 흐름(flow-autoencoders)의 "오토인코더" 칸(C1·R0)에서 갈라진다.
 * 주인공은 장 흐름과 같은 "숫자 묶음"이고 여기서는 센서 12개다. 숫자는 모두 글의 가정 값이다.
 */
const ZOOM = { path: ["1권 이론", "오토인코더", "복원 점수"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-recon-alarm",
  tag: "복원 이상 탐지",
  question: "복원 오차가 곧 이상일까?",
  scenes: branchSteps(
    [
      {
        label: "점수",
        title: "오토인코더 칸에서 갈라져 복원 오차를 점수로 쓴다",
        subtitle: "1절 · 21장의 곁가지",
        add: [
          ["req", "숫자 묶음", "센서 12개", 0, 0],
          ["ae", "오토인코더", "21장의 칸", 1, 0, "muted"],
          ["score", "복원 점수", "차이의 평균", 1, 1],
        ],
        link: [["ae", "score", "dashed"]],
        focus: ["score"],
        takeaway: "**복원 점수**는 얼마나 못 되살렸는지만 말한다",
        narration: "21장의 오토인코더 칸에서 갈라진 곁가지다. 고정한 모델이 숫자 묶음을 되살리면 자리별 차이를 모아 복원 점수 하나를 만든다. 이상인지는 아직 정하지 않았다.",
      },
      {
        label: "판정값",
        title: "점수를 검증해서 고른 값과 비교해 경보로 바꾼다",
        subtitle: "2절 · 0.135 대 0.1",
        add: [["tau", "판정값", "0.135>0.1", 0, 1, "store"]],
        link: [["score", "tau"]],
        focus: ["tau"],
        takeaway: "**판정값**은 training loss에서 나오지 않는다",
        narration: "가정한 센서 12개의 복원 점수 0.135가 판정값 0.1보다 크면 경보 후보다. 판정값은 검증 자료와 경보 비용으로 고른다.",
      },
      {
        label: "겹침",
        title: "점수가 겹치면 잘못된 경보와 놓침을 맞바꾼다",
        subtitle: "3절 · 정상과 이상의 분포",
        add: [["overlap", "점수 겹침", "경보와 놓침", 0, 2, "warn"]],
        link: [["tau", "overlap"]],
        focus: ["overlap"],
        takeaway: "**점수 겹침**은 판정값만으로 없앨 수 없다",
        narration: "점수 겹침이 있으면 판정값을 낮출 때 잘못된 경보가, 높일 때 놓친 이상이 늘어난다. decoder가 너무 강하거나 정상 자료가 빠져도 복원 점수의 순서가 무너진다.",
      },
      {
        label: "배포",
        title: "판정값을 버전으로 두고 모델 없이 되돌린다",
        subtitle: "4절 · v7에서 v6으로",
        add: [["ver", "판정 버전", "v7과 v6", 1, 2]],
        link: [["overlap", "ver"]],
        focus: ["ver"],
        takeaway: "**판정 버전**만 따로 되돌릴 수 있어야 한다",
        narration: "판정값이 바뀌면 새 판정 버전이다. 경보만 기록하는 그림자 배포부터 시작하고, 한계를 넘으면 v7에서 v6으로 되돌린다. 모델은 다시 배포하지 않는다.",
      },
    ],
    ZOOM,
  ),
};
