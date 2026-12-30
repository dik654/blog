// 장면 1 conditioning, 장면 2 fid, 장면 3 precision-recall, 장면 4 evaluation-protocol
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/gan-conditional-evaluation. 24장 흐름(flow-gan)의 "학습 역학" 칸에서 갈라진다.
 * 주인공은 조건 c 하나다. 숫자는 모두 글에 있는 값이다.
 */
const ZOOM = { path: ["1권 이론", "GAN", "학습 역학"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cgan",
  tag: "조건과 평가",
  question: "잘 만든 걸까?",
  scenes: branchSteps(
    [
      {
        label: "조건",
        title: "조건 c를 만드는 쪽과 가려내는 쪽에 똑같이 준다",
        subtitle: "00절 · 24장에서 갈라짐",
        add: [
          ["dyn", "학습 역학", "24장의 칸", 0, 0, "muted"],
          ["c", "조건 c", "고양이", 1, 0],
          ["pair", "G와 D", "짝을 검사", 1, 1],
        ],
        link: [["dyn", "c", "dashed"], ["c", "pair"]],
        focus: ["pair"],
        takeaway: "**G와 D**가 같은 조건을 받아야 짝을 검사한다",
        narration: "24장의 학습 역학에서 갈라진 글이다. 조건 c를 만드는 쪽에만 주면 가려내는 쪽은 주문과 맞는지 볼 수 없다. G와 D 양쪽에 연결한다.",
      },
      {
        label: "FID",
        title: "특징의 중심과 퍼짐을 비교해 거리 하나를 낸다",
        subtitle: "01절 · N(0,1)과 N(2,1)",
        add: [["fid", "FID", "평균 차² 4", 0, 1]],
        link: [["pair", "fid"]],
        focus: ["fid"],
        takeaway: "**FID** 4는 퍼짐이 같고 중심만 2 떨어진 값이다",
        narration: "1차원 N(0,1)과 N(2,1)은 공분산이 같고 평균 차의 제곱이 4라 FID가 4다. 암기나 조건 정확도는 이 값만으로 알 수 없다.",
      },
      {
        label: "두 비율",
        title: "품질과 목표를 덮은 범위를 따로 센다",
        subtitle: "02절 · mode 8개 중 2개",
        add: [["pr", "품질과 범위", "8곳 중 2곳", 0, 2]],
        link: [["fid", "pr", "dashed"]],
        focus: ["pr"],
        takeaway: "**품질과 범위**는 반대로 움직일 수 있다",
        narration: "목표 mode 8개 중 2곳에서만 선명한 표본을 만들면 precision은 높고 recall은 낮을 수 있다. 품질과 범위를 따로 적어야 고칠 곳이 보인다.",
      },
      {
        label: "평가 계약",
        title: "입력·특징 추출기·기준·비용을 먼저 고정한다",
        subtitle: "03절 · 비교의 조건",
        add: [["plan", "평가 계약", "다섯 항목", 1, 2, "store"]],
        link: [["pr", "plan"]],
        focus: ["plan"],
        takeaway: "**평가 계약**이 같아야 두 모델의 숫자를 나란히 놓는다",
        narration: "표본 수와 seed, 특징 추출기, 기준 분할, 낼 지표, 지연과 메모리를 평가 계약으로 먼저 정한다. 그래야 실패 원인을 가를 수 있다.",
      },
    ],
    ZOOM,
  ),
};
