import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/** 본문 대응: rack-math. 서버 20대 일반 랙(가정): 링크 40, 상향 8, 본체 약 60%, 서버 링크를 광으로 바꾸면 약 48%. */
const NODES: readonly ShortNode[] = [
  { id: "srv", label: "서버 20대", role: "25G 두 포트씩", x: C[0], y: R[0] },
  { id: "leaf", label: "리프 A·B", role: "서버 링크 40", x: C[0], y: R[1], tone: "accent" },
  { id: "up", label: "상향 모듈", role: "랙 쪽 끝 8개", x: C[1], y: R[1] },
  { id: "body", label: "본체 비중", role: "DAC면 약 60%", x: C[0], y: R[2], tone: "store" },
  { id: "opt", label: "서버 링크 광", role: "본체 약 48%", x: C[1], y: R[2], tone: "warn" },
  { id: "ai", label: "AI 랙", role: "비율이 뒤집힘", x: C[0], y: R[3] },
];
const EDGES: readonly ShortEdge[] = [
  { from: "srv", to: "leaf", label: "40" },
  { from: "leaf", to: "up", dir: "none" },
  { from: "leaf", to: "body", dir: "none" },
  { from: "body", to: "opt", dashed: true },
];

export const RACK_MATH_SHORT: ShortExplainerSpec = {
  id: "dcnet-rack-ratio",
  tag: "랙 계산 · 본체의 몫",
  question: "본체는 총비용의 몇 %일까?",
  scenes: [
    {
      label: "링크",
      title: "서버 링크부터 센다",
      subtitle: "20대 × 2포트",
      diagram: grow(NODES, EDGES, 2, { pulses: [{ from: "srv", to: "leaf", kind: "payload" }] }),
      takeaway: "서버 링크는 20 × 2 = **40**개다",
      narration: "서버 20대가 리프 A·B에 25G를 하나씩 꽂으면 서버 링크는 40개다.",
      mentions: ["서버 20대", "리프 A·B", "40"],
    },
    {
      label: "상향",
      title: "랙 쪽 상향 끝",
      subtitle: "리프 2대 × 4",
      diagram: grow(NODES, EDGES, 3, {}),
      takeaway: "랙 쪽 **상향 모듈**은 8개다",
      narration: "리프마다 100G 상향이 4개라서 랙 쪽에 드는 상향 모듈은 8개다.",
      mentions: ["상향 모듈", "8개"],
    },
    {
      label: "본체",
      title: "DAC로 이은 기본 구성",
      subtitle: "(리프 2 + 관리 1) ÷ 합",
      diagram: grow(NODES, EDGES, 4, {}),
      takeaway: "**본체 비중**은 약 60%다",
      narration: "서버 링크를 DAC로 이으면 스위치 세 대의 본체 비중이 합의 약 60%다.",
      mentions: ["본체 비중", "약 60%"],
    },
    {
      label: "광",
      title: "서버 링크를 25G 광으로",
      subtitle: "스위치 쪽 모듈 40개 추가",
      diagram: grow(NODES, EDGES, 5, {}),
      takeaway: "**서버 링크 광**이면 본체가 약 48%로 준다",
      narration: "서버 링크 광으로 바꾸면 합은 약 1.26배가 되고 본체 몫은 약 48%로 내려간다.",
      mentions: ["서버 링크 광", "약 48%"],
    },
    {
      label: "AI",
      title: "800G 랙은 반대",
      subtitle: "상표 광이 본체를 넘는다",
      diagram: grow(NODES, EDGES, 6, {}),
      takeaway: "**AI 랙**은 비율이 뒤집힌다",
      narration: "800G 스위치를 상표 광으로 채우는 AI 랙은 본체보다 모듈이 커져 비율이 뒤집힌다.",
      mentions: ["AI 랙"],
    },
  ],
};
