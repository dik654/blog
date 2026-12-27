import type { Article } from "../types";

export const firmsArticles: Article[] = [
  {
    slug: "why-firms-exist",
    title: "여섯 가지 일 중 회사가 직접 맡을 일은 몇 개일까?",
    subcategory: "firm-boundary",
    sections: [
  {
    "id": "overview",
    "title": "1. 부품을 검사할 때마다 새로 협상해야 할까?"
  },
  {
    "id": "black-box",
    "title": "2. 외부에 주문할 때와 직원에게 배정할 때"
  },
  {
    "id": "case",
    "title": "3. 모두 맡기면 24, 모두 직접 하면 21"
  },
  {
    "id": "picture",
    "title": "4. 회사 안으로 한 가지씩 옮기면 얼마나 들까?"
  },
  {
    "id": "need",
    "title": "5. 가격을 묻고 약속을 확인하는 데 드는 돈"
  },
  {
    "id": "names",
    "title": "6. 거래비용과 내부 조정 비용, 기업의 경계"
  },
  {
    "id": "cost-of-market",
    "title": "7. 넷째 일을 어디에 맡겨도 합계가 18인 이유"
  },
  {
    "id": "one-contract",
    "title": "8. 어디까지 나중에 정할 수 있을까?"
  },
  {
    "id": "source",
    "title": "9. 코스는 시장을 쓰는 데 드는 비용부터 묻는다"
  },
  {
    "id": "boundary",
    "title": "10. 한 가지 더 직접 할 때 더하고 뺄 비용"
  },
  {
    "id": "what-moves",
    "title": "11. 직접 하는 일이 늘면 회사가 더 잘하게 된 걸까?"
  },
  {
    "id": "limits",
    "title": "12. 처음 한 번 설립비를 내야 한다면"
  },
  {
    "id": "specific-assets",
    "title": "13. 전용 설비가 필요하면 외부 비용 b가 4에서 5로 오르는 이유"
  },
  {
    "id": "handoff",
    "title": "14. 같은 일을 마칠 때까지 얼마가 드는지 비교한다"
  }
  ],
    component: () => import("@/pages/articles/firms/why-firms-exist"),
  },
  {
    slug: "scale-and-cost-structure",
    title: "부품 20개와 100개에 어느 설비가 더 쌀까?",
    subcategory: "firm-pricing",
    sections: [
  {
    "id": "overview",
    "title": "1. 부품 20개와 100개에 같은 설비를 고를까?"
  },
  {
    "id": "black-box",
    "title": "2. 같은 기간에 같은 부품을 만들 때 드는 돈"
  },
  {
    "id": "case",
    "title": "3. 20개에 200, 140, 320이 드는 세 가지 방법"
  },
  {
    "id": "picture",
    "title": "4. 5개와 10개, 20개와 80개, 100개를 한 표에서 본다"
  },
  {
    "id": "need",
    "title": "5. B를 계속 써도 평균은 내려간다"
  },
  {
    "id": "names",
    "title": "6. 고정비와 변동비, 평균비용은 어떻게 다를까?"
  },
  {
    "id": "roundabout",
    "title": "7. 60을 낼지 고를 때와 이미 냈을 때"
  },
  {
    "id": "minimum-market",
    "title": "8. 처음에 더 쓴 돈을 한 개당 절약액으로 나눈다"
  },
  {
    "id": "all-methods",
    "title": "9. 준비 비용이 큰 순서대로 설비를 바꿀까?"
  },
  {
    "id": "differentiation",
    "title": "10. 세 곳의 주문 30개씩을 모아 90개를 만든다"
  },
  {
    "id": "market-is-produced",
    "title": "11. 만들 수 있는 양과 살 수 있는 양은 서로 영향을 준다"
  },
  {
    "id": "not-monopoly",
    "title": "12. 생산비 계산으로 판매자가 몇 곳 남을지 알 수 있을까?"
  },
  {
    "id": "handoff",
    "title": "13. 같은 설비로 아낀 돈과 설비를 바꿔 아낀 돈"
  }
  ],
    component: () =>
      import("@/pages/articles/firms/scale-and-cost-structure"),
  },
  {
    slug: "market-power-and-markup",
    title: "값을 내려 더 팔면 이익도 늘어날까?",
    subcategory: "firm-pricing",
    sections: [
  {
    "id": "overview",
    "title": "1. 하나 더 팔았는데 남는 돈이 줄었다"
  },
  {
    "id": "black-box",
    "title": "2. 가격마다 몇 개가 팔리고 얼마가 들까?"
  },
  {
    "id": "case",
    "title": "3. 3개와 4개를 팔 때 매출과 이익"
  },
  {
    "id": "picture",
    "title": "4. 새로 받은 9에서 앞의 세 개로 덜 받은 3을 뺀다"
  },
  {
    "id": "why",
    "title": "5. 매출만 보거나 한 개 더 팔 가격만 보면"
  },
  {
    "id": "names",
    "title": "6. 수요와 한계수입, 한계비용은 각각 무엇을 셀까?"
  },
  {
    "id": "facing-demand",
    "title": "7. 판매자가 여럿이면 가격을 정할 힘이 없을까?"
  },
  {
    "id": "marginal-revenue",
    "title": "8. 한 개 더 팔 때의 차이와 한 점의 변화율"
  },
  {
    "id": "stopping-point",
    "title": "9. 이익이 가장 큰 수량은 왜 3일까?"
  },
  {
    "id": "cournot-source",
    "title": "10. 쿠르노의 식에서 매출과 생산비를 나누는 이유"
  },
  {
    "id": "markup-size",
    "title": "11. 최적점에서 마크업과 탄력성은 어떻게 이어질까?"
  },
  {
    "id": "elasticity-comparison",
    "title": "12. 수요가 달라질 때와 비용이 달라질 때"
  },
  {
    "id": "what-is-lost",
    "title": "13. 생산자에게 넘어간 9와 사라진 잉여 4.5"
  },
  {
    "id": "limits",
    "title": "14. 생산 한도와 진입 비용, 시장 제도가 바뀐다면"
  },
  {
    "id": "handoff",
    "title": "15. 가격과 판매량에서 남는 돈까지"
  }
  ],
    component: () =>
      import("@/pages/articles/firms/market-power-and-markup"),
  },
];
