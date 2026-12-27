import type { Article } from "../types";

export const saasAccessArticles: Article[] = [
  {
    slug: "private-access-inbound-closure",
    title: "사내 도구를 인터넷에 열지 않고 쓰려면",
    subcategory: "saas-access",
    sections: [
      { id: "overview", title: "사내 도구를 인터넷에 열지 않고 쓰려면" },
      {
        id: "reach-scope",
        title: "대역 전체와 서비스 하나의 차이",
        subsections: [{ id: "lateral-reach", title: "내부 요청의 인증을 생략하면 생기는 일" }],
      },
      { id: "outbound-connector", title: "안쪽에서 먼저 연결하는 커넥터" },
      { id: "private-endpoint", title: "소비자 네트워크 안에 둔 사설 주소" },
      {
        id: "per-request-decision",
        title: "누가 어떤 기기로 무엇을 요청했을까?",
        subsections: [{ id: "credential-lifetime", title: "자격 증명 수명이 짧아지면 철회는 어떻게 달라질까?" }],
      },
      { id: "access-gate", title: "받는 포트를 닫은 뒤에도 무엇을 확인할까?" },
    ],
    component: () => import("@/pages/articles/saas/private-access-inbound-closure"),
  },
];
