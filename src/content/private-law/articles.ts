import type { Article } from "../types";

export const privateLawArticles: Article[] = [
  {
    slug: "contract-and-enforceable-promise",
    title: "법이 지켜 주는 약속은 어떤 약속일까",
    subcategory: "priv-contract",
    sections: [
      {
        id: "overview",
        title: "강제할 곳이 생기면 약속은 어떻게 달라질까",
      },
      {
        id: "which-promises",
        title: "부품 1. 지켜 주는 약속을 가르는 체",
      },
      {
        id: "remedy-choice",
        title: "부품 2. 이행을 시킬까, 돈을 물릴까",
      },
      {
        id: "damages",
        title: "부품 3. 배상액이 가르는 이행과 파기",
      },
      {
        id: "incomplete",
        title: "부품 4. 계약서가 다 적지 못하는 미래",
      },
      {
        id: "boundary",
        title: "두 사람 사이에만 미치는 힘",
      },
    ],
    component: () =>
      import("@/pages/articles/private-law/contract-and-enforceable-promise"),
  },
  {
    slug: "property-and-entitlement",
    title: "소유는 무엇을 주고 무엇을 요구할까",
    subcategory: "priv-property",
    sections: [
      {
        id: "overview",
        title: "약속한 적 없는 사람에게도 미치는 권리",
      },
      {
        id: "publicity",
        title: "부품 1. 지키라고 하려면 먼저 알 수 있어야 한다",
      },
      {
        id: "bundle",
        title: "부품 2. 소유는 여러 권능의 묶음",
      },
      {
        id: "two-protections",
        title: "부품 3. 지키는 방식 둘, 무엇으로 고를까?",
      },
      {
        id: "forced-transfer",
        title: "부품 4. 동의 없이 옮기는 제도가 놓이는 자리",
      },
      {
        id: "boundary",
        title: "누구의 것인지 정해도 사고는 남는다",
      },
    ],
    component: () =>
      import("@/pages/articles/private-law/property-and-entitlement"),
  },
  {
    slug: "tort-and-accident-cost",
    title: "사고의 비용은 누가 질까",
    subcategory: "priv-tort",
    sections: [
      {
        id: "overview",
        title: "아무도 가져가려 하지 않았는데 생기는 손해",
      },
      {
        id: "where-loss-sits",
        title: "부품 1. 그냥 두면 손해는 난 자리에 남는다",
      },
      {
        id: "how-much-care",
        title: "부품 2. 얼마나 조심해야 하는지 계산하기",
      },
      {
        id: "which-rule",
        title: "부품 3. 규칙이 바뀌면 조심하는 쪽도 바뀐다",
      },
      {
        id: "scope",
        title: "부품 4. 어디까지가 그 사고의 손해일까",
      },
      {
        id: "boundary",
        title: "값을 주고받는 것으로 정리되지 않는 영역",
      },
    ],
    component: () =>
      import("@/pages/articles/private-law/tort-and-accident-cost"),
  },
];
