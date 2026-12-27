import type { Article } from "../types";

export const disputeResolutionArticles: Article[] = [
  {
    slug: "settlement-and-access",
    title: "재판하지 않은 분쟁에도 법은 어떻게 작동할까",
    subcategory: "disp-settlement",
    sections: [
      { id: "overview", title: "1,200만원을 청구했다고 그 금액이 합의금은 아니다" },
      { id: "settlement-range", title: "합의 범위는 두 사람의 재판 대안값 사이에서 열린다" },
      { id: "no-overlap", title: "합의가 깨지는 까닭은 고집보다 겹치지 않는 대안값일 수 있다" },
      { id: "selection", title: "재판 기록은 전체 분쟁의 축소판이 아니다" },
      { id: "shadow", title: "법 규칙은 재판의 예상 결과를 타고 협상에 들어온다" },
      { id: "access", title: "권리가 있어도 법원에 못 가면 협상 대안은 약해진다" },
      { id: "procedure", title: "사적 합의, 법원 조정, 판결은 끝나는 방식도 효력도 다르다" },
      { id: "boundary", title: "합의율보다 먼저 물을 것: 대안값은 어떻게 만들어졌나" },
    ],
    component: () => import("@/pages/articles/dispute-resolution/settlement-and-access"),
  },
];
