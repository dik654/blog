import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: bits — 값당 비트와 27B 모델의 바이트(설명용 가정, 1GB = 10^9바이트). */
const MX: ShortNode = { id: "mx", label: "표준 MX", role: "블록당 값 32개", x: C[0], y: R[0], tone: "base" };
const NV: ShortNode = { id: "nv", label: "NVFP4", role: "블록당 값 16개", x: C[1], y: R[0], tone: "accent" };

export const FP4_BITS_SHORT: ShortExplainerSpec = {
  id: "fp4-bits-bytes",
  tag: "4비트 · 바이트",
  question: "값 하나는 몇 비트일까?",
  scenes: [
    {
      label: "표준",
      title: "값 32개가 배율 하나를 나눠 쓰면 값당 4.25비트다",
      subtitle: "4 + 8/32",
      diagram: {
        nodes: [MX],
        marks: [{ x: 144, y: R[1] + 24, text: "8 + 32×4 = 136비트", tone: "accent", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "값당 4.25비트", tone: "accent", anchor: "middle" }],
        highlight: ["mx"],
      },
      takeaway: "**표준 MX**는 값당 4.25비트다",
      narration: "표준 MX는 8비트 배율 하나를 값 32개가 나눠 써서 8 + 128 = 136비트, 값당 4.25비트다.",
      mentions: ["표준 MX", "4.25비트"],
    },
    {
      label: "NVFP4",
      title: "값 16개가 배율 하나를 나눠 쓰면 값당 4.5비트다",
      subtitle: "4 + 8/16",
      diagram: {
        nodes: [MX, NV],
        edges: [{ from: "mx", to: "nv", dir: "none", dashed: true }],
        marks: [{ x: 144, y: R[1] + 24, text: "8 + 16×4 = 72비트", tone: "accent", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "값당 4.5비트", tone: "accent", anchor: "middle" }],
        highlight: ["nv"],
      },
      takeaway: "**NVFP4**는 0.25비트를 더 낸다",
      narration: "NVFP4는 배율 하나를 값 16개가 나눠 써서 72비트, 값당 4.5비트다. 표준보다 약 6% 많다.",
      mentions: ["NVFP4", "4.5비트"],
    },
    {
      label: "27B",
      title: "27B 가중치는 14.3GB와 15.2GB다",
      subtitle: "16비트는 54.0GB",
      diagram: {
        nodes: [{ ...MX, role: "14.3GB" }, { ...NV, role: "15.2GB" }, { id: "bf", label: "BF16", role: "54.0GB", x: C[0], y: R[1], tone: "muted" }],
        marks: [{ x: 144, y: R[2] + 24, text: "FP8은 27.0GB", tone: "muted", anchor: "middle" }],
        highlight: ["mx", "nv"],
      },
      takeaway: "16비트 대비 **3.76배**와 3.56배다",
      narration: "27B 밀집 모델이면 BF16 54.0GB가 표준 MX 14.3GB, NVFP4 15.2GB가 되어 3.76배와 3.56배 작다.",
      mentions: ["BF16", "NVFP4", "표준 MX"],
    },
  ],
};
