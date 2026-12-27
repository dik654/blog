import type { Article } from "../types";

export const philosophyOfScienceArticles: Article[] = [{
  slug: "evidence-models-and-causal-explanation",
  title: "예측이 맞는 모형과 원인을 설명하는 모형은 같은 검사를 받지 않는다",
  subcategory: "philosophy-of-science-explanation",
  sections: [
    { id: "overview", title: "많이 맞히면 원인을 안 것일까" },
    { id: "black-box", title: "관측·모형·예측·개입의 연결" },
    { id: "case", title: "우산 판매와 사고, 100일의 기록" },
    { id: "picture", title: "비와 우산 판매는 왜 함께 움직일까" },
    { id: "need", title: "무엇을 바꿔야 할지 알려 주는 설명" },
    { id: "names", title: "증거·모형·상관·인과 설명" },
    { id: "mechanism", title: "판매를 줄일 때와 비를 막을 때" },
    { id: "source", title: "법칙만으로는 설명의 방향을 고르지 못한다" },
    { id: "comparison", title: "목적에 따라 달라지는 좋은 설명" },
    { id: "limits", title: "실험할 수 없는 대상, 여러 수준의 설명" },
  ],
  component: () => import("@/pages/articles/philosophy-of-science/evidence-models-and-causal-explanation"),
}];
