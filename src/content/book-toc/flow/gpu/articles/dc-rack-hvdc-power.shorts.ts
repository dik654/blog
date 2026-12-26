// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 claims, 장면 5 sidecar, 장면 6 smoothing, 장면 7 boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/dc-rack-hvdc-power(15장 15.6). 장 층(chapter:datacenter-build)의 "직류 전력" 칸(C1·R3)을 확대한 그림이다.
 * 주인공 "AI 랙 한 대"는 장 그림과 같은 자리(C0·R0)에 있고, 그 랙에 전기를 나르는 길이 절을 따라 바뀐다.
 * 숫자는 모두 글에 있는 값이다. 1MW·모선 저항 0.1mΩ은 가정, 54V 한계·45%·30%는 공급자 주장이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "센터 짓기", "직류 전력"], origin: { x: 222, y: 247 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const RACK = (role: string): ShortNode => N("rack", "AI 랙 한 대", role, C[0], R[0], "accent");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-dc-hvdc",
  tag: "15장 직류 전력",
  question: "1MW 랙, 전기는 어떻게?",
  scenes: [
    {
      label: "커지는 랙",
      title: "랙 전력은 4~5kW에서 120kW, 그다음 1MW를 말한다",
      subtitle: "1절 · 출처가 다른 세 숫자",
      diagram: {
        nodes: [RACK("1MW 계획"), N("common", "흔한 랙", "4~5kW", C[1], R[0]), N("nvl", "NVL72", "약 120kW", C[1], R[1], "accent")],
        edges: [{ from: "common", to: "nvl", dir: "none" }, { from: "nvl", to: "rack" }],
        pulses: [{ from: "nvl", to: "rack", kind: "request" }],
        zoom: ZOOM,
        highlight: ["rack"],
      },
      takeaway: "**AI 랙 한 대**의 전력이 1MW로 향한다",
      narration: "시설에서 가장 흔한 랙은 4~5kW, NVL72 한 대는 약 120kW다. 엔비디아는 Kyber의 1MW 계획을 말하는데, 세 숫자는 답하는 질문이 서로 다르다.",
      mentions: ["AI 랙 한 대", "NVL72", "1MW"],
    },
    {
      label: "전압",
      title: "같은 전력은 전압이 오르면 전류가 준다",
      subtitle: "2절 · 전력 = 전압 × 전류",
      diagram: {
        nodes: [RACK("1MW(가정)"), N("volt", "전압", "올린다", C[1], R[0], "accent"), N("cur", "전류", "줄어든다", C[1], R[1], "store")],
        edges: [{ from: "rack", to: "volt" }, { from: "volt", to: "cur" }],
        pulses: [{ from: "rack", to: "volt", kind: "request" }],
        marks: [{ x: 70, y: 100, text: "발열은 전류²", tone: "muted" }],
        zoom: ZOOM,
        highlight: ["volt", "cur"],
      },
      takeaway: "**전압**을 올리면 **전류**와 발열이 준다",
      narration: "전력은 전압에 전류를 곱한 값이다. 같은 1MW를 보내면서 전압을 올리면 전류가 줄고, 발열은 전류의 제곱이라 더 크게 준다.",
      mentions: ["전압", "전류", "1MW"],
    },
    {
      label: "모선",
      title: "1MW는 50V에서 20,000A, 800V에서 1,250A다",
      subtitle: "3절 · 같은 모선 0.1mΩ(가정)",
      diagram: {
        nodes: [RACK("1MW"), N("b50", "50V 모선", "20,000A", C[1], R[0], "warn"), N("b800", "800V 모선", "1,250A", C[1], R[1], "accent")],
        edges: [{ from: "rack", to: "b50" }, { from: "b50", to: "b800", dir: "none" }],
        pulses: [{ from: "rack", to: "b50", kind: "request" }],
        marks: [{ x: 70, y: 100, text: "발열 256분의 1", tone: "accent" }],
        zoom: ZOOM,
        highlight: ["b800"],
      },
      takeaway: "발열은 **800V 모선**에서 256분의 1이다",
      narration: "1MW를 50V 모선으로 보내면 20,000A, 800V 모선으로는 1,250A다. 같은 저항이라면 발열은 40kW에서 약 0.16kW로 준다.",
      mentions: ["50V 모선", "800V 모선", "20,000A", "1,250A"],
    },
    {
      label: "한계",
      title: "54V 방식은 200kW 넘으면 한계라고 주장한다",
      subtitle: "4절 · 엔비디아의 서술",
      diagram: {
        nodes: [RACK("MW급 가정"), N("v54", "54V 방식", "200kW 부근", C[1], R[0], "warn"), N("shelf", "전력 선반", "64U 차지", C[1], R[1]), N("cu", "모선 구리", "최대 200kg", C[0], R[1])],
        edges: [{ from: "rack", to: "v54" }, { from: "v54", to: "shelf" }, { from: "shelf", to: "cu" }],
        pulses: [{ from: "rack", to: "v54", kind: "request" }],
        zoom: ZOOM,
        highlight: ["shelf", "cu"],
      },
      takeaway: "**전력 선반**이 랙 높이를 차지한다는 주장이다",
      narration: "엔비디아는 54V 방식이 200kW 부근에서 한계에 닿고, MW급이면 전력 선반이 64U를 차지하며 모선 구리가 최대 200kg 든다고 주장한다.",
      mentions: ["54V 방식", "전력 선반", "모선 구리"],
    },
    {
      label: "옆 랙",
      title: "변환 장치를 옆 랙으로 빼고 고전압 직류를 보낸다",
      subtitle: "5절 · 전압은 둘로 갈린다",
      diagram: {
        nodes: [RACK("전부 GPU"), N("side", "옆 랙", "AC→DC", C[1], R[0], "accent"), N("v400", "±400V", "구글·MS·메타", C[1], R[1]), N("v800", "800V", "엔비디아", C[0], R[1])],
        edges: [{ from: "side", to: "rack" }, { from: "side", to: "v400" }, { from: "v400", to: "v800", dir: "none" }],
        pulses: [{ from: "side", to: "rack", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["side"],
      },
      takeaway: "**옆 랙**이 변환을 맡고, ±400V와 800V가 갈린다",
      narration: "전력 부품을 옆 랙으로 빼면 AI 랙 한 대를 가속기로 채울 수 있다. 구글 쪽은 ±400V, 엔비디아는 800V를 말하며 표준은 정해지지 않았다.",
      mentions: ["옆 랙", "AI 랙 한 대", "±400V", "800V"],
    },
    {
      label: "평활",
      title: "출렁이는 전력은 랙 안에서 먼저 받는다",
      subtitle: "6절 · 상한, 커패시터, 번 모드",
      diagram: {
        nodes: [RACK("출렁이는 GPU"), N("cap", "커패시터", "GPU당 65J", C[1], R[0], "accent"), N("burn", "번 모드", "서서히 내림", C[1], R[1]), N("peak", "계통 피크", "최대 30%↓", C[0], R[1], "store")],
        edges: [{ from: "rack", to: "cap", dir: "both" }, { from: "cap", to: "burn", dir: "none" }, { from: "burn", to: "peak" }],
        pulses: [{ from: "rack", to: "cap", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["cap", "peak"],
      },
      takeaway: "**커패시터**가 짧은 오르내림을 깎는다",
      narration: "시작은 전력 상한을 단계로 올리고, 중간은 커패시터가, 끝은 번 모드가 받는다. 계통 피크가 최대 30% 줄었다는 것은 엔비디아의 단일 랙 비교다.",
      mentions: ["커패시터", "번 모드", "계통 피크"],
    },
    {
      label: "조건",
      title: "구리 45%와 256분의 1은 다른 비교다",
      subtitle: "7절 · 주장을 조건과 함께 읽기",
      diagram: {
        nodes: [RACK("1MW"), N("nv", "구리 45%", "공급자 주장", C[1], R[0], "warn"), N("calc", "검산 40%", "도체 수와 전류", C[1], R[1], "accent"), N("heat", "256분의 1", "발열의 답", C[0], R[1])],
        edges: [{ from: "nv", to: "calc", dir: "none" }, { from: "calc", to: "heat", dir: "none" }],
        marks: [{ x: 144, y: 150, text: "415V 대 800V", tone: "muted" }],
        zoom: ZOOM,
        highlight: ["calc"],
      },
      takeaway: "**구리 45%**는 검증된 값이 아니다",
      narration: "교류 415V와 800V 직류를 같은 전류밀도로 검산하면 40% 안팎이 나와 구리 45%와 크기가 비슷하다. 조건이 달라 검증은 아니고, 256분의 1은 발열의 답이다.",
      mentions: ["구리 45%", "256분의 1", "검산"],
    },
  ],
};
