import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: stack(6절). 근거: 한 연구(2026-12-25 ar5iv로 확인)가 보고한 것 — 앞 세대 자료를 새 합성 자료로 바꿔치기하면 붕괴 쪽으로 가고,
 * 실제 자료에 합성 자료를 쌓으면 선형 모형 분석에서 시험 오차가 반복 횟수와 무관한 유한한 상한을 가진다(언어·분자·이미지 실험).
 */
const REAL: ShortNode = { id: "real", label: "실제 자료", role: "드문 사례 포함", x: C[0], y: R[0], tone: "store" };
const SYN1: ShortNode = { id: "syn1", label: "합성 1세대", role: "흔한 쪽으로", x: C[1], y: R[0] };
const SYN2: ShortNode = { id: "syn2", label: "합성 2세대", role: "더 좁아짐", x: C[1], y: R[1] };
const COLL: ShortNode = { id: "coll", label: "붕괴", role: "한 점으로 모임", x: C[1], y: R[2], tone: "warn" };
const MIX: ShortNode = { id: "mix", label: "쌓아 학습", role: "실제 + 합성", x: C[0], y: R[1], tone: "accent" };
const OK: ShortNode = { id: "ok", label: "오차 상한", role: "유한한 값", x: C[0], y: R[2], tone: "accent" };

export const SYNTHETIC_STACK_SHORT: ShortExplainerSpec = {
  id: "synthetic-stack-vs-replace",
  tag: "합성 자료 · 쏠림",
  question: "합성 자료로 다시 학습하는 일을 되풀이하면 어떻게 될까?",
  scenes: [
    {
      label: "실제",
      title: "실제 자료에는 드문 사례가 섞여 있습니다",
      subtitle: "분포의 꼬리라고 부르는 부분입니다",
      diagram: {
        nodes: [{ ...REAL, w: 284 }],
        marks: [{ x: 144, y: 110, text: "흔한 것 + 드문 것", anchor: "middle" }],
        highlight: ["real"],
      },
      takeaway: "드문 사례가 **꼬리**에 있습니다",
      narration: "실제 자료에는 흔한 질문과 함께 드문 질문도 섞여 있습니다. 이 드문 사례가 분포의 꼬리입니다.",
      mentions: ["실제 자료"],
    },
    {
      label: "합성",
      title: "모델이 만든 합성 1세대는 흔한 쪽으로 쏠립니다",
      subtitle: "표본이 유한하면 드문 것은 잘 안 뽑힙니다",
      diagram: {
        nodes: [REAL, SYN1],
        edges: [{ from: "real", to: "syn1", label: "생성" }],
        pulses: [{ from: "real", to: "syn1", kind: "payload" }],
        marks: [{ x: 144, y: 120, text: "꼬리가 얇아짐", anchor: "middle" }],
        highlight: ["syn1"],
      },
      takeaway: "합성 1세대는 **꼬리가 얇습니다**",
      narration: "실제 자료로 학습한 모델이 만든 합성 1세대에는 드문 사례가 덜 들어갑니다. 표본이 유한하면 드문 것은 뽑히지 않기 쉽습니다.",
      mentions: ["합성 1세대"],
    },
    {
      label: "바꿔치기",
      title: "앞 세대를 합성으로 바꿔치기하면 붕괴합니다",
      subtitle: "세대마다 오차가 쌓입니다",
      diagram: {
        nodes: [REAL, SYN1, SYN2, COLL],
        edges: [
          { from: "real", to: "syn1", dir: "none" },
          { from: "syn1", to: "syn2", label: "바꿈", labelSide: "flip" },
          { from: "syn2", to: "coll", dashed: true },
        ],
        pulses: [{ from: "syn1", to: "syn2", kind: "payload" }],
        highlight: ["syn2", "coll"],
      },
      takeaway: "바꿔치기하면 세대마다 **붕괴 쪽**입니다",
      narration: "합성 2세대가 1세대만으로 만들어지면 더 좁아지고, 이를 되풀이하면 한 점으로 모이는 붕괴에 가까워집니다.",
      mentions: ["합성 2세대", "붕괴"],
    },
    {
      label: "쌓기",
      title: "실제 자료를 남기고 합성을 더하면 달라집니다",
      subtitle: "꼬리가 계속 자료 안에 있습니다",
      diagram: {
        nodes: [REAL, SYN1, SYN2, COLL, MIX],
        edges: [
          { from: "real", to: "syn1", dir: "none" },
          { from: "syn1", to: "syn2", dir: "none" },
          { from: "syn2", to: "coll", dir: "none", dashed: true },
          { from: "real", to: "mix", label: "남김" },
        ],
        pulses: [{ from: "real", to: "mix", kind: "payload" }],
        highlight: ["mix"],
      },
      takeaway: "실제 자료는 **버리지 않고** 더합니다",
      narration: "실제 자료를 버리지 않고 합성 자료를 더해 쌓아 학습하면 드문 사례가 학습 자료에 계속 남아 있습니다.",
      mentions: ["쌓아 학습"],
    },
    {
      label: "상한",
      title: "연구는 오차가 유한한 값에 묶인다고 봤습니다",
      subtitle: "선형 모형 증명, 언어·분자·이미지 실험",
      diagram: {
        nodes: [REAL, SYN1, SYN2, COLL, MIX, OK],
        edges: [
          { from: "real", to: "syn1", dir: "none" },
          { from: "syn1", to: "syn2", dir: "none" },
          { from: "syn2", to: "coll", dir: "none", dashed: true },
          { from: "real", to: "mix", dir: "none" },
          { from: "mix", to: "ok", label: "묶임", labelSide: "flip" },
        ],
        pulses: [{ from: "mix", to: "ok", kind: "payload" }],
        highlight: ["ok"],
      },
      takeaway: "쌓으면 오차가 **유한한 값**에 묶입니다",
      narration: "한 연구는 쌓는 방식에서 시험 오차가 반복 횟수와 무관한 유한한 상한을 가진다고 보고했고, 이미지 모델 하나에서는 아주 느리게 늘었습니다.",
      mentions: ["유한한 값"],
      footnote: "한 연구의 설정입니다. 큰 모델 하나로 작은 모델을 한 번 가르치는 증류에는 그대로 옮길 수 없습니다.",
    },
  ],
};
