// 장면 1 overview, 장면 2 optimal-ratio, 장면 3 training-boundary
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/adversarial-density-ratios. 23장 흐름(flow-gen-basics)의 "생성 모델 지도" 칸에서 갈라진다.
 * 주인공은 같은 위치 x 하나다. 숫자는 모두 글에 있는 값이다.
 */
const ZOOM = { path: ["1권 이론", "생성 모델의 출발점", "생성 모델 지도"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-ratio",
  tag: "비교 신호",
  question: "밀도 없이 비교할까?",
  scenes: branchSteps(
    [
      {
        label: "두 출처",
        title: "같은 위치 x에 진짜와 생성 표본이 얼마나 모이는지 본다",
        subtitle: "1절 · 23장에서 갈라짐",
        add: [
          ["map", "생성 모델 지도", "23장의 칸", 0, 0, "muted"],
          ["x", "위치 x", "두 출처", 1, 0],
          ["d", "판별기 D", "출처 맞히기", 1, 1],
        ],
        link: [["map", "x", "dashed"], ["x", "d"]],
        focus: ["d"],
        takeaway: "**판별기 D**는 x가 진짜 쪽에서 왔을 확률을 낸다",
        narration: "23장의 생성 모델 지도에서 갈라진 글이다. 생성기의 정규화된 밀도를 계산하지 않고, 판별기 D가 같은 위치 x에서 두 출처를 비교한다.",
      },
      {
        label: "비율",
        title: "진짜와 생성 밀도가 3:1이면 이상적인 판별값은 .75다",
        subtitle: "2절 · 합으로 나누기",
        add: [["opt", "이상 판별값", "3:1이면 .75", 0, 1]],
        link: [["d", "opt"]],
        focus: ["opt"],
        takeaway: "**이상 판별값**은 두 밀도의 합에서 진짜가 차지하는 몫이다",
        narration: "두 출처를 같은 비중으로 뽑고 생성기를 고정한 채 D가 어떤 함수든 될 수 있다면 이상 판별값은 3/(3+1)=.75다. 두 밀도가 같으면 .5다.",
      },
      {
        label: "실제 학습",
        title: "번갈아 배우는 유한한 신경망에는 이 최적값이 보장되지 않는다",
        subtitle: "3절 · 이론과 실제",
        add: [["alt", "교대 학습", "수렴 미보장", 0, 2, "warn"]],
        link: [["opt", "alt", "dashed"]],
        focus: ["alt"],
        takeaway: "**교대 학습**은 수렴하지 않거나 mode가 무너질 수 있다",
        narration: "유한한 신경망과 mini-batch, 두 optimizer가 움직이는 교대 학습에서는 수렴 실패와 mode collapse가 생길 수 있다. 학습이 덜 된 판별기의 .5는 두 분포가 같다는 증거가 아니다.",
      },
    ],
    ZOOM,
  ),
};
