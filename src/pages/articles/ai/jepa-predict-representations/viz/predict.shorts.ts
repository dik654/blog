import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview·blur(잎 한 점, 0.25 대 0) → four-boxes(네 상자) → masks(맥락 하나, 목표 넷) → four-boxes(거리 0.1) → collapse-hint(다음 글로).
 * 숫자(밝기 0 또는 1, 두 조각 거리 0.1)는 ../../jepa-predict-representations.tsx 머리 주석의 설명용 가정과 같다.
 */
export const JEPA_PREDICT_SHORT: ShortExplainerSpec = {
  id: "jepa-pixel",
  tag: "JEPA · 표현 맞히기",
  question: "다음 장면의 잎까지 맞히게 하면 무엇이 잘못될까?",
  scenes: [
    {
      label: "잎",
      title: "맞힐 수 없는 잎은 픽셀로 맞히면 회색이 된다",
      subtitle: "잎 한 점이 밝기 0 아니면 1",
      diagram: {
        nodes: [
          { id: "now", label: "지금 프레임", role: "나무와 잎", x: C[0], y: R[0], tone: "base" },
          { id: "next", label: "다음 프레임", role: "잎 위치 불확실", x: C[1], y: R[0], tone: "base" },
          { id: "pix", label: "픽셀 예측", role: "두 경우의 평균 0.5", x: C[0], y: R[1], w: 284, tone: "warn" },
        ],
        edges: [{ from: "now", to: "next" }, { from: "now", to: "pix" }],
        pulses: [{ from: "now", to: "pix", kind: "payload" }],
        marks: [{ x: 144, y: 190, text: "맞힐 수 없는 몫: 손실 0.25", anchor: "middle" }],
        highlight: ["pix"],
      },
      takeaway: "픽셀로 맞히면 **평균**인 흐린 값이 최선이다",
      narration: "지금 프레임에서 잎 한 점이 다음 프레임에 밝기 0이나 1 중 하나로 나타나고 확률이 반반이면, 제곱 오차를 가장 줄이는 픽셀 예측은 평균 0.5다. 그래도 손실 0.25는 남는다.",
      mentions: ["지금 프레임", "다음 프레임", "픽셀 예측"],
    },
    {
      label: "표현",
      title: "표현으로 맞히면 잎은 질감 하나로 접힌다",
      subtitle: "같은 잎, 다른 정답",
      diagram: {
        nodes: [
          { id: "now", label: "지금 프레임", role: "나무와 잎", x: C[0], y: R[0], tone: "base" },
          { id: "next", label: "다음 프레임", role: "잎 위치 불확실", x: C[1], y: R[0], tone: "base" },
          { id: "pix", label: "픽셀 예측", role: "두 경우의 평균 0.5", x: C[0], y: R[1], w: 284, tone: "muted" },
          { id: "rep", label: "표현 예측", role: "잎 질감 값 1, 손실 0", x: C[0], y: R[2], w: 284, tone: "accent" },
        ],
        edges: [{ from: "now", to: "next" }, { from: "pix", to: "rep", label: "정답을 바꾼다" }],
        pulses: [{ from: "pix", to: "rep", kind: "payload" }],
        highlight: ["rep"],
      },
      takeaway: "두 경우가 같은 **표현**이면 손실이 0이다",
      narration: "픽셀 예측은 잎의 밝기를 맞혀야 한다. 표현 예측은 표현을 만드는 쪽이 잎 질감이라는 값 하나만 남기면, 밝기가 0인 경우도 1인 경우도 정답이 같아져 손실이 0이다.",
      mentions: ["표현 예측", "픽셀 예측"],
    },
    {
      label: "네 상자",
      title: "맞히는 쪽과 정답을 만드는 쪽이 따로 있다",
      subtitle: "학생, 교사, 예측기, 거리",
      diagram: {
        nodes: [
          { id: "stu", label: "학생 인코더", role: "남은 곳만 본다", x: C[0], y: R[0], tone: "accent" },
          { id: "tea", label: "교사 인코더", role: "전체를 본다", x: C[1], y: R[0], tone: "store" },
          { id: "pre", label: "예측기", role: "빈칸 위치를 받는다", x: C[0], y: R[1], tone: "accent" },
          { id: "dist", label: "거리 손실", role: "예측 대 정답", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [
          { from: "stu", to: "pre" },
          { from: "pre", to: "dist" },
          { from: "tea", to: "dist", label: "정답" },
        ],
        pulses: [
          { from: "stu", to: "pre", kind: "payload" },
          { from: "pre", to: "dist", kind: "payload", delay: 0.6 },
          { from: "tea", to: "dist", kind: "payload", delay: 0.3 },
        ],
        marks: [{ x: 144, y: 200, text: "교사 쪽으로는 기울기가 안 간다", anchor: "middle" }],
        highlight: ["stu", "tea", "pre", "dist"],
        zoom: { path: ["표현 예측", "네 상자"], origin: { x: 144, y: 99 } },
      },
      takeaway: "정답은 **교사**가, 예측은 학생 쪽이 만든다",
      narration: "학생 인코더는 가리고 남은 곳만 보고, 교사 인코더는 전체를 보고 정답을 만든다. 예측기는 빈칸 위치를 받아 예측하고, 거리 손실이 둘을 비교한다.",
      mentions: ["학생 인코더", "교사 인코더", "예측기", "거리 손실"],
    },
    {
      label: "가리기",
      title: "크게 남기고 크게 가려야 의미를 맞히게 된다",
      subtitle: "맥락 하나, 목표 넷",
      diagram: {
        nodes: [
          { id: "ctxb", label: "맥락 블록", role: "큰 덩어리 하나", x: C[0], y: R[0], tone: "accent" },
          { id: "tgtb", label: "목표 블록", role: "가린 네 곳", x: C[1], y: R[0], tone: "accent" },
          { id: "pre", label: "예측기", role: "빈칸 위치를 받는다", x: C[0], y: R[1], w: 284, tone: "base" },
        ],
        edges: [{ from: "ctxb", to: "pre" }, { from: "tgtb", to: "pre" }],
        pulses: [{ from: "ctxb", to: "pre", kind: "payload" }, { from: "tgtb", to: "pre", kind: "request", delay: 0.5 }],
        marks: [{ x: 144, y: 190, text: "맥락 85~100%, 목표 각 15~20%", anchor: "middle" }],
        highlight: ["ctxb", "tgtb"],
        zoom: { path: ["표현 예측", "가리는 설계"], origin: { x: 144, y: 99 } },
      },
      takeaway: "가리는 **설계**가 무엇을 배울지 정한다",
      narration: "이미지에서는 넓은 맥락 블록 하나를 남기고, 가린 네 곳이 목표 블록이다. 예측기는 그 위치만 받는다. 목표는 면적의 15~20%라 질감이 아니라 물체의 일부를 맞히게 된다.",
      mentions: ["맥락 블록", "목표 블록", "예측기"],
    },
    {
      label: "거리",
      title: "손실은 가린 조각의 예측과 정답이 얼마나 먼가다",
      subtitle: "가정 숫자: 두 조각, 2차원",
      diagram: {
        nodes: [
          { id: "pre", label: "예측 표현", role: "[0.8, 0.2], [0.5, 0.5]", x: C[0], y: R[0], w: 284, tone: "accent" },
          { id: "ans", label: "정답 표현", role: "[1.0, 0.0], [0.5, 0.5]", x: C[0], y: R[1], w: 284, tone: "store" },
          { id: "dist", label: "거리 0.1", role: "두 조각 L1 평균", x: C[0], y: R[2], w: 284, tone: "base" },
        ],
        edges: [{ from: "pre", to: "ans", dir: "none", dashed: true }, { from: "ans", to: "dist" }],
        pulses: [{ from: "ans", to: "dist", kind: "payload" }],
        highlight: ["dist"],
        zoom: { path: ["표현 예측", "거리 손실"], origin: { x: 144, y: 99 } },
      },
      takeaway: "차이 0.2, 0.2, 0, 0의 평균이 **0.1**이다",
      narration: "예측 표현과 정답 표현의 차이는 네 숫자에서 0.2, 0.2, 0, 0이다. 절댓값을 평균한 거리 0.1이 손실이고, 제곱 평균으로 재면 0.02가 나온다.",
      mentions: ["예측 표현", "정답 표현", "거리 0.1"],
    },
    {
      label: "붕괴",
      title: "정답도 예측도 전부 같은 값이면 손실이 0이다",
      subtitle: "다음 글이 막는 법을 다룬다",
      diagram: {
        nodes: [
          { id: "same", label: "모두 같은 표현", role: "무엇을 봐도 0", x: C[0], y: R[0], tone: "warn" },
          { id: "zero", label: "손실 0", role: "배운 것은 없다", x: C[1], y: R[0], tone: "warn" },
          { id: "next", label: "붕괴 방지", role: "다음 글의 몫", x: C[0], y: R[1], w: 284, tone: "muted" },
        ],
        edges: [{ from: "same", to: "zero" }],
        pulses: [{ from: "same", to: "zero", kind: "payload" }],
        highlight: ["same", "zero"],
      },
      takeaway: "표현으로 맞히면 **붕괴**를 따로 막아야 한다",
      narration: "표현을 만드는 쪽이 모두 같은 표현을 내면 예측도 정답도 같아서 손실 0이 된다. 붕괴 방지의 여러 방법은 다음 글에서 비교한다.",
      mentions: ["모두 같은 표현", "손실 0", "붕괴 방지"],
    },
  ],
};
