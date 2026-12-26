import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/** 본문 대응: black-box. 전력 = 전압 × 전류에서 전류가 구리와 발열을 정한다. */
export const VOLTAGE_HEAD_SHORT: ShortExplainerSpec = {
  id: "dch-volt",
  tag: "랙 직류 배전",
  question: "전압을 왜 올릴까?",
  scenes: [
    {
      label: "곱셈",
      title: "전력은 전압에 전류를 곱한 값이다",
      subtitle: "랙 1MW(가정)",
      diagram: {
        nodes: [N("volt", "전압", "낮다", C[0], R[0], "accent"), N("cur", "전류", "커진다", C[1], R[0], "warn"), N("power", "전력", "1MW 고정", C[1], R[1])],
        edges: [{ from: "volt", to: "cur", dir: "both" }, { from: "cur", to: "power" }],
        highlight: ["power"],
      },
      takeaway: "전력이 같으면 **전압**이 낮을수록 **전류**가 크다",
      narration: "랙이 1MW를 쓰고 모선의 전압이 낮으면 전류가 그만큼 커진다. 전력은 전압에 전류를 곱한 값이기 때문이다.",
      mentions: ["전압", "전류", "1MW"],
    },
    {
      label: "모선",
      title: "전류가 구리 굵기와 발열을 정한다",
      subtitle: "버스바: 랙 안의 굵은 구리 막대",
      diagram: {
        nodes: [N("cur", "전류", "커진다", C[0], R[0], "warn"), N("bar", "모선 구리", "굵기", C[1], R[0]), N("heat", "발열", "전류²", C[1], R[1], "accent")],
        edges: [{ from: "cur", to: "bar" }, { from: "cur", to: "heat" }],
        pulses: [{ from: "cur", to: "heat", kind: "payload" }],
        highlight: ["bar", "heat"],
      },
      takeaway: "**발열**은 전류의 제곱에 비례한다",
      narration: "구리의 굵기와 발열이 모두 전류에 달려 있다. 발열은 전류의 제곱에 비례한다.",
      mentions: ["전류", "발열", "구리"],
    },
    {
      label: "올리기",
      title: "전압을 올리면 전류보다 발열이 더 크게 준다",
      subtitle: "50V에서 800V로",
      diagram: {
        nodes: [N("v50", "50V", "20,000A", C[0], R[0], "muted"), N("v800", "800V", "1,250A", C[1], R[0], "accent"), N("heat", "발열", "더 크게 감소", C[1], R[1], "store")],
        edges: [{ from: "v50", to: "v800" }, { from: "v800", to: "heat" }],
        pulses: [{ from: "v50", to: "v800", kind: "payload" }],
        marks: [{ x: 70, y: 100, text: "전압을 올림", tone: "muted" }],
        highlight: ["v800"],
      },
      takeaway: "랙을 키우는 길은 **전압**을 올리는 쪽이다",
      narration: "같은 1MW가 50V에서는 20,000A, 800V에서는 1,250A가 된다. 그래서 랙을 키우는 길은 전압을 올리는 쪽으로 이어진다.",
      mentions: ["20,000A", "1,250A", "전압"],
    },
  ],
};
