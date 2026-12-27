import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { claimDiagram } from "./claim-diagram.ts";

// 2권 주제와 전통 › 행동과 결과 › 집착과 행동 · 도입 뒤 5.1 모욕과 반응 → 5.2 행위와 결실
const diagram = claimDiagram([
  { label: "모욕과 반응", before: "모욕 뒤 10초", after: "한 호흡의 틈" },
  { label: "행위와 결실", before: "수확 조건 100", after: "혼자 못 정할 40" },
], {
  path: ["2권 주제와 전통", "행동과 결과", "집착과 행동"],
  origin: { x: 222, y: 99 },
});

export const PHILOSOPHY_ATTACHMENT_FLOW_SHORT: ShortExplainerSpec = {
  id: "ph-attachment",
  tag: "5장 집착과 행동",
  question: "결과에 매이지 않으려면?",
  scenes: [
    {
      label: "첫 판단",
      title: "모욕을 들으니 되갚고 싶다",
      subtitle: "(가정) 화가 치미는 10초",
      diagram: diagram(0, "되갚아야 한다", [
        "모욕을 들은 10초 중 일부", "2~4초", "불쾌한 느낌", "6~8초", "반격 충동",
      ]),
      takeaway: "**10초** 동안 화가 치밀다 곧장 받아치기까지 틈이 있을까?",
      narration: "모욕을 듣고 화가 치미는 10초를 천천히 되짚어 본다. 불쾌한 느낌은 언제 ‘나를 무시했다’는 판단과 되갚아야 한다는 충동으로 이어졌을까?",
      mentions: ["10초", "되갚아야"],
    },
    {
      label: "모욕과 반응",
      title: "한 호흡 동안 불쾌한 느낌을 살핀다",
      subtitle: "5.1 · 모욕과 반응 (가정)",
      diagram: diagram(1, "말을 고른다", [
        "불쾌한 느낌 뒤의 갈림길", "바로 반격", "감정이 더 커질까", "한 호흡 관찰", "다른 말의 여지",
      ]),
      takeaway: "**한 호흡** 뒤에도 화는 남겠지만 다른 말을 고를 틈이 생긴다.",
      narration: "초기 불교의 관점에서 불쾌한 느낌과 반격하려는 충동을 구분해 본다. 한 호흡 동안 느낌이 어떻게 달라지는지 살피면 다음 말을 달리 고를 여지가 생긴다. 한 번으로 습관이 사라지지는 않는다.",
      mentions: ["한 호흡"],
    },
    {
      label: "행위와 결실",
      title: "농부는 날씨까지 고를 수 없다",
      subtitle: "5.2 · 행위와 결실 (가정)",
      diagram: diagram(2, "내가 맡은 일", [
        "수확에 영향을 주는 조건 100", "농부가 바꿀 몫", "밭 35·파종 등 25", "혼자 못 정할 몫", "날씨 등 40",
      ]),
      takeaway: "**수확**에 매이지 않아도 밭을 갈고 날씨에 대비할 일은 남는다.",
      narration: "『바가바드 기타』를 읽으며 수확에 영향을 주는 조건을 100으로 놓아 보자. 밭 준비와 파종처럼 농부가 크게 바꿀 수 있는 몫이 60이라면 나머지 40은 혼자 정할 수 없다. 결과에 집착하지 않아도 할 일과 책임은 남는다.",
      mentions: ["수확", "40"],
    },
  ],
};
