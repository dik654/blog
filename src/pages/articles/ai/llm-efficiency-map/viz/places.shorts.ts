import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(1절) → three-numbers(2절) → four-places(3절) → combine(5절).
 * 숫자는 쓰지 않는다. 장면마다 "무엇이 줄어드는가"만 보이고, 계산은 hand-calc(4절)의 (가정) 값이 맡는다.
 */
const goal: ShortNode = { id: "goal", label: "같은 점수", role: "목표 고정", x: C[0], y: R[0], tone: "base" };
const cost: ShortNode = { id: "cost", label: "과제당 비용", role: "줄일 값", x: C[1], y: R[0], tone: "store" };
const design: ShortNode = { id: "design", label: "설계", role: "토큰당 연산", x: C[0], y: R[1], tone: "accent" };
const train: ShortNode = { id: "train", label: "학습", role: "파라미터당 능력", x: C[1], y: R[1], tone: "accent" };
const squeeze: ShortNode = { id: "squeeze", label: "압축", role: "가중치 바이트", x: C[1], y: R[2], tone: "accent" };
const request: ShortNode = { id: "request", label: "요청 시점", role: "과제당 토큰", x: C[0], y: R[2], tone: "accent" };
const mix: ShortNode = { id: "mix", label: "겹쳐 보기", role: "곱하나 상쇄하나", x: C[0], y: R[3], tone: "warn" };

export const EFFICIENCY_PLACES_SHORT: ShortExplainerSpec = {
  id: "llm-efficiency-places",
  tag: "효율 지도 · 이득이 나오는 곳",
  question: "같은 점수를 더 싸게 낸다는 이득은 어디에서 나올까?",
  scenes: [
    {
      label: "목표",
      title: "점수를 고정하고 비용만 봅니다",
      subtitle: "효율은 같은 점수에서의 비교입니다",
      diagram: {
        nodes: [goal, cost],
        edges: [{ from: "goal", to: "cost" }],
        marks: [{ x: 144, y: 104, text: "점수는 그대로 둡니다", tone: "muted", anchor: "middle" }],
        pulses: [{ from: "goal", to: "cost", kind: "payload" }],
        highlight: ["goal", "cost"],
      },
      takeaway: "점수가 같아야 **비용 비교**가 됩니다",
      narration: "빠르다거나 작다는 말은 같은 점수에서 잰 과제당 비용일 때만 뜻이 있습니다. 점수가 내려가 버린 작은 모델은 효율이 아니라 다른 모델입니다.",
      mentions: ["같은 점수", "과제당 비용"],
    },
    {
      label: "설계",
      title: "설계는 토큰 하나에 드는 연산과 KV를 줄입니다",
      subtitle: "모델을 만들기 전에 정해지는 곳",
      diagram: {
        nodes: [goal, cost, design],
        edges: [{ from: "goal", to: "cost" }, { from: "design", to: "cost", dashed: true }],
        pulses: [{ from: "design", to: "cost", kind: "payload" }],
        highlight: ["design"],
      },
      takeaway: "설계는 **토큰당** 양을 바꿉니다",
      narration: "전문가를 나눠 일부만 켜거나 과거 칸 일부만 읽는 구조라서 토큰당 연산이 줄고, 그만큼 과제당 비용도 내려갑니다. 한번 정하면 가중치를 새로 만들어야 바뀝니다.",
      mentions: ["설계", "과제당 비용"],
    },
    {
      label: "학습",
      title: "학습은 같은 구조를 더 잘 채웁니다",
      subtitle: "크기를 늘리지 않고 능력을 올립니다",
      diagram: {
        nodes: [goal, cost, design, train],
        edges: [{ from: "goal", to: "cost" }, { from: "design", to: "cost", dashed: true }, { from: "design", to: "train" }],
        pulses: [{ from: "design", to: "train", kind: "payload" }],
        highlight: ["train"],
      },
      takeaway: "학습은 **파라미터당 능력**을 올립니다",
      narration: "데이터와 목표, 옵티마이저는 추론 때 드는 비용을 직접 줄이지 않습니다. 같은 점수를 더 작은 모델이 내게 만들어서 간접적으로 줄입니다.",
      mentions: ["학습", "같은 점수"],
    },
    {
      label: "압축",
      title: "압축은 같은 능력을 더 적은 바이트로 담습니다",
      subtitle: "학습이 끝난 가중치를 줄이는 곳",
      diagram: {
        nodes: [goal, cost, design, train, squeeze],
        edges: [{ from: "goal", to: "cost" }, { from: "design", to: "train" }, { from: "train", to: "squeeze" }],
        pulses: [{ from: "train", to: "squeeze", kind: "payload" }],
        highlight: ["squeeze"],
      },
      takeaway: "압축은 **바이트**를 줄입니다",
      narration: "비트 수를 낮추면 메모리와 읽는 양이 같이 줄지만 낮출수록 잃는 정확도가 커집니다. 어디까지 잃어도 되는지는 점수로 다시 재야 합니다.",
      mentions: ["압축"],
    },
    {
      label: "요청",
      title: "요청이 온 뒤에는 쓰는 토큰 수와 기다림을 정합니다",
      subtitle: "같은 가중치를 어떻게 쓰는가",
      diagram: {
        nodes: [goal, cost, design, train, squeeze, request],
        edges: [{ from: "goal", to: "cost" }, { from: "design", to: "train" }, { from: "train", to: "squeeze" }, { from: "squeeze", to: "request", dir: "forward" }],
        pulses: [{ from: "squeeze", to: "request", kind: "request" }],
        highlight: ["request"],
      },
      takeaway: "생각 길이가 **과제당 토큰**을 정합니다",
      narration: "요청 시점에는 생각을 얼마나 쓰게 할지, 초안을 얼마나 믿을지, 캐시를 얼마나 재활용할지를 고릅니다. 앞의 세 곳이 같아도 이 선택에서 과제당 비용이 몇 배로 갈립니다.",
      mentions: ["요청 시점", "과제당 비용"],
    },
    {
      label: "겹침",
      title: "네 곳의 이득은 곱해지기도 하고 상쇄되기도 합니다",
      subtitle: "하나만 보면 틀립니다",
      diagram: {
        nodes: [goal, cost, design, train, squeeze, request, mix],
        edges: [{ from: "design", to: "train" }, { from: "train", to: "squeeze" }, { from: "squeeze", to: "request" }, { from: "request", to: "mix", dashed: true }],
        pulses: [{ from: "request", to: "mix", kind: "payload" }],
        highlight: ["mix"],
      },
      takeaway: "단가가 싸도 생각이 길면 **상쇄**됩니다",
      narration: "네 곳을 겹쳐 보기 전에는 이득을 알 수 없습니다. 비트를 낮춘 압축과 활성량을 줄인 설계는 서로 곱해지지만, 더 싼 모델이 생각을 길게 쓰면 과제당 비용에서 줄인 만큼을 도로 내놓습니다.",
      mentions: ["겹쳐 보기", "과제당 비용"],
    },
  ],
};
