import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: black-box·small-case(같은 1MW를 50V·800V로). 숫자는 ../../dc-rack-hvdc-power.tsx 머리 주석의 공유 숫자:
 * 1MW(가정) ÷ 50V = 20,000A, ÷ 800V = 1,250A(16분의 1), 모선 저항 0.1mΩ(가정)이면 발열 40kW 대 약 0.16kW(256분의 1).
 */
export const BUSBAR_CURRENT_SHORT: ShortExplainerSpec = {
  id: "dc-busbar-i",
  tag: "랙 직류 배전",
  question: "같은 1MW를 50V로 보내면 전류가 얼마일까?",
  scenes: [
    {
      label: "랙",
      title: "랙 하나가 1MW를 쓴다고 해 봅니다",
      subtitle: "미래 랙에 대한 가정",
      diagram: {
        nodes: [{ id: "rack", label: "랙", role: "1MW", x: C[0], y: R[0], w: 284, tone: "accent" }],
        marks: [{ x: 144, y: 72, text: "전력은 전압 곱하기 전류", anchor: "middle" }, { x: 144, y: 96, text: "전압이 낮으면 전류가 큼", anchor: "middle", tone: "muted" }],
        highlight: ["rack"],
      },
      takeaway: "랙 하나가 **1MW**를 쓴다고 가정합니다",
      narration: "랙 하나가 1MW를 쓴다고 가정합니다. 전력은 전압에 전류를 곱한 값이라서 같은 전력을 보낼 때 전압이 낮으면 전류가 그만큼 커집니다.",
      mentions: ["랙", "1MW"],
    },
    {
      label: "50V",
      title: "50V 모선이면 전류가 2만 A입니다",
      subtitle: "1,000,000W를 50V로 나눈 값",
      diagram: {
        nodes: [
          { id: "rack", label: "랙", role: "1MW", x: C[0], y: R[0], tone: "muted" },
          { id: "b50", label: "50V 모선", role: "20,000A", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "rack", to: "b50" }],
        pulses: [{ from: "b50", to: "rack", kind: "payload" }],
        marks: [{ x: 144, y: 104, text: "지금 랙 안 모선 전압", anchor: "middle", tone: "muted" }],
        highlight: ["b50"],
      },
      takeaway: "**50V 모선**이면 **20,000A**가 흐릅니다",
      narration: "50V 모선으로 1MW를 보내면 전류는 20,000A입니다. 구리 단면과 발열이 모두 이 전류에 달려 있습니다.",
      mentions: ["50V 모선", "20,000A"],
    },
    {
      label: "800V",
      title: "800V면 같은 전력이 1,250A로 줄어듭니다",
      subtitle: "전압이 16배이므로 전류는 16분의 1",
      diagram: {
        nodes: [
          { id: "rack", label: "랙", role: "1MW", x: C[0], y: R[0], tone: "muted" },
          { id: "b50", label: "50V 모선", role: "20,000A", x: C[1], y: R[0], tone: "muted" },
          { id: "b800", label: "800V 모선", role: "1,250A", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "rack", to: "b800" }],
        pulses: [{ from: "b800", to: "rack", kind: "payload" }],
        marks: [{ x: 144, y: 148, text: "전류 16분의 1", anchor: "middle", tone: "accent" }, { x: 144, y: 172, text: "엔비디아가 제시한 전압", anchor: "middle", tone: "muted" }],
        highlight: ["b800"],
      },
      takeaway: "**800V 모선**이면 **1,250A**, 전류가 16분의 1입니다",
      narration: "800V로 올리면 1MW의 전류는 1,250A입니다. 전압이 50V의 16배이므로 전류는 16분의 1이 됩니다.",
      mentions: ["800V 모선", "1,250A", "16분의 1"],
    },
    {
      label: "발열",
      title: "발열은 전류의 제곱이라 256분의 1입니다",
      subtitle: "모선 저항 0.1mΩ(가정)",
      diagram: {
        nodes: [
          { id: "b50", label: "50V 모선", role: "40kW 발열", x: C[0], y: R[0], tone: "muted" },
          { id: "b800", label: "800V 모선", role: "0.16kW", x: C[1], y: R[0], tone: "accent" },
          { id: "heat", label: "발열비", role: "256분의 1", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "b50", to: "heat", dir: "none" }, { from: "b800", to: "heat", dir: "none" }],
        marks: [{ x: 144, y: 148, text: "발열은 I² × R", anchor: "middle" }, { x: 144, y: 172, text: "20,000² 대 1,250²", anchor: "middle", tone: "muted" }],
        highlight: ["heat"],
      },
      takeaway: "**발열비**는 전류 비의 제곱인 **256분의 1**",
      narration: "같은 모선 저항 0.1mΩ을 가정하면 50V에서는 40kW, 800V에서는 약 0.16kW가 열이 됩니다. 발열이 전류의 제곱에 비례해서 전류가 16분의 1이면 256분의 1입니다.",
      mentions: ["발열비", "256분의 1", "40kW", "0.16kW"],
    },
    {
      label: "주장",
      title: "실제 절감은 공급자가 다르게 말합니다",
      subtitle: "모선 단면 말고도 변환 단계가 들어갑니다",
      diagram: {
        nodes: [
          { id: "claim", label: "공급자 주장", role: "구리 45%", x: C[0], y: R[0], tone: "accent" },
          { id: "model", label: "단순 계산", role: "256분의 1", x: C[1], y: R[0], tone: "muted" },
        ],
        edges: [{ from: "claim", to: "model", dir: "none" }],
        marks: [{ x: 144, y: 72, text: "교류 415V 대비 구리 45%", anchor: "middle" }, { x: 144, y: 96, text: "다른 이유는 본문 7절", anchor: "middle", tone: "muted" }],
        highlight: ["claim"],
      },
      takeaway: "**공급자 주장**의 구리 **45%** 절감은 단순 계산과 같지 않습니다",
      narration: "엔비디아는 800V 직류가 교류 415V 대비 구리를 45% 줄인다고 주장하는데, 식으로 구한 256분의 1과는 다른 비교입니다. 두 숫자가 다른 이유는 본문에서 따로 풉니다.",
      mentions: ["공급자 주장", "구리 45%", "단순 계산", "256분의 1"],
    },
  ],
};
