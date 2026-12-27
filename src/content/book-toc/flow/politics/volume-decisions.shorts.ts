import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { civicDiagram } from "../civic-diagram.ts";

// 정치 › 1권 공동 결정 · 도입 뒤 1부 힘과 견제
const diagram = civicDiagram("공동 결정", [
  { label: "힘과 견제", before: "비용을 걷는 힘", after: "권한과 견제" },
  { label: "남은 질문", before: "명령의 근거", after: "집행을 막을 수단" },
], {
  path: ["정치", "1권 공동 결정"],
  origin: { x: 222, y: 25 },
});

export const POLITICS_DECISIONS_FLOW_SHORT: ShortExplainerSpec = {
  id: "pol-map-decisions",
  tag: "1권 공동 결정",
  question: "누가 결정을 강제할까?",
  scenes: [
    {
      label: "출발",
      title: "내가 낸 비용, 함께 얻는 이익",
      subtitle: "(가정) 한 사람의 기여가 만든 이익 100",
      diagram: diagram(0, "각자 낼까", [
        "100명일 때", "내가 낼 돈", "비용 10", "내게 올 몫", "이익 1",
      ]),
      takeaway: "**100명**이 이익 100을 고르게 나눠 갖는다. 비용 10은 누가 낼까?",
      narration: "한 사람이 10을 들여 만든 이익 100을 100명이 나눠 가진다면 그 사람 몫은 1이다. 모두에게 필요한 일을 각자에게만 맡겨 두기 어려운 이유다.",
      mentions: ["100명", "비용 10"],
    },
    {
      label: "1부",
      title: "공동 부담을 강제한다면",
      subtitle: "1부 · 힘과 견제 (가정)",
      diagram: diagram(1, "힘을 맡긴다", [
        "비용 분담", "거둘 권한", "누가 맡을까", "권력 견제", "누가 막을까",
      ]),
      takeaway: "비용을 걷을 **권한**은 누가 견제할까?",
      narration: "조건이 맞으면 자발적으로 협력할 수도 있다. 비용을 거둘 권한을 한곳에 맡기는 길을 고른다면 그 힘을 개인의 이익에 쓰지 못하게 누가 견제할지 묻게 된다.",
      mentions: ["권한", "견제"],
    },
    {
      label: "정리",
      title: "영장 없는 명령을 받았다",
      subtitle: "정리 · 남은 질문 (가정)",
      diagram: diagram(2, "누가 막을까", [
        "언론사 폐쇄", "헌법", "사전 영장 필요", "행정부", "영장 없이 명령",
      ]),
      takeaway: "**사전 영장**이 없을 때 누가 집행을 막을까?",
      narration: "사전 영장이 있어야 언론사를 닫을 수 있다고 정한 가상의 나라를 보자. 행정부가 이를 어겼을 때 법원의 판단을 공무원이 따를지, 어떤 기관이 책임을 물을지까지 짚어야 한다.",
      mentions: ["사전 영장"],
    },
  ],
};
