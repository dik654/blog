// 장면 1 lipschitz, 장면 2 wasserstein-dual, 장면 3 gradient-penalty, 장면 4 spectral-normalization
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/gan-wasserstein-critics. 24장 흐름(flow-gan)의 "학습 역학" 칸에서 갈라진다.
 * 주인공은 판별 점수를 매기는 함수 critic 하나다. 숫자는 모두 글에 있는 값이다.
 */
const ZOOM = { path: ["1권 이론", "GAN", "학습 역학"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-wgan",
  tag: "critic 제약",
  question: "점수는 거리가 될까?",
  scenes: branchSteps(
    [
      {
        label: "경사 제한",
        title: "critic의 점수 차이가 입력 거리를 넘지 못하게 묶는다",
        subtitle: "00절 · 24장에서 갈라짐",
        add: [
          ["dyn", "학습 역학", "24장의 칸", 0, 0, "muted"],
          ["critic", "critic", "점수 함수", 1, 0],
          ["lip", "1-Lipschitz", "0.2 안에서", 1, 1],
        ],
        link: [["dyn", "critic", "dashed"], ["critic", "lip"]],
        focus: ["lip"],
        takeaway: "**1-Lipschitz**는 거리 0.2에 점수 차 0.2까지만 허락한다",
        narration: "24장의 학습 역학에서 갈라진 글이다. critic에는 1-Lipschitz 조건을 건다. 거리 0.2인 두 입력의 점수 차이는 0.2를 넘지 않아야 한다.",
      },
      {
        label: "거리",
        title: "묶은 critic의 가장 큰 평균 점수 차이가 옮기는 거리다",
        subtitle: "01절 · δ₀와 δ₂",
        add: [["gap", "평균 점수 차", "gap 2", 0, 1]],
        link: [["lip", "gap"]],
        focus: ["gap"],
        takeaway: "**평균 점수 차** 2는 질량을 거리 2만큼 옮기는 값이다",
        narration: "실제가 0, 생성이 2에 모였다면 f(x)=−x의 평균 점수 차가 2다. 제약이 없으면 함수를 키워 차이를 끝없이 벌릴 수 있다.",
      },
      {
        label: "입력 벌점",
        title: "실제와 생성 사이 점에서 잰 기울기를 1에 맞춘다",
        subtitle: "02절 · gradient penalty",
        add: [["gp", "기울기 벌점", "1.5면 2.5", 0, 2]],
        link: [["gap", "gp"]],
        focus: ["gp"],
        takeaway: "**기울기 벌점**은 뽑은 점에서만 재는 부드러운 제약이다",
        narration: "기울기 크기가 1.5이고 λ=10이면 기울기 벌점은 10×0.5²=2.5다. 뽑은 점만 재므로 전체 공간의 1-Lipschitz를 증명하지 않는다.",
      },
      {
        label: "가중치",
        title: "가중치를 최대 특잇값으로 나눠 층의 확대율을 1로 만든다",
        subtitle: "03절 · spectral normalization",
        add: [["sn", "가중치 나누기", "diag(1,1/3)", 1, 2, "store"]],
        link: [["gp", "sn", "dashed"]],
        focus: ["sn"],
        takeaway: "**가중치 나누기**는 층 하나의 확대율을 묶는다",
        narration: "diag(3,1)의 가중치 나누기는 최대 특잇값 3으로 하며 결과는 diag(1,1/3)이다. 이것만으로 전체 신경망의 상한이나 생성 품질이 보장되지는 않는다.",
      },
    ],
    ZOOM,
  ),
};
