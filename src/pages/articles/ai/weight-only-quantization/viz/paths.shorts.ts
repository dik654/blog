import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #gptq-awq — 같은 목적(layer output 보존)에 다른 보정. AWQ의 식은 아래 장면 그림이 숫자로 보인다. */
const GOAL: ShortNode = { id: "goal", label: "목적", role: "XW 차이 줄이기", x: C[0], y: R[0], tone: "store" };
const GPTQ: ShortNode = { id: "gptq", label: "GPTQ", role: "2차 정보 보정", x: C[0], y: R[1], tone: "accent" };
const AWQ: ShortNode = { id: "awq", label: "AWQ", role: "활성 크기 반영", x: C[1], y: R[1], tone: "accent" };

export const WOQ_PATHS_SHORT: ShortExplainerSpec = {
  id: "woq-gptq-awq",
  tag: "GPTQ · AWQ",
  question: "둘은 무엇이 다를까?",
  scenes: [
    {
      label: "목적",
      title: "줄이려는 것은 layer 출력의 차이다",
      subtitle: "XW와 XŴ",
      diagram: {
        nodes: [GOAL],
        marks: [{ x: 144, y: R[1] + 24, text: "‖XW − XŴ‖를 작게", tone: "accent", anchor: "middle" }],
        highlight: ["goal"],
      },
      takeaway: "두 방법의 **목적**은 같다",
      narration: "두 방법 모두 calibration 입력 X를 통과한 layer 출력 XW와 XŴ의 차이를 줄이는 것이 목적이다.",
      mentions: ["목적"],
    },
    {
      label: "GPTQ",
      title: "GPTQ는 2차 정보로 차례대로 고친다",
      subtitle: "blockwise 보정",
      diagram: {
        nodes: [GOAL, GPTQ],
        edges: [{ from: "goal", to: "gptq" }],
        marks: [{ x: 144, y: R[2] + 24, text: "근사 second-order 보정", tone: "muted", anchor: "middle" }],
        highlight: ["gptq"],
      },
      takeaway: "**GPTQ**는 반올림 오차를 남은 값에 나눠 고친다",
      narration: "GPTQ는 근사 second-order 정보를 써서 블록 단위로 weight를 보정한다. 양자화하면서 생기는 오차를 남은 weight에 반영하는 방식이다.",
      mentions: ["GPTQ"],
    },
    {
      label: "AWQ",
      title: "AWQ는 채널 크기를 먼저 다시 맞춘다",
      subtitle: "동등한 channel scaling",
      diagram: {
        nodes: [GOAL, GPTQ, AWQ],
        edges: [{ from: "goal", to: "gptq" }, { from: "goal", to: "awq" }],
        marks: [{ x: 144, y: R[2] + 24, text: "XW = (XD⁻¹)(DW)", tone: "accent", anchor: "middle" }],
        highlight: ["awq"],
      },
      takeaway: "**AWQ**는 float 결과를 두고 눈금 자리를 바꾼다",
      narration: "AWQ는 활성화가 큰 channel을 골라 동등한 scaling을 걸어 float 결과는 그대로 두면서 중요한 weight가 받는 해상도를 높인다.",
      mentions: ["AWQ"],
    },
  ],
};
