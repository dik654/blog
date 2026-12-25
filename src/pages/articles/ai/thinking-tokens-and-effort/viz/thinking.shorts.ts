import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(1절) → billing(2절) → effort-knob(4절) → loop-cache(6절).
 * 숫자: 답 500토큰은 설명용 가정. 쉬운 질문 0~6, 어려운 질문 90~163토큰은 한 공급자 문서의 시험 값(기준일 2026-12-25).
 */
export const THINKING_COST_SHORT: ShortExplainerSpec = {
  id: "thinking-tokens-cost",
  tag: "생각 토큰 · 값은 어디서 치르나",
  question: "답하기 전에 쓰는 글은 어디에 값을 치를까?",
  scenes: [
    {
      label: "답만",
      title: "답만 쓰게 하면 청구도 답이 전부입니다",
      subtitle: "질문 하나, 답 하나",
      diagram: {
        nodes: [
          { id: "q", label: "질문", x: C[0], y: R[1], tone: "base" },
          { id: "a", label: "답", role: "500토큰", x: C[1], y: R[1], tone: "accent" },
          { id: "bill", label: "청구", role: "출력 500토큰", x: C[1], y: R[2], tone: "store" },
        ],
        edges: [{ from: "q", to: "a" }, { from: "a", to: "bill" }],
        pulses: [{ from: "q", to: "a", kind: "payload" }],
        highlight: ["bill"],
      },
      takeaway: "청구는 **답 500토큰**이 전부입니다",
      narration: "질문을 받고 곧바로 답을 쓰면 청구되는 출력은 답 500토큰이 전부입니다. 여러 단계를 거쳐야 하는 문제에서는 이 방식이 자주 틀립니다.",
      mentions: ["질문", "답", "청구"],
    },
    {
      label: "풀이 먼저",
      title: "풀이를 먼저 쓰면 풀이도 청구됩니다",
      subtitle: "중간 글이 하나 늘었습니다",
      diagram: {
        nodes: [
          { id: "q", label: "질문", x: C[0], y: R[1], tone: "base" },
          { id: "t", label: "풀이", role: "생각 토큰", x: C[1], y: R[1], tone: "accent" },
          { id: "a", label: "답", role: "500토큰", x: C[1], y: R[2], tone: "base" },
          { id: "bill", label: "청구", role: "풀이 + 답", x: C[0], y: R[2], tone: "store" },
        ],
        edges: [{ from: "q", to: "t" }, { from: "t", to: "a" }, { from: "a", to: "bill" }],
        pulses: [{ from: "q", to: "t", kind: "payload" }],
        highlight: ["t"],
      },
      takeaway: "풀이도 **출력 토큰**으로 청구됩니다",
      narration: "답 앞에 풀이가 들어왔습니다. 풀이는 따로 도는 계산이 아니라 같은 모델이 한 토큰씩 만든 글이라서 답과 똑같이 청구에 들어갑니다.",
      mentions: ["풀이", "답", "청구"],
    },
    {
      label: "맥락",
      title: "풀이는 답을 쓰는 모델이 읽는 맥락입니다",
      subtitle: "그래서 맥락 창도 차지합니다",
      diagram: {
        nodes: [
          { id: "q", label: "질문", x: C[0], y: R[1], tone: "base" },
          { id: "t", label: "풀이", role: "창을 차지", x: C[1], y: R[1], tone: "store" },
          { id: "a", label: "답", role: "500토큰", x: C[1], y: R[2], tone: "base" },
          { id: "bill", label: "청구", role: "풀이 + 답", x: C[0], y: R[2], tone: "base" },
        ],
        edges: [{ from: "q", to: "t" }, { from: "t", to: "a", label: "읽는다" }, { from: "a", to: "bill" }],
        pulses: [{ from: "t", to: "a", kind: "payload" }],
        highlight: ["a"],
      },
      takeaway: "답은 풀이를 **읽고** 쓰고, 풀이는 창을 차지합니다",
      narration: "답을 쓰는 순간 풀이는 앞에 놓인 글이라 모델이 그대로 읽고 씁니다. 그 대신 풀이가 길수록 맥락 창을 더 많이 씁니다.",
      mentions: ["풀이", "답", "창을 차지"],
      textOnly: ["창을 차지"],
    },
    {
      label: "손잡이",
      title: "손잡이는 풀이의 상한이 아니라 성향을 바꿉니다",
      subtitle: "노력 단계를 올리면 더 자주, 더 길게",
      diagram: {
        nodes: [
          { id: "k", label: "노력 단계", role: "낮음에서 최대", x: C[1], y: R[0], tone: "accent" },
          { id: "q", label: "질문", x: C[0], y: R[1], tone: "base" },
          { id: "t", label: "풀이", role: "길이가 변함", x: C[1], y: R[1], tone: "base" },
          { id: "a", label: "답", role: "500토큰", x: C[1], y: R[2], tone: "base" },
          { id: "bill", label: "청구", role: "풀이 + 답", x: C[0], y: R[2], tone: "base" },
        ],
        edges: [{ from: "q", to: "t" }, { from: "t", to: "a" }, { from: "a", to: "bill" }, { from: "k", to: "t", label: "성향", dashed: true }],
        highlight: ["k"],
      },
      takeaway: "단계는 **성향**이고 토큰 상한이 아닙니다",
      narration: "노력 단계를 올리면 모델이 더 자주, 더 길게 생각하는 쪽으로 기웁니다. 몇 토큰까지만 쓰라는 상한과는 다른 신호입니다.",
      mentions: ["노력 단계", "성향"],
    },
    {
      label: "쉬운 질문",
      title: "쉬운 질문에서는 풀이를 건너뜁니다",
      subtitle: "수도를 묻는 질문의 시험 값",
      diagram: {
        nodes: [
          { id: "q", label: "수도 질문", x: C[0], y: R[1], tone: "base" },
          { id: "t", label: "풀이", role: "0~6토큰", x: C[1], y: R[1], tone: "muted" },
          { id: "a", label: "답", role: "곧바로 씀", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "q", to: "t", dashed: true }, { from: "t", to: "a" }],
        marks: [{ x: 144, y: 40, text: "어려운 문제는 90~163", anchor: "middle", tone: "warn" }],
        highlight: ["t"],
      },
      takeaway: "쉬우면 풀이가 **0~6토큰**으로 줄어듭니다",
      narration: "한 공급자 문서의 시험에서 수도를 묻는 질문의 생각은 0에서 6토큰이었고, 선택지 둘을 따지는 가격 문제는 90에서 163토큰이었습니다.",
      mentions: ["풀이", "0~6토큰"],
    },
    {
      label: "도구 루프",
      title: "도구를 쓰는 루프에서는 호출 사이에 끼어듭니다",
      subtitle: "호출마다 새로 정합니다",
      diagram: {
        nodes: [
          { id: "t", label: "풀이", role: "첫 번째", x: C[0], y: R[0], tone: "base" },
          { id: "q", label: "도구 호출", x: C[1], y: R[0], tone: "base" },
          { id: "a", label: "결과", x: C[1], y: R[1], tone: "store" },
          { id: "t2", label: "다시 풀이", role: "건너뛸 수도", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "t", to: "q" }, { from: "q", to: "a" }, { from: "a", to: "t2" }],
        pulses: [{ from: "a", to: "t2", kind: "payload" }],
        highlight: ["t2"],
      },
      takeaway: "생각은 **호출 사이**에서 다시 정해집니다",
      narration: "도구 호출의 결과를 받은 뒤에도 모델은 다시 풀이를 쓸지 말지를 새로 정합니다. 결과만 정리하는 단계라면 풀이 없이 다음 호출로 갈 수 있습니다.",
      mentions: ["도구 호출", "결과", "풀이"],
    },
  ],
};
