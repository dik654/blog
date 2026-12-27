import type { Article } from "../types";

export const businessArticles: Article[] = [
  {
    slug: "business-model-cashflow",
    title: "상품이 팔린 날과 판매 대금을 받은 날은 왜 다를까?",
    subcategory: "business-cash",
    sections: [
  {
    "id": "overview",
    "title": "1. 물건이 다 팔렸는데 다음 주문을 받지 못하는 이유"
  },
  {
    "id": "black-box",
    "title": "2. 주문을 받고 물건을 보내고 결제를 처리하는 사람들"
  },
  {
    "id": "case",
    "title": "3. 100건을 판매하기 7일 전에 120만 원을 먼저 쓴다"
  },
  {
    "id": "picture",
    "title": "4. 고객이 상품 100개를 받은 뒤 판매자에게 194만 원이 들어온다"
  },
  {
    "id": "need",
    "title": "5. 첫 입금 전에 주문이 또 들어오면 240만 원이 필요하다"
  },
  {
    "id": "names",
    "title": "6. 매출과 이익을 기록할 때 실제 입출금도 따로 살핀다"
  },
  {
    "id": "mechanism",
    "title": "7. 판매일의 매출과 14일 뒤 통장에 찍힌 금액"
  },
  {
    "id": "source",
    "title": "8. 상품의 통제가 고객에게 넘어간 날을 확인한다"
  },
  {
    "id": "comparison",
    "title": "9. 거래를 다른 나라나 다른 계약과 비교하려면"
  },
  {
    "id": "limits",
    "title": "10. 주문이 두 배가 되면 먼저 나갈 돈도 늘어난다"
  }
  ],
    component: () => import("@/pages/articles/business/business-model-cashflow"),
  },
  {
    slug: "shop-unit-economics",
    title: "한 잔에 6천 원을 받는 카페의 손익분기점은 몇 잔일까?",
    subcategory: "business-cash",
    sections: [
  {
    "id": "overview",
    "title": "1. 카페는 하루에 몇 잔을 팔아야 월세와 인건비를 낼까?"
  },
  {
    "id": "black-box",
    "title": "2. 한 잔을 팔 때마다 드는 비용부터 뺀다"
  },
  {
    "id": "case",
    "title": "3. 6천 원짜리 커피로 한 달 비용 800만 원을 채우려면"
  },
  {
    "id": "picture",
    "title": "4. 잔당 4천 원을 한 달 동안 모은다"
  },
  {
    "id": "need",
    "title": "5. 배달 주문은 한 잔을 팔아도 남는 돈이 다르다"
  },
  {
    "id": "names",
    "title": "6. 한 잔의 공헌이익으로 고정비를 채우는 손익분기점"
  },
  {
    "id": "mechanism",
    "title": "7. 2천 잔을 팔 때와 1,500잔을 팔 때 한 달 손익은?"
  },
  {
    "id": "source",
    "title": "8. 팔린 커피에 쓴 재료와 남은 재료를 구분한다"
  },
  {
    "id": "comparison",
    "title": "9. 같은 가게에서도 점주와 건물주의 손익은 다르다"
  },
  {
    "id": "limits",
    "title": "10. 가게 유지비를 낸 뒤 개업비도 회수하려면"
  }
  ],
    component: () => import("@/pages/articles/business/shop-unit-economics"),
  },
  {
    slug: "shop-site-selection",
    title: "하루 1천 명이 지나는 길에서 가게 자리를 고르는 법",
    subcategory: "business-cash",
    sections: [
  {
    "id": "overview",
    "title": "1. 사람이 많이 지나는 길이면 가게가 잘될까?"
  },
  {
    "id": "black-box",
    "title": "2. 손님이 들어오는 길과 건물에서 허용하는 일을 따로 본다"
  },
  {
    "id": "case",
    "title": "3. 하루 1천 명이 지나가도 구매는 20건이다"
  },
  {
    "id": "picture",
    "title": "4. 길에서 출입문까지, 출입문에서 계산대까지"
  },
  {
    "id": "need",
    "title": "5. 손님 수를 세는 일과 건물을 확인하는 일이 다른 이유"
  },
  {
    "id": "names",
    "title": "6. 유동인구와 전환율로 주문 수를 구하고 객단가를 곱한다"
  },
  {
    "id": "mechanism",
    "title": "7. 하루 20건을 팔 수 있는 자리에서 필요한 주문은 몇 건일까?"
  },
  {
    "id": "source",
    "title": "8. 호주 정부의 입지 질문을 관찰표에 옮긴다"
  },
  {
    "id": "comparison",
    "title": "9. 건물 용도와 설비는 계획한 업종에 맞을까?"
  },
  {
    "id": "limits",
    "title": "10. 하루 구매가 20건에서 10건으로 줄어든다면"
  }
  ],
    component: () => import("@/pages/articles/business/shop-site-selection"),
  },
  {
    slug: "shop-fitout-and-opening",
    title: "음식점 개업에 공사비 외에 어떤 돈과 준비가 필요할까?",
    subcategory: "business-cash",
    sections: [
  {
    "id": "overview",
    "title": "1. 공사가 끝나면 바로 손님을 받을 수 있을까?"
  },
  {
    "id": "black-box",
    "title": "2. 공간을 바꿀 권한과 시설의 작동, 영업 요건을 나눠 본다"
  },
  {
    "id": "case",
    "title": "3. 공사비가 4천만 원에서 4천800만 원으로 늘고 30일 동안 매출이 없다"
  },
  {
    "id": "picture",
    "title": "4. 공사비를 세 번에 나눠 낼 때 무엇을 확인할까?"
  },
  {
    "id": "need",
    "title": "5. 벽을 닫기 전에 설비와 출입 경로를 살핀다"
  },
  {
    "id": "names",
    "title": "6. 시설을 설치하고 기성금을 지급한 뒤 하자가 생기면"
  },
  {
    "id": "mechanism",
    "title": "7. 작업 동의부터 영업 신고까지 30일을 어떻게 쓸까?"
  },
  {
    "id": "source",
    "title": "8. 사업자등록을 해도 영업 신고가 남는 이유"
  },
  {
    "id": "comparison",
    "title": "9. 용도를 바꾸는 일과 실제 공사에 필요한 승인"
  },
  {
    "id": "limits",
    "title": "10. 완성 사진으로는 영업 요건과 철거 비용을 알 수 없다"
  }
  ],
    component: () => import("@/pages/articles/business/shop-fitout-and-opening"),
  },
  {
    slug: "shop-daily-operations",
    title: "하루 주문 20건으로 재고와 급여, 입금 내역을 맞춘다",
    subcategory: "business-cash",
    sections: [
  {
    "id": "overview",
    "title": "1. 카드로 판 20건을 언제 통장에서 볼 수 있을까?"
  },
  {
    "id": "black-box",
    "title": "2. 영업 준비부터 판매와 마감까지 같은 날의 장부를 맞춘다"
  },
  {
    "id": "case",
    "title": "3. 20건에 16만 원을 결제받고 이틀 뒤에 입금된다"
  },
  {
    "id": "picture",
    "title": "4. 주문 번호로 사용한 재료와 받을 돈을 찾는다"
  },
  {
    "id": "need",
    "title": "5. 장부에 남아야 할 재료 5개 중 1개가 보이지 않는다"
  },
  {
    "id": "names",
    "title": "6. 재고실사와 매출 정산 대조, 급여 대조"
  },
  {
    "id": "mechanism",
    "title": "7. 주문 20건을 준비하고 이틀 뒤 입금까지 확인한다"
  },
  {
    "id": "source",
    "title": "8. 버린 재료와 은행에 들어온 돈을 따로 확인하는 근거"
  },
  {
    "id": "comparison",
    "title": "9. 같은 4시간을 일해도 나라에 따라 급여 계산이 달라진다"
  },
  {
    "id": "limits",
    "title": "10. 장부를 맞춘 뒤에도 남는 안전과 관리 책임"
  }
],
    component: () => import("@/pages/articles/business/shop-daily-operations"),
  },
  {
    slug: "franchise-incentives",
    title: "프랜차이즈에서 본부와 점주는 매출과 비용을 어떻게 나눌까?",
    subcategory: "business-network",
    sections: [
  {
    "id": "overview",
    "title": "1. 손님이 낸 돈에서 본부와 점주 몫은 어떻게 정해질까?"
  },
  {
    "id": "black-box",
    "title": "2. 같은 간판을 내건 가게에서 손님은 무엇을 기대할까?"
  },
  {
    "id": "case",
    "title": "3. 월매출 3천만 원의 5%인 150만 원을 본부에 낸다"
  },
  {
    "id": "picture",
    "title": "4. 본부가 받는 150만 원은 점포가 내는 돈이다"
  },
  {
    "id": "need",
    "title": "5. 맛을 맞추려는 약속은 점주의 선택에도 영향을 준다"
  },
  {
    "id": "names",
    "title": "6. 가맹계약에서 로열티와 필수품목을 구분한다"
  },
  {
    "id": "mechanism",
    "title": "7. 개업부터 계약을 끝낼 때까지 언제 어떤 돈이 나갈까?"
  },
  {
    "id": "source",
    "title": "8. 점포가 적자여도 매출에 따른 로열티는 남을 수 있다"
  },
  {
    "id": "comparison",
    "title": "9. 매출에 관한 공시로 점주가 벌 돈까지 알 수 있을까?"
  },
  {
    "id": "limits",
    "title": "10. 같은 이익을 내는 가게에서 가족이 무급으로 일한다면?"
  }
  ],
    component: () => import("@/pages/articles/business/franchise-incentives"),
  },
  {
    slug: "supply-chain-bargaining",
    title: "공급망에서 누가 제품 규격과 주문, 판매처를 정할까?",
    subcategory: "business-network",
    sections: [
  {
    "id": "overview",
    "title": "1. 물건을 만든 회사가 가격도 정할까?"
  },
  {
    "id": "black-box",
    "title": "2. 공장에서 손님에게 오기까지 누가 무슨 일을 할까?"
  },
  {
    "id": "case",
    "title": "3. 손님이 100달러를 낸 물건이 공장에서 나올 때는 60달러였다"
  },
  {
    "id": "picture",
    "title": "4. 국경을 넘을 때의 가격과 그 단계에서 더한 금액을 나눠 본다"
  },
  {
    "id": "need",
    "title": "5. 다른 회사에 같은 일을 맡길 수 있을까?"
  },
  {
    "id": "names",
    "title": "6. 글로벌 가치사슬에서 부가가치와 협상력을 구분한다"
  },
  {
    "id": "mechanism",
    "title": "7. 수출액을 더하면 같은 부품을 두 번 셀 수 있다"
  },
  {
    "id": "source",
    "title": "8. OECD는 수출액에 들어 있는 국내와 외국의 몫을 나눈다"
  },
  {
    "id": "comparison",
    "title": "9. 관세 6달러를 누가 내고 누가 부담할까?"
  },
  {
    "id": "limits",
    "title": "10. 공장이 늘면 국내에 남는 가치도 그만큼 늘어날까?"
  }
  ],
    component: () => import("@/pages/articles/business/supply-chain-bargaining"),
  },
  {
    slug: "equity-round-dilution",
    title: "투자금 20억 원을 받으면 지분표가 어떻게 바뀔까?",
    subcategory: "business-company",
    sections: [
      { id: "overview", title: "1. 20억 원을 받으면 창업자 지분은 왜 45%에서 36%로 줄까?" },
      { id: "black-box", title: "2. 회사와 기존 주주, 새 투자자 사이에서 오가는 주식과 현금" },
      { id: "small-case", title: "3. 회사 가치 80억 원에 20억 원을 더하면 투자자 몫은 20%다" },
      { id: "why-two", title: "4. 주식을 지금 줄 때와 나중에 줄 때, 빚으로 받을 때" },
      { id: "names", title: "5. 계약과 법령에서 투자 방식별로 쓰는 이름" },
      { id: "trace", title: "6. 옵션 풀을 투자 전에 넣으면 기존 주식의 값은 70억 원이 된다" },
      { id: "source", title: "7. 상법과 벤처투자 법령은 투자 조건을 어디까지 정할까?" },
      { id: "operations", title: "8. 같은 80억 원에 합의해도 발행할 주식 수가 어긋나는 이유" },
      { id: "limits", title: "9. 지분율만으로 알 수 없는 것과 미처 확인하지 못한 값" },
      { id: "prediction-questions", title: "10. 조건이 달라지면 결과가 어떻게 바뀔까?" },
    ],
    component: () => import("@/pages/articles/business/equity-round-dilution"),
  },
  {
    slug: "tips-program-flow",
    title: "TIPS 투자금 2억 원과 연구비 8억 원은 어떻게 다를까?",
    subcategory: "business-company",
    sections: [
      { id: "overview", title: "1. 정부 연구비 8억 원을 받기 전에 왜 투자사를 만날까?" },
      { id: "black-box", title: "2. 투자와 추천, 평가와 지급은 누가 맡을까?" },
      { id: "small-case", title: "3. 투자금 2억 원에는 지분 10%, 정부 연구비 8억 원에는 0%" },
      { id: "why-two", title: "4. 투자부터 협약까지 다섯 단계에서 무엇을 확인할까?" },
      { id: "names", title: "5. 운영사와 전문기관이 하는 일과 연구비의 종류" },
      { id: "trace", title: "6. 정부가 8억 원을 주면 회사는 2년 동안 얼마를 부담할까?" },
      { id: "source", title: "7. 공고가 정한 신청 조건과 법령이 정한 정산 기준" },
      { id: "operations", title: "8. 평가를 통과하고도 협약 전에 지분 요건을 놓친다면?" },
      { id: "limits", title: "9. 선정되지 않으면 먼저 받은 투자금은 어떻게 될까?" },
      { id: "prediction-questions", title: "10. 조건이 달라지면 결과가 어떻게 바뀔까?" },
    ],
    component: () => import("@/pages/articles/business/tips-program-flow"),
  },
  {
    slug: "investment-terms-stock-options",
    title: "투자 계약의 동의권과 직원의 스톡옵션",
    subcategory: "business-company",
    sections: [
      { id: "overview", title: "1. 20억 원을 받는 계약에 왜 조항이 수십 개나 붙을까?" },
      { id: "black-box", title: "2. 다섯 당사자가 주고받는 돈과 주식, 동의와 신고" },
      { id: "small-case", title: "3. 동의 없이 옵션을 주자 20억 원을 넣은 투자자가 28.45억 원을 청구했다" },
      { id: "why-two", title: "4. 투자자는 무엇을 막고 회사는 어떤 제약을 받을까?" },
      { id: "names", title: "5. 투자자와 창업자, 직원의 약속을 계약서와 법령에서 찾는 법" },
      { id: "trace", title: "6. 직원 C가 스톡옵션을 받고 주식을 팔기까지" },
      { id: "source", title: "7. 법에서 금지한 계약 조건과 스톡옵션 한도" },
      { id: "operations", title: "8. 주주총회만 통과한 스톡옵션이 다음 투자 실사에서 문제가 된 이유" },
      { id: "limits", title: "9. 계약서의 청구액과 실제 지급액이 달라지는 이유" },
      { id: "prediction-questions", title: "10. 조건이 달라지면 결과가 어떻게 바뀔까?" },
    ],
    component: () => import("@/pages/articles/business/investment-terms-stock-options"),
  },
  {
    slug: "government-rnd-consortium-vouchers",
    title: "국책과제 연구비는 언제 얼마나 돌려줄까?",
    subcategory: "business-company",
    sections: [
      { id: "overview", title: "1. 정부 연구 과제에 뽑힌 회사는 돈을 언제 돌려줄까?" },
      { id: "black-box", title: "2. 연구비는 연구하는 곳에, 서비스 대금은 파는 곳에 간다" },
      { id: "small-case", title: "3. 총연구비 6억 원을 정부와 두 회사가 나눠 내는 방법" },
      { id: "why-two", title: "4. 연구비를 쓸 때 항목을 나누고 증빙을 남기는 이유" },
      { id: "names", title: "5. 주관기관과 공동기관, 위탁기관은 어떤 돈을 관리할까?" },
      { id: "trace", title: "6. A가 연구비를 정산하고 바우처 대금을 받을 때" },
      { id: "source", title: "7. 법과 시행령, 해마다 나오는 공고는 무엇을 정할까?" },
      { id: "operations", title: "8. 같은 연구를 하고도 정산액이 800만 원 달라진 이유" },
      { id: "limits", title: "9. 돈을 돌려주고도 제재가 따를 수 있는 경우" },
      { id: "prediction-questions", title: "10. 조건이 달라지면 결과가 어떻게 바뀔까?" },
    ],
    component: () => import("@/pages/articles/business/government-rnd-consortium-vouchers"),
  },
  {
    slug: "policy-finance-runway",
    title: "회사 통장의 돈과 펀드 만기로 따져 본 런웨이",
    subcategory: "business-company",
    sections: [
      { id: "overview", title: "1. 회사 통장에 30억 원이 있으면 몇 달을 버틸까?" },
      { id: "black-box", title: "2. 투자금과 보증 대출, 직접 대출은 누구에게 받을까?" },
      { id: "small-case", title: "3. 30억 원에서 매달 2억 원씩 줄면 15개월이 남는다" },
      { id: "why-two", title: "4. 투자사가 회사의 성장과 투자 일정을 함께 보는 이유" },
      { id: "names", title: "5. 펀드 운용사와 출자자, 보증과 정책 대출을 맡는 기관" },
      { id: "trace", title: "6. 9개월이 지나 6개월치 현금만 남았을 때의 선택" },
      { id: "source", title: "7. 펀드 보수와 대출 조건, 세금과 상장 규칙을 찾을 곳" },
      { id: "operations", title: "8. 현금에 무엇을 넣느냐에 따라 런웨이가 8개월 달라진다" },
      { id: "limits", title: "9. 펀드가 만기 안에 주식을 현금으로 바꾸는 세 가지 방법" },
      { id: "prediction-questions", title: "10. 조건이 달라지면 결과가 어떻게 바뀔까?" },
    ],
    component: () => import("@/pages/articles/business/policy-finance-runway"),
  },
  {
    slug: "b2b-contract-to-cash",
    title: "검수가 보름 늦어지면 입금은 왜 한 달 밀릴까?",
    subcategory: "business-company",
    sections: [
      { id: "overview", title: "1. 11월에 끝낸 일의 대금이 왜 다음 해 1월에 들어올까?" },
      { id: "black-box", title: "2. 결과물을 받은 고객사가 은행으로 돈을 보내기까지" },
      { id: "small-case", title: "3. 검수가 15일 늦어지면 입금은 31일 늦어진다" },
      { id: "why-two", title: "4. 검수 지연과 추가 작업 비용은 누가 부담할까?" },
      { id: "names", title: "5. 계약서와 법령에서 검수와 청구, 책임 조항을 찾는 법" },
      { id: "trace", title: "6. 구독료와 해외 매출이 장부와 통장에서 달라지는 이유" },
      { id: "source", title: "7. 법에서 정한 기한과 계약으로 정할 수 있는 조건" },
      { id: "operations", title: "8. 검수 지연으로 12월 급여일에 현금이 부족해진 경우" },
      { id: "limits", title: "9. 검수가 늦어져도 입금이 꼭 한 달씩 밀리지는 않는다" },
      { id: "prediction-questions", title: "10. 조건이 달라지면 결과가 어떻게 바뀔까?" },
    ],
    component: () => import("@/pages/articles/business/b2b-contract-to-cash"),
  },
  {
    slug: "public-procurement-flow",
    title: "공공기관에 파는 방법과 납품이 늦어질 때의 비용",
    subcategory: "business-company",
    sections: [
      { id: "overview", title: "1. 공공기관에 팔려면 언제 입찰을 거쳐야 할까?" },
      { id: "black-box", title: "2. 회사와 기관이 계약 전후로 주고받는 서류와 담보" },
      { id: "small-case", title: "3. 1,800만 원과 8,000만 원, 5억 원 사업의 계약 방식" },
      { id: "why-two", title: "4. 경쟁과 기술 평가를 거치고 담보를 세 번 맡기는 이유" },
      { id: "names", title: "5. 계약 방식과 보증금, 검사 기한을 공고와 법령에서 찾는 법" },
      { id: "trace", title: "6. 5억 원 사업에서 납품이 30일 늦어지면 얼마를 낼까?" },
      { id: "source", title: "7. 금액과 기한은 어느 법령에서 확인할까?" },
      { id: "operations", title: "8. 지연 기록과 보증 한도를 놓치면 생기는 일" },
      { id: "limits", title: "9. 수의계약 조건을 갖춰도 경쟁할 수 있는 이유" },
      { id: "prediction-questions", title: "10. 조건이 달라지면 결과가 어떻게 바뀔까?" },
    ],
    component: () => import("@/pages/articles/business/public-procurement-flow"),
  },
  {
    slug: "corporate-governance-filings",
    title: "투자 한 번에 움직이는 서류 사슬: 정관에서 등기까지",
    subcategory: "business-company",
    sections: [
      { id: "overview", title: "1. 투자 계약서에 서명했더니 서류 한 묶음이 따라왔습니다" },
      { id: "black-box", title: "2. 주인, 경영자, 서명자, 공개 장부, 상대방이 줄을 섭니다" },
      { id: "small-case", title: "3. 20억 원을 받아도 자본금은 5,000만 원만 늘어납니다" },
      { id: "why-two", title: "4. 고리마다 확인하는 것이 하나씩, 이유도 하나씩 있습니다" },
      { id: "names", title: "5. 고리와 서류에 상법과 회계의 이름을 붙입니다" },
      { id: "trace", title: "6. 투자 받은 회사의 한 해를 결산에서 감사 판정까지" },
      { id: "source", title: "7. 상법과 시행령이 정하는 문턱과 기한" },
      { id: "operations", title: "8. 회의에서 먼저 확인할 것과 실제로 걸리는 자리" },
      { id: "limits", title: "9. 서류가 답하는 것과 서류로도 답하지 못하는 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/business/corporate-governance-filings"),
  },
  {
    slug: "corporate-tax-calendar-credits",
    title: "법인 1년 세금 달력과 연구소 하나가 여는 것들",
    subcategory: "business-company",
    sections: [
      { id: "overview", title: "1. 세금은 1년에 한 번이 아니라 거의 매달 나갑니다" },
      { id: "black-box", title: "2. 회사가 직원과 거래처의 세금을 맡았다가 국가에 넘깁니다" },
      { id: "small-case", title: "3. 직원 10명 회사의 한 해 달력에 금액을 적어 봅니다" },
      { id: "why-two", title: "4. 날짜마다 이유가 있고, 연구소 하나가 문 네 개를 엽니다" },
      { id: "names", title: "5. 달력과 연쇄에 세법과 인정 제도의 이름을 붙입니다" },
      { id: "trace", title: "6. 3년 차 법인세 8,000만 원에서 무엇이 빠지는지 셉니다" },
      { id: "source", title: "7. 법령과 시행령이 각각 정하는 날짜와 요건" },
      { id: "operations", title: "8. 사람, 인증, 법인카드에서 실제로 걸리는 자리" },
      { id: "limits", title: "9. 이 달력과 연쇄가 답하지 못하는 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/business/corporate-tax-calendar-credits"),
  },
];
