import type { Article } from "../types";

export const epistemologyArticles: Article[] = [{
  slug: "knowledge-belief-and-luck",
  title: "맞힌 것과 안 것을 가르는 마지막 문턱은 우연이다",
  subcategory: "epistemology-knowledge",
  sections: [
    { id: "overview", title: "정답을 맞힌 것만으로는 안다고 할 수 없다" },
    { id: "black-box", title: "믿음·사실·근거, 그리고 사실에 닿은 경로" },
    { id: "case", title: "멈춘 시계 열 개, 맞는 것은 우연히 하나" },
    { id: "picture", title: "정답과 판단 경로, 두 줄로 놓고 보기" },
    { id: "need", title: "근거를 더해도 행운은 남을 수 있다" },
    { id: "names", title: "네 개의 이름: 믿음·참·정당화·인식적 행운" },
    { id: "mechanism", title: "12시 정각, 같은 시계를 끝까지 따라가면" },
    { id: "source", title: "세 조건을 흔든 게티어의 짧은 반례" },
    { id: "comparison", title: "신뢰성·안전성·지적 성품은 다른 곳을 고친다" },
    { id: "limits", title: "네 번째 조건 하나로 닫히지 않는 경계" },
  ],
  component: () => import("@/pages/articles/epistemology/knowledge-belief-and-luck"),
}];
