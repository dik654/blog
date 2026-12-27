import type { Article } from "../types";

export const mindAndLanguageArticles: Article[] = [{
  slug: "behavior-meaning-and-machine-understanding",
  title: "정답을 내는 행동은 능력의 증거지만, 그것만으로 이해의 전부가 증명되지는 않는다",
  subcategory: "mind-and-language-ai",
  sections: [
    { id: "overview", title: "대화를 잘하면 뜻도 아는 걸까" },
    { id: "black-box", title: "입력·처리·출력·내부 상태·환경" },
    { id: "case", title: "규칙표로 푼 중국어 문답 100개" },
    { id: "picture", title: "밖에서 보이는 성공, 안에서 일어난 일" },
    { id: "need", title: "시험으로 정하는 일과 마음 이론이 묻는 일" },
    { id: "names", title: "행동 기준·구문·의미·의도성" },
    { id: "mechanism", title: "사람·규칙실·학습 시스템이 똑같이 90점이라면" },
    { id: "source", title: "모호한 질문을 게임으로 바꾼 튜링" },
    { id: "comparison", title: "중국어 방: 기호 규칙만으로 의미가 생길까" },
    { id: "limits", title: "행동·구현·학습·몸·의식은 서로 다른 주장이다" },
  ],
  component: () => import("@/pages/articles/mind-and-language/behavior-meaning-and-machine-understanding"),
}];
