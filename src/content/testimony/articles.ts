import type { Article } from "../types";

export const testimonyArticles: Article[] = [
  {
    slug: "speeches-were-reconstructed",
    title: "연설문은 그가 지어 적은 것이라고 본인이 밝혔다",
    subcategory: "who-wrote",
    sections: [
      {
        id: "overview",
        title: "책에 실린 연설, 그가 판단해 다시 쓴 말",
      },
      {
        id: "two-kinds",
        title: "1. 한 책 안의 성격이 다른 두 가지",
      },
      {
        id: "speeches",
        title: "2. 기억으로 옮길 수 없어 다시 쓴 연설",
      },
      {
        id: "events",
        title: "3. 사건은 자기 인상조차 믿지 않고 시험했다",
      },
      {
        id: "why-they-diverge",
        title: "4. 목격자들이 갈리는 두 가지 이유",
      },
      {
        id: "handoff",
        title: "다음은 믿지 않으면서 적는 경우",
      },
    ],
    component: () =>
      import("@/pages/articles/testimony/speeches-were-reconstructed"),
  },
  {
    slug: "told-but-not-believed",
    title: "믿지 않는 이야기도 적는다고 그는 규칙으로 적었다",
    subcategory: "two-accounts",
    sections: [
      {
        id: "overview",
        title: "아르고스가 빠진 까닭을 적은 답은 셋",
      },
      {
        id: "three-accounts",
        title: "부품 1. 같은 일을 두고 책에 함께 실린 세 설명",
      },
      {
        id: "tags",
        title: "부품 2. 셋을 가르는 꼬리표",
      },
      {
        id: "two-duties",
        title: "부품 3. 전할 의무와 믿을 의무는 따로",
      },
      {
        id: "scope",
        title: "부품 4. 책 전체에 걸린다고 못 박은 규칙",
      },
      {
        id: "handoff",
        title: "다음은 적은 사람이 그 자리에 있었던 경우",
      },
    ],
    component: () => import("@/pages/articles/testimony/told-but-not-believed"),
  },
  {
    slug: "the-writer-was-there",
    title: "한쪽에서 싸운 사람이 적은 기록을 읽는 법",
    subcategory: "two-accounts",
    sections: [
      {
        id: "overview",
        title: "한쪽에서 싸운 사람이 쓴 전쟁사",
      },
      {
        id: "not-enough",
        title: "1. 없던 사람과 있던 사람, 다르게 틀린다",
      },
      {
        id: "own-position",
        title: "2. 어느 편에 있었는지 글머리에 적는다",
      },
      {
        id: "split",
        title: "3. 사실과 애도, 누가 나눠 읽나",
      },
      {
        id: "hostile-witness",
        title: "4. 적장을 증인으로 세운 대목",
      },
      {
        id: "audience",
        title: "5. 전쟁을 겪은 사람이 읽는다면",
      },
      {
        id: "handoff",
        title: "다음은 사료에 적힌 숫자",
      },
    ],
    component: () => import("@/pages/articles/testimony/the-writer-was-there"),
  },
];
