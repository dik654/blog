import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { claimDiagram } from "./claim-diagram.ts";

// 철학 › 3권 철학사 › 유럽의 논쟁 · 도입 뒤 5장 자유와 해석 → 6장 확인과 비판
const diagram = claimDiagram([
  { label: "자유와 해석", before: "책상 60분", after: "함께 고친 규칙" },
  { label: "확인과 비판", before: "모든 직원", after: "빠진 계약직 4명" },
], {
  path: ["철학", "3권 철학사", "유럽의 논쟁"],
  origin: { x: 66, y: 99 },
});

export const PHILOSOPHY_EUROPE_FLOW_SHORT: ShortExplainerSpec = {
  id: "ph-europe",
  tag: "3부 유럽의 논쟁",
  question: "규칙을 글자대로 읽으면 될까?",
  scenes: [
    {
      label: "첫 판단",
      title: "먼저 온 사람이 다 쓴다는 규칙",
      subtitle: "18세기 말 유럽의 자유 논쟁과 오늘의 사례",
      diagram: diagram(0, "먼저 오면 내 것", [
        "먼저 온 사람이 혼자 쓰면 (가정)", "먼저 온 사람", "60분", "늦게 온 사람", "0분",
      ]),
      takeaway: "책상 **60분**을 차지한 사람이 혼자 규칙도 정해도 될까?",
      narration: "먼저 온 사람이 책상을 60분 내내 쓰기로 했다. 늦게 온 사람도 이유를 묻거나 규칙을 고칠 수 있다면 처음 합의와 달라질까?",
      mentions: ["60분"],
    },
    {
      label: "5장",
      title: "두 사람에게 규칙을 고칠 자격이 있다",
      subtitle: "5장 · 자유와 해석 (가정)",
      diagram: diagram(1, "누가 정했을까", [
        "합의할 수 있는 두 시간표", "반씩 나누기", "30분씩", "필요를 밝힌 뒤", "40분과 20분",
      ]),
      takeaway: "**30분**씩 나누는 것과 서로를 동등하게 인정하는 일을 가른다.",
      narration: "독일 관념론의 상호 인정 문제를 생각해 보자. 30분씩 나눠도 한쪽이 이유를 묻거나 규칙을 고칠 수 없다면 서로를 동등하게 대했는지 의문이 남는다.",
      mentions: ["30분", "규칙"],
    },
    {
      label: "6장",
      title: "모두에게 준다는 약속을 확인한다",
      subtitle: "6장 · 확인과 비판 (가정)",
      diagram: diagram(2, "누구에게 지켰나", [
        "모든 직원에게 나눌 예산 100", "평가한 6명", "각자 약 16.7", "제외한 4명", "각자 0",
      ]),
      takeaway: "받은 사람이 6명이라면 나머지 **4명**이 빠진 이유를 묻는다.",
      narration: "20세기 비판이론의 물음을 회사 규칙에 대입한다. 모든 직원에게 나눈다는 보너스가 실제로는 여섯 명에게만 갔다. 빠진 계약직 4명도 함께 규칙을 바꿀 수 있는지까지 살핀다.",
      mentions: ["4명", "계약직"],
    },
  ],
};
