import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { civicDiagram } from "../civic-diagram.ts";

// 정치 › 2권 대표와 집행 · 도입 뒤 1부 표에서 현장까지
const diagram = civicDiagram("공동 결정", [
  { label: "표에서 현장까지", before: "아홉 선거구", after: "9석 또는 4석" },
  { label: "결정의 결과", before: "차량 1,000대", after: "정밀 점검 200대" },
], {
  path: ["정치", "2권 대표와 집행"],
  origin: { x: 222, y: 99 },
});

export const POLITICS_REPRESENTATION_FLOW_SHORT: ShortExplainerSpec = {
  id: "pol-map-representation",
  tag: "2권 대표와 집행",
  question: "표가 모이면 무엇이 달라질까?",
  scenes: [
    {
      label: "출발",
      title: "900표로 아홉 석을 나눈다",
      subtitle: "(가정) 세 정당의 표는 그대로 둔다",
      diagram: diagram(0, "득표율 44%", [
        "900표", "가당", "396표", "득표율", "44%",
      ]),
      takeaway: "**396표**를 얻은 가당이 차지할 의석은 몇 석일까?",
      narration: "가당 396표, 나당 369표, 다당 135표를 모으면 모두 900표다. 가당의 득표율은 44%다. 같은 표로 의석을 나누는 규칙만 바꿔 본다.",
      mentions: ["396표", "44%"],
    },
    {
      label: "1부",
      title: "매번 1등을 뽑는다면",
      subtitle: "1부 · 표에서 현장까지 (가정)",
      diagram: diagram(1, "과반이 갈린다", [
        "가당의 의석", "지역별 1등", "9석", "전국 비례", "4석",
      ]),
      takeaway: "아홉 곳에서 1등인 가당은 **9석**, 전국 비례로는 4석이다.",
      narration: "가당이 아홉 선거구에서 모두 1등이면 단순다수제에서 9석을 얻는다. 같은 표에 전국 단위 D’Hondt 방식을 적용하면 4석이어서 단독으로 과반을 차지하지 못한다.",
      mentions: ["9석", "4석"],
    },
    {
      label: "정리",
      title: "대표가 내린 결정과 현장",
      subtitle: "정리 · 결정의 결과 (가정)",
      diagram: diagram(2, "집행은 어떨까", [
        "20일 동안", "하루 다섯 대", "1,000대", "하루 한 대", "200대",
      ]),
      takeaway: "**20일** 동안 정밀 점검할 차량은 200대다.",
      narration: "대표가 결정을 내려도 집행에는 사람과 시간이 필요하다. 검사관 10명이 20일 동안 하루 한 대씩 정밀 점검하면 200대다. 하루 다섯 대씩 빠르게 점검할 때와 같은 실적을 낼 수 없다.",
      mentions: ["20일", "200대"],
    },
  ],
};
