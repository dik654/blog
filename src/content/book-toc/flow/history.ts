import { HISTORY_BOOK_SHORT } from "./history/book.shorts.ts";
import { HISTORY_VOLUME_SOURCES_SHORT } from "./history/volume-sources.shorts.ts";
import { HISTORY_PART_SOURCE_READING_SHORT } from "./history/part-source-reading.shorts.ts";
import { HISTORY_CHAPTER_WITNESS_SHORT } from "./history/chapter-witness.shorts.ts";
import { HISTORY_CHAPTER_COUNTS_SHORT } from "./history/chapter-counts.shorts.ts";
import { HISTORY_CHAPTER_INFERENCE_SHORT } from "./history/chapter-inference.shorts.ts";
import { HISTORY_VOLUME_WORLD_SHORT } from "./history/volume-world.shorts.ts";
import { HISTORY_PART_SETTLEMENT_SHORT } from "./history/part-settlement.shorts.ts";
import { HISTORY_CHAPTER_FOOD_SHORT } from "./history/chapter-food.shorts.ts";
import { HISTORY_CHAPTER_ROUTES_SHORT } from "./history/chapter-routes.shorts.ts";
import { HISTORY_PART_BORDERS_SHORT } from "./history/part-borders.shorts.ts";
import { HISTORY_CHAPTER_CITIZENS_SHORT } from "./history/chapter-citizens.shorts.ts";
import { HISTORY_CHAPTER_PARTICIPATION_SHORT } from "./history/chapter-participation.shorts.ts";
import { HISTORY_VOLUME_ECONOMIES_SHORT } from "./history/volume-economies.shorts.ts";
import { HISTORY_PART_PAYMENT_SHORT } from "./history/part-payment.shorts.ts";
import { HISTORY_CHAPTER_EXCHANGE_SHORT } from "./history/chapter-exchange.shorts.ts";
import { HISTORY_CHAPTER_DEBT_SHORT } from "./history/chapter-debt.shorts.ts";
import { HISTORY_PART_CHOICES_SHORT } from "./history/part-choices.shorts.ts";
import { HISTORY_CHAPTER_INVESTMENT_SHORT } from "./history/chapter-investment.shorts.ts";
import { HISTORY_CHAPTER_EXPORTS_SHORT } from "./history/chapter-exports.shorts.ts";
import { HISTORY_PART_HOUSEHOLDS_SHORT } from "./history/part-households.shorts.ts";
import { HISTORY_CHAPTER_RISK_SHORT } from "./history/chapter-risk.shorts.ts";
import { HISTORY_CHAPTER_PRICES_SHORT } from "./history/chapter-prices.shorts.ts";
import { HISTORY_PART_LAND_SHORT } from "./history/part-land.shorts.ts";
import { HISTORY_CHAPTER_LABOUR_SHORT } from "./history/chapter-labour.shorts.ts";
import { HISTORY_CHAPTER_LIVELIHOOD_SHORT } from "./history/chapter-livelihood.shorts.ts";
import { HISTORY_PART_DISTRIBUTION_SHORT } from "./history/part-distribution.shorts.ts";
import { HISTORY_CHAPTER_CLAIMS_SHORT } from "./history/chapter-claims.shorts.ts";
import { HISTORY_CHAPTER_MEASURES_SHORT } from "./history/chapter-measures.shorts.ts";
import { flowKey, type BookFlowEntry } from "./types.ts";

