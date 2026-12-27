import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { civicDiagram } from "../civic-diagram.ts";

// 2권 대표와 집행 › 표에서 현장까지 › 집행과 국제질서 · 도입 뒤 2.1 현장 점검 → 2.2 국가 간 협력
const diagram = civicDiagram("공동 결정", [
  { label: "현장 점검", before: "검사관 10명", after: "정밀 점검 200대" },
  { label: "국가 간 협력", before: "순찰선 제한", after: "위반 확인과 대응" },
], {
  path: ["2권 대표와 집행", "표에서 현장까지", "집행과 국제질서"],
  origin: { x: 222, y: 99 },
});

export const POLITICS_ENFORCEMENT_FLOW_SHORT: ShortExplainerSpec = {
  id: "pol-map-enforcement",
  tag: "2장 집행과 국제질서",
  question: "결정을 내리면 그대로 될까?",
  scenes: [
    {
      label: "출발",
      title: "차량 1,000대를 점검하라",
      subtitle: "(가정) 검사관 10명에게 주어진 20일",
      diagram: diagram(0, "점검 1,000대", [
        "1,000대", "검사관", "10명", "기한", "20일",
      ]),
      takeaway: "검사관 **10명**이 하루 다섯 대씩 봐야 20일 만에 끝난다.",
      narration: "검사관 10명에게 배달 차량 1,000대를 20일 안에 점검하라는 지시가 왔다. 하루에 다섯 대씩 확인하면 목표를 채우지만 한 대를 자세히 볼 시간이 얼마나 남을까?",
      mentions: ["10명", "20일"],
    },
    {
      label: "현장 점검",
      title: "한 대를 하루 내내 살핀다면",
      subtitle: "2.1 · 현장 점검 (가정)",
      diagram: diagram(1, "건수와 깊이", [
        "검사관 열 명", "빠른 점검", "1,000대", "정밀 점검", "200대",
      ]),
      takeaway: "**정밀 점검**만 하면 200대다. 건수만 세면 무엇을 놓칠까?",
      narration: "검사관 한 명이 하루 한 대만 정밀 점검할 수 있다면 스무 날 동안 열 명이 볼 수 있는 차량은 200대다. 완료 건수에만 보상하면 드문 결함을 찾는 정밀 점검이 줄어들 수 있다.",
      mentions: ["정밀 점검", "200대"],
    },
    {
      label: "국가 간 협력",
      title: "두 나라 위에 집행자가 없다면",
      subtitle: "2.2 · 국가 간 협력 (가정)",
      diagram: diagram(2, "순찰선 수 확인", [
        "해마다 각자", "둘 다 제한", "3", "둘 다 늘림", "1",
      ]),
      takeaway: "**순찰선**을 늘릴 때 당장의 이익과 장래의 손실을 견준다.",
      narration: "두 나라가 매년 순찰선을 제한하면 각자 3을 얻는다. 혼자 늘리면 올해 5를 얻지만 발각 뒤 양쪽이 계속 늘리면 해마다 1씩만 얻는다. 위반을 알아채고 대응할 수 있을 때 앞으로의 협력 가치가 선택을 바꾼다.",
      mentions: ["순찰선", "위반"],
    },
  ],
};
