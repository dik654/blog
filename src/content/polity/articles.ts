import type { Article } from "../types";

export const polityArticles: Article[] = [
  {
    slug: "collective-choice-problem",
    title: "각자 고르면 되는 일과 하나로 정해야 하는 일",
    subcategory: "polity-collective",
    sections: [
      {
        id: "overview",
        title: "하나만 있을 수 있는 결정을 다루는 일",
      },
      {
        id: "two-kinds-of-choice",
        title: "부품 1. 남을 빼놓을 수 있는가",
      },
      {
        id: "free-riding",
        title: "부품 2. 각자 따지면 왜 아무도 안 낼까",
      },
      {
        id: "self-governance",
        title: "부품 3. 강제 없이 버티는 조건",
        subsections: [
          { id: "scale-limit", title: "규모가 커지면 대부분 깨지는 조건" },
        ],
      },
      {
        id: "coercion",
        title: "부품 4. 강제가 새로 만드는 문제",
      },
      {
        id: "boundary",
        title: "시장의 실패가 정부의 성공은 아니다",
      },
    ],
    component: () => import("@/pages/articles/polity/collective-choice-problem"),
  },
  {
    slug: "state-and-legitimacy",
    title: "강제력을 한 곳에 몰아주고 정당성으로 묶는다",
    subcategory: "polity-state",
    sections: [
      {
        id: "overview",
        title: "같은 힘이 보호도 하고 약탈도 한다면 무엇이 가를까",
      },
      {
        id: "why-monopoly",
        title: "부품 1. 강제력이 여럿이면 누가 맞는지 정할 곳이 없다",
      },
      {
        id: "protection-or-predation",
        title: "부품 2. 몰린 힘은 지켜 주기도, 빼앗기도 한다",
      },
      {
        id: "legitimacy",
        title: "부품 3. 순응이 흔할수록 줄어드는 통치의 힘",
      },
      {
        id: "state-capacity",
        title: "부품 4. 받아들여지는 것과 실제로 할 수 있는 것",
      },
      {
        id: "boundary",
        title: "작동한다고 옳은 것은 아니며, 이 구분이 다음 글로 이어진다",
      },
    ],
    component: () => import("@/pages/articles/polity/state-and-legitimacy"),
  },
];
