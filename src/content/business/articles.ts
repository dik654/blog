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
    title: "가게 인테리어는 도면보다 사용 동의와 설비 검사가 먼저다",
    subcategory: "business-cash",
    sections: [
  {
    "id": "overview",
    "title": "1. 공간을 꾸미기 전에 영업 가능한 상태를 정한다"
  },
  {
    "id": "black-box",
    "title": "2. 사용 동의, 공사, 개업 확인은 서로 다른 결과를 만든다"
  },
  {
    "id": "case",
    "title": "3. 4천만 원 견적이 4천800만 원이 되고 30일 동안 팔지 못한다"
  },
  {
    "id": "picture",
    "title": "4. 완료의 표시를 돈 지급 시점에 연결한다"
  },
  {
    "id": "need",
    "title": "5. 도면보다 먼저 확인할 것은 돌아가는 설비와 빠져나갈 길이다"
  },
  {
    "id": "names",
    "title": "6. 공사 중 돈과 책임을 나누는 말"
  },
  {
    "id": "mechanism",
    "title": "7. 공사는 사용 동의에서 영업 신고까지 이어집니다"
  },
  {
    "id": "source",
    "title": "8. 영업 신고와 사업자등록을 서로 다른 문서로 준비한다"
  },
  {
    "id": "comparison",
    "title": "9. 나라와 업종에 따라 허가의 문턱이 달라집니다"
  },
  {
    "id": "limits",
    "title": "10. 완성 사진은 준공·영업 가능·회수 가능의 증거가 아닙니다"
  }
  ],
    component: () => import("@/pages/articles/business/shop-fitout-and-opening"),
  },
  {
    slug: "shop-daily-operations",
    title: "가게의 하루는 주문·재고·직원·입금을 맞추어 끝난다",
    subcategory: "business-cash",
    sections: [
  {
    "id": "overview",
    "title": "1. 주문을 받는 일과 돈이 남는 일을 매일 연결한다"
  },
  {
    "id": "black-box",
    "title": "2. 준비한 것, 팔린 것, 지급할 것을 서로 맞춘다"
  },
  {
    "id": "case",
    "title": "3. 20건을 팔았지만 그날 통장에는 아직 들어오지 않는다"
  },
  {
    "id": "picture",
    "title": "4. 주문 번호가 재료 사용과 입금까지 이어지게 한다"
  },
  {
    "id": "need",
    "title": "5. 잔액만 보면 손실이 난 곳을 찾을 수 없다"
  },
  {
    "id": "names",
    "title": "6. 세 장부를 맞추는 작업의 이름"
  },
  {
    "id": "mechanism",
    "title": "7. 20건을 준비하고 제공한 뒤 기록으로 마감한다"
  },
  {
    "id": "source",
    "title": "8. 실제 재고 손실과 입금 자료의 범위를 원문으로 확인한다"
  },
  {
    "id": "comparison",
    "title": "9. 나라를 바꾸어도 근무와 지급의 증거는 필요하다"
  },
  {
    "id": "limits",
    "title": "10. 장부가 맞아도 영업의 안전과 책임은 남는다"
  }
],
    component: () => import("@/pages/articles/business/shop-daily-operations"),
  },
  {
    slug: "franchise-incentives",
    title: "프랜차이즈는 브랜드를 빌려 주는 계약이면서 비용을 나누는 시스템이다",
    subcategory: "business-network",
    sections: [
  {
    "id": "overview",
    "title": "1. 같은 간판 아래 세 사람의 돈은 다르게 남는다"
  },
  {
    "id": "black-box",
    "title": "2. 본부의 지원, 점포의 운영, 고객의 선택을 따로 둔다"
  },
  {
    "id": "case",
    "title": "3. 월 3천만 원에서 150만 원은 본부 몫으로 정해진다"
  },
  {
    "id": "picture",
    "title": "4. 손님에게 받은 돈과 본부가 받는 돈의 기준을 그린다"
  },
  {
    "id": "need",
    "title": "5. 통일된 품질을 만드는 약속이 비용 부담도 만든다"
  },
  {
    "id": "names",
    "title": "6. 반복 지급과 공급 조건의 이름"
  },
  {
    "id": "mechanism",
    "title": "7. 초기 가맹비보다 계약 전체의 현금흐름을 봅니다"
  },
  {
    "id": "source",
    "title": "8. 본부에 내는 돈은 점주 적자와 별도로 발생할 수 있다"
  },
  {
    "id": "comparison",
    "title": "9. 공시 제도는 나라가 달라도 수익률 보증은 아닙니다"
  },
  {
    "id": "limits",
    "title": "10. 평균 매출이 높아도 점주 한 사람의 삶은 다를 수 있습니다"
  }
  ],
    component: () => import("@/pages/articles/business/franchise-incentives"),
  },
  {
    slug: "supply-chain-bargaining",
    title: "공급망의 힘은 공장 소유보다 규격·주문·판매처를 쥔 곳에 생긴다",
    subcategory: "business-network",
    sections: [
  {
    "id": "overview",
    "title": "1. 만든 사람과 가격을 정하는 사람이 왜 다른가"
  },
  {
    "id": "black-box",
    "title": "2. 만드는 곳, 옮기는 곳, 고객을 만나는 곳을 연결한다"
  },
  {
    "id": "case",
    "title": "3. 손님이 낸 100달러와 공장 출하 60달러를 구분한다"
  },
  {
    "id": "picture",
    "title": "4. 국경 화살표와 새로 더한 몫을 따로 표시한다"
  },
  {
    "id": "need",
    "title": "5. 대체할 수 없는 역할이 계약의 가격을 바꾼다"
  },
  {
    "id": "names",
    "title": "6. 단계별 가치와 대체 가능성에 이름을 붙인다"
  },
  {
    "id": "mechanism",
    "title": "7. 통제 지점을 찾으면 이익이 어디에 남는지 보입니다"
  },
  {
    "id": "source",
    "title": "8. OECD 통계가 분리하려는 것은 수출액 안의 출처다"
  },
  {
    "id": "comparison",
    "title": "9. 국가의 산업정책도 같은 권한 지도를 바꿉니다"
  },
  {
    "id": "limits",
    "title": "10. 공급망 재편이 곧 한 국가의 승리라는 결론은 빠릅니다"
  }
  ],
    component: () => import("@/pages/articles/business/supply-chain-bargaining"),
  },
  {
    slug: "equity-round-dilution",
    title: "투자 20억 원을 받으면 지분표는 어떻게 바뀌는가",
    subcategory: "business-company",
    sections: [
      { id: "overview", title: "1. 20억 원을 받았는데 창업자 몫이 45%에서 36%가 됩니다" },
      { id: "black-box", title: "2. 회사, 기존 주주, 새 투자자 사이로 주식과 현금이 오갑니다" },
      { id: "small-case", title: "3. 회사 가치 80억 원에 20억 원이 들어오면 20%가 나갑니다" },
      { id: "why-two", title: "4. 같은 돈도 주식, 빚, 나중 계약으로 모양이 다릅니다" },
      { id: "names", title: "5. 돈의 모양에 상법과 벤처투자 법령의 이름을 붙입니다" },
      { id: "trace", title: "6. 옵션 풀을 투자 전에 넣으면 실제 회사 가치는 70억 원입니다" },
      { id: "source", title: "7. 상법과 벤처투자 법령이 각각 정하는 것" },
      { id: "operations", title: "8. 회의에서 먼저 확인할 것과 마감 날 걸리는 자리" },
      { id: "limits", title: "9. 이 계산이 답하지 못하는 것과 확인하지 못한 값" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/business/equity-round-dilution"),
  },
  {
    slug: "tips-program-flow",
    title: "TIPS 8억을 받으면 회사에 실제로 생기는 일",
    subcategory: "business-company",
    sections: [
      { id: "overview", title: "1. 정부 연구비를 받으려는데 투자사부터 만나라고 합니다" },
      { id: "black-box", title: "2. 네 당사자 사이로 지분, 현금, 연구비, 서류가 오갑니다" },
      { id: "small-case", title: "3. 2억 원은 지분 10%를 가져가고 8억 원은 0%를 가져갑니다" },
      { id: "why-two", title: "4. 문마다 규칙이 하나씩 있고, 규칙마다 이유가 있습니다" },
      { id: "names", title: "5. 당사자와 돈에 공고와 법령의 이름을 붙입니다" },
      { id: "trace", title: "6. 선정된 회사의 2년을 연구비 계좌로 따라갑니다" },
      { id: "source", title: "7. 공고와 법령이 각각 정하는 것" },
      { id: "operations", title: "8. 회의에서 먼저 확인할 것과 실제로 걸리는 자리" },
      { id: "limits", title: "9. 떨어졌을 때 남는 것과 이 흐름이 답하지 못하는 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/business/tips-program-flow"),
  },
  {
    slug: "investment-terms-stock-options",
    title: "투자계약서의 무서운 조항들과 스톡옵션 한 장의 일생",
    subcategory: "business-company",
    sections: [
      { id: "overview", title: "1. 20억 원을 받기로 했는데 계약서에 조항이 수십 개입니다" },
      { id: "black-box", title: "2. 다섯 당사자 사이로 돈, 주식, 허락, 신고가 오갑니다" },
      { id: "small-case", title: "3. 허락 없이 옵션을 준 날, 20억 원이 28.45억 원 청구가 됩니다" },
      { id: "why-two", title: "4. 조항마다 투자자가 막으려는 일과 회사가 치르는 값" },
      { id: "names", title: "5. 계약서와 법이 쓰는 이름을 붙입니다" },
      { id: "trace", title: "6. 스톡옵션 한 장을 부여부터 처분까지 따라갑니다" },
      { id: "source", title: "7. 법이 막은 조항과 스톡옵션 한도의 원문 위치" },
      { id: "operations", title: "8. 회의에서 먼저 확인할 것과 실제로 걸리는 자리" },
      { id: "limits", title: "9. 계약서가 답하지 못하는 것과 확인하지 못한 값" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/business/investment-terms-stock-options"),
  },
  {
    slug: "government-rnd-consortium-vouchers",
    title: "국책과제 돈은 언제 돌려줘야 하나",
    subcategory: "business-company",
    sections: [
      { id: "overview", title: "1. 과제에 붙었다는 소식 뒤에 따라오는 질문" },
      { id: "black-box", title: "2. 한 과제를 여러 기관이 나누고, 정부 돈은 두 길로 옵니다" },
      { id: "small-case", title: "3. 6억 원짜리 과제를 세 기관이 나눠 맡습니다" },
      { id: "why-two", title: "4. 쓰는 규칙마다 막으려는 사고가 하나씩 있습니다" },
      { id: "names", title: "5. 역할과 돈에 법령과 공고의 이름을 붙입니다" },
      { id: "trace", title: "6. 연차 끝 정산과 바우처 대금을 A의 장부로 따라갑니다" },
      { id: "source", title: "7. 법, 시행령, 공고가 각각 정하는 것" },
      { id: "operations", title: "8. 회의에서 먼저 확인할 것과 실제로 걸리는 자리" },
      { id: "limits", title: "9. 돌려줄 돈이 커지는 경계와 이 글이 답하지 못하는 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/business/government-rnd-consortium-vouchers"),
  },
  {
    slug: "policy-finance-runway",
    title: "투자사 펀드와 정책자금이 회사의 런웨이를 바꾸는 방식",
    subcategory: "business-company",
    sections: [
      { id: "overview", title: "1. 통장의 30억 원은 몇 달을 버티게 해 줄까요" },
      { id: "black-box", title: "2. 회사 통장으로 들어오는 돈은 세 길을 거칩니다" },
      { id: "small-case", title: "3. 30억 원에 순유출 월 2억 원이면 15개월입니다" },
      { id: "why-two", title: "4. 투자사의 행동은 펀드 보수와 만기가 정합니다" },
      { id: "names", title: "5. 펀드, 보증, 정책 대출에 공식 이름을 붙입니다" },
      { id: "trace", title: "6. 9개월 뒤 6개월 남은 회사가 고르는 세 갈래" },
      { id: "source", title: "7. 펀드 공고, 융자 공고, 법령이 각각 정하는 것" },
      { id: "operations", title: "8. 회의에서 먼저 확인할 것과 런웨이가 틀리는 자리" },
      { id: "limits", title: "9. 펀드가 돈을 돌려받는 세 출구와 이 글의 경계" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/business/policy-finance-runway"),
  },
  {
    slug: "b2b-contract-to-cash",
    title: "검수가 늦으면 현금이 한 달 밀린다",
    subcategory: "business-company",
    sections: [
      { id: "overview", title: "1. 일은 11월에 끝났는데 돈은 1월에 들어옵니다" },
      { id: "black-box", title: "2. 다섯 당사자 사이로 결과물, 확인서, 청구서, 현금이 오갑니다" },
      { id: "small-case", title: "3. 검수가 보름 밀리면 입금은 한 달 밀립니다" },
      { id: "why-two", title: "4. 계약서의 문장마다 위험 하나를 어느 쪽에 얹습니다" },
      { id: "names", title: "5. 날짜와 조항에 법령과 계약서의 이름을 붙입니다" },
      { id: "trace", title: "6. 같은 회사의 한 해를 장부와 통장으로 따라갑니다" },
      { id: "source", title: "7. 날짜와 비율은 각각 어느 법령에서 나오나" },
      { id: "operations", title: "8. 회의에서 먼저 확인할 것과 실제로 현금이 막히는 자리" },
      { id: "limits", title: "9. 이 흐름이 답하지 못하는 것과 숫자를 믿어도 되는 범위" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/business/b2b-contract-to-cash"),
  },
  {
    slug: "public-procurement-flow",
    title: "공공에 경쟁 없이 파는 길과 법이 정해 둔 규칙",
    subcategory: "business-company",
    sections: [
      { id: "overview", title: "1. 공공기관에 팔려는데 입찰부터 하라고 합니다" },
      { id: "black-box", title: "2. 회사와 기관 사이로 서류, 담보, 결과물, 대금이 오갑니다" },
      { id: "small-case", title: "3. 1,800만 원과 8,000만 원과 5억 원은 다른 길로 갑니다" },
      { id: "why-two", title: "4. 경쟁이 원칙인 이유와 규칙마다 붙은 이유" },
      { id: "names", title: "5. 길과 담보와 절차에 법령의 이름을 붙입니다" },
      { id: "trace", title: "6. 5억 원 사업을 계약부터 하자 담보까지 따라갑니다" },
      { id: "source", title: "7. 법령과 예규와 고시가 각각 정하는 것" },
      { id: "operations", title: "8. 회의에서 먼저 확인할 것과 실제로 걸리는 자리" },
      { id: "limits", title: "9. 경쟁 없는 길의 한계와 이 글이 확인하지 못한 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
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
