import type { Article } from "../types";

export const laborArticles: Article[] = [
  {
    slug: "wage-floor-natural-experiment",
    title: "최저임금이 오르면 가게는 일을 더 맡길까?",
    subcategory: "wage-formation",
    sections: [
  {
    "id": "overview",
    "title": "1. 시급이 올라도 한 시간 더 일을 맡길까?"
  },
  {
    "id": "black-box",
    "title": "2. 같은 하루의 수입에서 임금 합계를 뺀다"
  },
  {
    "id": "case",
    "title": "3. 임금이 18에서 28로 늘 때 수입은 9.5 늘어난다"
  },
  {
    "id": "picture",
    "title": "4. 새 한 시간에 7, 앞의 세 시간에 3을 더 낸다"
  },
  {
    "id": "why",
    "title": "5. 시급만 보고 고용이 늘지 줄지 알 수 있을까?"
  },
  {
    "id": "names",
    "title": "6. 한계수입생산과 임금 수용, 수요독점"
  },
  {
    "id": "two-counts",
    "title": "7. 한 시간의 차이와 한 점의 변화율"
  },
  {
    "id": "many-buyers",
    "title": "8. 시급이 8로 정해져 있다면 왜 5시간일까?"
  },
  {
    "id": "one-buyer",
    "title": "9. 시급보다 임금 총액의 변화율이 더 큰 이유"
  },
  {
    "id": "two-predictions",
    "title": "10. 최저시급을 적용한 뒤 한 시간 더 맡기는 비용"
  },
  {
    "id": "finite-units",
    "title": "11. 사람 수로 고를 때는 같은 이익을 내는 선택도 남긴다"
  },
  {
    "id": "what-happened",
    "title": "12. 뉴저지와 펜실베이니아의 고용은 어떻게 달라졌을까?"
  },
  {
    "id": "comparison-conditions",
    "title": "13. 인상하지 않았다면 어땠을지 비교 지역에서 짐작한다"
  },
  {
    "id": "prices-and-models",
    "title": "14. 고용이 늘었다고 수요독점이 입증될까?"
  },
  {
    "id": "measurement-and-reanalysis",
    "title": "15. 전화 응답과 급여 기록에서 결과가 갈린 이유"
  },
  {
    "id": "limits",
    "title": "16. 모형으로 이해할 수 있는 일과 정책 판단에 필요한 자료"
  },
  {
    "id": "handoff",
    "title": "17. 임금 차이가 생긴 까닭과 자료에서 잰 것"
  }
  ],
    component: () =>
      import("@/pages/articles/labor/wage-floor-natural-experiment"),
  },
  {
    slug: "measuring-the-spread",
    title: "열 사람이 100달러를 나눌 때 지니계수가 놓치는 것",
    subcategory: "distribution",
    sections: [
      {
        id: "overview",
        title: "열 사람이 100달러를 나누는 두 가지 방법",
      },
      {
        id: "why-tables-fail",
        title: "1. 높은 소득 구간의 사람이 줄어도 그들의 몫은 커질 수 있다",
      },
      {
        id: "cumulate-and-draw",
        title: "2. 적게 받은 사람부터 인원과 소득을 더해 곡선을 그린다",
      },
      {
        id: "one-number",
        title: "3. 대각선과 곡선 사이의 넓이로 지니계수를 구한다",
      },
      {
        id: "what-one-number-loses",
        title: "4. 다섯 명까지 더하면 두 분배 모두 40달러다",
      },
      {
        id: "where-the-spread-comes-from",
        title: "5. 같은 일을 해도 시급이 달라질 수 있는 이유",
      },
      {
        id: "handoff",
        title: "다섯 편에서 살펴본 기업의 선택과 사람들의 몫",
      },
    ],
    component: () => import("@/pages/articles/labor/measuring-the-spread"),
  },
];
