// 장면 1 overview, 장면 2 token-budget, 장면 3 denoise-window, 장면 4 roi-crop, 장면 5 upscale-known-answer, 장면 6 resolution-gate
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/roi-resolution-identity-budget. 26장 흐름(flow-img-adapt)의 "IC-LoRA" 칸(C0·R1, 조건 넣기)에서 갈라진다.
 * 주인공은 프레임 속 96픽셀 얼굴 하나다. 숫자는 모두 글의 설명용 가정값이다.
 */
const ZOOM = { path: ["1권 이론", "고쳐 쓰기", "IC-LoRA"], origin: { x: 222, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-roi",
  tag: "26장 곁가지",
  question: "작은 얼굴은 왜 바뀔까?",
  scenes: branchSteps(
    [
      {
        label: "갈림",
        title: "조건 넣기 칸에서 갈라져 얼굴 크기를 본다",
        subtitle: "1절 · 26장의 곁가지",
        add: [
          ["site", "IC-LoRA", "조건 넣기", 0, 0, "muted"],
          ["face", "작은 얼굴", "96픽셀", 1, 1],
        ],
        link: [["site", "face"]],
        focus: ["face"],
        takeaway: "**작은 얼굴**은 같은 편집에서 더 쉽게 바뀐다",
        narration: "26장의 조건 넣기(IC-LoRA) 칸에서 갈라진 곁가지다. 모델과 프롬프트가 같아도 작은 얼굴은 다른 사람이 되기 쉽다. 96픽셀은 설명용 가정이다.",
      },
      {
        label: "토큰",
        title: "얼굴이 받는 토큰 수가 실제 예산이다",
        subtitle: "2절 · 36개와 400개",
        add: [["tok", "토큰 수", "36→400", 0, 1]],
        link: [["face", "tok"]],
        focus: ["tok"],
        takeaway: "**토큰 수**는 면적이라 제곱으로 는다",
        narration: "정사각형 영역을 가로세로 8배씩 줄이고 2×2 패치로 묶는다고 가정한다. 한 변이 96픽셀이면 토큰이 6×6=36개, 320픽셀이면 20×20=400개다.",
      },
      {
        label: "노이즈",
        title: "쓸 수 있는 노이즈 구간은 재서 정한다",
        subtitle: "3절 · 0.25와 0.40",
        add: [["noise", "노이즈 비율", "구간 재기", 0, 2]],
        link: [["tok", "noise"]],
        focus: ["noise"],
        takeaway: "**노이즈 비율**의 구간은 모델마다 다르다",
        narration: "노이즈 비율은 다시 그리는 스텝 수를 정하지만, 정체성이 얼마나 남는지는 측정으로만 안다.",
      },
      {
        label: "크롭",
        title: "모델 예산을 넘지 않게 잘라 키운다",
        subtitle: "4절 · 100만 픽셀 가정",
        add: [["crop", "잘라 키우기", "예산 안", 1, 2]],
        link: [["noise", "crop"]],
        focus: ["crop"],
        takeaway: "**잘라 키우기**가 예산을 넘으면 도로 줄어든다",
        narration: "대상 주변을 잘라 키운다. 모델의 픽셀 예산을 넘으면 주변 여백을 줄여 다시 자른다.",
      },
      {
        label: "확대",
        title: "정답을 아는 확대로 방법을 고른다",
        subtitle: "5절 · 왜곡과 지각",
        add: [["up", "확대 방법", "두 축 평가", 1, 3]],
        link: [["crop", "up"]],
        focus: ["up"],
        takeaway: "**확대 방법**은 왜곡과 지각을 따로 잰다",
        narration: "확대 방법은 원본을 줄였다 복원해 왜곡, 세부, 정체성을 따로 기록한다.",
      },
      {
        label: "점검",
        title: "편집 전에 대상이 몇 픽셀인지 본다",
        subtitle: "6절 · 네 가지 확인",
        add: [["gate", "편집 전 점검", "네 가지", 0, 3, "store"]],
        link: [["up", "gate"]],
        focus: ["gate"],
        takeaway: "**편집 전 점검**은 모델을 바꾸지 않고 한다",
        narration: "편집 전 점검은 토큰, 노이즈 구간, 픽셀 예산, 마스크 크기를 차례로 본다.",
      },
    ],
    ZOOM,
  ),
};
