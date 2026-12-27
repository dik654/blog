import type { Article } from "../types";

export const saasEdgeArticles: Article[] = [
  {
    slug: "edge-request-defense-pipeline",
    title: "요청 하나가 원 서버에 닿기까지",
    subcategory: "saas-edge",
    sections: [
      { id: "overview", title: "앞에서 거를수록 왜 비용이 적게 들까?" },
      {
        id: "packet-layer",
        title: "커널의 일반 처리 경로에 들어가기 전에 거르는 이유",
        subsections: [{ id: "fingerprint-rule", title: "표본에서 공통 지문을 찾아 규칙으로 쓴다" }],
      },
      { id: "request-layer", title: "요청을 읽을 때 더 드는 비용" },
      {
        id: "client-signals",
        title: "연결을 맺는 방식에서 얻는 단서",
        subsections: [{ id: "score-and-action", title: "신호를 점수로 모으면 어디서부터 막을까?" }],
      },
      { id: "origin-protection", title: "원 서버는 누구의 연결을 받아야 할까?" },
      { id: "tradeoff-gate", title: "경로마다 달라지는 차단 기준" },
    ],
    component: () => import("@/pages/articles/saas/edge-request-defense-pipeline"),
  },
];
