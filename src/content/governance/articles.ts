import type { Article } from "../types";

export const governanceArticles: Article[] = [
  {
    slug: "bureaucracy-and-implementation",
    title: "차량 1,000대를 점검하라는 결정은 현장에서 어떻게 달라질까?",
    subcategory: "gov-bureaucracy",
    sections: [
      {
        id: "overview",
        title:
          "“차량 1,000대를 점검하라”는 결정만으로는 결과를 알 수 없다",
      },
      {
        id: "why-delegate",
        title:
          "1. 의회가 1,000대를 직접 볼 수는 없다",
      },
      {
        id: "agency",
        title: "2. 목표를 아는 쪽과 현장을 아는 쪽",
      },
      {
        id: "rules-or-discretion",
        title:
          "3. 체크리스트는 같은 답을 주지만 목록 밖 결함은?",
        subsections: [
          {
            id: "street-level",
            title:
              "200일의 정밀 점검 시간, 누구에게 먼저 쓸까",
          },
        ],
      },
      {
        id: "measurement",
        title: "4. 완료 건수에 보상을 걸면 정밀 조사는 어떻게 될까",
      },
      {
        id: "control",
        title:
          "5. 통제, 어디에서 다시 볼지 정하는 일",
      },
      {
        id: "boundary",
        title:
          "6. 누가 게을렀나보다 어느 선택이 결과를 바꿨나",
      },
    ],
    component: () =>
      import("@/pages/articles/governance/bureaucracy-and-implementation"),
  },
  {
    slug: "international-anarchy",
    title: "강제할 곳이 없어도 국가 간 약속이 서는 조건",
    subcategory: "gov-international",
    sections: [
      {
        id: "overview",
        title: "강제할 곳이 없어도 약속은 지켜질까?",
      },
      {
        id: "no-sovereign",
        title: "1. 국제 무정부, 무질서가 아니라 최종 집행자의 빈자리",
      },
      {
        id: "security-dilemma",
        title: "2. 방어용 순찰선도 상대 눈에는 공격 수단",
      },
      {
        id: "shadow",
        title: "3. 다음 해의 가치가 0.5보다 크면 제한을 지키는 편이 유리하다",
      },
      {
        id: "institutions",
        title: "4. 처벌하는 대신 계산을 바꾸는 국제 제도",
      },
      {
        id: "limits",
        title: "5. 둘 다 이익이어도 남는 것, 더 얻는 쪽과 국내 비준",
      },
      {
        id: "boundary",
        title: "6. 선의가 아니라 위반 뒤의 계산까지 설계하는 협력",
      },
    ],
    component: () =>
      import("@/pages/articles/governance/international-anarchy"),
  },
];
