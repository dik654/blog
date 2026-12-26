// 장면 1 overview, 장면 2 similarity, 장면 3 document-retrieval, 장면 4 grounding, 장면 5 vision-loop, 장면 6 retrieval-evidence.
// 27장 비전 흐름(chapter-vision)의 "시각 언어" 칸에서 갈라지는 곁가지 글이다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { chain } from "./branch-chain.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-mm-ground",
  ...chain({
    tag: "검색과 위치",
    question: "어느 사진의 어디?",
    zoom: { path: ["1권 이론", "필요할 때 읽는 주제", "비전"], origin: { x: 66, y: 173 } },
    branch: true,
    nodes: [["vlm", "시각 언어", "본 흐름"], ["query", "빨간 컵", "글 질의"], ["pick", "후보 A", "점수 0.8"], ["doc", "문서 쪽", "여러 벡터"], ["box", "컵 위치", "상자·점·칠"], ["crop", "확대해 읽기", "반복"], ["paper", "원문 셋", "자기보고"]],
    scenes: [
      { label: "곁가지", title: "시각 언어 칸에서 ‘찾아 주기’가 갈라진다", subtitle: "1절 · 고르기와 위치", show: 3, on: ["pick"], takeaway: "**빨간 컵**으로 먼저 **후보 A**를 고른다", narration: "27장 시각 언어 칸에서 갈라지는 곁가지다. 빨간 컵이라는 질의로 후보 A를 고른다.", mentions: ["시각 언어", "빨간 컵", "후보 A"] },
      { label: "점수", title: "방향이 가장 가까운 A가 0.8이다", subtitle: "2절 · cosine", show: 3, on: ["pick"], set: { pick: "cos 0.8 1위" }, takeaway: "**후보 A**의 점수가 가장 크다", narration: "세 후보의 점수 0.8, 0, −0.6 가운데 후보 A가 1위다.", mentions: ["후보 A", "0.8"] },
      { label: "문서", title: "문서 페이지는 벡터 여러 개로 찾는다", subtitle: "3절 · 두 경로", show: 4, on: ["doc"], takeaway: "**문서 쪽** 그림 경로는 patch마다 벡터를 둔다", narration: "문서 쪽 검색은 글자를 뽑는 길과 페이지 그림을 바로 쓰는 길로 나뉜다.", mentions: ["문서 쪽"] },
      { label: "위치", title: "고른 사진 안에서 컵을 가리킨다", subtitle: "4절 · 세 가지 표현", show: 5, on: ["box"], takeaway: "**컵 위치**는 상자·점·칠 중 하나다", narration: "고른 사진 안의 컵 위치를 상자나 점, mask 칠로 낸다.", mentions: ["컵 위치"] },
      { label: "확대", title: "작은 곳은 잘라서 다시 읽는다", subtitle: "5절 · 종료 조건", show: 6, on: ["crop"], takeaway: "**확대해 읽기**는 멈춤 조건이 필요하다", narration: "찾은 영역을 잘라 확대해 읽기를 되풀이하고, 조건이 맞으면 멈춘다.", mentions: ["확대해 읽기"] },
      { label: "근거", title: "세 논문이 각 칸을 받친다", subtitle: "6절 · 조건 안에서 읽기", show: 7, on: ["paper"], takeaway: "**원문 셋**의 수치는 자기보고다", narration: "CLIP·ColPali·Kosmos-2 원문 셋의 수치는 각 논문의 조건 안에서 읽는다.", mentions: ["원문 셋"] },
    ],
  }),
};
