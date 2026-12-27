import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { civicDiagram } from "../civic-diagram.ts";

// 정치 · 도입 뒤 1권 공동 결정 → 2권 대표와 집행
const diagram = civicDiagram("공동 결정", [
  { label: "1권 공동 결정", before: "강제할 권한", after: "그 힘의 한계" },
  { label: "2권 대표와 집행", before: "대표와 현장", after: "집행의 차이" },
]);

export const POLITICS_BOOK_FLOW_SHORT: ShortExplainerSpec = {
  id: "pol-map-book",
  tag: "정치 책 전체",
  question: "다 같이 정하면 끝일까?",
  scenes: [
    {
      label: "출발",
      title: "차는 어느 쪽으로 달릴까?",
      subtitle: "(가정) 각자 고를 일과 함께 정할 일",
      diagram: diagram(0, "함께 정할 일", [
        "선택의 범위", "점심 메뉴", "각자 고른다", "차가 다닐 방향", "함께 정한다",
      ]),
      takeaway: "점심은 각자 골라도 **차가 다닐 방향**은 함께 정해야 한다.",
      narration: "점심 메뉴는 옆 사람과 다르게 골라도 된다. 하지만 차가 다닐 방향은 함께 정해야 한다. 한쪽을 골라 함께 지키자는 결정은 반대했던 사람에게도 미친다.",
      mentions: ["차가 다닐 방향"],
    },
    {
      label: "1권",
      title: "결정을 따르게 할 힘을 맡긴다",
      subtitle: "1권 · 공동 결정 (가정)",
      diagram: diagram(1, "누가 정할까", [
        "언론사 폐쇄", "규정", "사전 영장 필요", "명령 E", "영장 없음",
      ]),
      takeaway: "누가 영장 없는 **명령 E**를 막을까?",
      narration: "어떤 결정을 따르게 하려면 힘이 필요하다. 그 힘이 커지면 집행하는 쪽을 누가 막을지도 문제다. 사전 영장이 필요한 나라에서 행정부가 영장 없이 언론사를 닫으라는 명령 E를 내렸다고 해 보자.",
      mentions: ["명령 E"],
    },
    {
      label: "2권",
      title: "명령만으로 점검이 끝날까?",
      subtitle: "2권 · 대표와 집행 (가정)",
      diagram: diagram(2, "무엇이 바뀌었나", [
        "점검 방법", "빠른 점검", "1,000대", "정밀 점검", "200대",
      ]),
      takeaway: "차량 **1,000대**를 얼마나 꼼꼼히 점검할까?",
      narration: "대표를 뽑아 결정을 내려도 현장에선 다시 선택한다. 검사관 10명이 20일 동안 하루 다섯 대씩 빠르게 보면 1,000대다. 한 대씩 정밀 점검하면 200대에 그친다.",
      mentions: ["1,000대", "점검"],
    },
  ],
};
