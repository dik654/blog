import type { Article } from "../types";

export const marketFailureArticles: Article[] = [
  {
    slug: "externalities-and-social-cost",
    title: "생산자가 적지 않은 비용은 누가 낼까?",
    subcategory: "mf-externality",
    sections: [
      {
        id: "overview",
        title: "네 번째 물건을 만들 때 이웃이 잃는 것",
      },
      {
        id: "two-costs",
        title: "1. 비용 7과 비용 9는 어떻게 다를까?",
      },
      {
        id: "overproduction",
        title: "2. 몇 개째부터 손해일까?",
      },
      {
        id: "pricing-in",
        title: "3. 한 개를 만들 때마다 2를 더 내면",
      },
      {
        id: "bargaining",
        title: "4. 넷째를 만들 권리를 놓고 협상한다면",
      },
      {
        id: "boundary",
        title: "비용도 모르고 상대도 찾을 수 없다면",
      },
    ],
    component: () =>
      import("@/pages/articles/market-failure/externalities-and-social-cost"),
  },
  {
    slug: "public-goods-and-commons",
    title: "가로등은 모자라고 호수에 배는 넘치는 이유",
    subcategory: "mf-commons",
    sections: [
      {
        id: "overview",
        title: "가로등을 세우면 누가 돈을 낼까?",
      },
      {
        id: "vertical-sum",
        title: "1. 같은 불빛을 세 사람이 누리면",
      },
      {
        id: "revelation",
        title: "2. 얼마를 얻는지 물으면 그대로 답할까?",
      },
      {
        id: "congestion",
        title: "3. 호수에는 왜 배가 너무 많이 들어올까?",
      },
      {
        id: "excluding",
        title: "4. 요금을 받으면 두 문제를 다 풀 수 있을까?",
      },
      {
        id: "boundary",
        title: "가로등 둘과 배 네 척을 누가 정할까?",
      },
    ],
    component: () =>
      import("@/pages/articles/market-failure/public-goods-and-commons"),
  },
  {
    slug: "information-asymmetry",
    title: "좋은 중고차가 시장에서 사라지는 이유",
    subcategory: "mf-information",
    sections: [
      {
        id: "overview",
        title: "차를 팔 사람만 품질을 안다면",
      },
      {
        id: "pooling",
        title: "1. 여섯 대의 차에 같은 가격을 부르면",
      },
      {
        id: "unravelling",
        title: "2. 가격을 8까지 올리면 네 대가 팔릴까?",
      },
      {
        id: "signaling",
        title: "3. 말로 구별하지 못하면 무엇을 보여 줄까?",
      },
      {
        id: "hidden-action",
        title: "4. 계약한 뒤 조심할 이유가 달라지면",
      },
      {
        id: "boundary",
        title: "구별하려고 쓴 비용까지 빼면",
      },
    ],
    component: () =>
      import("@/pages/articles/market-failure/information-asymmetry"),
  },
];
