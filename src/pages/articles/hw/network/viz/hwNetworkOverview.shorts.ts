import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: hw/network #overview 절 머리 그림. 트래픽 표 → goodput → 종류별 목표 → 첫 측정.
 * 숫자는 본문의 값이며 80GB·1.1초 사례는 (가정)이다.
 */
const matrix: ShortNode = { id: "matrix", label: "트래픽 표", role: "누가 누구에게", x: C[0], y: R[0], tone: "base" };
const one: ShortNode = { id: "one", label: "checkpoint", role: "큰 것 하나", x: C[1], y: R[0], tone: "base" };
const all: ShortNode = { id: "all", label: "all-to-all", role: "함께 시작", x: C[1], y: R[1], tone: "base" };
const goodput: ShortNode = { id: "goodput", label: "goodput", role: "72.7GB/s", x: C[0], y: R[1], tone: "base" };
const classes: ShortNode = { id: "classes", label: "흐름 종류", role: "SLO가 다름", x: C[0], y: R[2], tone: "base" };
const measure: ShortNode = { id: "measure", label: "첫 측정", role: "같은 시간축", x: C[1], y: R[2], tone: "base" };

const on = (node: ShortNode): ShortNode => ({ ...node, tone: "accent" });

export const HW_NETWORK_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "net-overview",
  tag: "망 기초",
  question: "무엇부터 세어야 할까?",
  scenes: [
    {
      label: "트래픽 표",
      title: "같은 링크라도 보내는 모양에 따라 줄이 다르게 선다",
      subtitle: "큰 파일 하나 · 함께 시작하는 여럿",
      diagram: {
        nodes: [on(matrix), one, all],
        edges: [{ from: "matrix", to: "one" }, { from: "one", to: "all" }],
        highlight: ["matrix", "one", "all"],
      },
      takeaway: "**트래픽 표**에는 상대·크기·동시 시작을 적는다",
      narration: "같은 100 Gb/s 링크라도 큰 checkpoint 하나를 옮길 때와 수백 rank가 barrier에 맞춰 all-to-all을 할 때는 queue와 tail이 전혀 다르다. 그래서 source·destination·message 크기·동시 flow·burst를 트래픽 표에 먼저 적는다.",
      mentions: ["트래픽 표", "checkpoint", "all-to-all"],
    },
    {
      label: "goodput",
      title: "포트에 적힌 값은 상한이고 goodput은 따로 잰다",
      subtitle: "800Gb/s · 80GB를 1.1초에(가정)",
      diagram: {
        nodes: [matrix, one, all, on(goodput)],
        edges: [{ from: "matrix", to: "one" }, { from: "one", to: "all" }, { from: "all", to: "goodput" }],
        pulses: [{ from: "all", to: "goodput", kind: "payload" }],
        highlight: ["goodput"],
      },
      takeaway: "**goodput** 72.7GB/s는 상한 100GB/s에 못 미친다",
      narration: "800Gb/s는 8로 나누면 100GB/s 상한이다. 그런데 payload 80GB가 1.1초에 끝났다면(가정) goodput은 80÷1.1=72.7GB/s다. header와 queue 같은 시간이 그 차이를 만든다.",
      mentions: ["goodput", "72.7GB/s"],
    },
    {
      label: "흐름 종류",
      title: "흐름마다 목표와 실패 영향이 다르니 따로 계산한다",
      subtitle: "관리 · 대량 복사 · GPU collective",
      diagram: {
        nodes: [matrix, one, all, goodput, on(classes)],
        edges: [{ from: "matrix", to: "one" }, { from: "one", to: "all" }, { from: "all", to: "goodput" }, { from: "goodput", to: "classes" }],
        pulses: [{ from: "goodput", to: "classes", kind: "request" }],
        highlight: ["classes"],
      },
      takeaway: "**흐름 종류**별로 격리 수준과 SLO를 정한다",
      narration: "작고 지연에 민감한 관리 흐름, 큰 backup 흐름, 여러 rank가 barrier에서 만나는 GPU 흐름은 목표가 다르다. 흐름 종류마다 VLAN이나 queue, 별도 fabric 가운데 필요한 격리를 정하고 SLO와 capacity를 따로 계산한다.",
      mentions: ["흐름 종류", "SLO"],
    },
    {
      label: "첫 측정",
      title: "애플리케이션 구간과 스위치 counter를 한 시간축에 놓는다",
      subtitle: "바이트 · 완료 시간 · 대기 · drop",
      diagram: {
        nodes: [matrix, one, all, goodput, classes, on(measure)],
        edges: [
          { from: "matrix", to: "one" },
          { from: "one", to: "all" },
          { from: "all", to: "goodput" },
          { from: "goodput", to: "classes" },
          { from: "classes", to: "measure" },
        ],
        pulses: [{ from: "classes", to: "measure", kind: "request" }],
        highlight: ["measure"],
      },
      takeaway: "**첫 측정**은 같은 시간축에서 시작한다",
      narration: "첫 측정에서는 host별 tx/rx bytes, flow 수, message 크기, p50/p99 완료 시간, CPU·GPU 대기와 switch의 queue·drop counter를 application 구간과 같은 시간축에 저장한다.",
      mentions: ["첫 측정", "같은 시간축"],
    },
  ],
};
