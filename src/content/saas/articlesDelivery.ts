import type { Article } from "../types";

export const saasDeliveryArticles: Article[] = [
  {
    slug: "anycast-delivery-continuity",
    title: "서버가 멈춰도 요청이 끊기지 않으려면",
    subcategory: "saas-delivery",
    sections: [
      { id: "overview", title: "서버가 멈춰도 요청이 끊기지 않으려면" },
      {
        id: "anycast-routing",
        title: "여러 지점이 같은 주소를 알리면 어디로 갈까?",
        subsections: [{ id: "catchment-flip", title: "경로가 흔들리면 기존 연결은 어떻게 될까?" }],
      },
      {
        id: "site-balancing",
        title: "지점 안에서 연결을 맡을 서버 고르기",
        subsections: [{ id: "connection-affinity", title: "옮겨 간 연결을 직전 담당 서버로 되돌리는 법" }],
      },
      { id: "health-and-drain", title: "무엇을 고장으로 볼까?" },
      { id: "correlated-change", title: "모든 지점이 같은 변경을 한꺼번에 받으면" },
      { id: "continuity-gate", title: "무중단을 판단하려면 어느 시간을 재야 할까?" },
    ],
    component: () => import("@/pages/articles/saas/anycast-delivery-continuity"),
  },
];
