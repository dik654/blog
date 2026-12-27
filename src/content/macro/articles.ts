import type { Article } from "../types";

export const macroArticles: Article[] = [
  {
    slug: "aggregation-and-composition",
    title: "모두가 아끼면 저축도 늘어날까?",
    subcategory: "macro-aggregate",
    sections: [
      {
        id: "overview",
        title: "빵을 덜 사면 누가 덜 벌까?",
      },
      {
        id: "spending-is-income",
        title: "1. 빵을 산 사람의 지출과 판 사람의 소득",
      },
      {
        id: "thrift",
        title: "2. 모두가 아껴도 저축은 왜 30일까?",
      },
      {
        id: "multiplier",
        title: "3. 처음 쓴 10이 소득을 50 늘리는 과정",
      },
      {
        id: "aggregates-hide",
        title: "4. 소득 합계가 100이어도 소비가 다른 이유",
      },
      {
        id: "boundary",
        title: "가격과 이자율도 움직이면",
      },
    ],
    component: () =>
      import("@/pages/articles/macro/aggregation-and-composition"),
  },
  {
    slug: "why-per-head-stalls",
    title: "식량이 늘어도 한 사람 몫은 줄 수 있다",
    subcategory: "macro-numbers",
    sections: [
      {
        id: "overview",
        title: "100년 뒤 7,700만 명분이 모자란다는 계산",
      },
      {
        id: "two-ratios",
        title: "1. 인구는 두 배씩, 식량은 700만 명분씩",
      },
      {
        id: "per-head",
        title: "2. 수확량을 인구로 나누면",
      },
      {
        id: "the-check",
        title: "3. 한 사람 몫이 줄면 인구도 영향을 받는다",
      },
      {
        id: "what-broke",
        title: "4. 지난 두 세기에는 어떤 가정이 맞지 않았을까?",
      },
      {
        id: "what-it-leaves",
        title: "5. 같은 땅에서 더 많이 거두려면",
      },
      {
        id: "handoff",
        title: "더한 숫자를 읽을 때 남은 세 가지 질문",
      },
    ],
    component: () => import("@/pages/articles/macro/why-per-head-stalls"),
  },
  {
    slug: "what-the-price-level-hides",
    title: "물가가 두 배가 된 원인을 식으로 알 수 있을까?",
    subcategory: "macro-numbers",
    sections: [
      {
        id: "overview",
        title: "돈 500만 달러로 1억 달러어치를 살 수 있을까?",
      },
      {
        id: "two-sides",
        title: "1. 설탕값 70센트를 양쪽에서 세어 보면",
      },
      {
        id: "velocity",
        title: "2. 같은 돈이 한 해에 몇 번 쓰였을까?",
      },
      {
        id: "four-knobs",
        title: "3. 세 수로 나머지 하나를 구한다",
      },
      {
        id: "not-a-cause",
        title: "4. 물가가 두 배가 되는 세 가지 경우",
      },
      {
        id: "what-to-ask",
        title: "5. 물가가 올랐을 때 더 물어야 할 것",
      },
      {
        id: "handoff",
        title: "다음에는 실업률을 구할 때 누구를 셀까?",
      },
    ],
    component: () =>
      import("@/pages/articles/macro/what-the-price-level-hides"),
  },
  {
    slug: "who-counts-as-unemployed",
    title: "실업률이 내리면 취업자가 늘었을까?",
    subcategory: "macro-numbers",
    sections: [
      {
        id: "overview",
        title: "일자리를 찾다 지친 사람은 실업률에 들어갈까?",
      },
      {
        id: "three-conditions",
        title: "1. 취업 여부, 구직 활동, 일을 시작할 수 있는지",
      },
      {
        id: "denominator",
        title: "2. 취업자 60명과 실업자 9명을 더한 분모",
      },
      {
        id: "four-measures",
        title: "3. 같은 100명에게서 네 지표가 나오는 이유",
      },
      {
        id: "moving-the-line",
        title: "4. 세 조건의 기준을 옮기면",
      },
      {
        id: "how-to-read",
        title: "5. 실업률이 내려가는 두 경로를 구별하려면",
      },
      {
        id: "handoff",
        title: "다음에는 국경을 넘는 거래의 조건을 본다",
      },
    ],
    component: () => import("@/pages/articles/macro/who-counts-as-unemployed"),
  },
  {
    slug: "what-ricardo-assumed",
    title: "리카도의 논증은 자본이 국경을 넘지 않는다는 전제 위에 있습니다",
    subcategory: "macro-numbers",
    sections: [
      {
        id: "overview",
        title: "포르투갈이 둘 다 더 잘 만드는데도 교역이 일어납니다",
      },
      {
        id: "inside-vs-outside",
        title: "부품 1. 같은 교환이 한 나라 안에서는 일어나지 않습니다",
      },
      {
        id: "the-assumption",
        title: "부품 2. 차이를 만드는 것은 자본이 국경을 넘기 어렵다는 것입니다",
      },
      {
        id: "if-it-moves",
        title: "부품 3. 전제가 풀리면 저자 자신이 다른 결론을 적습니다",
      },
      {
        id: "what-he-leaned-on",
        title: "부품 4. 전제를 떠받친 것은 사람의 마음과 제도였습니다",
      },
      {
        id: "handoff",
        title: "2단계를 여기서 닫습니다",
      },
    ],
    component: () => import("@/pages/articles/macro/what-ricardo-assumed"),
  },
  {
    slug: "global-capital-and-policy",
    title: "국가 정책은 국제 자금의 제약을 지나 환율·금리·자산값에 닿는다",
    subcategory: "macro-global",
    sections: [{"id": "overview", "title": "1. 다른 나라의 돈값이 내 사업의 지출을 바꿉니다"}, {"id": "black-box", "title": "2. 결정권과 돈의 경로를 함께 그립니다"}, {"id": "case", "title": "3. 1억 달러가 1000억 원에서 1200억 원으로 바뀝니다"}, {"id": "picture", "title": "4. 통화·만기·다시 정하는 날짜가 민감도를 만듭니다"}, {"id": "need", "title": "5. 환율을 붙잡으면 다른 곳에서 조정이 일어납니다"}, {"id": "names", "title": "6. 통화 불일치와 만기 연장은 다른 노출입니다"}, {"id": "mechanism", "title": "7. 은행의 조건 변화가 회사의 투자 예산에 닿습니다"}, {"id": "source", "title": "8. 국제 신용 통계는 개별 회사의 순위험을 보여 주지 않습니다"}, {"id": "comparison", "title": "9. 같은 달러 빚도 통화 제도에 따라 조정 경로가 다릅니다"}, {"id": "limits", "title": "10. 발표 뒤 움직인 가격이 모두 발표 때문에 움직인 것은 아닙니다"}],
    component: () => import("@/pages/articles/macro/global-capital-and-policy"),
  },
  {
    slug: "narratives-and-market-regimes",
    title: "대세는 사람들이 믿는 이야기와 실제 자금 제약이 서로를 바꿀 때 생긴다",
    subcategory: "macro-global",
    sections: [{"id": "overview", "title": "1. 좋은 미래 이야기가 주문과 사업비로 바뀌는 길을 봅니다"}, {"id": "black-box", "title": "2. 발표·주문·투자가 서로를 바꿉니다"}, {"id": "case", "title": "3. 매년 100을 받던 기대가 150으로 높아집니다"}, {"id": "picture", "title": "4. 미래 현금·기다림의 값·새 지분 수를 따로 적습니다"}, {"id": "need", "title": "5. 미래를 기다리는 동안 자금이 있어야 계획을 실행합니다"}, {"id": "names", "title": "6. 서사·할인율·희석을 서로 다른 숫자에 붙입니다"}, {"id": "mechanism", "title": "7. 높아진 가격은 같은 투자비로 넘길 지분을 줄일 수 있습니다"}, {"id": "source", "title": "8. 현금이 늘어난 이유를 영업·투자·조달로 나눕니다"}, {"id": "comparison", "title": "9. 믿음의 변화가 가격 하락을 키우려면 자금의 통로가 있어야 합니다"}, {"id": "limits", "title": "10. 가격 밖에서 틀렸다고 말할 기준을 정합니다"}],
    component: () => import("@/pages/articles/macro/narratives-and-market-regimes"),
  },
];
