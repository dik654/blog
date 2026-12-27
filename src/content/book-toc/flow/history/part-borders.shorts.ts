import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 2부 바다와 국경 · citizens → participation
const draw = recordPath([
  ["정복과 시민권", "권리와 의무"],
  ["동원과 참여", "참여의 조건"],
], { path: ["역사", "세계사", "바다와 국경"], origin: { x: 222, y: 99 } });

export const HISTORY_PART_BORDERS_SHORT: ShortExplainerSpec = {
  id: "hist-p-borders",
  tag: "2부 바다와 국경",
  question: "나라가 사람에게 지운 의무와 나눠 준 권리는 같았을까?",
  scenes: [
    {
      label: "출발",
      title: "세금을 내는 사람이 정치에도 참여했을까",
      subtitle: "2부 바다와 국경",
      diagram: draw(0, "주민 명부", ["국가의 요구", "세금과 노동"], ["주민의 권리", "투표 자격"], "compare"),
      takeaway: "**세금과 노동**을 맡은 사람의 투표 자격을 확인한다",
      narration: "주민 명부에서 세금과 노동을 부담한 사람을 찾고 그 사람에게 투표 자격도 있었는지 묻는다. 한 나라 안에서도 권리와 의무가 겹치는 범위는 달랐다.",
      mentions: ["세금과 노동", "투표 자격"],
    },
    {
      label: "정복과 시민권",
      title: "권리 선언에 다 담기지 않은 사람들",
      subtitle: "3장 · 정복과 시민권 (가정)",
      diagram: draw(1, "투표권 없음", ["주민 100명", "투표 30명"], ["의무만 진 이", "40명"]),
      takeaway: "**주민 100명** 중 40명은 세금과 노동을 맡아도 표가 없다",
      narration: "(가정) 주민 100명 중 30명만 투표하고 40명은 세금과 노동을 부담해도 투표권이 없다. 대양 교역에서 은을 캔 사람과 이익을 얻은 사람이 누구였는지 살필 때도 같은 질문을 던진다.",
      mentions: ["주민 100명", "30명", "40명"],
    },
    {
      label: "동원과 참여",
      title: "전시에는 누구의 일이 명부에서 빠질까",
      subtitle: "4장 · 동원과 참여 (가정)",
      diagram: draw(2, "역할의 중첩", ["전시 100가구", "군수 생산"], ["같은 가구", "돌봄과 배급"], "compare"),
      takeaway: "**같은 가구**가 군수 생산과 돌봄을 함께 맡기도 한다",
      narration: "(가정) 전시 100가구를 맡은 일로 나눠도 같은 가구가 군수 생산과 돌봄을 함께 맡을 수 있다. 전후에는 국가의 독립과 선택권을, 웹에서는 발행한 글과 실제로 보인 글을 나눠 본다.",
      mentions: ["전시 100가구", "군수 생산", "같은 가구"],
    },
  ],
};
