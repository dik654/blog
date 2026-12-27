import type { CategoryBook } from "./types";

/** 금융의 기존 순서를 지킨다. 다섯 권에 걸쳐 있는 시장과 가격을 대표 분류로 삼는다. */
export const FINANCE_BOOK: CategoryBook = {
  category: "markets",
  title: "금융 목차",
  description:
    "통장에 적힌 돈은 누구에게 받을 돈일까? 은행 장부에서 채권과 주식, 선물과 옵션으로 옮겨 가며 누가 언제 얼마를 지급하고 손실을 어떻게 나누는지 계산한다. 금액과 조건은 각 글의 사례를 따른다.",
  goals: [
    { goal: "돈·은행·채권·주식의 관계부터 알고 싶다", volume: "fi-base" },
    { goal: "선물·옵션·스왑의 지급과 손실을 비교하고 싶다", volume: "fi-transfer" },
    { goal: "가격 모형의 계산을 따라가고 오차를 확인하고 싶다", volume: "fi-models" },
    { goal: "주문과 담보, 고객 기록, 손익 장부를 대조하고 싶다", volume: "fi-rules" },
    { goal: "손익을 원자료에서 확인하고 만기의 현금 수요까지 알고 싶다", volume: "fi-settle" },
  ],
  volumes: [
    {
      id: "fi-base",
      title: "돈과 청구권",
      question: "통장에 찍힌 돈은 누가 언제 갚을까?",
      howToRead: [
        "통장의 100만 원이 누구에게 받을 돈인지부터 짚는다. 공장이 대출받은 돈을 송금하면 어느 은행에 현금이 필요한지도 살핀다.",
        "채권과 주식에서 출발해 펀드와 상장 상품을 읽고, 대출을 묶으면 손실을 누가 먼저 떠안는지 확인한다.",
      ],
      guides: [
        {
          kind: "article",
          route: "money/money-as-a-claim",
          label: "통장에 찍힌 100만 원의 두 얼굴",
        },
      ],
      parts: [
        {
          id: "fi-cash",
          title: "예금과 송금",
          summary: "통장에 새로 생긴 잔액과 은행이 오늘 보낼 돈을 나눠 본다.",
          chapters: [
            {
              id: "fi-money",
              title: "돈과 시간",
              summary: "통장의 100만 원은 누구의 약속일까? 같은 돈을 3년 뒤 받는다면 오늘 얼마인지 계산한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: [
                  "money/money-as-a-claim",
                  "money/time-value-and-discounting",
                ],
              },
            },
            {
              id: "fi-banks",
              title: "은행과 결제",
              summary: "공장이 빌린 10억 원 가운데 6억 원을 다른 은행으로 보내면 은행 장부와 하루 자금 수요가 어떻게 달라지는지 본다.",
              source: {
                kind: "list",
                main: [
                  "banking/bank-balance-sheet-and-deposit-creation",
                  "banking/central-bank-and-policy-transmission",
                  "banking/payment-clearing-settlement",
                  "banking/repo-and-collateral-funding",
                ],
              },
            },
          ],
        },
        {
          id: "fi-assets",
          title: "돈을 받을 권리",
          summary: "채권과 주식을 비교한 뒤 자산을 묶거나 나눌 때 손실을 누가 받는지 따라간다.",
          chapters: [
            {
              id: "fi-value",
              title: "채권과 주식",
              summary: "이자와 원금을 약속한 채권의 값과 회사에 남은 몫을 받는 주식의 값을 나란히 계산한다.",
              source: {
                kind: "list",
                main: [
                  "bond-pricing-and-yield-curve",
                  "equity-claims-and-valuation",
                ],
              },
            },
            {
              id: "fi-claims",
              title: "상품별 청구권",
              summary: "같은 금액을 내도 지급자와 원금이 달라지는 이유를 찾고, 대출을 묶었을 때 누가 먼저 손실을 받는지 본다.",
              source: {
                kind: "list",
                main: [
                  "financial-products-and-claims",
                  "funds-etfs-and-etns",
                  "securitization-and-tranches",
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "fi-transfer",
      title: "계약과 위험",
      question: "계약을 하나 더 맺으면 어떤 위험을 덜 수 있을까?",
      howToRead: [
        "제빵업자가 밀을 살 가격을 미리 정한다. 만기까지 시장가격이 달라지면 양쪽이 얼마나 주고받는지 계산한다.",
        "외환과 원자재 계약에서도 같은 질문을 해 본다. 상대가 약속을 지키지 못하면 무엇이 남는지도 따진다.",
      ],
      guides: [
        {
          kind: "article",
          route: "markets/forwards-and-futures",
          label: "밀 100톤의 가격을 정한 두 사람",
        },
      ],
      parts: [
        {
          id: "fi-promise",
          title: "약속과 정산",
          summary: "계약이 정하는 지급과 그날그날 계좌에서 오가는 돈을 가려낸다.",
          chapters: [
            {
              id: "fi-pay",
              title: "계약별 지급",
              summary: "밀을 살 가격을 고정하는 약속과 살지 말지 고를 권리를 구분한다. 주식과 옵션을 묶은 계약, 금리를 바꾸는 계약의 손익도 계산한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: [
                  "forwards-and-futures",
                  "options-and-asymmetric-payoffs",
                  "covered-calls-and-income-funds",
                  "swaps-and-credit-risk",
                ],
              },
            },
            {
              id: "fi-daily",
              title: "보유와 정산",
              summary: "현물을 사서 들고 있을 때 드는 비용으로 선물 가격을 살피고 정산일에 필요한 현금을 계산한다.",
              source: {
                kind: "list",
                main: [
                  "no-arbitrage-cost-of-carry-and-basis",
                  "clearing-margin-and-default-waterfall",
                ],
              },
            },
          ],
        },
        {
          id: "fi-protect",
          title: "위험을 옮길 때",
          summary: "원래 갖고 있던 위험에 다른 계약을 더했을 때 무엇이 줄고 무엇이 남는지 계산한다.",
          chapters: [
            {
              id: "fi-hedge",
              title: "지급과 헤지",
              summary: "주식과 빚으로 옵션의 지급을 만든다. 주가와 금리가 바뀔 때 기존 거래의 위험이 얼마나 줄어드는지 따진다.",
              source: {
                kind: "list",
                main: [
                  "option-replication-and-put-call-parity",
                  "option-greeks-volatility-and-dynamic-hedging",
                  "interest-rate-derivatives-from-fra-to-swaptions",
                  "derivatives-suitability-disclosure-and-sales-practice",
                ],
              },
            },
            {
              id: "fi-basis",
              title: "조건과 가격",
              summary: "외화를 받는 날, 원자재 재고, 지급액에 상한을 둔 계약에서 조건 하나가 값을 어떻게 바꾸는지 살핀다.",
              source: {
                kind: "list",
                main: [
                  "currency-hedging-forward-points-and-cross-currency-basis",
                  "commodity-carry-convenience-yield-and-roll",
                  "option-strategies-and-structured-notes",
                ],
              },
            },
            {
              id: "fi-loss",
              title: "부도와 손실",
              summary: "부도 때 받을 돈, 담보를 빼고 남은 노출, 손실이 큰 날에 잃는 금액을 차례로 계산한다.",
              source: {
                kind: "list",
                main: [
                  "credit-derivatives-default-risk-and-tranches",
                  "otc-master-agreement-collateral-netting-and-cva",
                  "var-expected-shortfall-stress-and-model-risk",
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "fi-models",
      title: "모형과 가격",
      question: "시장에 나온 가격으로 어떤 가정을 확인할 수 있을까?",
      howToRead: [
        "현물과 선물 가격이 같이 움직인 기록으로 계약 수를 정한다. 실제 손실이 예상 범위를 벗어난 날도 짚는다.",
        "가격이 움직일 경로를 여럿 그리거나 만기에서 거꾸로 계산한다. 같은 변동성으로 여러 가격을 설명할 때 빠지는 부분을 찾는다.",
      ],
      guides: [
        {
          kind: "article",
          route: "markets/minimum-variance-hedge-ratio-and-basis-risk",
          label: "40계약이 32계약으로 줄어든 이유",
        },
      ],
      parts: [
        {
          id: "fi-estimate",
          title: "시장 자료 읽기",
          summary: "가격과 금리에서 계산에 필요한 값을 찾아낸 뒤 그 값이 얼마나 믿을 만한지 살핀다.",
          chapters: [
            {
              id: "fi-quotes",
              title: "가격과 민감도",
              summary: "두 가격이 함께 움직이는 정도로 헤지 수량을 조정하고, 옵션의 행사 시점과 거래 가격에 담긴 변동성을 살핀다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: [
                  "minimum-variance-hedge-ratio-and-basis-risk",
                  "binomial-black-scholes-and-early-exercise",
                  "implied-volatility-surface-skew-and-smile",
                ],
              },
            },
            {
              id: "fi-check",
              title: "할인과 검증",
              summary: "지급일에 맞는 할인계수와 증거금을 조달하는 비용을 구한다. 실제 손실이 예상 범위를 벗어난 날도 조사한다.",
              source: {
                kind: "list",
                main: [
                  "yield-curve-bootstrapping-multicurve-and-key-rate-hedging",
                  "xva-funding-margin-and-wrong-way-risk",
                  "market-risk-backtesting-pnl-attribution-and-model-governance",
                ],
              },
            },
          ],
        },
        {
          id: "fi-paths",
          title: "모형과 오차",
          summary: "짧은 시간에 생긴 가격 변화가 쌓이는 과정을 몇 가지 방법으로 계산하고 오차를 비교한다.",
          chapters: [
            {
              id: "fi-grid",
              title: "경로와 격자",
              summary: "가격이 조금 움직일 때 남는 제곱항을 확인하고, 경로를 여러 번 그리거나 격자를 거슬러 오늘 값을 구한다.",
              source: {
                kind: "list",
                main: [
                  "brownian-motion-ito-and-risk-neutral-pricing",
                  "monte-carlo-path-dependent-pricing-and-variance-reduction",
                  "black-scholes-pde-finite-difference-and-numerical-error",
                ],
              },
            },
            {
              id: "fi-fit",
              title: "모형의 가정",
              summary: "한 가지 변동성으로 여러 옵션을 설명할 때 생기는 오차와 금리·부도 모형이 내놓는 수치의 뜻을 살핀다.",
              source: {
                kind: "list",
                main: [
                  "local-stochastic-volatility-jumps-and-calibration",
                  "short-rate-hjm-and-interest-rate-model-risk",
                  "hazard-rate-curve-recovery-and-credit-correlation",
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "fi-rules",
      title: "계좌와 심사",
      question: "한 건의 거래를 누구의 어떤 기록으로 확인할까?",
      howToRead: [
        "첫 주문 전에 무엇을 확인하는지 원문 사례로 비교한다. 청산과 보고, 상계에 쓰는 단위가 다른 이유를 살핀다.",
        "민원이 생기거나 담보가 부족하다는 연락이 왔을 때 어느 날의 어떤 기록을 봐야 할지 따져 본다.",
      ],
      guides: [
        {
          kind: "article",
          route: "markets/korea-singapore-retail-derivatives-entry-and-knowledge-tests",
          label: "첫 주문 앞에서 확인할 두 가지",
        },
      ],
      parts: [
        {
          id: "fi-account",
          title: "거래의 조건",
          summary: "누구의 돈이 어느 계정에 남는지 살핀 뒤 계약을 묶어 계산할 수 있는지 확인한다.",
          chapters: [
            {
              id: "fi-access",
              title: "주문과 예치금",
              summary: "계약마다 주문 전에 확인하는 항목과 예치금의 쓰임을 나눈다. 같은 현금으로 움직이는 금액이 다르면 손실 폭도 달라진다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: [
                  "korea-singapore-retail-derivatives-entry-and-knowledge-tests",
                  "eu-uk-cfd-appropriateness-leverage-and-negative-balance",
                  "japan-australia-retail-leverage-and-product-governance",
                  "us-derivatives-regulatory-map-and-customer-segregation",
                ],
              },
            },
            {
              id: "fi-net",
              title: "청산과 상계",
              summary: "같은 계약을 청산할 때와 보고할 때 따로 세고, 여러 채권과 채무를 합쳐 계산할 수 있는 조건을 확인한다.",
              source: {
                kind: "list",
                main: [
                  "otc-clearing-reporting-and-bilateral-risk-mitigation",
                  "cross-border-netting-enforceability-and-regulatory-recognition",
                ],
              },
            },
          ],
        },
        {
          id: "fi-review",
          title: "장부와 심사",
          summary: "이자와 손익, 주문과 담보를 서로 다른 장부에서 찾아 차이가 생긴 이유를 조사한다.",
          chapters: [
            {
              id: "fi-books",
              title: "이자와 장부",
              summary: "은행의 이자 차액에서 출발해 헤지를 지정한 금액과 장부에 손익을 기록한 시점을 비교한다.",
              source: {
                kind: "list",
                main: [
                  "bank-irrbb-alm-and-derivatives-hedging",
                  "hedge-accounting-designation-effectiveness-and-rebalancing",
                  "derivatives-tax-character-timing-and-jurisdiction",
                ],
              },
            },
            {
              id: "fi-evidence",
              title: "감시와 증거",
              summary: "관련 계좌의 계약 수와 자금 출처를 살핀 뒤 민원이 생긴 계좌의 손실·통지·주문 기록을 시간순으로 맞춘다.",
              source: {
                kind: "list",
                main: [
                  "derivatives-market-abuse-position-limits-and-surveillance",
                  "derivatives-aml-kyc-and-suspicious-transaction-monitoring",
                  "derivatives-complaints-dispute-resolution-and-evidence",
                ],
              },
            },
            {
              id: "fi-control",
              title: "담보와 심사",
              summary: "장부의 금리 차이와 담보 부족액을 계산하고 판매 전에 손실 시나리오를 어떻게 확인하는지 본다.",
              source: {
                kind: "list",
                main: [
                  "uncleared-initial-margin-simm-and-model-governance",
                  "derivatives-trade-lifecycle-confirmation-settlement-and-reconciliation",
                  "collateral-operations-margin-calls-disputes-and-substitution",
                  "derivatives-product-approval-target-market-and-post-sale-monitoring",
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "fi-settle",
      title: "정산과 손실",
      question: "계약을 정리하고 나면 누구에게 무엇이 남을까?",
      howToRead: [
        "지수가 2포인트 내릴 때 계좌에서 얼마가 빠져나갈지 계산한다. 여러 계약을 정리한 뒤에도 남는 위험을 확인한다.",
        "주문 기록과 인도 조건에서 실제 정산 금액을 찾는다. 마지막으로 손실을 감당할 자본과 지금 꺼내 쓸 현금을 구분한다.",
      ],
      guides: [
        {
          kind: "article",
          route: "markets/multi-asset-options-correlation-and-rare-event-simulation",
          label: "두 자산을 반씩 담으면 위험은 얼마나 줄어들까?",
        },
      ],
      parts: [
        {
          id: "fi-trade",
          title: "거래와 정리",
          summary: "주문이 만들 수 있는 손실과 계약을 줄이거나 넘긴 뒤에도 남는 위험을 비교한다.",
          chapters: [
            {
              id: "fi-order",
              title: "위험과 주문",
              summary: "여러 자산이 함께 움직일 때의 위험, 고객이 감당할 수 있는 손실, 체결 뒤 빠져나갈 돈을 서로 구분한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: [
                  "multi-asset-options-correlation-and-rare-event-simulation",
                  "canada-hong-kong-switzerland-retail-derivatives-and-market-rules",
                  "krx-derivatives-contract-orders-and-daily-settlement",
                ],
              },
            },
            {
              id: "fi-close",
              title: "계약 정리",
              summary: "거래를 줄이거나 담보를 바꾸거나 부도 난 회원의 계약을 넘길 때 남는 위험을 수치로 확인한다.",
              source: {
                kind: "list",
                main: [
                  "portfolio-compression-risk-tolerances-and-records",
                  "collateral-optimization-eligibility-haircuts-and-liquidity",
                  "ccp-default-management-hedging-auction-and-porting",
                ],
              },
            },
          ],
        },
        {
          id: "fi-audit",
          title: "원자료 대조",
          summary: "호가 한 줄과 거래 시각, 하루 손익이 어떤 거래와 계산에서 나왔는지 역순으로 짚는다.",
          chapters: [
            {
              id: "fi-terms",
              title: "거래의 근거",
              summary: "호가와 판매 시각을 원래 기록에서 찾고 두 자산의 상관과 손실 부담 순서가 계산에 들어가는 자리를 짚는다.",
              source: {
                kind: "list",
                main: [
                  "swaption-annuity-volatility-quotes-and-cube",
                  "derivatives-sales-records-access-retention-and-deletion",
                  "equity-dispersion-implied-correlation-and-variance",
                  "credit-tranche-base-correlation-and-default-auction",
                ],
              },
            },
            {
              id: "fi-ledger",
              title: "가격과 증빙",
              summary: "옥수수 인도 가격과 주문 시각, 장부에 잡힌 이익, 건물에서 나오는 현금을 원자료까지 거슬러 확인한다.",
              source: {
                kind: "list",
                main: [
                  "commodity-grades-location-basis-and-physical-delivery",
                  "derivatives-investigation-audit-trail-and-legal-hold",
                  "us-uk-derivatives-tax-mark-to-market-and-accounting-link",
                  "fractional-investment-trust-beneficiary-certificates",
                ],
              },
            },
            {
              id: "fi-trace",
              title: "손익 추적",
              summary: "옵션 손익에서 재조정 비용을 떼어 내고 신용사건 경매에서 마지막 체결 가격이 정해지는 과정을 복원한다.",
              source: {
                kind: "list",
                main: [
                  "equity-dispersion-pnl-attribution-and-rebalancing-costs",
                  "credit-event-auction-orders-and-base-correlation-history",
                ],
              },
            },
          ],
        },
        {
          id: "fi-finish",
          title: "만기와 손실",
          summary: "실물과 현금을 건네는 시점, 거래를 유지할 수 없을 때 손실을 떠안는 순서를 살핀다.",
          chapters: [
            {
              id: "fi-delivery",
              title: "인도와 기록",
              summary: "원유·금속·축산물 계약이 끝날 때 들어가는 비용과 거래를 마친 뒤에도 보관하는 기록을 살핀다.",
              source: {
                kind: "list",
                main: [
                  "wti-crude-oil-cushing-storage-pipeline-and-delivery",
                  "lme-metals-warrants-quality-storage-and-load-out",
                  "livestock-futures-live-delivery-and-cash-settlement",
                  "singapore-derivatives-records-complaints-and-tax-ledger",
                ],
              },
            },
            {
              id: "fi-capital",
              title: "손실과 자본",
              summary: "위험이 함께 움직이는 정도, 은행이 손실을 먼저 떠안는 여력, 당장 쓸 수 있는 현금이 부족할 때 생기는 문제를 잇는다.",
              source: {
                kind: "list",
                main: [
                  "risk/risk-diversification-and-pricing",
                  "risk/capital-requirements-and-systemic-risk",
                  "risk/margin-collateral-and-leverage",
                ],
              },
            },
          ],
        },
      ],
    },
  ],
};
