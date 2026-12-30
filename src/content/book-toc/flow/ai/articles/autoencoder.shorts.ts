// 장면 1 overview, 장면 2 bottleneck, 장면 3 reconstruction, 장면 4 evaluation
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/autoencoder(1권 6부 21장 21.1절). 장 층(chapter:autoencoders)의 "오토인코더" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절: 1 overview, 2 bottleneck, 3 reconstruction, 4 evaluation (공통 끝 절 제외, 순서 그대로).
 * 무대 틀: 주인공 "숫자 묶음"(속이 빈 분홍 원)은 위 층과 같은 자리(C0·R0)이고 글의 값은 [1.0, 0.0, 0.8, 0.2]이다. 칸마다 역할 문구만 바뀐다.
 * 숫자는 모두 글에 있는 값이다: 두 자리 중간값 [0.9, 0.1]과 복원 [0.9, 0.1, 0.9, 0.1](overview),
 * 128개 좌표에서 16개(비율 1/8)와 W_d=W_eᵀ(bottleneck), 제곱 오차 네 개가 모두 0.01·MSE 0.01(reconstruction),
 * 훈련 복원·따로 둔 복원·표현 평가를 다른 줄에 적기(evaluation).
 * 질문 하나: 정답 표시 없이 입력을 줄였다 되살리면 무엇을 배울까?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "오토인코더"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const BUNDLE = (role: string): ShortNode => N("req", "숫자 묶음", role, C[0], R[0], "accent");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-ae-article",
  tag: "오토인코더 한 판",
  question: "정답 표시 없이 입력을 줄였다 되살리면 무엇을 배울까?",
  scenes: [
    {
      label: "복원 경로",
      title: "네 숫자를 두 숫자로 줄였다가 네 숫자로 되살린다",
      subtitle: "1절 · 입력 자체가 비교 대상",
      diagram: {
        nodes: [BUNDLE("[1.0, 0.0, 0.8, 0.2]"), N("enc", "인코더", "4개를 2개로", C[1], R[0]), N("lat", "두 자리 값", "[0.9, 0.1]", C[1], R[1], "accent"), N("dec", "디코더", "2개를 4개로", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "enc" }, { from: "enc", to: "lat" }, { from: "lat", to: "dec" }],
        pulses: [{ from: "enc", to: "lat", kind: "request" }],
        zoom: ZOOM,
        highlight: ["lat", "dec"],
      },
      takeaway: "정답 표시 없이 **두 자리 값**만 보고 **디코더**가 네 자리를 되살린다",
      narration: "숫자 묶음 [1.0, 0.0, 0.8, 0.2]을 원본으로 둔다. 인코더가 첫째와 셋째, 둘째와 넷째를 각각 평균해 두 자리 값 [0.9, 0.1]을 만든다고 하자. 디코더는 이 둘만 보고 [0.9, 0.1, 0.9, 0.1]을 만든다. 이 평균 계산은 설명용 가정이다. 실제로는 두 계산의 매개변수를 데이터에서 학습한다.",
      mentions: ["숫자 묶음", "인코더", "두 자리 값", "디코더"],
    },
    {
      label: "좁은 통로",
      title: "통로를 지나는 좌표 수와 학습할 가중치 수를 구별한다",
      subtitle: "2절 · 128개 좌표에서 16개만",
      diagram: {
        nodes: [BUNDLE("128개 좌표"), N("gate", "좁은 통로", "16개만 넘김", C[1], R[0], "accent"), N("ratio", "좌표 비율", "16/128=1/8", C[1], R[1]), N("weight", "다른 예", "784개를 32개로", C[0], R[2]), N("tie", "묶은 가중치", "W_d=W_eᵀ", C[1], R[2], "store")],
        edges: [{ from: "req", to: "gate" }, { from: "gate", to: "ratio" }, { from: "weight", to: "tie" }],
        pulses: [{ from: "req", to: "gate", kind: "request" }],
        zoom: ZOOM,
        highlight: ["gate", "ratio", "tie"],
      },
      takeaway: "**좁은 통로**로 좌표 16개를 보낸다는 말만으로 **16비트 압축**인지 알 수는 없다",
      narration: "숫자 묶음을 128개 좌표에서 16개로 줄인다면 좁은 통로의 좌표 비율은 1/8이다. 실수 하나를 몇 비트로 표현할지는 정하지 않았으므로 16비트 압축이라는 뜻은 아니다. 다른 예에서 입력 784개와 중간 좌표 32개를 잇는 두 가중치 행렬을 서로 전치한 형태로 둔다. 이렇게 묶은 가중치는 학습할 원소 수가 50,176개에서 25,088개로 줄어든다.",
      mentions: ["숫자 묶음", "좁은 통로", "좌표 비율", "묶은 가중치"],
      textOnly: ["16비트 압축"],
    },
    {
      label: "복원 오차",
      title: "원본과 복원의 네 자리 차이를 점수 하나로 만든다",
      subtitle: "3절 · 제곱 오차 네 개의 평균",
      diagram: {
        nodes: [BUNDLE("[1.0, 0.0, 0.8, 0.2]"), N("back", "복원", "[0.9, 0.1, 0.9, 0.1]", C[1], R[0]), N("sq", "제곱 오차", "네 개 모두 0.01", C[1], R[1], "accent"), N("mse", "MSE", "평균 0.01", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "back" }, { from: "back", to: "sq" }, { from: "sq", to: "mse" }],
        pulses: [{ from: "sq", to: "mse", kind: "request" }],
        zoom: ZOOM,
        highlight: ["sq", "mse"],
      },
      takeaway: "네 **제곱 오차**를 평균한 **MSE** 0.01이 학습의 신호가 된다",
      narration: "숫자 묶음 [1.0, 0.0, 0.8, 0.2]와 복원 [0.9, 0.1, 0.9, 0.1]은 자리마다 0.1씩 어긋난다. 제곱한 오차 네 개가 모두 0.01이라 평균인 MSE도 0.01이다. 값을 0과 1 사이 확률로 읽는 자료에는 MSE 대신 BCE를 쓰고, 이 예에서는 마지막에 시그모이드를 적용해 예측을 확률로 바꾼다.",
      mentions: ["숫자 묶음", "복원", "제곱 오차", "MSE"],
      textOnly: ["BCE"],
    },
    {
      label: "복원과 표현",
      title: "복원이 잘 되는 것과 표현이 쓸모 있는 것은 따로 잰다",
      subtitle: "4절 · 훈련과 따로 둔 자료",
      diagram: {
        nodes: [BUNDLE("복사 위험"), N("train", "훈련 복원", "오차가 거의 0", C[1], R[0]), N("held", "따로 둔 복원", "학습에 안 쓴 자료", C[1], R[1], "accent"), N("probe", "표현 평가", "probe·검색·군집", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "train" }, { from: "req", to: "held" }, { from: "req", to: "probe" }],
        pulses: [{ from: "req", to: "probe", kind: "request" }],
        zoom: ZOOM,
        highlight: ["held", "probe"],
      },
      takeaway: "**훈련 복원**과 **표현 평가**는 다른 줄에 기록한다",
      narration: "모델의 용량이 크고 제약이 약하면 숫자 묶음을 그대로 복사해 훈련 복원 오차가 거의 0이 될 수 있다. 따로 둔 복원 자료에서 오차를 다시 잰다. 표현 평가에서는 학습한 좌표로 선형 분류나 검색, 군집화가 얼마나 잘 되는지 따로 확인한다.",
      mentions: ["숫자 묶음", "훈련 복원", "따로 둔 복원", "표현 평가"],
    },
  ],
};
