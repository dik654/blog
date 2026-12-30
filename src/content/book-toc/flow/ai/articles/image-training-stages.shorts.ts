// 장면 1 overview, 장면 2 resolution-stage, 장면 3 pseudo-label, 장면 4 release
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/image-training-stages(4권 9장 9.3). 장 층의 "학습 조건" 칸(C0·R1)을 확대한 그림이다.
 * 주인공 ‘학습 실행’(분홍 원 점, C0·R0)은 학습 run img-cls-07이다(글의 예).
 */
const ZOOM = { path: ["4권 만들기", "이미지 분류", "학습 조건"], origin: { x: 66, y: 138 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-imgstage",
  tag: "9.3 학습 조건",
  question: "무엇이 결과를 바꿨나?",
  scenes: [
    {
      label: "기준점",
      title: "160px 학습으로 checkpoint를 만든다",
      subtitle: "update당 256장",
      diagram: { nodes: [N("req", "학습 실행", "run img-cls-07", C[0], R[0], "accent"), N("c0", "출발 지점", "checkpoint c0", C[1], R[1], "accent")], edges: [{ from: "req", to: "c0" }], pulses: [{ from: "req", to: "c0", kind: "payload" }], zoom: ZOOM, highlight: ["c0"] },
      takeaway: "**학습 실행**에서 처음 저장한 결과가 다음 단계의 **출발 지점**이다",
      narration: "학습 실행 기록 img-cls-07을 보자. label이 있는 160px 이미지로 출발 지점인 checkpoint c0를 만든다.",
      mentions: ["학습 실행", "출발 지점"],
    },
    {
      label: "해상도",
      title: "320px로 넘기고 표본 수를 맞춘다",
      subtitle: "16×4×4=256",
      diagram: { nodes: [N("req", "학습 실행", "run img-cls-07", C[0], R[0], "accent"), N("c0", "출발 지점", "checkpoint c0", C[1], R[1]), N("res", "320px 단계", "256장 유지", C[0], R[2], "accent")], edges: [{ from: "c0", to: "res" }], pulses: [{ from: "c0", to: "res", kind: "payload" }], zoom: ZOOM, highlight: ["res"] },
      takeaway: "**320px 단계**는 누적으로 batch를 맞춘다",
      narration: "320px 단계는 GPU 4개가 16장씩 읽고 네 번 누적해 update당 256장을 유지한다. 픽셀 수와 crop 분포까지 같아진 것은 아니다.",
      mentions: ["320px 단계"],
    },
    {
      label: "임시 답",
      title: "확신한 답을 강한 변형의 목표로 삼는다",
      subtitle: "u-042: .96≥.95",
      diagram: { nodes: [N("req", "학습 실행", "run img-cls-07", C[0], R[0], "accent"), N("c0", "출발 지점", "checkpoint c0", C[1], R[1], "muted"), N("res", "320px 단계", "256장 유지", C[0], R[2]), N("pl", "임시 label", "loss .3285", C[1], R[2], "accent")], edges: [{ from: "res", to: "pl" }], pulses: [{ from: "res", to: "pl", kind: "payload" }], zoom: ZOOM, highlight: ["pl"] },
      takeaway: "**임시 label**은 자신감이 높을 때만 쓴다",
      narration: "label 없는 u-042의 약한 변형이 신발 .96이라 임시 label이 되고, 강한 변형의 .72에서 loss .3285가 생긴다.",
      mentions: ["임시 label"],
    },
    {
      label: "원인",
      title: "한 번에 한 축만 바꿔 원인을 가른다",
      subtitle: "가지를 따로 비교",
      diagram: { nodes: [N("req", "학습 실행", "run img-cls-07", C[0], R[0], "muted"), N("c0", "출발 지점", "checkpoint c0", C[1], R[1]), N("res", "320px 단계", "해상도만", C[0], R[2]), N("pl", "임시 label", "label만 추가", C[1], R[2]), N("cause", "원인 분리", "가지별 비교", C[0], R[3], "accent")], edges: [{ from: "res", to: "cause" }, { from: "pl", to: "cause", dashed: true }], zoom: ZOOM, highlight: ["cause"] },
      takeaway: "**원인 분리**가 stage를 나누는 이유다",
      narration: "해상도만 바꾼 가지와 임시 label만 더한 가지를 따로 본다. 원인 분리가 안 되면 좋아진 이유도 나빠진 이유도 말할 수 없다.",
      mentions: ["원인 분리"],
    },
  ],
};
