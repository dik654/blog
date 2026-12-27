import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { claimDiagram } from "./claim-diagram.ts";

// 2권 주제와 전통 › 생활 속 판단 › 취향과 가치 · 도입 뒤 3.1 공연의 가치 → 3.2 삶의 의미
const diagram = claimDiagram([
  { label: "공연의 가치", before: "호감 60 대 40", after: "리듬 설명 75명" },
  { label: "삶의 의미", before: "한 주 100시간", after: "과학 수업 3시간" },
], {
  path: ["2권 주제와 전통", "생활 속 판단", "취향과 가치"],
  origin: { x: 66, y: 99 },
});

export const PHILOSOPHY_VALUE_FLOW_SHORT: ShortExplainerSpec = {
  id: "ph-value",
  tag: "3장 취향과 가치",
  question: "좋아하면 가치가 있을까?",
  scenes: [
    {
      label: "첫 판단",
      title: "공연에 호감을 보인 사람이 더 많다",
      subtitle: "(가정) 첫 감상의 호불호",
      diagram: diagram(0, "좋은 공연이다", [
        "공연을 처음 듣고 나서", "좋다", "60명", "좋지 않다", "40명",
      ]),
      takeaway: "**60 대 40**이라는 첫 평가는 무엇을 알려 줄까?",
      narration: "공연을 처음 듣고 호감을 보인 사람이 60명, 그렇지 않은 사람이 40명이다. 60 대 40으로 갈린 표에서 연주의 어떤 점이 좋았는지 알 수 있을까?",
      mentions: ["60 대 40"],
    },
    {
      label: "공연의 가치",
      title: "세 번 들으니 박자 차이가 들린다",
      subtitle: "3.1 · 공연의 가치 (가정)",
      diagram: diagram(1, "이유를 듣는다", [
        "서로 다른 두 질문", "호감은 몇 명?", "첫 감상 60명", "리듬을 아는가?", "세 번 뒤 75명",
      ]),
      takeaway: "**75명**은 리듬을 설명한 수다. 호감이 늘었는지는 모른다.",
      narration: "세 번 들은 뒤 75명이 리듬 변화를 짚었다. 박자가 어느 대목에서 늦어졌는지 말하면 다른 사람도 그 이유를 확인하고 반박할 수 있다. 오히려 비판이 더 구체적으로 바뀌기도 한다.",
      mentions: ["75명", "리듬"],
    },
    {
      label: "삶의 의미",
      title: "좋아하는 일에 매주 3시간을 쓴다면",
      subtitle: "3.2 · 삶의 의미 (가정)",
      diagram: diagram(2, "어디에 쓸까", [
        "지역 어린이와 매주 3시간", "처음의 관심", "과학을 가르침", "리듬 설명은?", "아이들과 신뢰",
      ]),
      takeaway: "**과학 수업**을 이어 가며 흥미와 아이들이 얻는 도움을 함께 살핀다.",
      narration: "한 주 100시간 중 스스로 선택한 활동은 15시간이다. 지역 어린이에게 매주 3시간씩 과학 수업을 하다 보면 관심이 커지고 아이들과 신뢰가 쌓이기도 한다. 도움이 되지 않거나 지친다면 시간과 역할을 다시 정한다.",
      mentions: ["3시간", "과학 수업"],
    },
  ],
};
