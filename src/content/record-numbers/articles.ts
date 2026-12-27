import type { Article } from "../types";

export const recordNumbersArticles: Article[] = [
  {
    slug: "how-the-army-was-counted",
    title: "170만이라는 수가 어떤 절차로 나왔는지 적혀 있다",
    subcategory: "counting",
    sections: [
      {
        id: "overview",
        title: "170만이라고 적은 다음 줄에 세는 방법이 있다",
      },
      {
        id: "two-numbers",
        title: "적지 못한 수와 적을 수 있던 수",
      },
      {
        id: "procedure",
        title: "눈금을 만드는 일, 채우는 일",
      },
      {
        id: "what-was-counted",
        title: "세어진 것은 사람일까, 1만이라는 단위일까",
      },
      {
        id: "where-it-slips",
        title: "표기 단위 1만보다 클 수 있는 총오차",
      },
      {
        id: "handoff",
        title: "세려고 적지 않은 숫자",
      },
    ],
    component: () =>
      import("@/pages/articles/record-numbers/how-the-army-was-counted"),
  },
  {
    slug: "what-the-total-cannot-tell",
    title: "총계는 센 수가 아니라 계산한 수다",
    subcategory: "counting",
    sections: [
      {
        id: "overview",
        title: "528만 3220, 수와 계산이 함께 남았다",
      },
      {
        id: "ingredients",
        title: "부품 1. 비율과 어림 여섯 개를 쌓은 총계",
      },
      {
        id: "tags",
        title: "부품 2. 재료마다 붙은 수의 종류",
      },
      {
        id: "last-digits",
        title: "부품 3. 끝자리 3220은 어디서 왔을까",
      },
      {
        id: "the-check",
        title: "부품 4. 셀 수 없다고 적은 자리, 맞지 않는 검산",
      },
      {
        id: "handoff",
        title: "다음은 세려고 적은 것이 아닌 숫자",
      },
    ],
    component: () =>
      import("@/pages/articles/record-numbers/what-the-total-cannot-tell"),
  },
  {
    slug: "numbers-that-command",
    title: "재기 위한 숫자가 아니라 시키기 위한 숫자",
    subcategory: "what-numbers-do",
    sections: [
      {
        id: "overview",
        title: "세어서 나온 수가 아니다",
      },
      {
        id: "rungs",
        title: "부품 1. 한 사다리 안에서 바뀌는 답의 종류",
      },
      {
        id: "same-ladder",
        title: "부품 2. 배상에도 사례금에도 쓰인 10 · 5 · 2",
      },
      {
        id: "four-kinds",
        title: "부품 3. 네 종류는 서로 다른 기준을 쓴다",
      },
      {
        id: "reading-prices",
        title: "부품 4. 정해진 값은 치러진 값일까?",
      },
      {
        id: "handoff",
        title: "다음 물음: 남은 것과 사라진 것",
      },
    ],
    component: () =>
      import("@/pages/articles/record-numbers/numbers-that-command"),
  },
];
