import { FINANCE_BOOK_FLOW_SHORT } from "./finance/book.shorts.ts";
import { FINANCE_BASE_FLOW_SHORT } from "./finance/volume-base.shorts.ts";
import { FINANCE_TRANSFER_FLOW_SHORT } from "./finance/volume-transfer.shorts.ts";
import { FINANCE_MODELS_FLOW_SHORT } from "./finance/volume-models.shorts.ts";
import { FINANCE_RULES_FLOW_SHORT } from "./finance/volume-rules.shorts.ts";
import { FINANCE_SETTLE_FLOW_SHORT } from "./finance/volume-settle.shorts.ts";
import { FINANCE_CASH_FLOW_SHORT } from "./finance/part-cash.shorts.ts";
import { FINANCE_ASSETS_FLOW_SHORT } from "./finance/part-assets.shorts.ts";
import { FINANCE_PROMISE_FLOW_SHORT } from "./finance/part-promise.shorts.ts";
import { FINANCE_PROTECT_FLOW_SHORT } from "./finance/part-protect.shorts.ts";
import { FINANCE_ESTIMATE_FLOW_SHORT } from "./finance/part-estimate.shorts.ts";
import { FINANCE_PATHS_FLOW_SHORT } from "./finance/part-paths.shorts.ts";
import { FINANCE_ACCOUNT_FLOW_SHORT } from "./finance/part-account.shorts.ts";
import { FINANCE_REVIEW_FLOW_SHORT } from "./finance/part-review.shorts.ts";
import { FINANCE_TRADE_FLOW_SHORT } from "./finance/part-trade.shorts.ts";
import { FINANCE_AUDIT_FLOW_SHORT } from "./finance/part-audit.shorts.ts";
import { FINANCE_FINISH_FLOW_SHORT } from "./finance/part-finish.shorts.ts";
import { FINANCE_MONEY_FLOW_SHORT } from "./finance/chapter-money.shorts.ts";
import { FINANCE_BANKS_FLOW_SHORT } from "./finance/chapter-banks.shorts.ts";
import { FINANCE_VALUE_FLOW_SHORT } from "./finance/chapter-value.shorts.ts";
import { FINANCE_CLAIMS_FLOW_SHORT } from "./finance/chapter-claims.shorts.ts";
import { FINANCE_PAY_FLOW_SHORT } from "./finance/chapter-pay.shorts.ts";
import { FINANCE_DAILY_FLOW_SHORT } from "./finance/chapter-daily.shorts.ts";
import { FINANCE_HEDGE_FLOW_SHORT } from "./finance/chapter-hedge.shorts.ts";
import { FINANCE_BASIS_FLOW_SHORT } from "./finance/chapter-basis.shorts.ts";
import { FINANCE_LOSS_FLOW_SHORT } from "./finance/chapter-loss.shorts.ts";
import { FINANCE_QUOTES_FLOW_SHORT } from "./finance/chapter-quotes.shorts.ts";
import { FINANCE_CHECK_FLOW_SHORT } from "./finance/chapter-check.shorts.ts";
import { FINANCE_GRID_FLOW_SHORT } from "./finance/chapter-grid.shorts.ts";
import { FINANCE_FIT_FLOW_SHORT } from "./finance/chapter-fit.shorts.ts";
import { FINANCE_ACCESS_FLOW_SHORT } from "./finance/chapter-access.shorts.ts";
import { FINANCE_NET_FLOW_SHORT } from "./finance/chapter-net.shorts.ts";
import { FINANCE_BOOKS_FLOW_SHORT } from "./finance/chapter-books.shorts.ts";
import { FINANCE_EVIDENCE_FLOW_SHORT } from "./finance/chapter-evidence.shorts.ts";
import { FINANCE_CONTROL_FLOW_SHORT } from "./finance/chapter-control.shorts.ts";
import { FINANCE_ORDER_FLOW_SHORT } from "./finance/chapter-order.shorts.ts";
import { FINANCE_CLOSE_FLOW_SHORT } from "./finance/chapter-close.shorts.ts";
import { FINANCE_TERMS_FLOW_SHORT } from "./finance/chapter-terms.shorts.ts";
import { FINANCE_LEDGER_FLOW_SHORT } from "./finance/chapter-ledger.shorts.ts";
import { FINANCE_TRACE_FLOW_SHORT } from "./finance/chapter-trace.shorts.ts";
import { FINANCE_DELIVERY_FLOW_SHORT } from "./finance/chapter-delivery.shorts.ts";
import { FINANCE_CAPITAL_FLOW_SHORT } from "./finance/chapter-capital.shorts.ts";
import { flowKey, type BookFlowEntry } from "./types.ts";

