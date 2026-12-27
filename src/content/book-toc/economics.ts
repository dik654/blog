import type { BookChapterSource, CategoryBook } from "./types";

function list(main: readonly string[]): BookChapterSource {
  return { kind: "list", main };
}

/** 경제 대분류의 선수 개념 순서로 열 개 분류를 읽는다. 각 분류는 한 권에서 다룬다. */
export const ECONOMICS_BOOK: CategoryBook = {
  category: "scarcity",
  title: "경제학 목차",
  description: "빵집에서 케이크 하나를 더 구우면 빵은 몇 판을 덜 만들까? 선택의 비용을 세는 법을 익힌 뒤 가게의 매출이 어디로 가는지, 여러 사람이 함께 쓰는 시설은 누가 비용을 대는지 따라간다.",
  goals: [
    {
      goal: "거래가 양쪽에 이득인 이유를 알고 싶다",
      volume: "market",
    },
    {
      goal: "가게와 회사에서 돈이 오가는 과정을 알고 싶다",
      volume: "enterprise",
    },
    {
      goal: "보험과 생활 시설의 비용을 누가 내는지 알고 싶다",
      volume: "living",
    },
  ],
  volumes: [
    {
      id: "market",
      title: "시장과 경제",
      question: "무엇을 포기하느냐에 따라 교환과 가격이 어떻게 달라질까?",
      howToRead: [
        "빵집 두 곳이 나눠서 만들면 어느 쪽에 빵이 더 남는지부터 따진다.",
        "사고파는 양이 어떻게 정해지는지 안다면 2부에서 한 사람의 지출이 다른 사람의 소득으로 돌아가는 과정을 따라간다.",
      ],
      guides: [
        {
          kind: "article",
          route: "scarcity/scarcity-and-opportunity-cost",
          label: "빵집이 하루를 쓰는 법",
        },
      ],
      parts: [
        {
          id: "trade",
          title: "선택과 가격",
          summary: "케이크를 굽느라 포기한 빵을 세고, 거래로 남는 몫과 가격에 빠진 비용을 차례로 찾는다.",
          chapters: [
            {
              id: "choice",
              title: "교환의 이득",
              summary: "케이크를 구우려고 포기하는 빵이 몇 판인지 두 빵집에서 각각 센다.",
              opening: "big-picture",
              source: list([
                "scarcity-and-opportunity-cost",
                "gains-from-trade",
              ]),
            },
            {
              id: "pricing",
              title: "가격의 역할",
              summary: "가격에 따라 사고파는 수량이 어디서 같아지고, 거래 이득은 양쪽에 어떻게 나뉘는지 계산한다.",
              requires: ["choice"],
              source: list([
                "prices/supply-demand-and-equilibrium",
                "prices/surplus-and-efficiency",
                "prices/prices-as-information",
              ]),
            },
            {
              id: "missing",
              title: "빠진 비용",
              summary: "이웃의 피해와 함께 쓰는 가로등, 품질을 알 수 없는 중고차가 거래를 어떻게 바꾸는지 살핀다.",
              requires: ["pricing"],
              source: list([
                "market-failure/externalities-and-social-cost",
                "market-failure/public-goods-and-commons",
                "market-failure/information-asymmetry",
              ]),
            },
          ],
        },
        {
          id: "totals",
          title: "전체와 부분",
          summary: "한 사람의 지출부터 나라 사이의 거래까지 넓혀 가며 합계와 평균에 가려진 조건을 확인한다.",
          chapters: [
            {
              id: "aggregate",
              title: "경제 지표",
              summary: "지출이 소득으로 돌아오는 과정을 따라간 뒤 한 사람 몫과 물가, 실업률을 읽는다.",
              requires: ["missing"],
              source: list([
                "macro/aggregation-and-composition",
                "macro/why-per-head-stalls",
                "macro/what-the-price-level-hides",
                "macro/who-counts-as-unemployed",
              ]),
            },
            {
              id: "border",
              title: "국경과 자금",
              summary: "상품과 자본이 국경을 넘는 조건을 나누고 환율과 기대가 회사의 부담과 평가에 미치는 영향을 살핀다.",
              requires: ["aggregate"],
              source: list([
                "macro/what-ricardo-assumed",
                "macro/global-capital-and-policy",
                "macro/narratives-and-market-regimes",
              ]),
            },
          ],
        },
      ],
    },
    {
      id: "enterprise",
      title: "기업과 가게",
      question: "손님이 낸 돈 중 가게 통장에는 얼마가 언제 들어올까?",
      howToRead: [
        "같은 주문을 어디에 맡기고 어떤 설비로 만들지 정한 뒤 일하는 사람과 가게에 돌아가는 몫을 비교한다.",
        "가게를 여는 과정은 2부, 회사가 돈을 모으고 받는 과정은 3부에서 다룬다. 공간을 돌려줄 때의 계산은 4부에서 이어진다.",
      ],
      guides: [
        {
          kind: "article",
          route: "firms/why-firms-exist",
          label: "일을 안에서 할 때와 맡길 때의 비용",
        },
      ],
      parts: [
        {
          id: "production",
          title: "생산과 분배",
          summary: "같은 일을 맡기는 비용과 직접 하는 비용을 견준 뒤 가격과 임금이 바뀔 때 누구의 몫이 얼마나 달라지는지 본다.",
          chapters: [
            {
              id: "firm",
              title: "기업의 비용",
              summary: "일을 나누는 비용부터 설비와 판매량에 따라 달라지는 이익까지 계산한다.",
              opening: "big-picture",
              source: list([
                "firms/why-firms-exist",
                "firms/scale-and-cost-structure",
                "firms/market-power-and-markup",
              ]),
            },
            {
              id: "wages",
              title: "임금과 분배",
              summary: "한 시간 더 일할 때의 임금과 전체 임금을 구별하고 같은 총액을 나눈 두 분포를 비교한다.",
              requires: ["firm"],
              source: list([
                "labor/wage-floor-natural-experiment",
                "labor/measuring-the-spread",
              ]),
            },
          ],
        },
        {
          id: "store",
          title: "가게의 하루",
          summary: "손님의 발길이 결제와 입금으로 이어지는 동안 점포와 거래 상대가 나누는 돈을 센다.",
          chapters: [
            {
              id: "sales",
              title: "필요한 매출",
              summary: "결제한 돈이 들어오는 날과 월세를 낼 만큼 팔아야 하는 양을 확인하고, 후보지의 예상 구매 건수와 견준다.",
              requires: ["firm"],
              source: list([
                "business/business-model-cashflow",
                "business/shop-unit-economics",
                "business/shop-site-selection",
              ]),
            },
            {
              id: "partners",
              title: "개업과 운영",
              summary: "첫 손님이 오기 전 지출부터 카드 정산까지 따라간 뒤 가맹본부와 공급업체의 몫을 가른다.",
              requires: ["sales"],
              source: list([
                "business/shop-fitout-and-opening",
                "business/shop-daily-operations",
                "business/franchise-incentives",
                "business/supply-chain-bargaining",
              ]),
            },
          ],
        },
        {
          id: "accounts",
          title: "회사의 자금",
          summary: "돈을 받을 때 내주는 지분과 연구비에 붙은 조건을 확인하고 입금과 지급 일정을 맞춘다.",
          chapters: [
            {
              id: "equity",
              title: "지분과 약속",
              summary: "회사가 새 주식을 내놓을 때와 연구비를 받을 때를 구별하고 직원이 주식을 살 권리를 쓰는 순간까지 본다.",
              source: list([
                "business/equity-round-dilution",
                "business/tips-program-flow",
                "business/investment-terms-stock-options",
              ]),
            },
            {
              id: "budget",
              title: "운영 자금",
              summary: "연구에 쓰기로 한 돈의 출처를 나눠 적고 쓸 수 있는 현금으로 몇 달을 버티는지 계산한다.",
              requires: ["equity"],
              source: list([
                "business/government-rnd-consortium-vouchers",
                "business/policy-finance-runway",
              ]),
            },
            {
              id: "delivery",
              title: "계약과 검수",
              summary: "납품한 일을 확인하는 날이 실제 입금과 지연 비용을 어떻게 바꾸는지 따진다.",
              requires: ["budget"],
              source: list([
                "business/b2b-contract-to-cash",
                "business/public-procurement-flow",
              ]),
            },
            {
              id: "filings",
              title: "회사의 기록",
              summary: "받은 투자금 중 자본금으로 적을 액수를 구하고 매달 모아 둔 세금이 언제 나가는지 확인한다.",
              requires: ["equity"],
              source: list([
                "business/corporate-governance-filings",
                "business/corporate-tax-calendar-credits",
              ]),
            },
          ],
        },
        {
          id: "space",
          title: "점포와 토지",
          summary: "매달 내는 사용료와 가게를 넘기는 대가를 구별한 뒤 계약이 끝날 때와 개발을 시작할 때 남는 돈을 계산한다.",
          chapters: [
            {
              id: "lease",
              title: "임대와 양도",
              summary: "점포 사용료와 돌려받을 보증금을 나누고 새 점주가 이어받는 시설과 재고를 확인한다.",
              source: list([
                "property/commercial-lease-and-rent",
                "property/shop-transfer-and-goodwill",
              ]),
            },
            {
              id: "residual",
              title: "공간의 가치",
              summary: "폐업 때 돌려받는 돈과 개발할 땅에 쓸 수 있는 돈을 각각 비용부터 빼며 구한다.",
              requires: ["lease"],
              source: list([
                "property/shop-closure-and-restoration",
                "property/land-development-residual",
              ]),
            },
          ],
        },
      ],
    },
    {
      id: "living",
      title: "제도와 생활",
      question: "여럿이 비용과 위험을 나눌 때 내 몫은 어떻게 달라질까?",
      howToRead: [
        "보험과 진료부터 시작해 가구의 시간과 비용을 세고 두 집단을 비교하는 법을 익힌다.",
        "함께 돈을 걷는 이유는 2부에서, 전기와 물이 집까지 오는 비용은 3부에서 살핀다.",
      ],
      guides: [
        {
          kind: "article",
          route: "institutions/insurance-risk-pooling",
          label: "가입자가 보험료를 모아 손실을 나누는 과정",
        },
      ],
      parts: [
        {
          id: "households",
          title: "위험과 시간",
          summary: "병원비를 나누는 방식에서 출발해 일과 돌봄에 쓰는 시간을 세고 관찰한 변화의 원인을 따진다.",
          chapters: [
            {
              id: "cover",
              title: "보험과 진료",
              summary: "손실이 났을 때 받는 보험금과 진료를 받을 때 함께 낸 돈이 어디서 오는지 추적한다.",
              opening: "big-picture",
              source: list([
                "institutions/insurance-risk-pooling",
                "institutions/healthcare-payment-systems",
              ]),
            },
            {
              id: "time",
              title: "시간과 효과",
              summary: "일과 배움에 쓸 수 있는 시간을 따진 뒤 결과가 달라진 까닭을 밝히려면 무엇과 비교해야 할지 묻는다.",
              requires: ["cover"],
              source: list([
                "institutions/population-migration-and-care",
                "institutions/education-skills-and-signals",
                "institutions/evidence-measurement-and-causality",
              ]),
            },
          ],
        },
        {
          id: "society",
          title: "공동의 선택",
          summary: "공동 비용을 채우는 사람과 결정에 필요한 정보가 사람들에게 닿는 경로를 살핀다.",
          chapters: [
            {
              id: "funding",
              title: "비용 분담",
              summary: "나라가 빌린 돈과 시장 상인들이 모은 돈을 각각 지출에 맞춰 본다.",
              source: list([
                "institutions/public-budget-and-taxes",
                "institutions/culture-norms-and-coordination",
              ]),
            },
            {
              id: "evidence",
              title: "숫자의 의미",
              summary: "광고 노출에서 구매까지, 나라의 수출에서 국내에 남는 몫까지 무엇을 더 알아야 할지 찾는다.",
              requires: ["time"],
              source: list([
                "institutions/media-attention-and-public-belief",
                "institutions/how-to-read-a-country",
              ]),
            },
          ],
        },
        {
          id: "networks",
          title: "생활 기반",
          summary: "전기와 물을 보내는 길을 따라가고 식품과 집이 사람에게 닿는 데 드는 비용과 남는 위험을 센다.",
          chapters: [
            {
              id: "access",
              title: "망과 요금",
              summary: "전선이 보낼 수 있는 전력량과 배관 교체 비용을 따진 뒤 교통이 좋아진 집의 통근 시간과 지출을 비교한다.",
              source: list([
                "infrastructure/electricity-grid-and-power",
                "infrastructure/water-utility-and-tariffs",
                "infrastructure/transport-access-and-land-value",
              ]),
            },
            {
              id: "supply",
              title: "식품과 주거",
              summary: "물건이 상하거나 공사가 늦어지면 남은 상품의 원가와 땅에 쓸 돈이 어떻게 달라지는지 본다.",
              requires: ["access"],
              source: list([
                "infrastructure/food-chain-and-prices",
                "infrastructure/housing-land-and-supply",
              ]),
            },
            {
              id: "loss",
              title: "회수와 손실",
              summary: "수거한 포장재에서 다시 쓸 수 있는 양과 홍수에 노출된 자산에서 실제로 잃은 몫을 각각 구한다.",
              requires: ["supply"],
              source: list([
                "infrastructure/materials-waste-and-circularity",
                "infrastructure/climate-risk-and-exposure",
              ]),
            },
          ],
        },
      ],
    },
  ],
};
