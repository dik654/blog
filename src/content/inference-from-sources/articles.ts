import type { Article } from "../types";

export const inferenceFromSourcesArticles: Article[] = [
  {
    slug: "ruins-mislead",
    title: "폐허는 두 방향으로 잘못 말한다",
    subcategory: "what-survived",
    sections: [
      {
        id: "overview",
        title: "두 도시가 같은 폐허가 되면 뒷사람은 반대로 틀린다",
      },
      {
        id: "two-cities",
        title: "1. 힘은 생김새를 따르지 않는다",
      },
      {
        id: "what-remains",
        title: "2. 폐허에 남은 건물과 보이지 않는 동맹",
      },
      {
        id: "the-rule",
        title: "3. 겉모습을 보되 힘은 따로 따지는 규칙",
      },
      {
        id: "using-the-rule",
        title: "4. 시인이 남긴 수로 함대 규모를 추정한다",
      },
      {
        id: "handoff",
        title: "다음은 사라짐이 우연이 아닌 경우",
      },
    ],
    component: () =>
      import("@/pages/articles/inference-from-sources/ruins-mislead"),
  },
  {
    slug: "the-gap-was-made",
    title: "조항 번호가 65에서 100으로 건너뛴다",
    subcategory: "what-survived",
    sections: [
      { id: "overview", title: "이 판본에서는 65조 다음이 100조다" },
      {
        id: "how-it-vanished",
        title: "1. 깨진 것이 아니라 긁어내고 다시 다듬은 자리",
      },
      {
        id: "the-numbering",
        title: "2. 조항 번호 안에 든 추정값",
      },
      {
        id: "what-was-lost",
        title: "3. 주제는 알아도 내용은 모른다",
      },
      {
        id: "copies",
        title: "4. 돌아온 세 조항은 왜 따로 실렸을까",
      },
      { id: "handoff", title: "다음 글의 물음, 우리가 붙인 이름" },
    ],
    component: () =>
      import("@/pages/articles/inference-from-sources/the-gap-was-made"),
  },
  {
    slug: "naming-the-past",
    title: "우리가 법전이라 부르는 것이 스스로를 부르는 이름",
    subcategory: "reading-back",
    sections: [
      { id: "overview", title: "돌은 자기를 법전이라 부르지 않는다" },
      {
        id: "four-names",
        title: "1. 한 대상에 붙은 네 이름",
      },
      {
        id: "what-the-name-adds",
        title: "2. 법전이라는 이름에서 떠올릴 네 기대",
      },
      {
        id: "imposed-structure",
        title: "3. 장과 조항 번호는 누가 붙였을까",
      },
      {
        id: "translated-words",
        title: "4. 번역어를 고르면 옛 신분이 어떻게 달리 보일까?",
      },
      { id: "handoff", title: "세 분류가 물은 것" },
    ],
    component: () =>
      import("@/pages/articles/inference-from-sources/naming-the-past"),
  },
];
