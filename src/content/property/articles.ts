import type { Article } from "../types";

export const propertyArticles: Article[] = [
  {
    slug: "commercial-lease-and-rent",
    title: "상가 임대차에서 월세와 보증금, 원상복구를 구분하는 법",
    subcategory: "property-lease",
    sections: [
  {
    "id": "overview",
    "title": "1. 계약 기간 안에 시설에 쓴 돈을 회수할 수 있을까?"
  },
  {
    "id": "black-box",
    "title": "2. 공간을 넘겨받을 때부터 돌려줄 때까지 오가는 돈"
  },
  {
    "id": "case",
    "title": "3. 3천만 원을 맡기고 매달 200만 원씩 3년을 쓴다"
  },
  {
    "id": "picture",
    "title": "4. 마지막 날에는 공간도 맡긴 돈도 방향이 바뀐다"
  },
  {
    "id": "need",
    "title": "5. 입주할 때 찍은 사진이 마지막 날에 필요한 이유"
  },
  {
    "id": "names",
    "title": "6. 보증금과 차임, 원상복구는 어떻게 다를까?"
  },
  {
    "id": "mechanism",
    "title": "7. 입주 전에 확인한 사항을 3년 뒤에 다시 보는 이유"
  },
  {
    "id": "source",
    "title": "8. 건물주가 바뀌면 보증금은 어떻게 될까?"
  },
  {
    "id": "comparison",
    "title": "9. 갱신과 양도 조건은 나라마다 어떻게 다를까?"
  },
  {
    "id": "limits",
    "title": "10. 권리금과 보증금, 시설값은 누구에게 청구할까?"
  }
  ],
    component: () => import("@/pages/articles/property/commercial-lease-and-rent"),
  },
  {
    slug: "shop-transfer-and-goodwill",
    title: "가게를 넘길 때 시설과 재고, 공간을 쓸 권리를 따로 보는 이유",
    subcategory: "property-lease",
    sections: [
  {
    "id": "overview",
    "title": "1. 가게를 사면 그 자리에서 계속 장사할 수 있을까?"
  },
  {
    "id": "black-box",
    "title": "2. 물건과 장소, 아직 지키지 못한 약속은 누구 몫일까?"
  },
  {
    "id": "case",
    "title": "3. 시설과 재고, 단골이 다시 올 가능성에 붙인 값 3천300만 원"
  },
  {
    "id": "picture",
    "title": "4. 잔금을 치르기 전에 확인할 세 가지 약속"
  },
  {
    "id": "need",
    "title": "5. 장비 소유권과 단골의 재방문 가능성은 다른 자료로 판단한다"
  },
  {
    "id": "names",
    "title": "6. 권리금과 실사, 임차권 양도는 어떻게 다를까?"
  },
  {
    "id": "mechanism",
    "title": "7. 인수일에 재고를 다시 세니 잔금이 50만 원 줄었다"
  },
  {
    "id": "source",
    "title": "8. 고객정보를 넘길 때는 고객에게 따로 알린다"
  },
  {
    "id": "comparison",
    "title": "9. 한국의 권리금 회수 기회 보호와 호주 NSW의 임차권 양도"
  },
  {
    "id": "limits",
    "title": "10. 매출이 같아도 들인 돈을 회수하는 데 두 배 걸릴 수 있다"
  }
  ],
    component: () => import("@/pages/articles/property/shop-transfer-and-goodwill"),
  },
  {
    slug: "shop-closure-and-restoration",
    title: "가게를 닫은 뒤 보증금과 남은 채무를 정산하는 법",
    subcategory: "property-lease",
    sections: [
  {
    "id": "overview",
    "title": "1. 가게 문을 닫은 뒤에도 남는 약속"
  },
  {
    "id": "black-box",
    "title": "2. 마지막 주문과 근무, 공간 반환과 신고는 끝나는 날이 다르다"
  },
  {
    "id": "case",
    "title": "3. 보증금 3천만 원에서 400만 원과 600만 원을 빼는 조건"
  },
  {
    "id": "picture",
    "title": "4. 점포를 넘기는 날과 보증금을 돌려받는 날"
  },
  {
    "id": "need",
    "title": "5. 정산을 마치지 못한 일마다 담당자와 기한을 정하는 이유"
  },
  {
    "id": "names",
    "title": "6. 정산과 원상복구, 폐업 신고는 어떻게 다를까?"
  },
  {
    "id": "mechanism",
    "title": "7. 고객과 직원, 공급자, 임대인, 관청에 남은 일"
  },
  {
    "id": "source",
    "title": "8. 폐업 신고 뒤에도 세금 신고 일정이 남는다"
  },
  {
    "id": "comparison",
    "title": "9. 복구비를 공제할 수 없다고 본 판결의 조건"
  },
  {
    "id": "limits",
    "title": "10. 가게 양도와 철거비 지원도 조건과 지급일을 확인한다"
  }
  ],
    component: () => import("@/pages/articles/property/shop-closure-and-restoration"),
  },
  {
    slug: "land-development-residual",
    title: "완공 뒤 받을 돈에서 땅값과 취득 비용을 거꾸로 구하는 법",
    subcategory: "property-development",
    sections: [
  {
    "id": "overview",
    "title": "1. 완공 뒤 받을 돈에서 거꾸로 계산하는 토지 예산"
  },
  {
    "id": "black-box",
    "title": "2. 지을 수 있는 규모를 확인하고 공사한 뒤 대금을 받는다"
  },
  {
    "id": "case",
    "title": "3. 100억 원에서 70억 원과 15억 원을 뺀다"
  },
  {
    "id": "picture",
    "title": "4. 매각대금을 받기 전에 땅값과 공사비부터 낸다"
  },
  {
    "id": "need",
    "title": "5. 허가 조건과 공사 기간이 바뀌면 예산도 달라진다"
  },
  {
    "id": "names",
    "title": "6. 총개발가치와 잔여법, 개발행위허가"
  },
  {
    "id": "mechanism",
    "title": "7. 소유권과 허가, 기반시설, 자금 일정을 하나씩 확인한다"
  },
  {
    "id": "source",
    "title": "8. RICS의 식에 100억 원과 70억 원, 15억 원을 대입한다"
  },
  {
    "id": "comparison",
    "title": "9. 한국과 잉글랜드에서 지을 수 있는 규모와 공사 조건을 확인하는 법"
  },
  {
    "id": "limits",
    "title": "10. 개발 호재라는 말만으로는 확률과 비용을 알 수 없다"
  }
  ],
    component: () => import("@/pages/articles/property/land-development-residual"),
  },
];
