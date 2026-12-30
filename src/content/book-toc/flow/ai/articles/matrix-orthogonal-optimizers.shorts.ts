// 장면 1 overview, 장면 2 why, 장면 3 hand-calc, 장면 4 practice, 장면 5 debate.
// sources·prediction-questions는 공통 끝 절이라 장면이 없다.
// 8장 최적화 흐름(chapter-optimization)의 "Adam" 칸에서 갈라지는 곁가지 글이다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-muon",
  tag: "행렬 직교화",
  question: "갱신을 고르게 펴면?",
  scenes: [
    {
      label: "곁가지",
      title: "한쪽으로 쏠린 갱신을 고르게 만들면 무엇이 바뀔까?",
      subtitle: "1절 · 은닉층의 가중치 행렬에 쓰는 규칙을 비교한다",
      diagram: {
        nodes: [
          { id: "n0", label: "기울기 행렬", role: "[[3,1],[1,0.5]]", x: C[0], y: R[0], tone: "muted" },
          { id: "n1", label: "행렬 직교화", role: "큰 쪽과 작은 쪽", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "세기 비율", role: "약 22.5 → 1.15", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1", dashed: true }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
        zoom: { path: ["1권 이론", "왜 되나", "최적화"], origin: { x: 66, y: 173 } },
      },
      takeaway: "**행렬 직교화**를 다섯 번의 계산으로 근사하면 두 방향의 세기 비율은 약 1.15다",
      narration: "앞에서 본 Adam은 좌표별로 기울기의 크기를 조절한다. 이번에는 기울기 행렬 전체를 보고 두 방향의 세기 비율을 비교한다. 작은 예의 처음 비율은 약 22.5다. 행렬 직교화를 다섯 번의 계산으로 근사하면 약 1.15가 된다. 실제 학습에서도 이득이 생기는지는 따로 확인한다.",
      mentions: ["기울기 행렬", "행렬 직교화", "세기 비율"],
    },
    {
      label: "까닭",
      title: "좌표별 나눗셈은 방향을 접는다",
      subtitle: "2절 · 특잇값",
      diagram: {
        nodes: [
          { id: "n0", label: "기울기 행렬", role: "[[3,1],[1,.5]]", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "Adam 첫 걸음", role: "남는 방향 하나", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "직교화", role: "세기를 1로", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
        zoom: { path: ["1권 이론", "왜 되나", "최적화"], origin: { x: 66, y: 173 } },
      },
      takeaway: "**직교화**는 방향을 버리지 않는다",
      narration: "기울기 행렬을 Adam 첫 걸음과 직교화가 다르게 다룬다.",
      mentions: ["기울기 행렬", "Adam 첫 걸음", "직교화"],
    },
    {
      label: "한 걸음",
      title: "다항식 5번으로 세기를 모은다",
      subtitle: "3절 · 손계산",
      diagram: {
        nodes: [
          { id: "n0", label: "크기로 나눔", role: "÷3.354", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "5번 반복", role: "특잇값 0.80·0.70", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "세기 비율", role: "22.5 → 1.15", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
        zoom: { path: ["1권 이론", "왜 되나", "최적화"], origin: { x: 66, y: 173 } },
      },
      takeaway: "**5번 반복**하면 비율이 1.15가 된다",
      narration: "크기로 나눔 뒤 5번 반복하면 세기 비율이 줄어든다.",
      mentions: ["크기로 나눔", "5번 반복", "세기 비율"],
    },
    {
      label: "조정",
      title: "크기·감쇠·대상을 손본다",
      subtitle: "4절 · 실제 적용",
      diagram: {
        nodes: [
          { id: "n0", label: "크기 맞춤", role: "RMS 0.2", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "가중치 감쇠", role: "분리 방식", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "은닉 행렬", role: "직교화", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "임베딩·헤드", role: "AdamW", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
        zoom: { path: ["1권 이론", "왜 되나", "최적화"], origin: { x: 66, y: 173 } },
      },
      takeaway: "**은닉 행렬**만 직교화한다",
      narration: "크기 맞춤과 가중치 감쇠를 붙이고 은닉 행렬과 임베딩·헤드를 나눈다.",
      mentions: ["크기 맞춤", "가중치 감쇠", "은닉 행렬", "임베딩·헤드"],
    },
    {
      label: "근거",
      title: "이득과 반론은 다른 질문에 답한다",
      subtitle: "5절 · 양쪽 근거",
      diagram: {
        nodes: [
          { id: "n0", label: "이득 보고", role: "52퍼센트 연산", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "튜닝 재검토", role: "1.52→1.03", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "미세조정", role: "순위 역전", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "MoE 안정성", role: "스파이크", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
        zoom: { path: ["1권 이론", "왜 되나", "최적화"], origin: { x: 66, y: 173 } },
      },
      takeaway: "**튜닝 재검토**는 Muon끼리의 비교다",
      narration: "이득 보고와 튜닝 재검토, 미세조정, MoE 안정성을 따로 읽는다.",
      mentions: ["이득 보고", "튜닝 재검토", "미세조정", "MoE 안정성"],
    },
  ],
};
