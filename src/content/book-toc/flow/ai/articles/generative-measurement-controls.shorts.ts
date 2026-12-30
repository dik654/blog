// 장면 1 overview, 장면 2 identity-metric, 장면 3 style-coverage, 장면 4 roundtrip-floor, 장면 5 instrument-controls, 장면 6 measurement-gate
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/generative-measurement-controls. 26장 흐름(flow-img-adapt)의 "붙일 자리" 칸(C1·R0, 평가 항목을 정하는 자리)에서 갈라진다.
 * 주인공은 편집 방법 A·B의 점수 차이 하나다. 숫자는 글의 설명용 가정값이다.
 */
const ZOOM = { path: ["1권 이론", "고쳐 쓰기", "붙일 자리"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-gen-meter",
  tag: "26장 곁가지",
  question: "점수 차를 믿어도 될까?",
  scenes: branchSteps(
    [
      {
        label: "갈림",
        title: "붙일 자리 칸에서 갈라져 평가를 검사한다",
        subtitle: "1절 · 26장의 곁가지",
        add: [
          ["site", "붙일 자리", "평가 항목", 0, 0, "muted"],
          ["gap", "점수 차이", "0.71·0.66", 1, 1],
        ],
        link: [["site", "gap"]],
        focus: ["gap"],
        takeaway: "**점수 차이** 0.05가 진짜인지 먼저 묻는다",
        narration: "26장의 붙일 자리 칸에서 어댑터를 붙일 범위와 평가 항목을 정했다. 여기서는 두 방법의 점수 차이가 측정 오차보다 큰지 확인한다. 0.71과 0.66은 설명용 가정이다.",
      },
      {
        label: "얼굴",
        title: "같은 사진과 남남 쌍으로 심판을 검사한다",
        subtitle: "2절 · 임계값은 α에서",
        add: [["face", "얼굴 심판", "검출→코사인", 0, 1]],
        link: [["gap", "face"]],
        focus: ["face"],
        takeaway: "**얼굴 심판**의 임계값은 남남 분포에서 나온다",
        narration: "얼굴을 잘못 검출해도 점수가 낮을 수 있다. 같은 사진 두 장으로 먼저 확인한다. 오탐률을 α로 정했다면 서로 다른 사람 쌍의 점수에서 상위 α에 해당하는 경계를 찾는다.",
      },
      {
        label: "적용 범위",
        title: "그림체마다 분포가 갈라지는지 AUC로 본다",
        subtitle: "3절 · 0.5면 범위 밖",
        add: [["auc", "스타일 AUC", "따로 재기", 0, 2]],
        link: [["face", "auc"]],
        focus: ["auc"],
        takeaway: "**스타일 AUC**가 0.5 근처면 심판을 쓰지 않는다",
        narration: "사진으로 학습한 심판은 그림체마다 스타일 AUC를 따로 재고, 임계값도 그 안에서 구한다.",
      },
      {
        label: "바닥",
        title: "편집 없는 왕복이 픽셀 변화의 바닥이다",
        subtitle: "4절 · D − D₀",
        add: [["floor", "왕복 바닥", "D₀ 빼기", 1, 2, "warn"]],
        link: [["auc", "floor", "dashed"]],
        focus: ["floor"],
        takeaway: "**왕복 바닥**을 뺀 값으로 비교하면 순서가 바뀔 수 있다",
        narration: "마스크 밖 변화량 3.0과 1.0에서 각 모델의 무편집 왕복 값 2.9와 0.5를 빼면 0.1과 0.5가 된다. 설명용 예시다.",
      },
      {
        label: "대조군",
        title: "계측기마다 답을 아는 입력을 함께 돌린다",
        subtitle: "5절 · 값 옆에 적기",
        add: [["ctrl", "답 아는 입력", "매번 함께", 1, 3]],
        link: [["floor", "ctrl"]],
        focus: ["ctrl"],
        takeaway: "**답 아는 입력**이 없는 숫자는 해석하지 않는다",
        narration: "같은 사진과 서로 다른 사람 쌍으로 얼굴 점수를 점검한다. 그림체별 쌍도 따로 비교하고, 마스크 밖 변화는 편집 없이 압축하고 복원한 결과와 견준다.",
      },
      {
        label: "판정",
        title: "네 가지에 답한 숫자만 비교에 쓴다",
        subtitle: "6절 · 구분되지 않음",
        add: [["gate", "네 질문", "답해야 비교", 0, 3, "store"]],
        link: [["ctrl", "gate"]],
        focus: ["gate"],
        takeaway: "**네 질문** 중 하나라도 비면 계측 미검증이다",
        narration: "네 질문에 답하지 못하면 계측 미검증으로 표시하고, 흔들림 안의 차이는 구분되지 않음이라고 적는다.",
      },
    ],
    ZOOM,
  ),
};
