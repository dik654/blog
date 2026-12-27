import type { Article } from "../types";

export const semiconductorArticles: Article[] = [
  {
    slug: "bands-and-doping",
    title: "실리콘에 소량을 섞으면 흐름이 달라지는 이유",
    subcategory: "semiconductor-physics",
    sections: [
  {
    "id": "overview",
    "title": "1. 원래 있던 전자가 모두 전류가 되지는 않는다"
  },
  {
    "id": "outside",
    "title": "2. 같은 온도에서 넣는 원자만 바꿔 보기"
  },
  {
    "id": "case",
    "title": "3. 1 cm³ 두 조각의 10¹⁰개와 10¹⁶개"
  },
  {
    "id": "picture",
    "title": "4. 움직이는 전자, 옮겨 가는 빈자리, 제자리의 전하"
  },
  {
    "id": "why",
    "title": "5. 이동 전하 수와 전체 전하량은 왜 따로 셀까?"
  },
  {
    "id": "states",
    "title": "6. 가능한 에너지 자리의 묶음, 에너지띠"
  },
  {
    "id": "intrinsic",
    "title": "7. 기준 조각 A에서 전자와 정공 함께 세기"
  },
  {
    "id": "dopants",
    "title": "8. 조각 B에 넣는, 전자를 내놓는 원자"
  },
  {
    "id": "count",
    "title": "9. 많은 쪽과 적은 쪽은 몇 개일까?"
  },
  {
    "id": "source",
    "title": "10. 같은 사례에 대입하는 평형식과 중성 조건"
  },
  {
    "id": "boundaries",
    "title": "11. 온도·빛·이동도가 바뀌면"
  },
  {
    "id": "handoff",
    "title": "12. 전하 수를 예측했다면 이제 두 영역의 경계"
  }
],
    component: () => import("@/pages/articles/semiconductors/bands-and-doping"),
  },
  {
    slug: "wafer-and-planar-process",
    title: "웨이퍼의 필요한 곳만 열어 접합을 만드는 법",
    subcategory: "semiconductor-fabrication",
    sections: [
  {
    "id": "overview",
    "title": "1. 들어갈 자리와 끝까지 덮어 둘 자리"
  },
  {
    "id": "outside",
    "title": "2. 창 두 번으로 접합과 접촉까지"
  },
  {
    "id": "case",
    "title": "3. 첫 창 100 µm, 전극 창 80 µm"
  },
  {
    "id": "picture",
    "title": "4. 첫 창은 원자 입구, 다음 창은 전극 자리"
  },
  {
    "id": "why",
    "title": "5. 열었던 창을 왜 다시 덮을까"
  },
  {
    "id": "wafer",
    "title": "6. 웨이퍼, 산화막, 접촉 창이 맡는 일"
  },
  {
    "id": "mask",
    "title": "7. 100 µm 입구에서 104 µm 표면 영역으로"
  },
  {
    "id": "protect",
    "title": "8. 접촉 창 80 µm, 양쪽에 남는 12 µm"
  },
  {
    "id": "source",
    "title": "9. 남겨 둘 막을 원문에서 찾기"
  },
  {
    "id": "alternatives",
    "title": "10. 폭과 정렬을 바꿔 검산하기"
  },
  {
    "id": "limits",
    "title": "11. 특허 하나로 현대 제조까지 말할 수 있을까?"
  }
],
    component: () => import("@/pages/articles/semiconductors/wafer-and-planar-process"),
  },
  {
    slug: "lithography-and-resolution",
    title: "작게 찍는 해상도와 제자리에 맞추는 정렬은 다르다",
    subcategory: "semiconductor-fabrication",
    sections: [
  {
    "id": "overview",
    "title": "1. 창의 폭과 놓인 위치, 연결에는 둘 다 필요하다"
  },
  {
    "id": "outside",
    "title": "2. 빛으로 기록한 무늬가 아래 층의 열린 자리가 되기까지"
  },
  {
    "id": "case",
    "title": "3. 200 nm 선 위에 놓는 120 nm 창"
  },
  {
    "id": "picture",
    "title": "4. 기록할 막, 무늬를 비출 경로, 아래 층의 순서"
  },
  {
    "id": "why",
    "title": "5. 왜 기록과 물질 제거를 나눠 원하는 부분만 가공할까?"
  },
  {
    "id": "names",
    "title": "6. 기록·투영·위치 차이에 붙는 이름"
  },
  {
    "id": "transfer",
    "title": "7. 120 nm 창의 무늬가 감광막에서 아래 층으로 옮겨 간다"
  },
  {
    "id": "resolution",
    "title": "8. 원문의 크기 식에 193 nm를 넣으면 96.5 nm"
  },
  {
    "id": "overlay",
    "title": "9. 같은 120 nm 창을 30 nm 옮기고 원문의 위치 정의를 대 본다"
  },
  {
    "id": "limits",
    "title": "10. 찍힌 감광막과 식각 뒤 실제 구조는 다시 재야 한다"
  }
],
    component: () => import("@/pages/articles/semiconductors/lithography-and-resolution"),
  },
  {
    slug: "doping-and-thermal-budget",
    title: "열을 준 시간만으로 도핑 경계를 정할 수 없는 이유",
    subcategory: "semiconductor-fabrication",
    sections: [
  {
    "id": "overview",
    "title": "1. 뒤의 짧은 가열이 앞에서 만든 분포를 더 크게 바꿀 수 있다"
  },
  {
    "id": "outside",
    "title": "2. 총량은 그대로 두고 깊이별 양을 견준다"
  },
  {
    "id": "case",
    "title": "3. 한 시간 뒤 120 nm였던 폭 척도, 삼십 분 뒤에는 약 208 nm"
  },
  {
    "id": "picture",
    "title": "4. 같은 원자 수가 더 넓은 깊이에 나뉜다"
  },
  {
    "id": "why",
    "title": "5. 시간만 더하면 왜 틀릴까?"
  },
  {
    "id": "names",
    "title": "6. 총량·움직이기 쉬운 정도·누적 곱의 이름"
  },
  {
    "id": "profile",
    "title": "7. 원문의 곡선에서 120 nm가 뜻하는 것"
  },
  {
    "id": "first",
    "title": "8. 첫 3600초의 곱에서 120 nm까지"
  },
  {
    "id": "budget",
    "title": "9. 다음 1800초를 더하면 약 208 nm"
  },
  {
    "id": "source",
    "title": "10. 같은 곡선의 총량과 두 깊이의 농도 검산"
  },
  {
    "id": "supply",
    "title": "11. 공급을 계속해 표면 농도를 고정하면 다른 문제가 된다"
  },
  {
    "id": "limits",
    "title": "12. 퍼짐 폭 하나로는 접합과 전기적 결과를 알 수 없다"
  }
],
    component: () => import("@/pages/articles/semiconductors/doping-and-thermal-budget"),
  },
  {
    slug: "interconnect-and-rc-delay",
    title: "배선이 길어지면 신호가 얼마나 늦어질까",
    subcategory: "semiconductor-fabrication",
    sections: [
  {
    "id": "overview",
    "title": "1. 멀리 있는 입력을 바꾸려면 선의 전하부터 채워야 한다"
  },
  {
    "id": "outside",
    "title": "2. 바뀐 출력 전압이 선 끝 입력에 닿기까지"
  },
  {
    "id": "case",
    "title": "3. 같은 출력·입력 사이에 200 Ω·100 fF 선을 놓으면"
  },
  {
    "id": "picture",
    "title": "4. 시작 쪽 용량과 끝 쪽 용량은 거치는 저항이 다르다"
  },
  {
    "id": "why",
    "title": "5. 용량을 전부 선 끝에 몰면 무엇이 틀릴까"
  },
  {
    "id": "names",
    "title": "6. 두 점으로 줄인 선과 그 시간 척도의 이름"
  },
  {
    "id": "wire",
    "title": "7. 선의 시작과 끝에 용량을 절반씩 둔다"
  },
  {
    "id": "delay",
    "title": "8. 출력 쪽 60 ps와 선 쪽 14 ps를 합치기"
  },
  {
    "id": "source",
    "title": "9. 원문의 π 식에 같은 네 값 넣기"
  },
  {
    "id": "length",
    "title": "10. 길이가 두 배면 전체는 158 ps"
  },
  {
    "id": "materials",
    "title": "11. 금속과 절연막은 식의 다른 자리를 바꾼다"
  },
  {
    "id": "limits",
    "title": "12. 정확한 도착 시각은 파형과 배치에서 다시 구한다"
  }
],
    component: () => import("@/pages/articles/semiconductors/interconnect-and-rc-delay"),
  },
  {
    slug: "yield-defect-and-packaging",
    title: "결함이 없는 다이와 출하되는 칩은 몇 개일까",
    subcategory: "semiconductor-fabrication",
    sections: [
  {
    "id": "overview",
    "title": "1. 어느 단계에서 몇 개가 남았을까"
  },
  {
    "id": "outside",
    "title": "2. 결함 검사와 조립·시험을 지나 출하까지"
  },
  {
    "id": "case",
    "title": "3. 1000개에서 약 904.8개, 다시 약 886.7개"
  },
  {
    "id": "picture",
    "title": "4. 결함 위치 지도와 단계별 통과 장부"
  },
  {
    "id": "why",
    "title": "5. 면적과 분모를 왜 나눌까"
  },
  {
    "id": "names",
    "title": "6. 위험 면적·평균 결함 수·통과율의 이름"
  },
  {
    "id": "area",
    "title": "7. 고장 자리를 모아 1 cm²로 가정하기"
  },
  {
    "id": "poisson",
    "title": "8. 평균 0.1개에서 결함 0개 확률까지"
  },
  {
    "id": "source",
    "title": "9. 원문의 0개 확률에 같은 면적과 밀도를 넣으면"
  },
  {
    "id": "sensitivity",
    "title": "10. 면적과 밀도는 바꾸되 후보 수는 따로"
  },
  {
    "id": "package",
    "title": "11. 원문의 조립·시험 순서에 대응시킨 98%"
  },
  {
    "id": "limits",
    "title": "12. 결함 뭉침과 사양 탈락이라는 한계"
  }
],
    component: () => import("@/pages/articles/semiconductors/yield-defect-and-packaging"),
  },
];
