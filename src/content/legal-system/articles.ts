import type { Article } from "../types";

export const legalSystemArticles: Article[] = [
  {
    slug: "what-makes-law-law",
    title: "같은 10만 원 요구인데 왜 하나만 법일까",
    subcategory: "ls-validity",
    sections: [
      {
        id: "overview",
        title: "같은 10만 원 요구인데 왜 하나는 고지서이고 하나는 협박일까?",
      },
      {
        id: "command-vs-law",
        title: "1. 불이익만 봐서는 법과 협박이 갈리지 않는다",
      },
      {
        id: "validity-chain",
        title: "2. 권한의 근거를 거슬러 가면 끝에는 문서가 아니라 관행이 있다",
      },
      {
        id: "form-conditions",
        title: "3. 법적 효력이 있어도 행동을 미리 맞추지 못할 수 있다",
      },
      {
        id: "why-form-matters",
        title: "4. 법적 효력, 법치의 작동, 도덕적 정당성이라는 세 판단",
      },
      {
        id: "boundary",
        title: "5. 법이라고 확인해도 남는 해석과 복종의 질문",
      },
      {
        id: "review",
        title: "6. 새 사례에 세 질문 던져 보기",
      },
    ],
    component: () => import("@/pages/articles/legal-system/what-makes-law-law"),
  },
  {
    slug: "rules-standards-and-interpretation",
    title: "법은 언제 구체적인 답을 정할까?",
    subcategory: "ls-interpretation",
    sections: [
      {
        id: "overview",
        title: "법은 답을 정할 때를 고른다",
      },
      {
        id: "two-timings",
        title: "같은 95킬로미터가 왜 다르게 판정될까?",
      },
      {
        id: "cost-comparison",
        title: "어느 쪽이 나은지 알려면 무엇을 세어야 할까?",
      },
      {
        id: "interpretation",
        title: "숫자로 선을 그어도 남는 해석",
      },
      {
        id: "gaps-and-analogy",
        title: "적용할 문장이 아예 없다면",
      },
      {
        id: "boundary",
        title: "세 값을 함께 놓고 고르기",
      },
    ],
    component: () =>
      import("@/pages/articles/legal-system/rules-standards-and-interpretation"),
  },
  {
    slug: "precedent-and-legal-change",
    title: "판례는 왜 따르고 언제 바꿀까?",
    subcategory: "ls-interpretation",
    sections: [
      {
        id: "overview",
        title: "판례는 지난 답을 복사하는 장치가 아니다",
      },
      {
        id: "what-binds",
        title: "다음 사건으로 넘어가는 것은 결론에 필요했던 이유다",
      },
      {
        id: "why-follow",
        title: "판례의 힘: 나라, 법원 위계, 같은 사건인지에 따라 다르다",
      },
      {
        id: "distinguishing",
        title: "중요한 사실이 다를 때: 뒤집지 않고 구별하기",
      },
      {
        id: "when-to-overrule",
        title: "판례를 바꾸려면 틀렸다는 생각만으로는 모자라다",
        subsections: [
          {
            id: "retroactivity",
            title: "바뀐 판단이 과거의 모든 사건을 자동으로 다시 여는 것은 아니다",
          },
        ],
      },
      {
        id: "boundary",
        title: "다음 사건에서는 네 질문만 차례로 확인하면 된다",
      },
    ],
    component: () =>
      import("@/pages/articles/legal-system/precedent-and-legal-change"),
  },
];
