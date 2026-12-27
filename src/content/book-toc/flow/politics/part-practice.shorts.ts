import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { civicDiagram } from "../civic-diagram.ts";

// 정치 › 2권 대표와 집행 › 표에서 현장까지 · 도입 뒤 1장 선거와 대표 → 2장 집행과 국제질서
const diagram = civicDiagram("공동 결정", [
  { label: "선거와 대표", before: "900표와 9석", after: "과반 여부" },
  { label: "집행과 국제질서", before: "차량 점검 지시", after: "점검 깊이의 차이" },
], {
  path: ["정치", "2권 대표와 집행", "표에서 현장까지"],
  origin: { x: 222, y: 25 },
});

export const POLITICS_PRACTICE_FLOW_SHORT: ShortExplainerSpec = {
  id: "pol-map-practice",
  tag: "1부 표에서 현장까지",
  question: "결정은 어디에서 달라질까?",
  scenes: [
    {
      label: "출발",
      title: "아홉 의석을 나눌 때",
      subtitle: "(가정) 가당이 얻은 표는 44%",
      diagram: diagram(0, "누가 과반일까", [
        "과반의 기준", "가당 득표율", "44%", "과반 의석", "5석부터",
      ]),
      takeaway: "**44%**를 받은 가당이 혼자 과반을 차지할 수 있을까?",
      narration: "아홉 의석이 걸린 선거에서 가당의 득표율은 44%다. 과반인 다섯 석 이상을 가당이 차지할지는 각 선거구의 표를 어떻게 의석으로 바꾸는지에 달렸다.",
      mentions: ["44%"],
    },
    {
      label: "1장",
      title: "같은 표에서 과반이 갈린다",
      subtitle: "1장 · 선거와 대표 (가정)",
      diagram: diagram(1, "규칙을 정한다", [
        "가당의 의석", "지역별 1등", "9석", "전국 비례", "4석",
      ]),
      takeaway: "아홉 곳에서 1등이면 **9석**, 전국 비례로는 4석이다.",
      narration: "한 곳에서 한 명씩 뽑아 가당이 전부 이기면 가당이 받는 의석은 9석이다. 전국 단위 D’Hondt 방식으로 같은 표를 나누면 4석이다. 누구를 대표로 뽑느냐에 이어 그 대표들이 어떤 순서로 표결하는지도 따진다.",
      mentions: ["9석", "4석"],
    },
    {
      label: "2장",
      title: "검사관의 선택도 남는다",
      subtitle: "2장 · 집행과 국제질서 (가정)",
      diagram: diagram(2, "현장에서 고른다", [
        "하루 점검 건수", "빠르게", "다섯 대", "정밀하게", "한 대",
      ]),
      takeaway: "**건수**만 세면 정밀 점검이 줄어들 수 있다.",
      narration: "결정한 내용을 집행할 때도 선택이 남는다. 차량 한 대를 정밀하게 볼 시간에 다섯 대를 빠르게 볼 수 있다면 건수만으로 검사관을 평가할 때 어떤 일이 생길까?",
      mentions: ["건수", "정밀"],
    },
  ],
};
