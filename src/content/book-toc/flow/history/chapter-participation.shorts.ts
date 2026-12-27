import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 4장 동원과 참여 · global-history/world-wars-depression-and-mass-states → global-history/cold-war-decolonization-and-globalization → global-history/open-web-platform-curation-and-digital-divides
const draw = recordPath([
  ["전시 동원", "일과 돌봄"],
  ["독립국 예산", "원조의 조건"],
  ["웹의 추천", "보이는 글"],
], { path: ["역사", "2권 세계사", "동원과 참여"], origin: { x: 222, y: 99 } });

export const HISTORY_CHAPTER_PARTICIPATION_SHORT: ShortExplainerSpec = {
  id: "hist-c-participation",
  tag: "4장 동원과 참여",
  question: "참여할 길이 열려도 누가 그 길을 쓸 수 있을까?",
  scenes: [
    {
      label: "출발",
      title: "전선 뒤에서는 누가 일을 맡았을까",
      subtitle: "4장 동원과 참여",
      diagram: draw(0, "전시의 가구", ["전선", "병력"], ["후방", "생산과 돌봄"]),
      takeaway: "**후방**의 생산과 돌봄까지 헤아려 전쟁 비용을 본다",
      narration: "전선으로 간 병력만 세면 후방에서 물자를 대고 가족을 돌본 사람은 빠진다. 국가의 동원을 가구 단위로 바꾸면 어떤 몫이 새로 보일까?",
      mentions: ["전선", "후방", "돌봄"],
    },
    {
      label: "전시 동원",
      title: "한 가구가 전시의 여러 일을 떠맡는다",
      subtitle: "4.1 · 전시 동원 (가정)",
      diagram: draw(1, "여러 역할", ["100가구", "징집·군수 25"], ["후방의 돌봄", "필수 업무 25"]),
      takeaway: "**100가구**를 나눠도 현실의 역할은 겹칠 수 있다",
      narration: "(가정) 전시 100가구 가운데 징집과 군수 생산에 25가구, 할당을 받으며 생산하는 데 35가구, 돌봄과 필수 업무에 25가구가 묶인다. 15가구는 피란이나 생계 붕괴 등을 겪는다. 한 가구가 여러 일을 맡기도 한다.",
      mentions: ["100가구", "징집", "돌봄", "25"],
    },
    {
      label: "독립국 예산",
      title: "원조를 받으면 예산에 여유가 생길까",
      subtitle: "4.2 · 독립국 예산 (가정)",
      diagram: draw(2, "원조의 조건", ["예산 100", "국방·국경 20"], ["군사 원조 10", "조건 확인"]),
      takeaway: "**군사 원조**에 장비 구매 조건이 붙을 수도 있다",
      narration: "(가정) 새로 독립한 나라가 예산 100 중 국방과 국경 관리에 20을 쓴다. 군사 원조 10을 받아도 특정 장비를 사야 한다면 정부가 쓸 곳을 자유롭게 고를 돈이 10만큼 늘지는 않는다.",
      mentions: ["예산 100", "군사 원조 10"],
    },
    {
      label: "웹의 추천",
      title: "글을 올릴 자유와 보일 기회는 다르다",
      subtitle: "4.3 · 웹의 추천 (가정)",
      diagram: draw(3, "노출 5개", ["게시글 100개", "추천 후보 20개"], ["이용자 화면", "실제 노출 5개"]),
      takeaway: "**게시글 100개** 중 이용자 화면에 뜨는 글을 센다",
      narration: "(가정) 한 시간에 올라온 게시글 100개가 언어와 관심사, 차단 설정을 거쳐 추천 후보 20개로 좁혀진다. 순위와 화면 크기에 따라 이용자 화면에는 5개만 뜬다.",
      mentions: ["게시글 100개", "추천 후보 20개", "5개"],
    },
  ],
};
