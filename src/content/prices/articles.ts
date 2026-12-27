import type { Article } from "../types";

export const pricesArticles: Article[] = [
  {
    slug: "supply-demand-and-equilibrium",
    title: "서로의 사정을 몰라도 가격이 정해지는 이유",
    subcategory: "price-equilibrium",
    sections: [
      {
        id: "overview",
        title: "가온과 나루가 거래하던 곳에 사람이 더 오면",
      },
      {
        id: "demand-side",
        title: "1. 가격이 7이면 누가 살까?",
      },
      {
        id: "supply-side",
        title: "2. 가격이 7이면 누가 팔까?",
      },
      {
        id: "adjustment",
        title: "3. 사려는 사람이 네 명 더 많으면",
      },
      {
        id: "shift-vs-move",
        title: "4. 똑같이 8이 돼도 한쪽만 유지되는 이유",
      },
      {
        id: "boundary",
        title: "가격이 7로 정해지면 누가 이득일까?",
      },
    ],
    component: () =>
      import("@/pages/articles/prices/supply-demand-and-equilibrium"),
  },
  {
    slug: "surplus-and-efficiency",
    title: "거래에서 생긴 이득은 누구에게 돌아갈까?",
    subcategory: "price-welfare",
    sections: [
      {
        id: "overview",
        title: "가격 7에 사고팔고 나면",
      },
      {
        id: "two-surpluses",
        title: "1. 사는 쪽과 파는 쪽에 각각 남는 몫",
      },
      {
        id: "total-surplus",
        title: "2. 한 거래에서 양쪽의 몫을 더하면",
      },
      {
        id: "price-cap",
        title: "3. 가격을 5로 묶으면 이득은 어디로 갈까?",
      },
      {
        id: "not-fairness",
        title: "4. 합이 12면 공정하게 나눈 걸까?",
      },
      {
        id: "boundary",
        title: "사람마다 다른 금액을 누가 모았을까?",
      },
    ],
    component: () => import("@/pages/articles/prices/surplus-and-efficiency"),
  },
  {
    slug: "prices-as-information",
    title: "가격 하나로 열두 사람이 결정하는 법",
    subcategory: "price-information",
    sections: [
      {
        id: "overview",
        title: "열두 사람의 숫자를 누가 다 알까?",
      },
      {
        id: "dispersed",
        title: "1. 두 줄을 적는 데 필요한 정보",
      },
      {
        id: "sufficient",
        title: "2. 가격 8만 보고 내리는 결정",
      },
      {
        id: "three-roles",
        title: "3. 재료가 귀해졌다는 소식과 가격 인상",
      },
      {
        id: "central-calculation",
        title: "4. 숫자를 모으는 사이에 비용이 오르면",
      },
      {
        id: "boundary",
        title: "가격에 담기지 않은 비용도 있다",
      },
    ],
    component: () => import("@/pages/articles/prices/prices-as-information"),
  },
];
