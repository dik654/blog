import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: link-width. 협상 결과를 LnkCap·LnkSta로 견주고, 낮은 폭의 천장을 계산한다. 값은 본문의 설명용 계산이다. */

export const LINK_WIDTH_SHORT: ShortExplainerSpec = {
  id: "devio-width",
  tag: "장치 I/O 경로 진단",
  question: "x16인데 x8이라면?",
  scenes: [
    {
      label: "협상",
      title: "켜질 때 폭과 속도를 정한다",
      subtitle: "접촉이 나쁘면 낮은 값에서 끝난다",
      diagram: {
        nodes: [
          { id: "slot", label: "슬롯", role: "x16 지원", x: C[0], y: R[0], tone: "base" },
          { id: "dev", label: "장치", role: "x16 지원", x: C[1], y: R[0], tone: "base" },
          { id: "neg", label: "협상", role: "낮게 끝나기도 한다", x: C[0], y: R[1], tone: "accent", w: 284 },
        ],
        edges: [{ from: "slot", to: "neg", dir: "forward" }],
        pulses: [{ from: "slot", to: "neg", kind: "request" }],
        highlight: ["neg"],
      },
      takeaway: "**협상**이 낮게 끝나도 오류는 없다",
      narration: "슬롯과 장치는 켜질 때 폭과 속도를 협상한다. 접촉이 나쁘면 협상이 실패하는 대신 낮은 값에서 끝나고, 그대로 오류 없이 돈다.",
      mentions: ["슬롯", "장치", "협상"],
    },
    {
      label: "견주기",
      title: "능력과 현재를 나란히 읽는다",
      subtitle: "lspci의 두 줄",
      diagram: {
        nodes: [
          { id: "slot", label: "슬롯", role: "x16 지원", x: C[0], y: R[0], tone: "base" },
          { id: "dev", label: "장치", role: "x16 지원", x: C[1], y: R[0], tone: "base" },
          { id: "neg", label: "협상", role: "낮게 끝나기도 한다", x: C[0], y: R[1], tone: "base", w: 284 },
          { id: "cap", label: "LnkCap", role: "x16, 32GT/s", x: C[0], y: R[2], tone: "accent" },
          { id: "sta", label: "LnkSta", role: "x8, 16GT/s", x: C[1], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "neg", to: "cap", dir: "forward" }],
        pulses: [{ from: "neg", to: "cap", kind: "request" }],
        highlight: ["cap", "sta"],
      },
      takeaway: "**LnkSta**가 LnkCap보다 낮은지 본다",
      narration: "lspci는 낼 수 있는 값을 LnkCap, 지금 붙은 값을 LnkSta로 보여 준다. 그림은 낮게 붙은 예이며 현재 쪽에 downgraded가 붙는다.",
      mentions: ["LnkCap", "LnkSta"],
    },
    {
      label: "천장",
      title: "폭이 절반이면 천장도 절반",
      subtitle: "5세대, 헤더를 빼기 전",
      diagram: {
        nodes: [
          { id: "slot", label: "슬롯", role: "x16 지원", x: C[0], y: R[0], tone: "base" },
          { id: "dev", label: "장치", role: "x16 지원", x: C[1], y: R[0], tone: "base" },
          { id: "neg", label: "협상", role: "낮게 끝나기도 한다", x: C[0], y: R[1], tone: "base", w: 284 },
          { id: "cap", label: "LnkCap", role: "x16, 32GT/s", x: C[0], y: R[2], tone: "base" },
          { id: "sta", label: "LnkSta", role: "x8, 16GT/s", x: C[1], y: R[2], tone: "warn" },
          { id: "x16", label: "x16 천장", role: "63.0 GB/s", x: C[0], y: R[3], tone: "accent" },
          { id: "x8", label: "x8 천장", role: "31.5 GB/s", x: C[1], y: R[3], tone: "warn" },
        ],
        edges: [{ from: "sta", to: "x8", dir: "forward" }],
        pulses: [{ from: "sta", to: "x8", kind: "request" }],
        highlight: ["x16", "x8"],
      },
      takeaway: "x16은 63.0, **x8**은 31.5 GB/s",
      narration: "5세대의 한 방향 상한은 x16 천장이 약 63.0 GB/s이고, x8 천장은 그 절반인 31.5 GB/s다. 헤더를 빼기 전의 값이다.",
      mentions: ["x16 천장", "x8 천장", "63.0", "31.5"],
    },
    {
      label: "NIC",
      title: "400Gb/s NIC는 50 GB/s를 원한다",
      subtitle: "x8 슬롯이면 63%까지",
      diagram: {
        nodes: [
          { id: "slot", label: "슬롯", role: "x16 지원", x: C[0], y: R[0], tone: "base" },
          { id: "dev", label: "장치", role: "x16 지원", x: C[1], y: R[0], tone: "base" },
          { id: "neg", label: "협상", role: "낮게 끝나기도 한다", x: C[0], y: R[1], tone: "base", w: 284 },
          { id: "cap", label: "LnkCap", role: "x16, 32GT/s", x: C[0], y: R[2], tone: "base" },
          { id: "sta", label: "LnkSta", role: "x8, 16GT/s", x: C[1], y: R[2], tone: "warn" },
          { id: "x16", label: "x16 천장", role: "63.0 GB/s", x: C[0], y: R[3], tone: "base" },
          { id: "x8", label: "x8 천장", role: "NIC의 63%", x: C[1], y: R[3], tone: "warn" },
        ],
        highlight: ["x8"],
      },
      takeaway: "x8 슬롯의 NIC는 선속도의 **63%**까지다",
      narration: "400Gb/s NIC는 50 GB/s를 낼 수 있는데, x8 슬롯에 꽂히면 x8 천장에 걸려 선속도의 63%까지만 낸다.",
      mentions: ["x8 천장", "63%"],
    },
  ],
};
