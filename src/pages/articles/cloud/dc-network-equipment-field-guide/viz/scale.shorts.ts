import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/** 본문 대응: scale-examples. 랙 몇 개·수십 랙은 가정, GPU 128장·1,024장은 한 공급자 참조 설계. */
const NODES: readonly ShortNode[] = [
  { id: "few", label: "랙 몇 개", role: "리프 2 + 관리 1", x: C[0], y: R[0] },
  { id: "tens", label: "수십 랙", role: "리프-스파인", x: C[0], y: R[1] },
  { id: "g1", label: "GPU 128장", role: "800G 2 + 관리 2", x: C[0], y: R[2], tone: "accent" },
  { id: "om", label: "광 모듈", role: "약 240개", x: C[1], y: R[2], tone: "warn" },
  { id: "g8", label: "GPU 1,024장", role: "60 + 관리 32", x: C[0], y: R[3], tone: "accent" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "few", to: "tens" },
  { from: "tens", to: "g1" },
  { from: "g1", to: "g8" },
  { from: "g1", to: "om", dir: "none" },
];

export const SCALE_SHORT: ShortExplainerSpec = {
  id: "dcnet-scale-steps",
  tag: "규모 · 장비 수",
  question: "규모가 크면 몇 대일까?",
  scenes: [
    {
      label: "몇 랙",
      title: "랙마다 같은 묶음",
      subtitle: "서버 수십 대(가정)",
      diagram: grow(NODES, EDGES, 1, { marks: [{ x: 144, y: 130, text: "리프 쌍을 경계에 바로", anchor: "middle" }] }),
      takeaway: "**랙 몇 개**면 랙마다 리프 2 + 관리 1이다",
      narration: "랙 몇 개 규모에서는 랙마다 리프 2 + 관리 1과 콘솔 서버를 두고 경계에 바로 붙인다.",
      mentions: ["랙 몇 개", "리프 2 + 관리 1"],
    },
    {
      label: "수십",
      title: "두 층 구조로 간다",
      subtitle: "서버 수백~천 대(가정)",
      diagram: grow(NODES, EDGES, 2, {}),
      takeaway: "**수십 랙**부터는 리프-스파인 두 층이다",
      narration: "수십 랙이 되면 리프-스파인 구조로 가며, 리프 상향 8개면 스파인은 최대 8대다.",
      mentions: ["수십 랙", "리프-스파인"],
    },
    {
      label: "128장",
      title: "서버 16대 AI 구성",
      subtitle: "한 공급자 참조 설계",
      diagram: grow(NODES, EDGES, 4, { highlight: ["g1", "om"] }),
      takeaway: "**GPU 128장**은 스위치 넷에 모듈이 약 240개다",
      narration: "GPU 128장 구성은 800G 2 + 관리 2로 네 대뿐인데, 광 모듈은 약 240개가 든다.",
      mentions: ["GPU 128장", "광 모듈", "약 240개"],
    },
    {
      label: "1,024장",
      title: "서버 128대 AI 구성",
      subtitle: "두 망에 평면 두 개",
      diagram: grow(NODES, EDGES, 5, {}),
      takeaway: "**GPU 1,024장**은 800G 60대와 관리 32대다",
      narration: "GPU 1,024장이면 800G 스위치가 60 + 관리 32대까지 늘어난다.",
      mentions: ["GPU 1,024장", "60 + 관리 32"],
    },
  ],
};
