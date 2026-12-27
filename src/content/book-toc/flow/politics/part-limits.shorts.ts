import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { civicDiagram } from "../civic-diagram.ts";

// 정치 › 1권 공동 결정 › 힘과 견제 · 도입 뒤 1장 국가와 정당성 → 2장 헌정과 정부 형태
const diagram = civicDiagram("공동 결정", [
  { label: "국가와 정당성", before: "국가에 맡긴 힘", after: "순응률 95%" },
  { label: "헌정과 정부 형태", before: "영장 없는 명령", after: "법원과 집행기관" },
], {
  path: ["정치", "1권 공동 결정", "힘과 견제"],
  origin: { x: 222, y: 25 },
});

export const POLITICS_LIMITS_FLOW_SHORT: ShortExplainerSpec = {
  id: "pol-map-limits",
  tag: "1부 힘과 견제",
  question: "맡긴 힘을 어떻게 묶을까?",
  scenes: [
    {
      label: "출발",
      title: "공동의 비용은 누가 거둘까?",
      subtitle: "(가정) 개인이 낼 비용과 받을 몫",
      diagram: diagram(0, "비용을 나눈다", [
        "이익 100", "기여 비용", "10", "100명 중 내 몫", "1",
      ]),
      takeaway: "**기여 비용**보다 내 몫이 작아도 혼자 나설까?",
      narration: "한 사람이 10을 내면 모두 100을 얻지만 100명이 그 이익을 나눠 가지면 내 몫은 1이다. 기여 비용이 더 커서 혼자 나서기 어렵다. 이럴 때 비용을 걷을 힘을 국가에 맡기면 어떻게 될까?",
      mentions: ["기여 비용", "100명"],
    },
    {
      label: "1장",
      title: "모두에게 강제할 수 있을까?",
      subtitle: "1장 · 국가와 정당성 (가정)",
      diagram: diagram(1, "얼마나 따를까", [
        "1명당 비용 1", "가용 자원", "50만", "강제할 인원", "최대 50만 명",
      ]),
      takeaway: "자원이 50만이면 **순응률 95%**가 필요하다.",
      narration: "인구 1천만 명 가운데 한 사람을 강제로 따르게 하는 비용은 1이다. 가용 자원이 50만이면 적어도 95%는 스스로 따라야 한다. 순응률 95%만 보고 그 통치가 옳다고 말할 수는 없다.",
      mentions: ["순응률 95%", "50만"],
    },
    {
      label: "2장",
      title: "권한이 있어도 못 하는 일",
      subtitle: "2장 · 헌정과 정부 형태 (가정)",
      diagram: diagram(2, "사전 영장 확인", [
        "명령 E", "법원", "위헌 판단", "집행기관", "집행 보류",
      ]),
      takeaway: "**사전 영장** 없이 내린 명령은 누가 막을까?",
      narration: "가상 국가에서 언론사를 닫으려면 사전 영장이 있어야 한다. 행정부의 명령이 이 규정에 어긋난다고 법원이 판단한 뒤, 집행기관도 그 판단을 따라야 실제로 제약이 된다.",
      mentions: ["사전 영장", "법원"],
    },
  ],
};
