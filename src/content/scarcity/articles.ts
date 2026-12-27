import type { Article } from "../types";

export const scarcityArticles: Article[] = [
  {
    slug: "scarcity-and-opportunity-cost",
    title: "무엇을 고르면 무엇을 포기할까?",
    subcategory: "scar-choice",
    sections: [
      {
        id: "overview",
        title: "토요일 오후 세 시간을 어디에 쓸까",
      },
      {
        id: "why-choose",
        title: "1. 부족하면 언제나 골라야 할까?",
      },
      {
        id: "opportunity-cost",
        title: "2. 케이크 하나를 구울 때 포기한 빵",
      },
      {
        id: "margin",
        title: "3. 빵을 한 판 더 구울까?",
      },
      {
        id: "sunk",
        title: "4. 이미 낸 재료비는 어디에 적을까?",
      },
      {
        id: "boundary",
        title: "혼자 고른 뒤에 남는 질문",
      },
    ],
    component: () =>
      import("@/pages/articles/scarcity/scarcity-and-opportunity-cost"),
  },
  {
    slug: "gains-from-trade",
    title: "두 가지를 다 잘해도 일을 나누는 까닭",
    subcategory: "scar-exchange",
    sections: [
      {
        id: "overview",
        title: "가온이 두 가지를 다 맡으면 어떨까?",
      },
      {
        id: "two-advantages",
        title: "1. 하루에 구운 양과 한 개에 든 비용",
      },
      {
        id: "trade-range",
        title: "2. 케이크 한 개를 빵 몇 판과 바꿀까?",
      },
      {
        id: "where-gain-comes-from",
        title: "3. 더 얻은 두 판은 어디서 나왔을까?",
      },
      {
        id: "transaction-cost",
        title: "4. 물건을 옮기고 약속을 지키는 비용",
      },
      {
        id: "boundary",
        title: "1판과 2판 사이에서 어디로 정해질까?",
      },
    ],
    component: () => import("@/pages/articles/scarcity/gains-from-trade"),
  },
];
