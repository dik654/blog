import type { Article } from "../types";

export const constitutionArticles: Article[] = [
  {
    slug: "constitutionalism-and-separation",
    title: "헌법은 종이인데 어떻게 힘을 묶을까",
    subcategory: "const-limits",
    sections: [
      {
        id: "overview",
        title: "영장 없이 언론사를 닫으라는 명령 E",
      },
      {
        id: "why-paper-binds",
        title: "부품 1. 무엇이 위반인지 모두에게 알리는 같은 신호",
      },
      {
        id: "separation",
        title: "부품 2. 규칙·집행·판정을 한 손에 두지 않기",
      },
      {
        id: "checks",
        title: "부품 3. 나누기만으로 모자라 쥐여 주는 제동 수단",
        subsections: [
          {
            id: "judicial-review",
            title: "뽑히지 않은 기관이 선출된 결정을 뒤집어도 될까",
          },
        ],
      },
      {
        id: "entrenchment",
        title: "부품 4. 바꾸기 어려울수록 지켜지고 굳는다",
      },
      {
        id: "boundary",
        title: "조문이 같으면 제약도 같을까",
      },
    ],
    component: () =>
      import("@/pages/articles/constitution/constitutionalism-and-separation"),
  },
  {
    slug: "government-forms",
    title: "같은 권력분립에서 왜 다른 체계가 나올까?",
    subcategory: "const-forms",
    sections: [
      {
        id: "overview",
        title: "같은 부품으로 조립했는데 전혀 다른 기계가 나온다",
      },
      {
        id: "two-axes",
        title: "부품 1. 정책에서 지면 정부도 물러나는가",
      },
      {
        id: "presidential",
        title: "부품 2. 대통령제: 정책 패배와 대통령 생존의 분리",
        subsections: [
          {
            id: "deadlock-exit",
            title: "교착이 풀리지 않으면 무엇이 남는가",
          },
        ],
      },
      {
        id: "parliamentary",
        title: "부품 3. 의원내각제: 과반이 정책과 정부 생존을 함께 쥔다",
      },
      {
        id: "power-index",
        title: "부품 4. 의석 비율과 형식적 투표력은 같은 수일까?",
      },
      {
        id: "semi-presidential",
        title: "부품 5. 준대통령제: 대통령과 총리를 따로 추적하기",
      },
      {
        id: "boundary",
        title: "형태는 위험을 말할 뿐, 결과까지 말하지는 않는다",
      },
    ],
    component: () => import("@/pages/articles/constitution/government-forms"),
  },
];
