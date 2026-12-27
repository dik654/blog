import type { CategoryBook } from "./types";

export const SAAS_BOOK: CategoryBook = {
  category: "saas",
  title: "SaaS 요청의 경로",
  description: "사용자가 보낸 요청 하나를 따라간다. 앞단에서 무엇을 거를지, 지점이 멈추면 어디로 옮길지, 내부 서비스라면 누구에게 어디까지 허용할지 차례로 따진다.",
  goals: [{ goal: "필요한 요청만 골라 장애가 나도 계속 전달하고 싶다", volume: "delivery" }],
  volumes: [
    {
      id: "delivery",
      title: "요청 전달",
      question: "정상 요청을 막지 않으면서 필요한 서비스까지 어떻게 보낼까?",
      howToRead: [
        "여러 지점이 같은 주소로 요청을 나눠 받는다. 한곳에 트래픽이 몰릴 때와 한 지점이 멈출 때 이 구조가 어떻게 쓰이는지 비교한다.",
        "원 서버가 직접 연결을 받지 않아도 요청은 도착한다. 같은 원리를 사내 도구에 적용한 뒤 사용자에게 허용한 범위까지 확인한다.",
      ],
      guides: [{ kind: "article", route: "saas/edge-request-defense-pipeline", label: "요청을 받는 앞단에서 무엇을 알 수 있을까?" }],
      parts: [
        {
          id: "request-path",
          title: "요청 한 건의 경로",
          summary: "같은 요청이라도 어디서 검사하느냐에 따라 비용이 다르다. 통과시킨 요청이 갈 곳을 고르고 그곳에서 허용할 작업을 정한다.",
          chapters: [
            {
              id: "service-boundary",
              title: "엣지에서 서비스까지",
              summary: "결제 요청과 공개 문서의 차단 기준을 나눈다. 장애가 나면 기존 연결이 살아남는지, 사설 서비스라면 필요한 자원 하나에만 닿는지 확인한다.",
              opening: "practice",
              source: {
                kind: "list",
                main: ["edge-request-defense-pipeline", "anycast-delivery-continuity", "private-access-inbound-closure"],
              },
            },
          ],
        },
      ],
    },
  ],
};
