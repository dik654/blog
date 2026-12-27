import type { Article } from "../types";

export const ethicsArticles: Article[] = [{
  slug: "consequence-duty-and-character",
  title: "같은 선택을 결과·의무·성품의 세 방향에서 보기",
  subcategory: "ethics-action",
  sections: [
    { id: "overview", title: "좋은 의도나 큰 이익 하나로는 판정할 수 없는 행동" },
    { id: "black-box", title: "영향·원칙·행위자를 한 결정에 겹쳐 보기" },
    { id: "case", title: "표시가 빠진 도시락 100개, 회수할까?" },
    { id: "picture", title: "누가 무엇을 겪고 어떤 약속이 걸렸나" },
    { id: "need", title: "세 질문이 잡는 서로 다른 실패" },
    { id: "names", title: "결과주의·의무론·덕 윤리라는 이름" },
    { id: "mechanism", title: "도시락 100개의 결정을 세 번 계산한다" },
    { id: "source", title: "밀·칸트·아리스토텔레스의 원문 질문" },
    { id: "comparison", title: "세 관점의 답이 모일 때와 갈릴 때" },
    { id: "limits", title: "숫자 밖에 남는 분배와 제도 책임" },
  ],
  component: () => import("@/pages/articles/ethics/consequence-duty-and-character"),
}];
