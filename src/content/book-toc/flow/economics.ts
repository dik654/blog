import { ECONOMICS_BOOK_SHORT } from "./economics/book.shorts.ts";
import { ECONOMICS_VOLUME_MARKET_SHORT } from "./economics/volume-market.shorts.ts";
import { ECONOMICS_PART_TRADE_SHORT } from "./economics/part-trade.shorts.ts";
import { ECONOMICS_CHAPTER_CHOICE_SHORT } from "./economics/chapter-choice.shorts.ts";
import { ECONOMICS_CHAPTER_PRICING_SHORT } from "./economics/chapter-pricing.shorts.ts";
import { ECONOMICS_CHAPTER_MISSING_SHORT } from "./economics/chapter-missing.shorts.ts";
import { ECONOMICS_PART_TOTALS_SHORT } from "./economics/part-totals.shorts.ts";
import { ECONOMICS_CHAPTER_AGGREGATE_SHORT } from "./economics/chapter-aggregate.shorts.ts";
import { ECONOMICS_CHAPTER_BORDER_SHORT } from "./economics/chapter-border.shorts.ts";
import { ECONOMICS_VOLUME_ENTERPRISE_SHORT } from "./economics/volume-enterprise.shorts.ts";
import { ECONOMICS_PART_PRODUCTION_SHORT } from "./economics/part-production.shorts.ts";
import { ECONOMICS_CHAPTER_FIRM_SHORT } from "./economics/chapter-firm.shorts.ts";
import { ECONOMICS_CHAPTER_WAGES_SHORT } from "./economics/chapter-wages.shorts.ts";
import { ECONOMICS_PART_STORE_SHORT } from "./economics/part-store.shorts.ts";
import { ECONOMICS_CHAPTER_SALES_SHORT } from "./economics/chapter-sales.shorts.ts";
import { ECONOMICS_CHAPTER_PARTNERS_SHORT } from "./economics/chapter-partners.shorts.ts";
import { ECONOMICS_PART_ACCOUNTS_SHORT } from "./economics/part-accounts.shorts.ts";
import { ECONOMICS_CHAPTER_EQUITY_SHORT } from "./economics/chapter-equity.shorts.ts";
import { ECONOMICS_CHAPTER_BUDGET_SHORT } from "./economics/chapter-budget.shorts.ts";
import { ECONOMICS_CHAPTER_DELIVERY_SHORT } from "./economics/chapter-delivery.shorts.ts";
import { ECONOMICS_CHAPTER_FILINGS_SHORT } from "./economics/chapter-filings.shorts.ts";
import { ECONOMICS_PART_SPACE_SHORT } from "./economics/part-space.shorts.ts";
import { ECONOMICS_CHAPTER_LEASE_SHORT } from "./economics/chapter-lease.shorts.ts";
import { ECONOMICS_CHAPTER_RESIDUAL_SHORT } from "./economics/chapter-residual.shorts.ts";
import { ECONOMICS_VOLUME_LIVING_SHORT } from "./economics/volume-living.shorts.ts";
import { ECONOMICS_PART_HOUSEHOLDS_SHORT } from "./economics/part-households.shorts.ts";
import { ECONOMICS_CHAPTER_COVER_SHORT } from "./economics/chapter-cover.shorts.ts";
import { ECONOMICS_CHAPTER_TIME_SHORT } from "./economics/chapter-time.shorts.ts";
import { ECONOMICS_PART_SOCIETY_SHORT } from "./economics/part-society.shorts.ts";
import { ECONOMICS_CHAPTER_FUNDING_SHORT } from "./economics/chapter-funding.shorts.ts";
import { ECONOMICS_CHAPTER_EVIDENCE_SHORT } from "./economics/chapter-evidence.shorts.ts";
import { ECONOMICS_PART_NETWORKS_SHORT } from "./economics/part-networks.shorts.ts";
import { ECONOMICS_CHAPTER_ACCESS_SHORT } from "./economics/chapter-access.shorts.ts";
import { ECONOMICS_CHAPTER_SUPPLY_SHORT } from "./economics/chapter-supply.shorts.ts";
import { ECONOMICS_CHAPTER_LOSS_SHORT } from "./economics/chapter-loss.shorts.ts";
import { flowKey, type BookFlowEntry } from "./types.ts";

