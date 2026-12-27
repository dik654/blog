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
    title: "리카도는 자본이 국경을 넘기 어렵다고 봤다",
    subcategory: "macro-numbers",
    sections: [
      {
        id: "overview",
        title: "포르투갈은 두 물건을 다 잘 만드는데 왜 교역할까?",
      },
      {
        id: "inside-vs-outside",
        title: "1. 국내에서 100명분과 80명분을 계속 바꿀 수 있을까?",
      },
      {
        id: "the-assumption",
        title: "2. 자본이 국경을 넘기는 어렵다는 전제",
      },
      {
        id: "if-it-moves",
        title: "3. 자본이 자유롭게 옮겨 간다면",
      },
      {
        id: "what-he-leaned-on",
        title: "4. 재산을 멀리 두는 불안과 낯선 제도",
      },
      {
        id: "handoff",
        title: "상품에 이어 자금도 국경을 넘는다면",
      },
    ],
    component: () => import("@/pages/articles/macro/what-ricardo-assumed"),
  },
  {
    slug: "global-capital-and-policy",
    title: "달러 빚을 갚을 때 원화가 더 필요한 이유",
    subcategory: "macro-global",
    sections: [{"id": "overview", "title": "1. 같은 달러 빚인데 원화로 얼마를 더 내야 할까?"}, {"id": "black-box", "title": "2. 누가 조건을 정하고 누가 돈을 갚을까?"}, {"id": "case", "title": "3. 원금 1억 달러가 1000억 원에서 1200억 원이 된다"}, {"id": "picture", "title": "4. 빌린 통화와 만기, 이자율을 다시 정하는 날"}, {"id": "need", "title": "5. 환율을 유지하려면 무엇을 조정해야 할까?"}, {"id": "names", "title": "6. 버는 통화가 다른 경우와 빚을 연장하지 못하는 경우"}, {"id": "mechanism", "title": "7. 은행이 8000만 달러만 연장하면 투자 예산은 어떻게 될까?"}, {"id": "source", "title": "8. 국제 신용 통계로는 회사에 남은 위험을 다 알 수 없다"}, {"id": "comparison", "title": "9. 달러 빚은 같아도 통화 제도가 다르면"}, {"id": "limits", "title": "10. 발표 뒤 가격이 움직였다면 발표가 원인일까?"}],
    component: () => import("@/pages/articles/macro/global-capital-and-policy"),
  },
  {
    slug: "narratives-and-market-regimes",
    title: "가격이 오르면 전망대로 돈을 벌었다고 봐도 될까?",
    subcategory: "macro-global",
    sections: [{"id": "overview", "title": "1. 새 기술에 대한 기대가 언제 사업비로 이어질까?"}, {"id": "black-box", "title": "2. 발표는 주문을 바꾸고 사업 결과는 기대를 바꾼다"}, {"id": "case", "title": "3. 매년 남길 현금을 100에서 150으로 고쳐 본다"}, {"id": "picture", "title": "4. 미래의 현금, 오늘 가치, 한 주의 몫"}, {"id": "need", "title": "5. 공장이 돈을 벌기 전에 건설비를 내려면"}, {"id": "names", "title": "6. 시장 서사와 할인율, 지분 희석을 구별한다"}, {"id": "mechanism", "title": "7. 같은 200을 마련하는 데 지분을 얼마나 넘길까?"}, {"id": "source", "title": "8. 들어온 현금을 영업과 투자, 자금조달로 나눈다"}, {"id": "comparison", "title": "9. 담보를 다시 평가할 때 가격 하락이 더 커질 수 있다"}, {"id": "limits", "title": "10. 가격을 보지 않고도 전망이 틀렸는지 확인하려면"}],
    component: () => import("@/pages/articles/macro/narratives-and-market-regimes"),
  },
];