/** 역사의 첫 분류 testimony에서 다섯 분류를 한 흐름으로 열어 준다. */
const entries: readonly BookFlowEntry[] = [
  {
    layer: "book",
    id: "testimony",
    spec: HISTORY_BOOK_SHORT,
    scenes: [
      { target: null },
      { target: "sources" },
      { target: "world" },
      { target: "economies" },
    ],
  },
  {
    layer: "volume",
    id: "sources",
    spec: HISTORY_VOLUME_SOURCES_SHORT,
    scenes: [
      { target: null },
      { target: "source-reading" },
      { target: null },
    ],
  },
  {
    layer: "part",
    id: "source-reading",
    spec: HISTORY_PART_SOURCE_READING_SHORT,
    scenes: [
      { target: null },
      { target: "witness" },
      { target: "counts" },
      { target: "inference" },
    ],
  },
  {
    layer: "chapter",
    id: "witness",
    spec: HISTORY_CHAPTER_WITNESS_SHORT,
    scenes: [
      { target: null },
      { target: "speeches-were-reconstructed", position: { input: "전쟁사 속 연설", label: "연설과 사건", output: "다시 쓴 말과 확인한 사건" } },
      { target: "told-but-not-believed", position: { input: "아르고스의 불참", label: "전언과 믿음", output: "출처가 다른 세 설명" } },
      { target: "the-writer-was-there", position: { input: "요세푸스의 증언", label: "목격한 범위", output: "당시 어느 편에 섰는지" } },
    ],
  },
  {
    layer: "chapter",
    id: "counts",
    spec: HISTORY_CHAPTER_COUNTS_SHORT,
    scenes: [
      { target: null },
      { target: "record-numbers/how-the-army-was-counted", position: { input: "육군 170만 명", label: "세는 절차", output: "1만 명씩 170번 분량" } },
      { target: "record-numbers/what-the-total-cannot-tell", position: { input: "사람 수와 추정값", label: "총계의 재료", output: "총계 528만 3220" } },
      { target: "record-numbers/numbers-that-command", position: { input: "수의사 보수", label: "정해 둔 값", output: "은 1/6세켈 지급 규정" } },
    ],
  },
  {
    layer: "chapter",
    id: "inference",
    spec: HISTORY_CHAPTER_INFERENCE_SHORT,
    scenes: [
      { target: null },
      { target: "inference-from-sources/ruins-mislead", position: { input: "두 도시의 폐허", label: "폐허의 크기", output: "엇갈린 국력 추정" } },
      { target: "inference-from-sources/the-gap-was-made", position: { input: "지워진 다섯 단", label: "지워진 자리", output: "추정이 섞인 조항 번호" } },
      { target: "inference-from-sources/naming-the-past", position: { input: "함무라비 비문", label: "붙인 이름", output: "판결과 법전의 차이" } },
    ],
  },
  {
    layer: "volume",
    id: "world",
    spec: HISTORY_VOLUME_WORLD_SHORT,
    scenes: [
      { target: null },
      { target: "settlement" },
      { target: "borders" },
    ],
  },
  {
    layer: "part",
    id: "settlement",
    spec: HISTORY_PART_SETTLEMENT_SHORT,
    scenes: [
      { target: null },
      { target: "food" },
      { target: "routes" },
    ],
  },
  {
    layer: "chapter",
    id: "food",
    spec: HISTORY_CHAPTER_FOOD_SHORT,
    scenes: [
      { target: null },
      { target: "global-history/human-dispersal-foraging-and-social-networks", position: { input: "(가정) 가뭄 전 식량 100", label: "채집과 교환", output: "교환 뒤 부족분 15" } },
      { target: "global-history/agriculture-settlement-and-neolithic-tradeoffs", position: { input: "(가정) 흉년 수확 50", label: "파종과 비축", output: "종자 빼고 먹을 55" } },
      { target: "global-history/cities-writing-rations-and-early-law", position: { input: "(가정) 배급 40바구니", label: "도시의 배급", output: "기록과 10바구니 차이" } },
    ],
  },
  {
    layer: "chapter",
    id: "routes",
    spec: HISTORY_CHAPTER_ROUTES_SHORT,
    scenes: [
      { target: null },
      { target: "global-history/empires-roads-taxes-and-law", position: { input: "(가정) 곡물 100자루", label: "제국의 세금", output: "수비대 몫 25자루" } },
      { target: "global-history/trade-religion-and-translation-networks", position: { input: "(가정) 향신료 100묶음", label: "항구의 거래", output: "서아시아로 간 50묶음" } },
      { target: "global-history/monasteries-schools-manuscripts-and-knowledge-transmission", position: { input: "(가정) 후원 70", label: "필사와 배움", output: "숙식비를 뺀 25" } },
      { target: "global-history/pastoral-mobility-steppe-empires-and-settled-frontiers", position: { input: "(가정) 가축 100마리", label: "초원의 이동", output: "겨울과 교역 뒤 90마리" } },
    ],
  },
  {
    layer: "part",
    id: "borders",
    spec: HISTORY_PART_BORDERS_SHORT,
    scenes: [
      { target: null },
      { target: "citizens" },
      { target: "participation" },
    ],
  },
  {
    layer: "chapter",
    id: "citizens",
    spec: HISTORY_CHAPTER_CITIZENS_SHORT,
    scenes: [
      { target: null },
      { target: "global-history/conquest-disease-silver-and-oceanic-exchange", position: { input: "(가정) 포토시 은 100", label: "은의 행선지", output: "아시아로 간 40" } },
      { target: "global-history/revolutions-citizenship-and-industrial-empires", position: { input: "(가정) 주민 100명", label: "시민의 명부", output: "투표한 30명" } },
    ],
  },
  {
    layer: "chapter",
    id: "participation",
    spec: HISTORY_CHAPTER_PARTICIPATION_SHORT,
    scenes: [
      { target: null },
      { target: "global-history/world-wars-depression-and-mass-states", position: { input: "(가정) 전시 100가구", label: "전시 동원", output: "겹치는 일과 돌봄" } },
      { target: "global-history/cold-war-decolonization-and-globalization", position: { input: "(가정) 국가 예산 100", label: "독립국 예산", output: "원조에 붙은 조건" } },
      { target: "global-history/open-web-platform-curation-and-digital-divides", position: { input: "(가정) 게시글 100개", label: "웹의 추천", output: "추천 20개 중 노출 5개" } },
    ],
  },
  {
    layer: "volume",
    id: "economies",
    spec: HISTORY_VOLUME_ECONOMIES_SHORT,
    scenes: [
      { target: null },
      { target: "payment" },
      { target: "choices" },
      { target: "households" },
      { target: "land" },
      { target: "distribution" },
    ],
  },
  {
    layer: "part",
    id: "payment",
    spec: HISTORY_PART_PAYMENT_SHORT,
    scenes: [
      { target: null },
      { target: "exchange" },
      { target: "debt" },
    ],
  },
  {
    layer: "chapter",
    id: "exchange",
    spec: HISTORY_CHAPTER_EXCHANGE_SHORT,
    scenes: [
      { target: null },
      { target: "economic-history/agrarian-surplus-and-state", position: { input: "(가정) 곡물 1,200자루", label: "곡물 배분", output: "아직 남은 50자루" } },
      { target: "economic-history/trade-credit-and-long-distance-networks", position: { input: "은 6미나의 빚", label: "대출과 상환", output: "수확 때 2, 뒤에 4미나" } },
      { target: "economic-history/colonial-plantations-slavery-and-extraction", position: { input: "(가정) 설탕 매출 100", label: "설탕 판매액", output: "소유주 몫 45" } },
    ],
  },
  {
    layer: "chapter",
    id: "debt",
    spec: HISTORY_CHAPTER_DEBT_SHORT,
    scenes: [
      { target: null },
      { target: "economic-history/industrial-revolution-wages-and-energy", position: { input: "(가정) 주급 10과 6", label: "기계 선택", output: "주당 10 절약 또는 14 추가" } },
      { target: "economic-history/gold-standard-depression-bretton-woods", position: { input: "(가정) 금 100 보유", label: "금 교환 약속", output: "지급 뒤 남은 금 80" } },
      { target: "economic-history/decolonization-oil-shocks-and-debt", position: { input: "(가정) 석유 값 두 배", label: "석유와 외채", output: "외화 부족 30" } },
    ],
  },
  {
    layer: "part",
    id: "choices",
    spec: HISTORY_PART_CHOICES_SHORT,
    scenes: [
      { target: null },
      { target: "investment" },
      { target: "exports" },
    ],
  },
  {
    layer: "chapter",
    id: "investment",
    spec: HISTORY_CHAPTER_INVESTMENT_SHORT,
    scenes: [
      { target: null },
      { target: "economic-history/china-since-1800-households-markets-and-reform", position: { input: "(가정) 수확 110자루", label: "중국 농가", output: "납부 뒤 50자루" } },
      { target: "economic-history/japan-money-banks-industry-and-catchup", position: { input: "(가정) 설비 비용 80", label: "일본 공장", output: "자기자금 20과 대출 60" } },
      { target: "economic-history/south-asia-markets-colonial-railways-and-development-state", position: { input: "(가정) 운송비 2 → 1", label: "남아시아 철도", output: "남는 차액 2 → 3" } },
    ],
  },
  {
    layer: "chapter",
    id: "exports",
    spec: HISTORY_CHAPTER_EXPORTS_SHORT,
    scenes: [
      { target: null },
      { target: "economic-history/africa-slave-trades-colonial-tax-and-commodity-dependence", position: { input: "(가정) 작물 매출 20", label: "아프리카 농가", output: "비용과 세금 빼고 6" } },
      { target: "economic-history/mena-land-debt-oil-and-diversification", position: { input: "(가정) 석유 매출 70", label: "산유국의 수입", output: "정부에 남은 30" } },
      { target: "economic-history/latin-america-exports-import-substitution-and-debt", position: { input: "(가정) 수출 80", label: "외채 이자", output: "이자 낼 외화 18 부족" } },
    ],
  },
  {
    layer: "part",
    id: "households",
    spec: HISTORY_PART_HOUSEHOLDS_SHORT,
    scenes: [
      { target: null },
      { target: "risk" },
      { target: "prices" },
    ],
  },
  {
    layer: "chapter",
    id: "risk",
    spec: HISTORY_CHAPTER_RISK_SHORT,
    scenes: [
      { target: null },
      { target: "economic-history/land-rights-enclosure-rent-and-urbanization", position: { input: "(가정) 생산 100 → 120", label: "공동 이용권", output: "가구 몫 95 → 75" } },
      { target: "economic-history/demography-family-economy-and-care", position: { input: "(가정) 출생과 사망", label: "가족과 돌봄", output: "자연증가 폭의 변화" } },
      { target: "economic-history/firms-banks-insurance-and-institutional-investors", position: { input: "(가정) 손실 40", label: "공장 화재", output: "보험 뒤 순손실 10" } },
      { target: "economic-history/labor-bargaining-social-insurance-and-welfare-state", position: { input: "(가정) 소득 감소 40", label: "사회보험", output: "평소보다 10 적은 85" } },
    ],
  },
  {
    layer: "chapter",
    id: "prices",
    spec: HISTORY_CHAPTER_PRICES_SHORT,
    scenes: [
      { target: null },
      { target: "economic-history/great-inflation-disinflation-and-financialization", position: { input: "(가정) 월급 108", label: "구매력", output: "물가 114일 때 구매력 약 94.7" } },
      { target: "economic-history/containers-value-chains-platforms-and-climate-transition", position: { input: "(가정) 운송·보험료 8 → 16", label: "운송과 보험", output: "추가 비용 8의 부담" } },
    ],
  },
  {
    layer: "part",
    id: "land",
    spec: HISTORY_PART_LAND_SHORT,
    scenes: [
      { target: null },
      { target: "labour" },
      { target: "livelihood" },
    ],
  },
  {
    layer: "chapter",
    id: "labour",
    spec: HISTORY_CHAPTER_LABOUR_SHORT,
    scenes: [
      { target: null },
      { target: "economic-history/north-america-land-slavery-railroads-and-mass-production", position: { input: "(가정) 판매액 100", label: "북아메리카", output: "임금 유무에 따른 잔액" } },
      { target: "economic-history/europe-serfdom-states-industrialization-and-integration", position: { input: "(가정) 생산 100과 110", label: "유럽의 농가", output: "두 장부의 잔액 20과 15" } },
    ],
  },
  {
    layer: "chapter",
    id: "livelihood",
    spec: HISTORY_CHAPTER_LIVELIHOOD_SHORT,
    scenes: [
      { target: null },
      { target: "economic-history/southeast-asia-ports-plantations-and-export-industrialization", position: { input: "(가정) 수출 100", label: "동남아 항구", output: "비용 등을 뺀 20" } },
      { target: "economic-history/central-asia-pastoralism-irrigation-planning-and-corridors", position: { input: "(가정) 물 100 → 70", label: "중앙아시아", output: "면화 밖 물 40 → 15" } },
      { target: "economic-history/oceania-indigenous-land-settler-exports-and-island-economies", position: { input: "(가정) 수입 100", label: "오세아니아", output: "관광과 송금 감소 뒤 75" } },
    ],
  },
  {
    layer: "part",
    id: "distribution",
    spec: HISTORY_PART_DISTRIBUTION_SHORT,
    scenes: [
      { target: null },
      { target: "claims" },
      { target: "measures" },
    ],
  },
  {
    layer: "chapter",
    id: "claims",
    spec: HISTORY_CHAPTER_CLAIMS_SHORT,
    scenes: [
      { target: null },
      { target: "economic-history/war-finance-public-debt-and-welfare-state-capacity", position: { input: "(가정) 전쟁 비용 100", label: "전쟁 재정", output: "전시 부채 55와 전후 이자" } },
      { target: "economic-history/commercial-law-limited-liability-and-insolvency", position: { input: "(가정) 일반채권 50", label: "청산과 회생", output: "청산 때 15, 회생 때 35" } },
      { target: "economic-history/cooperatives-member-governance-and-surplus", position: { input: "(가정) 잉여 30", label: "조합의 배당", output: "이용 비율 10%면 배당 1.5" } },
      { target: "economic-history/development-banks-mandates-credit-and-governance", position: { input: "(가정) 민간 대출 −25", label: "개발은행", output: "정책 대출 뒤 순감소 10" } },
    ],
  },
  {
    layer: "chapter",
    id: "measures",
    spec: HISTORY_CHAPTER_MEASURES_SHORT,
    scenes: [
      { target: null },
      { target: "economic-history/pay-as-you-go-pensions-demography-and-fiscal-balance", position: { input: "(가정) 80명 납부, 32명 수급", label: "연금 분모", output: "급여 48에 필요한 19.2%" } },
      { target: "economic-history/regional-gdp-household-income-and-within-country-inequality", position: { input: "(가정) 1인당 생산 격차 3배", label: "주민의 소득", output: "쓸 수 있는 돈 격차 약 1.33배" } },
      { target: "economic-history/gross-exports-domestic-value-added-and-supply-chain-rewiring", position: { input: "(가정) 총수출 100", label: "수출의 몫", output: "국내에서 더한 60" } },
    ],
  },
];

export const HISTORY_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(
  entries.map((entry) => [flowKey(entry.layer, entry.id), entry]),
);
