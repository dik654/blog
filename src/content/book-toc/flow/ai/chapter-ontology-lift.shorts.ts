import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { snakeFlow } from "./adapt-ontology-diagrams.ts";

/** 4권 5부 22장 ‘표에서 객체로 올린다’ 흐름. 부 그림의 22장 칸에서 확대한다(origin 66, 173).
 * 본문 대응: source-tables-to-objects-entity-resolution. */
const focus = snakeFlow({ path: ["4권 만들기", "업무 개체 모델", "표를 객체로"], origin: { x: 66, y: 173 } }, [
  ["지연 주문", "품번이 제각각"],
  ["표를 객체로", "키 맞추기"],
  ["쓰는 행위", "23장"],
]);

export const ONTOLOGY_LIFT_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-onto-lift",
  tag: "22장 객체",
  question: "표는 어떻게 합칠까?",
  scenes: [
    {
      label: "도입",
      title: "품번이 표마다 달리 적혀 있다",
      subtitle: "표 세 장 맞추기",
      diagram: focus(0),
      takeaway: "**지연 주문**의 부품이 표마다 다르게 적혔다",
      narration: "지연 주문을 판정하려면 표 세 장을 이어야 한다. 그런데 같은 부품의 품번이 세 가지로 적혀 있다.",
      mentions: ["지연 주문"],
    },
    {
      label: "22.1",
      title: "규칙으로 먼저 맞추고 애매한 쌍은 확률로 가른다",
      subtitle: "표를 객체로 글에서 확대",
      diagram: focus(1, { 0: "객체가 됨", 1: "관문 검사" }),
      takeaway: "**표를 객체로** 올리기 직전에 검사를 둔다",
      narration: "표를 객체로 올리는 길은 정규화, 차단, 점수, 군집 순서다. 마지막 품질 관문에 걸린 행은 객체가 되지 않고 예외 목록에 남는다.",
      mentions: ["표를 객체로"],
    },
    {
      label: "다음",
      title: "읽기만 하던 객체에 행위를 붙인다",
      subtitle: "다음: 쓰는 행위",
      diagram: focus(2, { 0: "객체가 됨" }),
      takeaway: "다음 칸 **쓰는 행위**에 결과를 넘긴다",
      narration: "23장은 쓰는 행위다. 객체에서 낸 지시를 원 시스템까지 보낸다.",
      mentions: ["쓰는 행위"],
    },
  ],
};
