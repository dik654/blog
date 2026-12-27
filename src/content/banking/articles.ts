import type { Article } from "../types";

export const bankingArticles: Article[] = [
  {
    slug: "bank-balance-sheet-and-deposit-creation",
    title: "은행 장부에서 대출과 송금, 원금 상환을 구별하는 법",
    subcategory: "banking-deposit",
    sections: [
  {
    "id": "overview",
    "title": "1. 공장 통장에 돈이 들어오면 은행은 무엇을 약속할까?"
  },
  {
    "id": "why-care",
    "title": "2. 몇 년 뒤 받을 돈으로 오늘 송금할 수 있을까?"
  },
  {
    "id": "small-case",
    "title": "3. 자산이 20과 80인 A은행에서 공장이 10을 빌린다"
  },
  {
    "id": "picture",
    "title": "4. 세 거래가 끝나고도 달라진 네 칸"
  },
  {
    "id": "why-two-records",
    "title": "5. 대출 직후 공장과 은행이 주고받은 약속"
  },
  {
    "id": "balance-sheet",
    "title": "6. 준비금과 대출, 예금과 자본으로 나눠 보는 은행 장부"
  },
  {
    "id": "deposit-creation",
    "title": "7. 대출 10과 함께 예금도 10 늘어난다"
  },
  {
    "id": "transfer-repayment",
    "title": "8. 송금한 돈과 원금을 갚은 돈은 어디에 남을까?"
  },
  {
    "id": "intermediary-myth",
    "title": "9. 영란은행이 그린 두 장부를 공장 사례와 대조한다"
  },
  {
    "id": "journal",
    "title": "10. 대출부터 상환까지 차변과 대변에 적어 보면"
  },
  {
    "id": "loss-interest",
    "title": "11. 원금을 갚았을 때와 은행이 손실을 봤을 때"
  },
  {
    "id": "other-creation",
    "title": "12. 은행이 채권을 사면 예금도 늘어날까?"
  },
  {
    "id": "limits",
    "title": "13. 은행이 대출을 더 내주기 전에 따질 일"
  },
  {
    "id": "money-multiplier",
    "title": "14. 1을 준비율로 나눈 배수는 어떤 조건에서 나올까?"
  },
  {
    "id": "maturity-transformation",
    "title": "15. 자산이 100인 은행에 오늘 6이 모자란 이유"
  },
  {
    "id": "bank-run",
    "title": "16. 부족한 6을 급매로 메우면 자본이 4 줄어든다"
  },
  {
    "id": "safety-net",
    "title": "17. 예금보험과 유동성 대출이 각각 막아 주는 위험"
  },
  {
    "id": "korea",
    "title": "18. 한국 예금보호 한도는 어느 금융기관의 어떤 상품에 적용될까?"
  },
  {
    "id": "boundaries",
    "title": "19. 장부가 맞아도 알 수 없는 일들"
  },
  {
    "id": "predict",
    "title": "20. 거래 조건이 바뀌면 은행 장부는 어떻게 달라질까?"
  }
  ],
    component: () =>
      import("@/pages/articles/banking/bank-balance-sheet-and-deposit-creation"),
  },
  {
    slug: "central-bank-and-policy-transmission",
    title: "중앙은행의 하루 거래가 공장의 대출과 지출에 미치는 영향",
    subcategory: "banking-policy",
    sections: [
  {
    "id": "overview",
    "title": "1. 오늘 6억 원이 모자란 은행은 어디서 얼마에 빌릴까?"
  },
  {
    "id": "black-box",
    "title": "2. 중앙은행이 제시한 금리와 공장이 내는 이자"
  },
  {
    "id": "small-case",
    "title": "3. 같은 6억 원을 놓고 세 가지 조건을 비교한다"
  },
  {
    "id": "picture",
    "title": "4. 은행이 제안을 거절할 수 있다면"
  },
  {
    "id": "why",
    "title": "5. 오늘의 비용과 내일의 예상은 다르게 움직인다"
  },
  {
    "id": "names",
    "title": "6. 준비금을 주고받을 때 만나는 금리들"
  },
  {
    "id": "cb-balance-sheet",
    "title": "7. 중앙은행에서 빌릴 때와 다른 은행에서 빌릴 때"
  },
  {
    "id": "rate-setting",
    "title": "8. 정책 목표와 실제 거래 금리는 왜 다를까?"
  },
  {
    "id": "source-operations",
    "title": "9. 한국은행의 거래 방향에 따라 준비금 6을 더하거나 뺀다"
  },
  {
    "id": "corridor-boundary",
    "title": "10. 직접 이용할 수 없는 예치금리가 하한이 되지 않는 이유"
  },
  {
    "id": "operation-procedure",
    "title": "11. 준비금이 빠듯할 때와 넉넉할 때의 차이"
  },
  {
    "id": "transmission",
    "title": "12. 오늘 금리를 올려도 장기금리가 내리는 경우"
  },
  {
    "id": "no-arbitrage",
    "title": "13. 미래 금리를 아는 경우에만 가능한 확정 수익 비교"
  },
  {
    "id": "transmission-lag",
    "title": "14. 공장의 이자 부담과 수주, 설비 주문은 언제 바뀔까?"
  },
  {
    "id": "balance-sheet-policy",
    "title": "15. 채권을 판 사람이 누구인지에 따라 달라지는 예금"
  },
  {
    "id": "countries",
    "title": "16. 나라별로 다른 통화정책 수단"
  },
  {
    "id": "limits",
    "title": "17. 금리 인상 뒤의 시장 반응만으로 알 수 없는 것"
  },
  {
    "id": "review",
    "title": "18. 거래 조건 하나를 바꾸면 금리와 장부가 어떻게 달라질까?"
  }
  ],
    component: () =>
      import("@/pages/articles/banking/central-bank-and-policy-transmission"),
  },
  {
    slug: "payment-clearing-settlement",
    title: "지급 여섯 건을 청산하고 결제하려면 돈이 얼마나 필요할까?",
    subcategory: "banking-settlement",
    sections: [
  {
    "id": "overview",
    "title": "1. 휴대전화에 입금이 뜬 뒤에도 은행에 남은 일"
  },
  {
    "id": "black-box",
    "title": "2. 지급 지시를 받아 대조한 뒤 의무를 이행한다"
  },
  {
    "id": "case",
    "title": "3. 세 은행이 주고받는 여섯 건"
  },
  {
    "id": "picture",
    "title": "4. 총액 260에서 마지막으로 10을 보내는 은행은 어디일까?"
  },
  {
    "id": "why",
    "title": "5. 받은 돈을 다시 쓰려면 먼저 들어와야 한다"
  },
  {
    "id": "names",
    "title": "6. 지급과 청산, 결제는 어떻게 다를까?"
  },
  {
    "id": "three-layers",
    "title": "7. 고객 잔액과 은행 간 결제는 각각 어디에 기록될까?"
  },
  {
    "id": "netting-efficiency",
    "title": "8. 여섯 건을 상계하면 지급량이 얼마나 줄어들까?"
  },
  {
    "id": "source-finality",
    "title": "9. A가 보낼 10은 언제부터 되돌릴 수 없을까?"
  },
  {
    "id": "rtgs-vs-dns",
    "title": "10. 총액 260을 처리할 때 처음 필요한 돈이 120에서 100으로 줄어드는 순서"
  },
  {
    "id": "hybrid-design",
    "title": "11. 대기 중인 지시를 한꺼번에 처리할 조건"
  },
  {
    "id": "exposure",
    "title": "12. 지급량이 250 줄면 신용 위험도 그만큼 줄어들까?"
  },
  {
    "id": "finality",
    "title": "13. 이체가 끝난 뒤 돌려받으려면 새 이체가 필요하다"
  },
  {
    "id": "cross-currency",
    "title": "14. 두 통화를 바꿀 때 먼저 보낸 원금은 어떻게 될까?"
  },
  {
    "id": "pvp",
    "title": "15. 한쪽만 결제되는 상황을 막는 조건"
  },
  {
    "id": "boundary",
    "title": "16. 한국의 차액결제와 미국의 즉시결제를 비교한다"
  },
  {
    "id": "limits",
    "title": "17. 화면 표시와 계정 기록, 법적 완료를 구별하는 법"
  },
  {
    "id": "review",
    "title": "18. 순서와 부도 규칙을 바꿔도 같은 답이 나올까?"
  }
  ],
    component: () => import("@/pages/articles/banking/payment-clearing-settlement"),
  },
  {
    slug: "repo-and-collateral-funding",
    title: "레포로 하루 빌린 돈은 만기에 어떻게 갚을까?",
    subcategory: "banking-funding",
    sections: [
  {
    "id": "overview",
    "title": "1. 국채를 가진 회사에 오늘 현금이 없다면"
  },
  {
    "id": "black-box",
    "title": "2. 오늘 넘긴 증권은 만기에 돌아온다"
  },
  {
    "id": "case",
    "title": "3. 100억 원에서 5%를 공제하면 95억 원을 빌릴 수 있다"
  },
  {
    "id": "picture",
    "title": "4. 증권의 시가와 오늘 받을 돈, 내일 갚을 돈"
  },
  {
    "id": "need",
    "title": "5. 증권값을 다 빌려주지 않는 이유"
  },
  {
    "id": "names",
    "title": "6. 같은 거래가 레포와 역레포로 불리는 까닭"
  },
  {
    "id": "mechanism",
    "title": "7. 담보 가격이 내리고 공제율도 오르면 얼마나 모자랄까?"
  },
  {
    "id": "source",
    "title": "8. 증권가치 100과 현금 95 중 무엇으로 나눌까?"
  },
  {
    "id": "comparison",
    "title": "9. 중앙은행이 증권을 사면 준비금은 어느 쪽으로 움직일까?"
  },
  {
    "id": "limits",
    "title": "10. 만기 연장이 끊기면 담보로 원금을 갚을 수 있을까?"
  }
],
    component: () => import("@/pages/articles/banking/repo-and-collateral-funding"),
  },
];
