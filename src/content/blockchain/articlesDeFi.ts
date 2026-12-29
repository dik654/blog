import type { Article } from "../types";

export const defiArticles: Article[] = [
  /* ── DEX ── */
  {
    slug: "dydx",
    title: "dYdX v4에서 전파한 주문이 체결로 확정되는 과정",
    subcategory: "defi-dex",
    sections: [
      { id: "overview", title: "주문이 접수된 뒤 언제 잔액이 바뀔까?" },
      { id: "orderbook-architecture", title: "주문 종류에 따라 보관할 곳과 만료 기준이 달라진다" },
      { id: "matching-engine", title: "남은 주문이 8계약과 5계약이면 얼마나 체결할 수 있을까?" },
      { id: "cosmos-integration", title: "제안을 받아들인 뒤에도 체결 조건을 검사한다" },
      { id: "indexer", title: "블록 기록으로 조회 화면을 다시 만든다" },
      { id: "evidence", title: "공개 코드와 두 가지 테스트로 어디까지 확인했을까?" },
    ],
    component: () => import("@/pages/articles/blockchain/dydx"),
  },
  {
    slug: "hyperliquid",
    title: "Hyperliquid에서 주문과 담보, HIP-3와 HIP-4의 자금 이동을 읽는 법",
    subcategory: "defi-dex",
    sections: [
      {
        "id": "overview",
        "title": "서명한 주문이 계정에 남기는 기록"
      },
      {
        "id": "black-box",
        "title": "주문 승인에서 거래 결과가 확정되기까지"
      },
      {
        "id": "case",
        "title": "0.1개 주문 중 처음에 0.04개만 체결되면 얼마를 낼까?"
      },
      {
        "id": "picture",
        "title": "주문 번호로 체결량과 잔량을 확인한다"
      },
      {
        "id": "need",
        "title": "승인한 주문도 거절되거나 두 번 체결될 수 있다"
      },
      {
        "id": "order-lifecycle",
        "title": "주문과 담보는 어디서 처리하고 누가 순서를 정할까?"
      },
      {
        "id": "mechanism",
        "title": "담보가 들어온 뒤 체결과 청산을 판단하는 과정"
      },
      {
        "id": "source",
        "title": "공개 SDK가 돌려준 응답으로 무엇을 알 수 있을까?"
      },
      {
        "id": "comparison",
        "title": "HIP-4에서 결과에 따라 받는 금액이 달라진다"
      },
      {
        "id": "risk-checklist",
        "title": "체결을 확인한 뒤에도 자금을 회수할 때까지 남는 위험"
      }
    ],
    component: () => import("@/pages/articles/blockchain/hyperliquid"),
  },
  {
    slug: "uniswap-v2",
    title: "Uniswap V2에서 두 자산을 교환하고 남은 잔액을 확인하는 법",
    subcategory: "defi-dex",
    sections: [
  {
    "id": "overview",
    "title": "1. 두 자산을 모아 둔 풀에서 상대 주문을 기다리지 않고 교환한다"
  },
  {
    "id": "black-box",
    "title": "2. 토큰을 넣고 받은 뒤 남은 잔액을 확인한다"
  },
  {
    "id": "case",
    "title": "3. 1000개씩 있는 풀에 A 100개를 넣으면 B는 얼마나 나올까?"
  },
  {
    "id": "parts",
    "title": "4. 교환 경로를 안내하는 계약과 자산을 보관하는 계약"
  },
  {
    "id": "why-parts",
    "title": "5. 사용자가 보낸 수량과 풀에 들어온 수량은 다를 수 있다"
  },
  {
    "id": "names",
    "title": "6. Pair가 자산을 보관하고 Router가 교환을 연결한다"
  },
  {
    "id": "swap-trace",
    "title": "7. 같은 100개 입력을 견적과 실제 잔액에서 확인한다"
  },
  {
    "id": "swap-formula",
    "title": "8. 받을 양을 구할 때 왜 분모에도 입력이 들어갈까?"
  },
  {
    "id": "swap-source",
    "title": "9. 정수 100000000을 넣어 코드의 계산을 확인한다"
  },
  {
    "id": "divergence-loss",
    "title": "10. 풀에 맡긴 자산과 그대로 보유한 자산의 가치를 비교한다"
  },
  {
    "id": "pair-contract",
    "title": "11. 두 입금 비율 중 작은 쪽으로 새 지분을 정한다"
  },
  {
    "id": "protocol-fee",
    "title": "12. 프로토콜 수수료만큼 새 지분을 발행한다"
  },
  {
    "id": "router-swap",
    "title": "13. 견적을 본 뒤 잔액이 바뀌면 얼마나 받을까?"
  },
  {
    "id": "flash-swap",
    "title": "14. 먼저 받은 토큰도 같은 호출 안에서 갚아야 한다"
  },
  {
    "id": "twap",
    "title": "15. 누적 가격의 차이를 경과 시간으로 나눈다"
  },
  {
    "id": "uniswap-v2-release-gate",
    "title": "16. 같은 입력에서 잔액과 실패 조건을 대조한다"
  }
],
    component: () => import("@/pages/articles/blockchain/uniswap-v2"),
  },
  {
    slug: "uniswap-v3",
    title: "Uniswap V3에서 두 가격 구간을 지나며 교환하는 법",
    subcategory: "defi-dex",
    sections: [
      { id: "overview", title: "가격이 경계를 넘으면 누가 수수료를 받을까?" },
      { id: "tick-math", title: "현재 가격과 구간의 양 끝에서 보유량을 구한다" },
      { id: "swap-algorithm", title: "한 구간을 지나고 남은 입력으로 다음 구간을 계산한다" },
      { id: "position-nft", title: "새로 참여한 사람은 경계를 넘은 뒤의 수수료를 나눠 받는다" },
      { id: "uniswap-v3-release-gate", title: "대금이 모자라면 새 가격과 전송 내역도 되돌린다" },
      { id: "paper-uniswap-v3-whitepaper", title: "백서의 설계와 코드로 검증한 범위를 구분한다" },
    ],
    component: () => import("@/pages/articles/blockchain/uniswap-v3"),
  },
  {
    slug: "uniswap-v4",
    title: "Uniswap V4에서 토큰별 차액을 정산하는 법",
    subcategory: "defi-dex",
    sections: [
      { id: "overview", title: "토큰별로 기록한 −100과 +98을 어떻게 0으로 만들까?" },
      { id: "singleton-pool-key", title: "하나의 계약에서 풀마다 가격과 유동성을 따로 기록한다" },
      { id: "unlock-callback", title: "라우터가 콜백을 마치면 관리 계약이 남은 차액을 검사한다" },
      { id: "hook-permission-boundary", title: "훅 주소에서 알 수 있는 호출 시점과 권한" },
      { id: "flash-accounting-settlement", title: "낼 양과 받을 양을 실제로 옮겨 차액을 없앤다" },
      { id: "failure-source", title: "미정산액이 남으면 가격과 전송이 모두 원래대로 돌아간다" },
    ],
    component: () => import("@/pages/articles/blockchain/uniswap-v4"),
  },
  {
    slug: "curve-stable",
    title: "Curve StableSwap: 1,000 → 999.899666",
    subcategory: "defi-dex",
    sections: [
      { id: "overview", title: "교환 전체 흐름" },
      { id: "official-fixture", title: "공식 fixture" },
      { id: "normalize-state", title: "Rate와 xp" },
      { id: "solve-output", title: "D·y·fee" },
      { id: "amplification-risk", title: "A와 depeg 경계" },
      { id: "failure-source", title: "실패와 공식 근거" },
    ],
    component: () => import("@/pages/articles/blockchain/curve-stable"),
  },

  /* ── Lending ── */
  {
    slug: "aave-v3",
    title: "Aave V3: utilization·index·health·liquidation",
    subcategory: "defi-lending",
    sections: [
  {
    "id": "overview",
    "title": "1. 돈을 모아 빌려주되 담보가 버틸 수 있는지 계속 계산합니다"
  },
  {
    "id": "black-box",
    "title": "2. 돈을 맡기고 빌린 뒤 갚는 과정입니다"
  },
  {
    "id": "case",
    "title": "3. 10000달러 중 8000달러를 빌려준 풀입니다"
  },
  {
    "id": "parts",
    "title": "4. 자산별 풀과 사람별 계정을 함께 관리합니다"
  },
  {
    "id": "why-parts",
    "title": "5. 부채를 갚을 담보와 오늘 인출할 돈은 다릅니다"
  },
  {
    "id": "names",
    "title": "6. Reserve·index·health factor에 이름을 붙입니다"
  },
  {
    "id": "account-trace",
    "title": "7. C의 7000달러 차입을 계속 따라갑니다"
  },
  {
    "id": "atoken-debt",
    "title": "8. 저장한 단위에 공통 계수를 곱해 현재 잔액을 얻습니다"
  },
  {
    "id": "index-source",
    "title": "9. 실제 코드는 공급을 내리고 부채를 올려 읽습니다"
  },
  {
    "id": "interest-rate",
    "title": "10. 남은 자금이 적어지면 차입 이율이 빠르게 올라갑니다"
  },
  {
    "id": "rate-source",
    "title": "11. 실제 분기는 정확히 80%일 때 아래 구간을 씁니다"
  },
  {
    "id": "liquidation",
    "title": "12. 담보가 8000이면 청산 기준 가치6400이 부채7000보다 작습니다"
  },
  {
    "id": "close-factor",
    "title": "13. 청산 가능 상태여도 실제 갚는 양은 다시 제한됩니다"
  },
  {
    "id": "efficiency-mode",
    "title": "14. 자산 조합에 따라 허용 비율과 차입 범위를 바꿉니다"
  },
  {
    "id": "aave-v3-release-gate",
    "title": "15. 같은 가격·계수·설정에서 실행 결과를 비교합니다"
  }
],
    component: () => import("@/pages/articles/blockchain/aave-v3"),
  },
  {
    slug: "compound-v3",
    title: "Compound III는 한 base 자산과 담보를 어떻게 따로 관리할까요?",
    subcategory: "defi-lending",
    sections: [
      { id: "overview", title: "한 base 자산과 담보 목록" },
      { id: "comet-architecture", title: "부호 있는 principal과 독립 금리" },
      {
        id: "collateral-borrow",
        title: "차입선과 청산선 사이의 완충",
      },
      { id: "liquidation", title: "흡수와 담보 판매의 분리" },
    ],
    component: () => import("@/pages/articles/blockchain/compound-v3"),
  },

  /* ── Stablecoin ── */
  {
    slug: "stablecoin-overview",
    title: "스테이블코인 개요 — 4가지 유형 & 안정성 메커니즘",
    subcategory: "defi-stablecoin",
    sections: [
  {
    "id": "overview",
    "title": "1. 1달러에 가까운 가격을 유지하려면 돈을 돌려받는 길이 필요합니다"
  },
  {
    "id": "black-box",
    "title": "2. 돈을 받고 토큰을 만들고 다시 돈으로 돌려줍니다"
  },
  {
    "id": "case",
    "title": "3. 0.97달러에 산 토큰을 1달러에 돌려받는 경우입니다"
  },
  {
    "id": "parts",
    "title": "4. 토큰 수량·갚을 자산·상환 자격을 함께 봅니다"
  },
  {
    "id": "why-parts",
    "title": "5. 준비금이 충분해도 지금 지급할 현금은 부족할 수 있습니다"
  },
  {
    "id": "names",
    "title": "6. 목표 가격·시장 가격·상환 청구권은 다릅니다"
  },
  {
    "id": "redemption-trace",
    "title": "7. 9700달러 매수부터 실제 10000달러 수령까지 추적합니다"
  },
  {
    "id": "source-terms",
    "title": "8. 실제 약관은 상환 주체와 조건을 정합니다"
  },
  {
    "id": "stabilization-mechanisms",
    "title": "9. 같은 3% 이탈도 뒷받침하는 자산에 따라 복구가 다릅니다"
  },
  {
    "id": "failure-boundaries",
    "title": "10. 0.97달러를 보면 가격과 지급 경로를 함께 기록합니다"
  },
  {
    "id": "stablecoin-release",
    "title": "11. 발행에서 지급 완료까지 맞는지 검수합니다"
  }
],
    component: () => import("@/pages/articles/blockchain/stablecoin-overview"),
  },
  {
    slug: "usdc-circle",
    title: "USDC: 100달러가 토큰이 되고 돌아오는 법",
    subcategory: "defi-stablecoin",
    sections: [
      { id: "overview", title: "달러·token·가격의 차이" },
      { id: "issuance-redemption", title: "입금·mint·burn·지급" },
      { id: "cctp-burn-mint", title: "CCTP의 두 chain 이동" },
      { id: "reserve-release", title: "준비금·권한·사업 모델" },
    ],
    component: () => import("@/pages/articles/blockchain/usdc-circle"),
  },
  {
    slug: "dai-maker",
    title: "DAI & MakerDAO — CDP 기반 암호 담보 스테이블",
    subcategory: "defi-stablecoin",
    sections: [
      { id: "overview", title: "DAI core 경계" },
      { id: "vault-debt-collateral", title: "Vault 담보·부채 장부" },
      { id: "liquidation-peg-tools", title: "청산·PSM 도구" },
      { id: "dai-release", title: "Parameter·migration 검증" },
    ],
    component: () => import("@/pages/articles/blockchain/dai-maker"),
  },
  {
    slug: "rwa-composition",
    title: "기관 토큰화: BUIDL의 권리·평가·매매·현금 회수",
    subcategory: "defi-stablecoin",
    sections: [
      {
        "id": "overview",
        "title": "화면의 토큰 잔액이 실제 자산의 어떤 권리를 뜻하는가"
      },
      {
        "id": "black-box",
        "title": "자산을 운용하는 곳과 보유자를 기록하는 곳"
      },
      {
        "id": "case",
        "title": "순자산102를 100개로 나누면 개당1.02다"
      },
      {
        "id": "picture",
        "title": "105−3의 자산 장부와 100개의 권리 장부를 맞춘다"
      },
      {
        "id": "need",
        "title": "24시간 옮길 수 있어도 24시간 같은 가격으로 팔리지는 않는다"
      },
      {
        "id": "claim-asset-map",
        "title": "순자산 가치와 명의개서, 시장 매매와 상환"
      },
      {
        "id": "token-cashflow-control",
        "title": "자격 확인에서 대금 회수까지 같은10개를 따라간다"
      },
      {
        "id": "source",
        "title": "BUIDL은 국채 그 자체가 아니라 펀드 지분이다"
      },
      {
        "id": "permissioned-market-stack",
        "title": "Circle 교환과 UniswapX 거래는 회수 경로를 늘린다"
      },
      {
        "id": "rwa-release",
        "title": "빠른 결제는 잘못된 평가와 회수 제한을 없애지 않는다"
      }
    ],
    component: () => import("@/pages/articles/blockchain/rwa-composition"),
  },
  {
    slug: "giwa-chain",
    title: "GIWA 노드에서 거래를 다시 실행하고 확정 범위를 읽는 법",
    subcategory: "defi-stablecoin",
    sections: [
      { id: "overview", title: "블록 120의 거래는 언제 확정될까?" },
      { id: "node-envelope", title: "체인 ID와 노드의 실행 조건을 함께 기록한다" },
      { id: "derivation-heads", title: "L1에서 블록 120을 다시 만들어 실행한다" },
      { id: "head-policy", title: "120과 118, 115는 어디까지 확인했다는 뜻일까?" },
      { id: "application-boundary", title: "거래를 보여 줄 때와 외부로 지급할 때의 기준을 나눈다" },
      { id: "release-gate", title: "같은 결과를 재현하고 장애에서 복구한 버전을 배포한다" },
    ],
    component: () => import("@/pages/articles/blockchain/giwa-chain"),
  },
];
