import type { Article } from "../types";

export const politicalPhilosophyArticles: Article[] = [{
  slug: "consent-liberty-and-legitimate-power",
  title: "다수의 결정도 동의·권리·해악의 검사를 통과해야 정당하다",
  subcategory: "political-philosophy-legitimacy",
  sections: [
    { id: "overview", title: "규칙이 유익하다고 강제할 권리까지 생기지는 않는다" },
    { id: "black-box", title: "결정·적용·이의 제기·수정의 네 자리" },
    { id: "case", title: "100가구의 야간 영업 규칙 표결" },
    { id: "picture", title: "찬성표의 수와 영향받는 권리는 따로 놓는다" },
    { id: "need", title: "결정은 내려야 하고, 진 사람도 구성원으로 남는다" },
    { id: "names", title: "동의·정당성·자유·해악 원칙이라는 이름" },
    { id: "mechanism", title: "60대 40은 어떤 길을 거쳐 정당한 규칙이 되는가?" },
    { id: "source", title: "로크의 동의와 재산 보호를 원문에서 확인하기" },
    { id: "comparison", title: "밀의 해악 원칙이 다시 좁히는 다수의 간섭 범위" },
    { id: "limits", title: "실제 동의·불평등·공공재가 단순 표결을 어렵게 만든다" },
  ],
  component: () => import("@/pages/articles/political-philosophy/consent-liberty-and-legitimate-power"),
}];
