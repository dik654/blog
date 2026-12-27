import type { Article } from "../types";

export const moneyArticles: Article[] = [
  {
    slug: "money-as-a-claim",
    title: "통장에 든 돈은 누구의 빚일까?",
    subcategory: "money-function",
    sections: [
      {
        id: "overview",
        title: "통장에 찍힌 금액은 은행 장부에 어떻게 적힐까?",
      },
      {
        id: "exchange-problem",
        title: "쌀을 가진 사람과 신발을 가진 사람이 만나도 거래가 안 될 때",
        subsections: [
          { id: "price-count", title: "모든 값을 한 단위로 적으면 외울 비율이 줄어든다" },
        ],
      },
      {
        id: "three-functions",
        title: "점심값으로 받은 돈이 하는 세 가지 일",
        subsections: [
          { id: "functions-split", title: "값은 달러로 적고 저축은 금으로 한다면" },
        ],
      },
      {
        id: "credit-money",
        title: "약속도 사람들 손에서 돈처럼 오간다",
        subsections: [
          { id: "issuer-layers", title: "같은 원이라도 누가 발행했느냐에 따라 위험이 다르다" },
        ],
      },
      {
        id: "money-aggregates",
        title: "돈을 셀 때 어느 예금까지 넣을까?",
        subsections: [
          {
            id: "aggregation-procedure",
            title: "누가 발행했고 누가 갖고 있을까?",
          },
        ],
      },
      {
        id: "boundary",
        title: "카드로 결제할 때 실제로 오가는 돈",
      },
    ],
    component: () => import("@/pages/articles/money/money-as-a-claim"),
  },
  {
    slug: "time-value-and-discounting",
    title: "지금 받는 1만 원과 1년 뒤 받는 1만 원은 왜 다를까?",
    subcategory: "money-time",
    sections: [
      {
        id: "overview",
        title: "받는 날이 다른 돈을 오늘 값으로 맞춘다",
      },
      {
        id: "compounding",
        title: "1. 단리와 복리의 차이는 이듬해에 드러난다",
      },
      {
        id: "discounting",
        title: "2. 미래 금액을 오늘 값으로 되돌리는 할인계수",
      },
      {
        id: "npv",
        title: "3. 들어올 돈과 나갈 돈은 언제 더할 수 있을까?",
        subsections: [
          { id: "annuity", title: "매번 같은 돈이 들어올 때는 등비급수로 더한다" },
        ],
      },
      {
        id: "irr",
        title: "4. 순현재가치가 0이 되는 할인율을 찾는다",
        subsections: [
          {
            id: "irr-compare",
            title: "금액을 물을 때와 수익률을 물을 때",
          },
        ],
      },
      {
        id: "real-rate",
        title: "잔액보다 물가가 더 오르면 살 수 있는 양은 줄어든다",
      },
      {
        id: "boundary",
        title: "할인율 r은 어디서 올까?",
      },
    ],
    component: () => import("@/pages/articles/money/time-value-and-discounting"),
  },
];
