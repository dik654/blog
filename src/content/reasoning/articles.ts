import type { Article } from "../types";

export const reasoningArticles: Article[] = [{
  slug: "argument-and-counterexample",
  title: "그럴듯한 말, 결론은 정말 따라올까?",
  subcategory: "reasoning-arguments",
  sections: [
    { id: "overview", title: "결론과 근거 사이의 다리" },
    { id: "black-box", title: "주장을 전제와 결론으로 나누기" },
    { id: "case", title: "가게 100곳에서 찾은 빈틈" },
    { id: "picture", title: "참인 문장, 따라오는 관계" },
    { id: "need", title: "맞는 결론도 나쁜 추론에서 나올까?" },
    { id: "names", title: "전제·결론·타당성·건전성이라는 이름" },
    { id: "mechanism", title: "두 추론 형식에 넣은 가게 A" },
    { id: "source", title: "아리스토텔레스가 가른 논증과 증명" },
    { id: "comparison", title: "묵가의 원인 구분과 조건" },
    { id: "limits", title: "불확실한 전제와 숨은 선택" },
  ],
  component: () => import("@/pages/articles/reasoning/argument-and-counterexample"),
}];