/** 경제학의 첫 분류 scarcity에서 열 분류를 한 흐름으로 열어 준다. */
const entries: readonly BookFlowEntry[] = [
  {
    layer: "book",
    id: "scarcity",
    spec: ECONOMICS_BOOK_SHORT,
    scenes: [
      { target: null },
      { target: "market" },
      { target: "enterprise" },
      { target: "living" },
    ],
  },
  {
    layer: "volume",
    id: "market",
    spec: ECONOMICS_VOLUME_MARKET_SHORT,
    scenes: [
      { target: null },
      { target: "trade" },
      { target: "totals" },
    ],
  },
  {
    layer: "part",
    id: "trade",
    spec: ECONOMICS_PART_TRADE_SHORT,
    scenes: [
      { target: null },
      { target: "choice" },
      { target: "pricing" },
      { target: "missing" },
    ],
  },
  {
    layer: "chapter",
    id: "choice",
    spec: ECONOMICS_CHAPTER_CHOICE_SHORT,
    scenes: [
      { target: null },
      { target: "scarcity-and-opportunity-cost", position: { input: "(가정) 케이크에 2시간", label: "기회비용", output: "빵 2판을 포기" } },
      { target: "gains-from-trade", position: { input: "(가정) 케이크 2개와 빵 3판", label: "교환 비율", output: "양쪽에 빵 1판씩 이득" } },
    ],
  },
  {
    layer: "chapter",
    id: "pricing",
    spec: ECONOMICS_CHAPTER_PRICING_SHORT,
    scenes: [
      { target: null },
      { target: "prices/supply-demand-and-equilibrium", position: { input: "(가정) 가격 7", label: "거래량", output: "수요와 공급 각 4개" } },
      { target: "prices/surplus-and-efficiency", position: { input: "(가정) 가격 7에 거래 4건", label: "거래 이득", output: "구매자 6과 판매자 6" } },
      { target: "prices/prices-as-information", position: { input: "(가정) 생산 비용이 2씩 상승", label: "가격 신호", output: "가격 8에 거래 3개" } },
    ],
  },
  {
    layer: "chapter",
    id: "missing",
    spec: ECONOMICS_CHAPTER_MISSING_SHORT,
    scenes: [
      { target: null },
      { target: "market-failure/externalities-and-social-cost", position: { input: "(가정) 비용 7과 이웃 피해 2", label: "이웃의 피해", output: "사회 비용 9" } },
      { target: "market-failure/public-goods-and-commons", position: { input: "(가정) 가로등 한 개에 9", label: "가로등", output: "편익은 둘째 10, 셋째 7" } },
      { target: "market-failure/information-asymmetry", position: { input: "(가정) 가격 8에 나온 차 4대", label: "중고차", output: "평균 7.5라 거래 포기" } },
    ],
  },
  {
    layer: "part",
    id: "totals",
    spec: ECONOMICS_PART_TOTALS_SHORT,
    scenes: [
      { target: null },
      { target: "aggregate" },
      { target: "border" },
    ],
  },
  {
    layer: "chapter",
    id: "aggregate",
    spec: ECONOMICS_CHAPTER_AGGREGATE_SHORT,
    scenes: [
      { target: null },
      { target: "macro/aggregation-and-composition", position: { input: "(가정) 처음 지출 10 감소", label: "절약과 소득", output: "소득 50 감소, 저축 30" } },
      { target: "macro/why-per-head-stalls", position: { input: "(가정) 맬서스의 인구 모형", label: "한 사람 몫", output: "100년 뒤 약 0.31배" } },
      { target: "macro/what-the-price-level-hides", position: { input: "(가정) 500만 달러가 연 20회 순환", label: "돈의 회전", output: "거래액 1억 달러" } },
      { target: "macro/who-counts-as-unemployed", position: { input: "(가정) 취업 60명과 실업 9명", label: "실업률", output: "실업률 약 13.0%" } },
    ],
  },
  {
    layer: "chapter",
    id: "border",
    spec: ECONOMICS_CHAPTER_BORDER_SHORT,
    scenes: [
      { target: null },
      { target: "macro/what-ricardo-assumed", position: { input: "(가정) 리카도의 교역 사례", label: "자본 이동", output: "자본이 옮겨가기 어려움" } },
      { target: "macro/global-capital-and-policy", position: { input: "(가정) 원금 1억 달러", label: "환율과 원금", output: "원화로 200억 원 증가" } },
      { target: "macro/narratives-and-market-regimes", position: { input: "(가정) 매년 150 기대", label: "기대와 실적", output: "첫해 현금 105" } },
    ],
  },
  {
    layer: "volume",
    id: "enterprise",
    spec: ECONOMICS_VOLUME_ENTERPRISE_SHORT,
    scenes: [
      { target: null },
      { target: "production" },
      { target: "store" },
      { target: "accounts" },
      { target: "space" },
    ],
  },
  {
    layer: "part",
    id: "production",
    spec: ECONOMICS_PART_PRODUCTION_SHORT,
    scenes: [
      { target: null },
      { target: "firm" },
      { target: "wages" },
    ],
  },
  {
    layer: "chapter",
    id: "firm",
    spec: ECONOMICS_CHAPTER_FIRM_SHORT,
    scenes: [
      { target: null },
      { target: "firms/why-firms-exist", position: { input: "(가정) 외부 조정비 건당 4", label: "안과 밖", output: "내부 3~4개면 합계 18" } },
      { target: "firms/scale-and-cost-structure", position: { input: "(가정) 주문 20개와 100개", label: "설비 선택", output: "20개는 B, 100개는 C" } },
      { target: "firms/market-power-and-markup", position: { input: "(가정) 가격 10에서 9로 인하", label: "판매 이익", output: "이익 9에서 8로 감소" } },
    ],
  },
  {
    layer: "chapter",
    id: "wages",
    spec: ECONOMICS_CHAPTER_WAGES_SHORT,
    scenes: [
      { target: null },
      { target: "labor/wage-floor-natural-experiment", position: { input: "(가정) 시급 하한 9달러", label: "추가 임금", output: "추가 임금이 9달러로 감소" } },
      { target: "labor/measuring-the-spread", position: { input: "열 사람에게 100달러", label: "분배 곡선", output: "두 분배 곡선이 교차" } },
    ],
  },
  {
    layer: "part",
    id: "store",
    spec: ECONOMICS_PART_STORE_SHORT,
    scenes: [
      { target: null },
      { target: "sales" },
      { target: "partners" },
    ],
  },
  {
    layer: "chapter",
    id: "sales",
    spec: ECONOMICS_CHAPTER_SALES_SHORT,
    scenes: [
      { target: null },
      { target: "business/business-model-cashflow", position: { input: "(가정) 결제 200만 원", label: "입금 시점", output: "14일 뒤 194만 원 입금" } },
      { target: "business/shop-unit-economics", position: { input: "(가정) 월 고정비 800만 원", label: "판매량", output: "4000원씩 월 2000잔" } },
      { target: "business/shop-site-selection", position: { input: "(가정) 하루 통행 1000명", label: "입지", output: "입장 50명, 구매 20건" } },
    ],
  },
  {
    layer: "chapter",
    id: "partners",
    spec: ECONOMICS_CHAPTER_PARTNERS_SHORT,
    scenes: [
      { target: null },
      { target: "business/shop-fitout-and-opening", position: { input: "(가정) 공사비 4800만 원", label: "공사와 월세", output: "월세 포함 5000만 원" } },
      { target: "business/shop-daily-operations", position: { input: "(가정) 카드 20건, 16만 원", label: "하루 마감", output: "이틀 뒤 15만 6800원" } },
      { target: "business/franchise-incentives", position: { input: "(가정) 월매출 3000만 원", label: "가맹 계약", output: "본부에 5%인 150만 원" } },
      { target: "business/supply-chain-bargaining", position: { input: "(가정) 공장 출하 60달러", label: "조립국 몫", output: "조립국 부가가치 20달러" } },
    ],
  },
  {
    layer: "part",
    id: "accounts",
    spec: ECONOMICS_PART_ACCOUNTS_SHORT,
    scenes: [
      { target: null },
      { target: "equity" },
      { target: "budget" },
      { target: "delivery" },
      { target: "filings" },
    ],
  },
  {
    layer: "chapter",
    id: "equity",
    spec: ECONOMICS_CHAPTER_EQUITY_SHORT,
    scenes: [
      { target: null },
      { target: "business/equity-round-dilution", position: { input: "(가정) 신주 대금 20억 원", label: "투자자 몫", output: "투자자 지분 20%" } },
      { target: "business/tips-program-flow", position: { input: "(가정) 연구비 8억 원", label: "연구비", output: "정부에 준 지분 0%" } },
      { target: "business/investment-terms-stock-options", position: { input: "(가정) 주당 1만 원에 2만 주", label: "스톡옵션", output: "회사에 2억 원 납입" } },
    ],
  },
  {
    layer: "chapter",
    id: "budget",
    spec: ECONOMICS_CHAPTER_BUDGET_SHORT,
    scenes: [
      { target: null },
      { target: "business/government-rnd-consortium-vouchers", position: { input: "(가정) 총연구비 6억 원", label: "과제 예산", output: "정부 4.4억 원, 기업 1.6억 원" } },
      { target: "business/policy-finance-runway", position: { input: "(가정) 현금 30억 원", label: "남은 개월 수", output: "월 2억 원씩 15개월" } },
    ],
  },
  {
    layer: "chapter",
    id: "delivery",
    spec: ECONOMICS_CHAPTER_DELIVERY_SHORT,
    scenes: [
      { target: null },
      { target: "business/b2b-contract-to-cash", position: { input: "(가정) 검수 합격이 15일 지연", label: "입금일", output: "입금이 31일 지연" } },
      { target: "business/public-procurement-flow", position: { input: "(가정) 납품 지연 30일", label: "지연 책임", output: "기관 10일, 회사 20일" } },
    ],
  },
  {
    layer: "chapter",
    id: "filings",
    spec: ECONOMICS_CHAPTER_FILINGS_SHORT,
    scenes: [
      { target: null },
      { target: "business/corporate-governance-filings", position: { input: "(가정) 20만 주에 10만 주 추가", label: "자본금", output: "자본금 1.5억 원" } },
      { target: "business/corporate-tax-calendar-credits", position: { input: "(가정) 매달 440만 원 보관", label: "납부 시점", output: "반기 납부 2640만 원" } },
    ],
  },
  {
    layer: "part",
    id: "space",
    spec: ECONOMICS_PART_SPACE_SHORT,
    scenes: [
      { target: null },
      { target: "lease" },
      { target: "residual" },
    ],
  },
  {
    layer: "chapter",
    id: "lease",
    spec: ECONOMICS_CHAPTER_LEASE_SHORT,
    scenes: [
      { target: null },
      { target: "property/commercial-lease-and-rent", position: { input: "(가정) 36개월간 월 200만 원", label: "사용 대가", output: "월세 합계 7200만 원" } },
      { target: "property/shop-transfer-and-goodwill", position: { input: "(가정) 인수 제안 3300만 원", label: "가게 인수", output: "재고 확인 뒤 3250만 원" } },
    ],
  },
  {
    layer: "chapter",
    id: "residual",
    spec: ECONOMICS_CHAPTER_RESIDUAL_SHORT,
    scenes: [
      { target: null },
      { target: "property/shop-closure-and-restoration", position: { input: "(가정) 보증금 3000만 원", label: "보증금 정산", output: "합의한 공제 뒤 2000만 원" } },
      { target: "property/land-development-residual", position: { input: "(가정) 완공 뒤 매각 100억 원", label: "토지 예산", output: "취득비 포함 15억 원" } },
    ],
  },
  {
    layer: "volume",
    id: "living",
    spec: ECONOMICS_VOLUME_LIVING_SHORT,
    scenes: [
      { target: null },
      { target: "households" },
      { target: "society" },
      { target: "networks" },
    ],
  },
  {
    layer: "part",
    id: "households",
    spec: ECONOMICS_PART_HOUSEHOLDS_SHORT,
    scenes: [
      { target: null },
      { target: "cover" },
      { target: "time" },
    ],
  },
  {
    layer: "chapter",
    id: "cover",
    spec: ECONOMICS_CHAPTER_COVER_SHORT,
    scenes: [
      { target: null },
      { target: "institutions/insurance-risk-pooling", position: { input: "(가정) 손실 300만 원", label: "보험금", output: "230만 원 지급, 70만 원 부담" } },
      { target: "institutions/healthcare-payment-systems", position: { input: "(가정) 진료비 10만 원", label: "진료비 분담", output: "환자 2만 원과 공동 8만 원" } },
    ],
  },
  {
    layer: "chapter",
    id: "time",
    spec: ECONOMICS_CHAPTER_TIME_SHORT,
    scenes: [
      { target: null },
      { target: "institutions/population-migration-and-care", position: { input: "(가정) 돌봄 2시간을 맡김", label: "돌봄 시간", output: "비용을 빼고 1만 원" } },
      { target: "institutions/education-skills-and-signals", position: { input: "(가정) 학비 1000만 원", label: "교육 비용", output: "못 번 돈까지 3000만 원" } },
      { target: "institutions/evidence-measurement-and-causality", position: { input: "(가정) 하루 2kWh와 1kWh 감소", label: "효과 비교", output: "감소량 차이 1kWh" } },
    ],
  },
  {
    layer: "part",
    id: "society",
    spec: ECONOMICS_PART_SOCIETY_SHORT,
    scenes: [
      { target: null },
      { target: "funding" },
      { target: "evidence" },
    ],
  },
  {
    layer: "chapter",
    id: "funding",
    spec: ECONOMICS_CHAPTER_FUNDING_SHORT,
    scenes: [
      { target: null },
      { target: "institutions/public-budget-and-taxes", position: { input: "(가정) 연초 200에 차입 20", label: "나라의 빚", output: "연말 부채 220" } },
      { target: "institutions/culture-norms-and-coordination", position: { input: "(가정) 10곳이 각 2만 원 약속", label: "청소비", output: "3곳 미납이면 14만 원" } },
    ],
  },
  {
    layer: "chapter",
    id: "evidence",
    spec: ECONOMICS_CHAPTER_EVIDENCE_SHORT,
    scenes: [
      { target: null },
      { target: "institutions/media-attention-and-public-belief", position: { input: "(가정) 광고 노출 1000회", label: "광고 효과", output: "클릭 20번, 구매 2건" } },
      { target: "institutions/how-to-read-a-country", position: { input: "(가정) 수출 100, 부품 60", label: "수출의 몫", output: "국내에서 나눌 40" } },
    ],
  },
  {
    layer: "part",
    id: "networks",
    spec: ECONOMICS_PART_NETWORKS_SHORT,
    scenes: [
      { target: null },
      { target: "access" },
      { target: "supply" },
      { target: "loss" },
    ],
  },
  {
    layer: "chapter",
    id: "access",
    spec: ECONOMICS_CHAPTER_ACCESS_SHORT,
    scenes: [
      { target: null },
      { target: "infrastructure/electricity-grid-and-power", position: { input: "(가정) 수요 100MWh", label: "송전 한도", output: "80MWh에 20MWh 추가" } },
      { target: "infrastructure/water-utility-and-tariffs", position: { input: "(가정) 공급 비용 90", label: "수도 요금", output: "70을 걷어 20 부족" } },
      { target: "infrastructure/transport-access-and-land-value", position: { input: "(가정) 편도 25분씩 절약", label: "통근 시간", output: "1000분 절약, 12만 원 추가" } },
    ],
  },
  {
    layer: "chapter",
    id: "supply",
    spec: ECONOMICS_CHAPTER_SUPPLY_SHORT,
    scenes: [
      { target: null },
      { target: "infrastructure/food-chain-and-prices", position: { input: "(가정) 10개에 총 1500원", label: "식품 손실", output: "8개면 개당 187.5원" } },
      { target: "infrastructure/housing-land-and-supply", position: { input: "(가정) 지연 비용 5000만 원", label: "주택 공급", output: "토지 예산 2억5000만 원" } },
    ],
  },
  {
    layer: "chapter",
    id: "loss",
    spec: ECONOMICS_CHAPTER_LOSS_SHORT,
    scenes: [
      { target: null },
      { target: "infrastructure/materials-waste-and-circularity", position: { input: "(가정) 수거량 80kg", label: "재료 회수", output: "75%인 60kg 회수" } },
      { target: "infrastructure/climate-risk-and-exposure", position: { input: "(가정) 같은 홍수로 입은 피해", label: "홍수 피해", output: "자산 손실 10과 60" } },
    ],
  },
];

export const ECONOMICS_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(
  entries.map((entry) => [flowKey(entry.layer, entry.id), entry]),
);
