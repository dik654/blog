import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { claimDiagram } from "./claim-diagram.ts";

// 철학 › 3권 철학사 › 물음과 전승 · 도입 뒤 1장 고대의 판단 → 2장 번역과 실천
const diagram = claimDiagram([
  { label: "고대의 판단", before: "시장 소식 네 건", after: "겹치는 출처" },
  { label: "번역과 실천", before: "네 언어의 글", after: "붙은 주석과 반론" },
], {
  path: ["철학", "3권 철학사", "물음과 전승"],
  origin: { x: 222, y: 25 },
});

export const PHILOSOPHY_ANCIENT_FLOW_SHORT: ShortExplainerSpec = {
  id: "ph-ancient",
  tag: "1부 물음과 전승",
  question: "기록이 여럿이면 더 확실할까?",
  scenes: [
    {
      label: "첫 판단",
      title: "장이 섰다는 소식들",
      subtitle: "(가정) 고전 인도의 논쟁에 비춰 보기",
      diagram: diagram(0, "근거가 네 가지", [
        "장이 섰다는 네 가지 근거", "눈으로 본 것", "표지와 짐", "더 살핀 것", "비교와 증언",
      ]),
      takeaway: "**시장 소식** 네 건이 서로 독립인지 어떻게 알까?",
      narration: "시장 소식을 표지와 짐, 비슷한 표식과 상인의 말로 확인했다. 기록을 세기 전에 어디에서 온 근거인지 살펴야 한다.",
      mentions: ["시장 소식"],
    },
    {
      label: "1장",
      title: "상인도 같은 표지를 봤다면",
      subtitle: "1장 · 고대의 판단 (가정)",
      diagram: diagram(1, "누가 보았나", [
        "같은 표지에서 나온 두 근거", "지각", "내가 본 표지", "증언", "상인이 본 표지",
      ]),
      takeaway: "**증언**과 눈으로 본 일이 같은 표지에서 나왔을 수 있다.",
      narration: "지중해의 문답과 중국의 통치 논쟁을 거쳐 고전 인도의 시장 소식에 이르면 증언을 독립된 지식의 통로로 볼지 묻게 된다. 증언이 다른 기록과 출처를 공유하는지도 함께 살핀다.",
      mentions: ["증언", "출처"],
    },
    {
      label: "2장",
      title: "번역에 반론이 붙는다",
      subtitle: "2장 · 번역과 실천 (가정)",
      diagram: diagram(2, "무엇이 바뀌었나", [
        "네 언어로 남은 논증", "첫 번역", "그리스어→아랍어", "다음 두 갈래", "히브리어·라틴어",
      ]),
      takeaway: "**네 언어**로 남은 논증에서 덧붙인 주석을 가려낸다.",
      narration: "출처가 같아도 네 언어로 옮겨 가는 동안 주석과 반론이 생긴다. 중세의 번역과 이슬람 철학의 논쟁에서 달라진 뜻을 읽고 송명 유학에서는 배운 내용이 행동으로 이어졌는지까지 묻는다.",
      mentions: ["네 언어", "반론"],
    },
  ],
};
