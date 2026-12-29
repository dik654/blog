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
    title: "Curve StableSwap에서 1,000개를 넣고 약 999.899666개를 받는 과정",
    subcategory: "defi-dex",
    sections: [
      { id: "overview", title: "두 자산의 잔액에서 실수령량까지 무엇이 바뀔까?" },
      { id: "official-fixture", title: "공식 테스트에서 견적과 받은 양을 비교한다" },
      { id: "normalize-state", title: "잔액을 같은 가치 단위로 바꿔 xp를 구한다" },
      { id: "solve-output", title: "기준값 D를 유지하는 새 잔액 y를 구하고 수수료를 뺀다" },
      { id: "amplification-risk", title: "외부 가치가 떨어지면 풀에 어떤 자산이 더 남을까?" },
      { id: "failure-source", title: "최저 수령량에 못 미치면 입금도 취소된다" },
    ],
    component: () => import("@/pages/articles/blockchain/curve-stable"),
  },

  /* ── Lending ── */
  {
    slug: "aave-v3",
    title: "Aave V3에서 이자를 반영한 잔액과 청산 기준을 계산하는 법",
    subcategory: "defi-lending",
    sections: [
  {
    "id": "overview",
    "title": "1. 풀은 돈을 빌려주고 차입자의 담보 가치를 확인한다"
  },
  {
    "id": "black-box",
    "title": "2. 돈을 맡기고 빌린 뒤 갚기까지 어떤 기록이 남을까?"
  },
  {
    "id": "case",
    "title": "3. 10000달러를 모아 8000달러를 빌려준 풀"
  },
  {
    "id": "parts",
    "title": "4. 자산별 풀과 개인별 계정에 나눠 적는 값"
  },
  {
    "id": "why-parts",
    "title": "5. 담보가 충분해도 오늘 인출할 돈이 부족할 수 있다"
  },
  {
    "id": "names",
    "title": "6. 자금 사용률과 이자 계수, 청산 기준을 구분한다"
  },
  {
    "id": "account-trace",
    "title": "7. C가 7000달러를 빌리면 어느 잔액이 바뀔까?"
  },
  {
    "id": "atoken-debt",
    "title": "8. 저장한 단위에 공통 계수를 곱해 현재 잔액을 구한다"
  },
  {
    "id": "index-source",
    "title": "9. 공급 잔액은 내리고 부채는 올려 읽는다"
  },
  {
    "id": "interest-rate",
    "title": "10. 남은 자금이 줄어들수록 차입 이율이 빠르게 오른다"
  },
  {
    "id": "rate-source",
    "title": "11. 사용률이 정확히 80%면 어느 구간의 이율을 쓸까?"
  },
  {
    "id": "liquidation",
    "title": "12. 담보가 8000이면 청산 기준 가치 6400은 부채 7000에 못 미친다"
  },
  {
    "id": "close-factor",
    "title": "13. 청산할 수 있어도 실제 갚는 양에는 한도가 있다"
  },
  {
    "id": "efficiency-mode",
    "title": "14. 자산 조합에 따라 허용 비율과 차입 범위가 달라진다"
  },
  {
    "id": "aave-v3-release-gate",
    "title": "15. 가격과 계수, 설정을 맞춰 결과를 대조한다"
  }
],
    component: () => import("@/pages/articles/blockchain/aave-v3"),
  },
  {
    slug: "compound-v3",
    title: "Compound III에서 기준 자산과 담보를 따로 관리하는 법",
    subcategory: "defi-lending",
    sections: [
      { id: "overview", title: "Compound III는 왜 한 시장에서 한 자산만 빌려줄까?" },
      { id: "comet-architecture", title: "원금의 부호로 공급과 차입을 어떻게 구분할까?" },
      {
        id: "collateral-borrow",
        title: "추가 차입이 막혀도 바로 청산되지 않는 이유",
      },
      { id: "liquidation", title: "청산을 요청한 사람이 담보를 바로 받지 않는 이유" },
    ],
    component: () => import("@/pages/articles/blockchain/compound-v3"),
  },

  /* ── Stablecoin ── */
  {
    slug: "stablecoin-overview",
    title: "스테이블코인의 4가지 유형과 상환 경로",
    subcategory: "defi-stablecoin",
    sections: [
  {
    "id": "overview",
    "title": "1. 1달러를 목표로 하는 토큰을 받으면 어디서 바꿀까?"
  },
  {
    "id": "black-box",
    "title": "2. 발행한 토큰이 상환 창구로 돌아오는 과정"
  },
  {
    "id": "case",
    "title": "3. 0.97달러에 산 토큰을 1달러에 상환한다면"
  },
  {
    "id": "parts",
    "title": "4. 누가 토큰을 세고 누가 돈을 지급할까?"
  },
  {
    "id": "why-parts",
    "title": "5. 준비금이 충분해도 당장 현금이 모자라는 이유"
  },
  {
    "id": "names",
    "title": "6. 목표 가격, 시장 가격, 상환 청구권은 어떻게 다를까?"
  },
  {
    "id": "redemption-trace",
    "title": "7. 시장에 낸 9700달러와 은행에 들어온 10000달러"
  },
  {
    "id": "source-terms",
    "title": "8. 약관으로 확인하는 직접 상환 자격"
  },
  {
    "id": "stabilization-mechanisms",
    "title": "9. 같은 3% 이탈에도 가격이 회복되는 조건은 다르다"
  },
  {
    "id": "failure-boundaries",
    "title": "10. 0.97달러라는 가격만으로 알 수 없는 것"
  },
  {
    "id": "stablecoin-release",
    "title": "11. 발행에서 지급 완료까지 두 장부를 맞추는 법"
  }
],
    component: () => import("@/pages/articles/blockchain/stablecoin-overview"),
  },
  {
    slug: "usdc-circle",
    title: "100달러로 발행한 USDC 중 40을 상환하는 과정",
    subcategory: "defi-stablecoin",
    sections: [
      { id: "overview", title: "USDC를 가진 사람은 누구나 1달러를 받을 수 있을까?" },
      { id: "issuance-redemption", title: "토큰을 발행하거나 소각할 때 은행 기록도 확인하는 이유" },
      { id: "cctp-burn-mint", title: "CCTP는 한 체인에서 소각하고 다른 체인에서 발행한다" },
      { id: "reserve-release", title: "준비금과 상환, 체인 간 이동, 관리 권한을 따로 확인하는 법" },
    ],
    component: () => import("@/pages/articles/blockchain/usdc-circle"),
  },
  {
    slug: "dai-maker",
    title: "담보를 맡기고 DAI를 꺼내면 금고에 얼마의 빚이 남을까?",
    subcategory: "defi-stablecoin",
    sections: [
      { id: "overview", title: "150달러어치 담보로 100 DAI를 발행하면 생기는 빚" },
      { id: "vault-debt-collateral", title: "담보 수량과 현재 빚, 지갑 잔액은 어디에 기록될까?" },
      { id: "liquidation-peg-tools", title: "담보를 파는 경매와 DAI를 바꾸는 PSM의 차이" },
      { id: "dai-release", title: "같은 금고의 청산 조건을 다시 확인하는 법" },
    ],
    component: () => import("@/pages/articles/blockchain/dai-maker"),
  },
  {
    slug: "rwa-composition",
    title: "BUIDL 펀드 지분의 권리와 평가액, 매매와 현금 회수",
    subcategory: "defi-stablecoin",
    sections: [
      {
        "id": "overview",
        "title": "1. 지갑에 표시된 토큰은 어떤 권리를 나타낼까?"
      },
      {
        "id": "black-box",
        "title": "2. 자산 운용과 보관, 지분 등록은 누가 맡을까?"
      },
      {
        "id": "case",
        "title": "3. 순자산 102를 지분 100개로 나누면 개당 1.02다"
      },
      {
        "id": "picture",
        "title": "4. 자산 장부의 105−3과 지분 장부의 100개를 맞추는 법"
      },
      {
        "id": "need",
        "title": "5. 24시간 옮길 수 있는 지분도 24시간 같은 가격에 팔기는 어렵다"
      },
      {
        "id": "claim-asset-map",
        "title": "6. 지분을 매도할 때와 환매할 때 달라지는 기록"
      },
      {
        "id": "token-cashflow-control",
        "title": "7. 자격 확인에서 대금 수령까지 지분 10개가 거치는 절차"
      },
      {
        "id": "source",
        "title": "8. BUIDL 투자자가 갖는 권리는 펀드 지분이다"
      },
      {
        "id": "permissioned-market-stack",
        "title": "9. Circle과 UniswapX를 통해 지분을 파는 두 경로"
      },
      {
        "id": "rwa-release",
        "title": "10. 결제가 빨라도 평가액과 회수 조건을 따로 살펴야 하는 이유"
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
