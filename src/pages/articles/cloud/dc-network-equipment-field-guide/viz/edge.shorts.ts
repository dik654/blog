import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/** 본문 대응: edge-router. 경로 약 110만(2026-12-25 한 관측점), 하드웨어 200만, 라이선스 상한 25만 6천. */
const NODES: readonly ShortNode[] = [
  { id: "peer", label: "BGP 상대", role: "통신사·교환점", x: C[0], y: R[0] },
  { id: "edge", label: "경계 라우터", role: "경로를 받는다", x: C[0], y: R[1], tone: "accent" },
  { id: "tbl", label: "인터넷 경로", role: "약 110만", x: C[1], y: R[1], tone: "store" },
  { id: "hw", label: "하드웨어 200만", role: "여유 약 45%", x: C[1], y: R[2] },
  { id: "lic", label: "라이선스 상한", role: "25만 6천", x: C[0], y: R[2], tone: "warn" },
  { id: "def", label: "기본 경로", role: "길이 하나면", x: C[0], y: R[3], tone: "muted" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "peer", to: "edge", label: "BGP" },
  { from: "tbl", to: "edge", dir: "none" },
  { from: "tbl", to: "hw", dir: "none" },
  { from: "edge", to: "lic", dir: "none" },
];

export const EDGE_SHORT: ShortExplainerSpec = {
  id: "dcnet-route-table",
  tag: "경계 라우터 · 경로표",
  question: "인터넷 경로를 다 담을까?",
  scenes: [
    {
      label: "자리",
      title: "밖과 경로를 주고받는 자리",
      subtitle: "속도와 매체가 다른 회선",
      diagram: grow(NODES, EDGES, 2, { pulses: [{ from: "peer", to: "edge", kind: "request" }] }),
      takeaway: "**경계 라우터**는 BGP로 경로를 받는다",
      narration: "경계 라우터는 BGP 상대인 통신사와 교환점, 다른 데이터센터에서 경로를 받는다.",
      mentions: ["경계 라우터", "BGP 상대"],
    },
    {
      label: "110만",
      title: "전체 경로표의 크기",
      subtitle: "2026-12-25 한 관측점",
      diagram: grow(NODES, EDGES, 3, {}),
      takeaway: "**인터넷 경로**는 IPv4 약 110만 개다",
      narration: "2026-12-25 한 관측점의 인터넷 경로는 IPv4 활성 기준 약 110만 개였다.",
      mentions: ["인터넷 경로", "약 110만"],
    },
    {
      label: "여유",
      title: "200만을 담는 장비",
      subtitle: "(200 − 110) ÷ 200",
      diagram: grow(NODES, EDGES, 4, {}),
      takeaway: "**하드웨어 200만**이면 여유가 약 45%다",
      narration: "하드웨어 200만 장비는 (200 − 110) ÷ 200으로 여유가 약 45%다.",
      mentions: ["하드웨어 200만", "약 45%"],
    },
    {
      label: "상한",
      title: "라이선스가 더 낮게 막는다",
      subtitle: "기능 묶음에 따라",
      diagram: grow(NODES, EDGES, 5, {}),
      takeaway: "**라이선스 상한**이 25만 6천이면 그게 사양이다",
      narration: "하드웨어가 커도 라이선스 상한이 25만 6천이면 거기까지만 쓸 수 있다.",
      mentions: ["라이선스 상한", "25만 6천"],
    },
    {
      label: "기본",
      title: "전체 표가 필요 없을 수도",
      subtitle: "회선이 한두 개일 때",
      diagram: grow(NODES, EDGES, 6, {}),
      takeaway: "나가는 길이 하나면 **기본 경로**로 된다",
      narration: "회선이 한두 개라 길이 하나로 정해지면 전체 경로표 없이 기본 경로만 받아도 된다.",
      mentions: ["기본 경로"],
    },
  ],
};