/** 금융 78편을 돈과 은행, 시장과 가격, 위험과 규제의 기존 순서로 연결한다. */
const entries: readonly BookFlowEntry[] = [
  {
    layer: "book",
    id: "markets",
    spec: FINANCE_BOOK_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "fi-base" },
      { target: "fi-transfer" },
      { target: "fi-models" },
      { target: "fi-rules" },
      { target: "fi-settle" },
    ],
  },
  {
    layer: "volume",
    id: "fi-base",
    spec: FINANCE_BASE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "fi-cash" },
      { target: "fi-assets" },
    ],
  },
  {
    layer: "volume",
    id: "fi-transfer",
    spec: FINANCE_TRANSFER_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "fi-promise" },
      { target: "fi-protect" },
    ],
  },
  {
    layer: "volume",
    id: "fi-models",
    spec: FINANCE_MODELS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "fi-estimate" },
      { target: "fi-paths" },
    ],
  },
  {
    layer: "volume",
    id: "fi-rules",
    spec: FINANCE_RULES_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "fi-account" },
      { target: "fi-review" },
    ],
  },
  {
    layer: "volume",
    id: "fi-settle",
    spec: FINANCE_SETTLE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "fi-trade" },
      { target: "fi-audit" },
      { target: "fi-finish" },
    ],
  },
  {
    layer: "part",
    id: "fi-cash",
    spec: FINANCE_CASH_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "fi-money" },
      { target: "fi-banks" },
    ],
  },
  {
    layer: "part",
    id: "fi-assets",
    spec: FINANCE_ASSETS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "fi-value" },
      { target: "fi-claims" },
    ],
  },
  {
    layer: "part",
    id: "fi-promise",
    spec: FINANCE_PROMISE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "fi-pay" },
      { target: "fi-daily" },
    ],
  },
  {
    layer: "part",
    id: "fi-protect",
    spec: FINANCE_PROTECT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "fi-hedge" },
      { target: "fi-basis" },
      { target: "fi-loss" },
    ],
  },
  {
    layer: "part",
    id: "fi-estimate",
    spec: FINANCE_ESTIMATE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "fi-quotes" },
      { target: "fi-check" },
    ],
  },
  {
    layer: "part",
    id: "fi-paths",
    spec: FINANCE_PATHS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "fi-grid" },
      { target: "fi-fit" },
    ],
  },
  {
    layer: "part",
    id: "fi-account",
    spec: FINANCE_ACCOUNT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "fi-access" },
      { target: "fi-net" },
    ],
  },
  {
    layer: "part",
    id: "fi-review",
    spec: FINANCE_REVIEW_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "fi-books" },
      { target: "fi-evidence" },
      { target: "fi-control" },
    ],
  },
  {
    layer: "part",
    id: "fi-trade",
    spec: FINANCE_TRADE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "fi-order" },
      { target: "fi-close" },
    ],
  },
  {
    layer: "part",
    id: "fi-audit",
    spec: FINANCE_AUDIT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "fi-terms" },
      { target: "fi-ledger" },
      { target: "fi-trace" },
    ],
  },
  {
    layer: "part",
    id: "fi-finish",
    spec: FINANCE_FINISH_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "fi-delivery" },
      { target: "fi-capital" },
    ],
  },
  {
    layer: "chapter",
    id: "fi-money",
    spec: FINANCE_MONEY_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "money/money-as-a-claim", position: { input: "통장 잔액 100만 원", label: "예금과 빚", output: "은행의 지급 약속" } },
      { target: "money/time-value-and-discounting", position: { input: "100만 원에 연 5%", label: "시간 가치", output: "3년 복리 115만 7,625원" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-banks",
    spec: FINANCE_BANKS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "banking/bank-balance-sheet-and-deposit-creation", position: { input: "대출 10억 원", label: "대출과 예금", output: "두 은행 예금 6억 원 증가" } },
      { target: "banking/central-bank-and-policy-transmission", position: { input: "하루 6억 원 부족", label: "하루 금리", output: "은행 간 합의 연 4.6%" } },
      { target: "banking/payment-clearing-settlement", position: { input: "지급 여섯 건 총액 260", label: "차액결제", output: "순이체 10" } },
      { target: "banking/repo-and-collateral-funding", position: { input: "국채 100억 원", label: "레포 거래", output: "하루 조달 95억 원" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-value",
    spec: FINANCE_VALUE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "bond-pricing-and-yield-curve", position: { input: "3년간 3·3·103만 원", label: "채권 가격", output: "할인율 5%에 약 94만 6천 원" } },
      { target: "equity-claims-and-valuation", position: { input: "자산수익률 8%", label: "주주 몫", output: "자기자본 수익률 11%" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-claims",
    spec: FINANCE_CLAIMS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "financial-products-and-claims", position: { input: "원금 1,000만 원", label: "지급 방향", output: "받을 돈과 갚을 돈" } },
      { target: "funds-etfs-and-etns", position: { input: "순자산 1만 원", label: "ETF와 ETN", output: "가격 차이 100원" } },
      { target: "securitization-and-tranches", position: { input: "원금 손실 15억 원", label: "손실 순서", output: "후순위 10억·중순위 5억" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-pay",
    spec: FINANCE_PAY_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "forwards-and-futures", position: { input: "밀 100톤", label: "밀 선물", output: "톤당 30만 원 고정" } },
      { target: "options-and-asymmetric-payoffs", position: { input: "행사가 100과 비용 8", label: "콜옵션", output: "만기 가격 120에 순이익 12" } },
      { target: "covered-calls-and-income-funds", position: { input: "주식 100주와 콜 매도", label: "커버드콜", output: "만기 가격 120에 이익 800달러" } },
      { target: "swaps-and-credit-risk", position: { input: "10억 원에 6%와 4%", label: "금리 스왑", output: "연 차액 2,000만 원" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-daily",
    spec: FINANCE_DAILY_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "no-arbitrage-cost-of-carry-and-basis", position: { input: "현물 100과 선물 108", label: "보유 비용", output: "비용 차감 후 5" } },
      { target: "clearing-margin-and-default-waterfall", position: { input: "증거금 12와 손실 8", label: "일일정산", output: "정산 뒤 잔액 4" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-hedge",
    spec: FINANCE_HEDGE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "option-replication-and-put-call-parity", position: { input: "주식 반 주와 빚 40", label: "옵션 복제", output: "콜과 같은 지급 20 또는 0" } },
      { target: "option-greeks-volatility-and-dynamic-hedging", position: { input: "주가·변동성·시간 변화", label: "옵션 민감도", output: "옵션값 약 1.45 상승" } },
      { target: "interest-rate-derivatives-from-fra-to-swaptions", position: { input: "10억 원에 2%p 차이", label: "금리 고정", output: "기간 말 차액 500만 원" } },
      { target: "derivatives-suitability-disclosure-and-sales-practice", position: { input: "월 매출 1억 달러", label: "판매 점검", output: "의무 2억 달러와의 차이" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-basis",
    spec: FINANCE_BASIS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "currency-hedging-forward-points-and-cross-currency-basis", position: { input: "현물환율 1,350원", label: "환헤지", output: "석 달 선도 약 1,343원" } },
      { target: "commodity-carry-convenience-yield-and-roll", position: { input: "현물 75달러", label: "재고 편익", output: "선물 이론값 74.75달러" } },
      { target: "option-strategies-and-structured-notes", position: { input: "할인채 92와 옵션 8", label: "지급 상한", output: "추가 지급 최대 20" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-loss",
    spec: FINANCE_LOSS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "credit-derivatives-default-risk-and-tranches", position: { input: "1억 원과 회수율 40%", label: "신용 보호", output: "보호금 6,000만 원" } },
      { target: "otc-master-agreement-collateral-netting-and-cva", position: { input: "순노출 2", label: "담보 차감", output: "담보 차감 뒤 0.5" } },
      { target: "var-expected-shortfall-stress-and-model-risk", position: { input: "손실 문턱 4", label: "꼬리 손실", output: "큰 손실 두 건의 평균 8" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-quotes",
    spec: FINANCE_QUOTES_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "minimum-variance-hedge-ratio-and-basis-risk", position: { input: "금액 기준 40계약", label: "헤지 수량", output: "기울기 0.8에 32계약" } },
      { target: "binomial-black-scholes-and-early-exercise", position: { input: "주가 80과 행사가 100", label: "조기 행사", output: "즉시 20과 대기 15.24" } },
      { target: "implied-volatility-surface-skew-and-smile", position: { input: "콜 24%와 풋 30%", label: "변동성 차이", output: "차이 −6%p" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-check",
    spec: FINANCE_CHECK_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "yield-curve-bootstrapping-multicurve-and-key-rate-hedging", position: { input: "1년 할인계수 0.96", label: "할인계수", output: "2년 할인계수 약 0.9067" } },
      { target: "xva-funding-margin-and-wrong-way-risk", position: { input: "개시증거금 5", label: "조달 비용", output: "1년 비용 0.1" } },
      { target: "market-risk-backtesting-pnl-attribution-and-model-governance", position: { input: "250일에 예외 7번", label: "사후 검증", output: "예외 원인 조사" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-grid",
    spec: FINANCE_GRID_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "brownian-motion-ito-and-risk-neutral-pricing", position: { input: "가격 100에서 ±1.26", label: "제곱항", output: "제곱 보정 약 1.59" } },
      { target: "monte-carlo-path-dependent-pricing-and-variance-reduction", position: { input: "지급 5·0·10·0", label: "경로 평균", output: "할인 전 평균 3.75" } },
      { target: "black-scholes-pde-finite-difference-and-numerical-error", position: { input: "지급 0·0·10", label: "격자 계산", output: "한 칸 전 값 0.2" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-fit",
    spec: FINANCE_FIT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "local-stochastic-volatility-jumps-and-calibration", position: { input: "모두 20%로 가정", label: "모형 보정", output: "절대 오차 합 14%p" } },
      { target: "short-rate-hjm-and-interest-rate-model-risk", position: { input: "연 변동성 1%", label: "금리 모형", output: "2년 앞 평균 몫 연 2bp" } },
      { target: "hazard-rate-curve-recovery-and-credit-correlation", position: { input: "연 위험강도 2%", label: "부도 모형", output: "1년 부도확률 약 1.98%" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-access",
    spec: FINANCE_ACCESS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "korea-singapore-retail-derivatives-entry-and-knowledge-tests", position: { input: "첫 파생상품 주문", label: "주문 자격", output: "교육과 경험 확인" } },
      { target: "eu-uk-cfd-appropriateness-leverage-and-negative-balance", position: { input: "노출 3,000과 현금 100", label: "계좌 손실", output: "1% 하락 때 70 잔존" } },
      { target: "japan-australia-retail-leverage-and-product-governance", position: { input: "같은 현금 100", label: "배율 비교", output: "손실 25·30·2" } },
      { target: "us-derivatives-regulatory-map-and-customer-segregation", position: { input: "예치금 100", label: "고객 자금", output: "증거금 20과 나머지 80" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-net",
    spec: FINANCE_NET_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "otc-clearing-reporting-and-bilateral-risk-mitigation", position: { input: "장외 계약 100건", label: "청산과 보고", output: "청산 60건과 보고 100건" } },
      { target: "cross-border-netting-enforceability-and-regulatory-recognition", position: { input: "+12·−7·−2", label: "상계의 효력", output: "순액 3과 받을 돈 12" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-books",
    spec: FINANCE_BOOKS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "bank-irrbb-alm-and-derivatives-hedging", position: { input: "예금금리 2%에서 3%", label: "은행 이자", output: "연 이자 차액 0.8 감소" } },
      { target: "hedge-accounting-designation-effectiveness-and-rebalancing", position: { input: "변동금리 차입 100억 원", label: "헤지 지정", output: "80억 원 지정, 차입의 80%" } },
      { target: "derivatives-tax-character-timing-and-jurisdiction", position: { input: "이익 12와 손실 5", label: "손익 시점", output: "세전 순손익 7" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-evidence",
    spec: FINANCE_EVIDENCE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "derivatives-market-abuse-position-limits-and-surveillance", position: { input: "400계약과 200계약", label: "관련 계좌", output: "합계 600계약" } },
      { target: "derivatives-aml-kyc-and-suspicious-transaction-monitoring", position: { input: "예상 100과 입금 1,000", label: "자금 경로", output: "차이 900의 출처" } },
      { target: "derivatives-complaints-dispute-resolution-and-evidence", position: { input: "계좌자금 70과 필요액 80", label: "민원 증거", output: "부족액 10과 통지 기록" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-control",
    spec: FINANCE_CONTROL_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "uncleared-initial-margin-simm-and-model-governance", position: { input: "가중 민감도 6과 4", label: "개시증거금", output: "상관 0.25에 합산값 8" } },
      { target: "derivatives-trade-lifecycle-confirmation-settlement-and-reconciliation", position: { input: "3.00%와 3.05%", label: "장부 대조", output: "연 지급액 차이 0.05" } },
      { target: "collateral-operations-margin-calls-disputes-and-substitution", position: { input: "채권 시장가 6", label: "담보 교체", output: "10% 공제 후 5.4" } },
      { target: "derivatives-product-approval-target-market-and-post-sale-monitoring", position: { input: "투자액 100", label: "상품 심사", output: "이익 8 또는 손실 40" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-order",
    spec: FINANCE_ORDER_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "multi-asset-options-correlation-and-rare-event-simulation", position: { input: "두 자산의 변동성 20%", label: "다중 자산", output: "상관 0이면 약 14.14%" } },
      { target: "canada-hong-kong-switzerland-retail-derivatives-and-market-rules", position: { input: "예치금 20과 배율 5", label: "손실 한도", output: "손실 12와 한도 10" } },
      { target: "krx-derivatives-contract-orders-and-daily-settlement", position: { input: "매수 330과 정산 328", label: "지수선물", output: "한 계약 손실 50만 원" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-close",
    spec: FINANCE_CLOSE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "portfolio-compression-risk-tolerances-and-records", position: { input: "수취 100과 지급 60·40", label: "거래 압축", output: "총 명목 200에서 0" } },
      { target: "collateral-optimization-eligibility-haircuts-and-liquidity", position: { input: "필요한 담보 10", label: "담보 선택", output: "시장가 10.53 또는 11.76" } },
      { target: "ccp-default-management-hedging-auction-and-porting", position: { input: "민감도 +80", label: "부도 경매", output: "−60 헤지 뒤 +20" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-terms",
    spec: FINANCE_TERMS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "swaption-annuity-volatility-quotes-and-cube", position: { input: "행사가 차이 10bp", label: "스왑션 호가", output: "스왑 가치 차이 85만 원" } },
      { target: "derivatives-sales-records-access-retention-and-deletion", position: { input: "18분 녹취", label: "판매 기록", output: "자료부터 주문까지 22분" } },
      { target: "equity-dispersion-implied-correlation-and-variance", position: { input: "각각 20%와 상관 0.5", label: "내재상관", output: "지수 변동성 약 17.32%" } },
      { target: "credit-tranche-base-correlation-and-default-auction", position: { input: "전체 손실 7", label: "신용 구간", output: "구간별 손실 3·4·0" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-ledger",
    spec: FINANCE_LEDGER_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "commodity-grades-location-basis-and-physical-delivery", position: { input: "옥수수 5,000부셸", label: "인도 가격", output: "총 조정액 112.50달러" } },
      { target: "derivatives-investigation-audit-trail-and-legal-hold", position: { input: "주문 0.5초", label: "주문 조사", output: "10초 전 대화와 대조" } },
      { target: "us-uk-derivatives-tax-mark-to-market-and-accounting-link", position: { input: "같은 이익 10", label: "두 세무 장부", output: "6과 4 또는 회계상 이익" } },
      { target: "fractional-investment-trust-beneficiary-certificates", position: { input: "배분액 8,500만 원", label: "신탁 수익", output: "1,000좌에 좌당 8만 5천 원" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-trace",
    spec: FINANCE_TRACE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "equity-dispersion-pnl-attribution-and-rebalancing-costs", position: { input: "종목과 지수 옵션", label: "하루 손익", output: "비용 뺀 1만 3천 달러" } },
      { target: "credit-event-auction-orders-and-base-correlation-history", position: { input: "주문 1억 200만 달러", label: "신용 경매", output: "마지막 체결가 91.5" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-delivery",
    spec: FINANCE_DELIVERY_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "wti-crude-oil-cushing-storage-pipeline-and-delivery", position: { input: "원유 1,000배럴", label: "원유 인도", output: "이동비 120달러" } },
      { target: "lme-metals-warrants-quality-storage-and-load-out", position: { input: "아연 25.3톤", label: "금속 출고", output: "보관·출고비 1,518달러" } },
      { target: "livestock-futures-live-delivery-and-cash-settlement", position: { input: "5만 파운드 계약", label: "축산 정산", output: "5센트 차이로 2,500달러" } },
      { target: "singapore-derivatives-records-complaints-and-tax-ledger", position: { input: "최종 답변일과 계약 종료일", label: "거래 기록", output: "민원과 보관의 두 기한" } },
    ],
  },
  {
    layer: "chapter",
    id: "fi-capital",
    spec: FINANCE_CAPITAL_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "risk/risk-diversification-and-pricing", position: { input: "두 자산을 반씩 보유", label: "위험 분산", output: "상관 0에 변동성 약 14.1%" } },
      { target: "risk/capital-requirements-and-systemic-risk", position: { input: "자산 100과 부채 92", label: "손실 흡수", output: "먼저 손실을 받는 자본 8" } },
      { target: "risk/margin-collateral-and-leverage", position: { input: "자산 100억 원과 빚 80억 원", label: "담보 부족", output: "자산 90억 원에 내 몫 10억 원" } },
    ],
  },
];

export const FINANCE_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(
  entries.map((entry) => [flowKey(entry.layer, entry.id), entry]),
);
