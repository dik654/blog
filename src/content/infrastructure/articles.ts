import type { Article } from "../types";

export const infrastructureArticles: Article[] = [
  {
    slug: "electricity-grid-and-power",
    title: "전기는 발전소보다 전력망의 연결과 시간 제약을 함께 봐야 한다",
    subcategory: "infrastructure-networks",
    sections: [{"id": "overview", "title": "S · 발전소에서 공장까지 전기를 보내려면 무엇이 필요할까?"}, {"id": "black-box", "title": "B · 전기를 만들고 보내고 쓰는 곳에서 각각 확인할 일"}, {"id": "case", "title": "0 · 한 시간에 100을 만들 수 있어도 80만 보내는 까닭"}, {"id": "picture", "title": "1 · 발전량과 송전량의 두 한도 가운데 작은 쪽이 기준이다"}, {"id": "need", "title": "2 · 안전을 위해 여유를 두거나 작업 시간을 바꾸는 데도 비용이 든다"}, {"id": "names", "title": "3 · 전력과 전력량의 단위, 송전망에 접속하는 조건"}, {"id": "mechanism", "title": "4 · 먼 곳에서 80을 받고 가까운 곳에서 20을 더 받는다"}, {"id": "source", "title": "5 · IEA가 지적한 전력망 접속 문제는 공장에서 어떻게 나타날까?"}, {"id": "comparison", "title": "6 · 미국에서도 지역마다 망을 운영하고 가격을 정하는 방식이 다르다"}, {"id": "limits", "title": "7 · 평균 요금이 싸도 전기가 필요한 순간에 모자랄 수 있다"}],
    component: () => import("@/pages/articles/infrastructure/electricity-grid-and-power"),
  },
  {
    slug: "food-chain-and-prices",
    title: "식품 가격은 농장의 생산량에서 식탁까지의 손실과 권력으로 만들어진다",
    subcategory: "infrastructure-supply",
    sections: [{"id": "overview", "title": "S · 장바구니에 담은 식품의 가격을 밭까지 거슬러 올라간다"}, {"id": "black-box", "title": "B · 물건은 가게로 가고 대금 지급일과 반품 책임은 계약에 달려 있다"}, {"id": "case", "title": "0 · 소비자가 낸 200원은 네 단계에 걸쳐 쌓인다"}, {"id": "picture", "title": "1 · 농가에서 100원인 식품이 가게에 도착하면 150원, 팔리면 200원이다"}, {"id": "need", "title": "2 · 더 기다렸다 팔 수 있는 쪽에 선택권이 생긴다"}, {"id": "names", "title": "3 · 가격 간격과 부패성, 협상력"}, {"id": "mechanism", "title": "4 · 두 개가 상하면 여덟 개에 원가를 나눠야 한다"}, {"id": "source", "title": "5 · FAO의 네 기능과 운송 지원에 금액을 나눠 적는다"}, {"id": "comparison", "title": "6 · 미국의 식품 1달러와 한국의 한 품목 가격은 범위가 다르다"}, {"id": "limits", "title": "7 · 마진이 커지면 비용과 시장 지배력을 따로 조사한다"}],
    component: () => import("@/pages/articles/infrastructure/food-chain-and-prices"),
  },
  {
    slug: "water-utility-and-tariffs",
    title: "수도 요금은 물값과 배관을 계속 유지할 돈을 함께 묻는다",
    subcategory: "infrastructure-networks",
    sections: [{"id": "overview", "title": "S · 내년에도 깨끗한 물을 받으려면 오늘 무엇에 돈을 써야 할까?"}, {"id": "black-box", "title": "B · 물을 공급받은 가구가 요금을 내고 정부가 일부를 지원한다"}, {"id": "case", "title": "0 · 공급 비용 90 가운데 가구가 80을 내고 정부가 10을 낸다"}, {"id": "picture", "title": "1 · 지원금을 약속한 날과 실제 입금한 날이 다를 수 있다"}, {"id": "need", "title": "2 · 물을 아껴도 땅속의 관은 계속 고쳐야 한다"}, {"id": "names", "title": "3 · 서비스 비용과 최종 부담자, 물을 쓸 수 있는 조건"}, {"id": "mechanism", "title": "4 · 가구가 60을 내고 정부가 10을 지원해도 20이 모자란다"}, {"id": "source", "title": "5 · 세계은행이 설명한 재원 공백을 수입 70과 비용 90으로 계산한다"}, {"id": "comparison", "title": "6 · 싱가포르의 수도 요금 청구서에는 목적이 다른 세 항목이 있다"}, {"id": "limits", "title": "7 · 수도 요금을 깎으면 어느 집이 혜택을 받을까?"}],
    component: () => import("@/pages/articles/infrastructure/water-utility-and-tariffs"),
  },
  {
    slug: "transport-access-and-land-value",
    title: "교통은 이동 시간을 바꿔 일자리와 땅값을 다시 배분한다",
    subcategory: "infrastructure-networks",
    sections: [{"id": "overview", "title": "S · 길이 빨라지면 누구에게 어떤 기회가 생길까?"}, {"id": "black-box", "title": "B · 길을 짓고 차를 운행하고 요금을 내는 사람들"}, {"id": "case", "title": "0 · 편도 25분씩 아끼면 한 달 왕복으로 1,000분이 남는다"}, {"id": "picture", "title": "1 · 집에서 회사까지 걷고 기다리고 차를 타는 시간을 합한다"}, {"id": "need", "title": "2 · 열차가 빨라도 자주 오지 않으면 선택지가 줄어든다"}, {"id": "names", "title": "3 · 교통 접근성과 지대 이동, 편익의 중복 계산"}, {"id": "mechanism", "title": "4 · 통근자는 시간을 아끼고 집주인은 월세를 더 받는다"}, {"id": "source", "title": "5 · 세계은행의 접근성 질문을 출퇴근길에 적용하는 법"}, {"id": "comparison", "title": "6 · 잉글랜드의 사업 평가 지침은 같은 편익을 두 번 세지 않도록 한다"}, {"id": "limits", "title": "7 · 새 수요와 지연 비용을 빼놓으면 사업의 이익을 크게 잡을 수 있다"}],
    component: () => import("@/pages/articles/infrastructure/transport-access-and-land-value"),
  },
  {
    slug: "housing-land-and-supply",
    title: "집값은 건축비만이 아니라 토지 권리와 지을 수 있는 양에 좌우된다",
    subcategory: "infrastructure-supply",
    sections: [{"id": "overview", "title": "S · 집을 원하는 사람이 늘어도 바로 입주할 집이 늘지 않는 까닭"}, {"id": "black-box", "title": "B · 땅에 지을 권리를 확인하고 공사를 마쳐야 입주할 수 있다"}, {"id": "case", "title": "0 · 집을 팔아 받을 10억 원 중 7억 원을 빼면 3억 원이 남는다"}, {"id": "picture", "title": "1 · 땅값을 제안하기 전에 비용과 필요한 이익부터 뺀다"}, {"id": "need", "title": "2 · 허용하는 세대 수와 허가를 기다리는 기간이 비용을 바꾼다"}, {"id": "names", "title": "3 · 토지 잔여가치와 입주까지 걸리는 시간, 가구의 주거비 부담"}, {"id": "mechanism", "title": "4 · 지연 비용이 5천만 원 늘면 땅에 쓸 돈은 얼마나 줄어들까?"}, {"id": "source", "title": "5 · 개발 부동산을 평가할 때는 정상 이익도 비용에 넣는다"}, {"id": "comparison", "title": "6 · 싱가포르에서 주택을 99년 소유하면 어떤 권리가 있을까?"}, {"id": "limits", "title": "7 · 새집이 늘어도 기존 가구가 계속 살 수 있는지는 따로 살핀다"}],
    component: () => import("@/pages/articles/infrastructure/housing-land-and-supply"),
  },
  {
    slug: "climate-risk-and-exposure",
    title: "기후 위험은 날씨의 세기와 그곳에 놓인 사람·자산이 만나 생긴다",
    subcategory: "infrastructure-risk",
    sections: [{"id": "overview", "title": "S · 같은 비가 와도 피해가 달라지는 이유"}, {"id": "black-box", "title": "B · 물이 집에 들어온 뒤 누가 복구 비용을 내는지는 계약에 달려 있다"}, {"id": "case", "title": "0 · 같은 홍수에서 A는 10, B는 60을 잃는다"}, {"id": "picture", "title": "1 · 물이 찬 곳의 자산가치에 손상 비율을 곱한다"}, {"id": "need", "title": "2 · 개발 제한과 방재, 보험은 각각 무엇을 바꿀까?"}, {"id": "names", "title": "3 · 위해와 노출, 취약성이 맞물려 위험이 달라진다"}, {"id": "mechanism", "title": "4 · B의 손실 60 중 보험이 40을 지급하고 소유자가 20을 부담한다"}, {"id": "source", "title": "5 · IPCC는 위해와 노출, 취약성이 서로 작용한다고 설명한다"}, {"id": "comparison", "title": "6 · UNDRR은 노출에 사람과 기반 시설도 포함한다"}, {"id": "limits", "title": "7 · 과거에 안전했던 땅도 조건이 달라지면 다시 살펴야 한다"}],
    component: () => import("@/pages/articles/infrastructure/climate-risk-and-exposure"),
  },
  {"slug": "materials-waste-and-circularity", "title": "자원과 폐기물은 수거된 양·다시 쓸 양·비용을 나눠 읽는다", "subcategory": "infrastructure-supply", "sections": [{"id": "overview", "title": "버린 포장재를 수거한 뒤에는 어떤 일이 일어날까?"}, {"id": "black-box", "title": "원료로 만든 제품은 사용한 뒤 여러 길로 나뉜다"}, {"id": "case", "title": "포장재 100kg 중 80kg을 모아 그중 75%를 회수한다"}, {"id": "picture", "title": "60kg은 재료로 돌아오고 40kg의 행선지는 따로 확인한다"}, {"id": "need", "title": "품질이 맞지 않거나 사려는 곳이 없으면 재료가 쌓인다"}, {"id": "names", "title": "수거율과 처리 수율을 계산하고 생산자의 책임을 따진다"}, {"id": "mechanism", "title": "60kg을 팔아 받은 6만 원으로 처리비 12만 원의 절반을 충당한다"}, {"id": "source", "title": "OECD 그림에서 물건과 돈은 서로 다른 화살표를 따라간다"}, {"id": "comparison", "title": "사용한 뒤의 책임을 생산자가 져도 처리에 드는 자원은 그대로다"}, {"id": "limits", "title": "처음부터 덜 버리는 일과 버린 뒤 더 회수하는 일은 성과가 다르다"}], "component": () => import("@/pages/articles/infrastructure/materials-waste-and-circularity")},
];
