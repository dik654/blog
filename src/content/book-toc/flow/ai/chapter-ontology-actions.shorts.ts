import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { snakeFlow } from "./adapt-ontology-diagrams.ts";

/** 4권 5부 23장 ‘읽기에서 행위로’ 흐름. 부 그림의 23장 칸에서 확대한다(origin 222, 173).
 * 본문 대응: ontology-actions-writeback-permissions. */
const focus = snakeFlow({ path: ["4권 만들기", "업무 개체 모델", "쓰는 행위"], origin: { x: 222, y: 173 } }, [
  ["지연 주문", "대체 발주 필요"],
  ["쓰는 행위", "원 시스템 반영"],
  ["도구로 주기", "24장"],
]);

export const ONTOLOGY_ACTIONS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-onto-act",
  tag: "23장 행위",
  question: "지시는 어디에 남을까?",
  scenes: [
    {
      label: "도입",
      title: "읽기만 하면 누가 지시했는지 모른다",
      subtitle: "지시, 반영, 권한",
      diagram: focus(0),
      takeaway: "**지연 주문**에 지시를 내리고 기록을 남긴다",
      narration: "지연 주문의 대체 발주를 지난주에 누가 지시했는지 묻는다고 하자. 읽기만 하는 모델에는 답이 없다.",
      mentions: ["지연 주문"],
    },
    {
      label: "23.1",
      title: "원 시스템을 먼저 부르고 객체를 나중에 바꾼다",
      subtitle: "쓰는 행위 글에서 확대",
      diagram: focus(1, { 0: "지시가 나감", 1: "승인 뒤 실행" }),
      takeaway: "**쓰는 행위** 하나에 입력과 기준, 기록이 담긴다",
      narration: "쓰는 행위는 업무 동작 하나를 한 번의 제출로 묶는다. 호출 순서와 실패 뒤의 대사, 읽기와 쓰기의 권한을 따로 정한다.",
      mentions: ["쓰는 행위"],
    },
    {
      label: "다음",
      title: "같은 행위를 에이전트에게도 연다",
      subtitle: "다음: 도구로 주기",
      diagram: focus(2, { 0: "지시 경로 있음" }),
      takeaway: "다음 칸 **도구로 주기**에 결과를 넘긴다",
      narration: "24장은 도구로 주기다. 사람이 누르던 화면의 객체와 행위를 에이전트에게 연다.",
      mentions: ["도구로 주기"],
    },
  ],
};
