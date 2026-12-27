import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/** 본문 대응: price-kinds. 정가 표시를 1로 둔 판매 표시 약 0.7·0.44, 공공 협동 계약의 최소 35% 할인. */
const NODES: readonly ShortNode[] = [
  { id: "list", label: "정가", role: "list · MSRP", x: C[0], y: R[0], tone: "accent" },
  { id: "sale", label: "판매점 표시", role: "약 0.7 · 0.44", x: C[0], y: R[1] },
  { id: "comp", label: "호환", role: "서드파티 제품", x: C[0], y: R[2] },
  { id: "used", label: "중고 · 리퍼", role: "한 세대 전", x: C[0], y: R[3], tone: "muted" },
  { id: "disc", label: "최소 할인", role: "35% 이상", x: C[1], y: R[1], tone: "store" },
  { id: "sup", label: "지원 계약", role: "연 3.1~6.7%", x: C[1], y: R[2], tone: "warn" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "list", to: "sale", dir: "none" },
  { from: "sale", to: "comp", dir: "none", dashed: true },
  { from: "comp", to: "used", dir: "none", dashed: true },
  { from: "disc", to: "sale", dir: "none", dashed: true },
];

export const PRICE_SHORT: ShortExplainerSpec = {
  id: "dcnet-price-kinds",
  tag: "가격 · 네 종류",
  question: "같은 장비 값이 왜 여럿일까?",
  scenes: [
    {
      label: "정가",
      title: "출발점은 정가",
      subtitle: "list나 MSRP로 적힌 값",
      diagram: grow(NODES, EDGES, 1, { marks: [{ x: 144, y: 130, text: "이 값을 1로 두고 비교", anchor: "middle" }] }),
      takeaway: "**정가**는 출발점일 뿐이다",
      narration: "정가는 공급자나 리셀러가 list나 MSRP라고 적은 값이다.",
      mentions: ["정가", "MSRP"],
    },
    {
      label: "판매",
      title: "판매점이 공개한 값",
      subtitle: "한 Cisco 25G 리프",
      diagram: grow(NODES, EDGES, 2, {}),
      takeaway: "**판매점 표시**는 정가의 약 0.7과 0.44였다",
      narration: "한 모델에서 정가를 1로 두면 두 리셀러의 판매점 표시가 약 0.7과 0.44였다.",
      mentions: ["판매점 표시", "0.7", "0.44"],
    },
    {
      label: "다른 값",
      title: "호환과 중고",
      subtitle: "물건 자체가 다른 값",
      diagram: grow(NODES, EDGES, 4, { highlight: ["comp", "used"] }),
      takeaway: "**호환**과 **중고 · 리퍼**는 따로 부른다",
      narration: "호환은 서드파티 제품의 값이고, 중고 · 리퍼는 한 세대 전이나 재생품의 값이다.",
      mentions: ["호환", "중고 · 리퍼"],
    },
    {
      label: "할인",
      title: "근거가 있는 것은 하한뿐",
      subtitle: "한 공공 협동 계약",
      diagram: grow(NODES, EDGES, 5, {}),
      takeaway: "공개 근거는 **최소 할인** 35% 이상까지다",
      narration: "한 공공 협동 계약은 Cisco 하드웨어와 소프트웨어의 최소 할인을 정가의 35% 이상으로 적었다.",
      mentions: ["최소 할인", "35% 이상"],
    },
    {
      label: "지원",
      title: "해마다 붙는 지원 계약",
      subtitle: "한 HPE 100G 스위치",
      diagram: grow(NODES, EDGES, 6, {}),
      takeaway: "**지원 계약**도 해마다 값에 들어간다",
      narration: "한 HPE 스위치의 지원 계약은 등급에 따라 본체의 연 3.1~6.7%였다.",
      mentions: ["지원 계약", "3.1~6.7%"],
    },
  ],
};
