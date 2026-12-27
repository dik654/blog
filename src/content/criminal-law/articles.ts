import type { Article } from "../types";

export const criminalLawArticles: Article[] = [
  {
    slug: "crime-and-punishment-purpose",
    title: "왜 국가가 직접 벌할까",
    subcategory: "crim-punishment",
    sections: [
      { id: "overview", title: "물건을 돌려받아도 국가의 일은 남는다" },
      { id: "four-reasons", title: "유죄 뒤에도 형벌의 목적은 하나가 아니다" },
      { id: "deterrence", title: "형량이 아니라 선택의 기대값을 따지는 억제 모형" },
      { id: "why-severity-fails", title: "곱이 같아도 적발 가능성과 엄벌은 다른 정책", subsections: [{ id: "marginal-deterrence", title: "H가 이미 훔치기로 했다면 무엇이 다음 행동을 막을까?" }] },
      { id: "legality", title: "행동한 뒤에 금지를 만들어 거꾸로 적용할 수는 없다" },
      { id: "boundary", title: "형벌의 목적을 정해도 H의 유죄는 아직 나오지 않는다" },
    ],
    component: () => import("@/pages/articles/criminal-law/crime-and-punishment-purpose"),
  },
  {
    slug: "procedure-and-proof",
    title: "얼마나 확실해야 벌할 수 있을까",
    subcategory: "crim-procedure",
    sections: [
      { id: "overview", title: "H를 의심할 이유와 H를 벌할 수 있다는 결론은 다르다" },
      { id: "two-errors", title: "같은 H 사건, 두 방향의 판정 오류" },
      { id: "threshold", title: "숫자 문턱은 법이 아닌 오류 배분의 사고실험" },
      { id: "burden", title: "무죄 추정, 증명 책임, 증명 기준의 서로 다른 역할" },
      { id: "how-evidence", title: "증거의 힘과 증거를 쓸 수 있는지는 왜 별도 문턱일까?" },
      { id: "boundary", title: "합리적 의심 없음은 숫자가 아니라 공개해야 할 판단 이유다" },
    ],
    component: () => import("@/pages/articles/criminal-law/procedure-and-proof"),
  },
];
