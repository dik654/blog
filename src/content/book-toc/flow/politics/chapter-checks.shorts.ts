import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { civicDiagram } from "../civic-diagram.ts";

// 1권 공동 결정 › 힘과 견제 › 헌정과 정부 형태 · 도입 뒤 2.1 권력 견제 → 2.2 정부의 존속
const diagram = civicDiagram("공동 결정", [
  { label: "권력 견제", before: "사전 영장 없음", after: "판단과 집행 보류" },
  { label: "정부의 존속", before: "예산안 P", after: "찬성 140표" },
], {
  path: ["1권 공동 결정", "힘과 견제", "헌정과 정부 형태"],
  origin: { x: 222, y: 99 },
});

export const POLITICS_CHECKS_FLOW_SHORT: ShortExplainerSpec = {
  id: "pol-map-checks",
  tag: "2장 헌정과 정부 형태",
  question: "한 기관이 끝까지 정할까?",
  scenes: [
    {
      label: "출발",
      title: "언론사를 90일 닫으라는 명령",
      subtitle: "(가정) 사전 영장을 요구하는 나라",
      diagram: diagram(0, "행정부의 명령 E", [
        "언론사 폐쇄", "헌법", "사전 영장 필요", "행정부", "영장 없이 명령",
      ]),
      takeaway: "**영장**이 빠진 명령 E를 누가 막을 수 있을까?",
      narration: "행정부가 언론사를 90일 닫으라는 명령 E를 냈다. 헌법에는 사전 영장이 필요하다고 쓰여 있지만 행정부는 영장을 받지 않았다. 그 사실을 누가 확인하고 무엇을 멈춰야 할까?",
      mentions: ["명령 E", "영장"],
    },
    {
      label: "권력 견제",
      title: "법원이 무효라고 판단하면",
      subtitle: "2.1 · 권력 견제 (가정)",
      diagram: diagram(1, "집행이 멈춘다", [
        "명령 E", "법원", "위헌 판단", "집행기관", "집행 보류",
      ]),
      takeaway: "집행기관이 **법원**의 판단을 따라야 명령이 멈춘다.",
      narration: "법원은 명령 E에 위헌 판정을 내린다. 공무원이 법원의 판단에 따라 집행 보류를 결정해야 폐쇄 명령이 실제로 멈춘다.",
      mentions: ["법원", "집행 보류"],
    },
    {
      label: "정부의 존속",
      title: "예산안이 부결되면 정부는?",
      subtitle: "2.2 · 정부의 존속 (가정)",
      diagram: diagram(2, "151표에 못 미침", [
        "예산안 P", "찬성", "140표", "가결 기준", "151표",
      ]),
      takeaway: "찬성 **140표**로는 부결된다. 정부는 계속 남을까?",
      narration: "300석 중 가당의 140표만 찬성하면 예산안 P는 가결에 필요한 151표에 못 미친다. 대통령제에서는 보통 대통령 임기와 별개지만 의원내각제에서는 의회의 신임이 정부 존속을 좌우할 수 있다. 준대통령제라면 대통령과 총리 중 누가 책임지는지도 살핀다.",
      mentions: ["140표", "151표"],
    },
  ],
};
