import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { snakeFlow } from "./adapt-ontology-diagrams.ts";

/** 4권 5부 19장 ‘결정 하나로 끝까지 따라간다’ 흐름. 부 그림의 19장 칸에서 확대한다(origin 222, 25).
 * 본문 대응: late-order-ontology-walkthrough. */
const focus = snakeFlow({ path: ["4권 만들기", "업무 개체 모델", "결정 하나"], origin: { x: 222, y: 25 } }, [
  ["지연 주문", "SO-1042/2"],
  ["결정 하나", "화면까지"],
  ["네 가지 뜻", "20장"],
]);

export const ONTOLOGY_WALKTHROUGH_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-onto-walk",
  tag: "19장 결정",
  question: "결정 하나에 뭐가 들까?",
  scenes: [
    {
      label: "도입",
      title: "아침마다 표 두 장을 손으로 맞춘다",
      subtitle: "결정에서 화면까지",
      diagram: focus(0),
      takeaway: "**지연 주문**을 찾는 일이 아침 40분이다",
      narration: "지연 주문을 찾으려고 구매 담당자는 주문 목록과 발주 목록을 엑셀에서 맞춘다. 회사와 숫자는 모두 지어낸 것이다.",
      mentions: ["지연 주문"],
    },
    {
      label: "19.1",
      title: "질문 다섯에서 개체 여섯과 행위 둘이 나온다",
      subtitle: "결정 하나 글에서 확대",
      diagram: focus(1, { 0: "15일 늦음", 1: "개체 여섯" }),
      takeaway: "**결정 하나**가 모델에 들어갈 것을 정한다",
      narration: "결정 하나를 따라가면 질문 다섯에서 개체 여섯과 관계 여덟이 나온다. 지연 15일을 손으로 계산한 뒤 대체 발주를 지시하는 행위까지 붙인다.",
      mentions: ["결정 하나"],
    },
    {
      label: "다음",
      title: "온톨로지라는 말이 가리키는 것을 가른다",
      subtitle: "다음: 네 가지 뜻",
      diagram: focus(2, { 0: "말부터 가름" }),
      takeaway: "다음 칸 **네 가지 뜻**에 결과를 넘긴다",
      narration: "20장은 네 가지 뜻이다. 방금 만든 것을 사람마다 다른 이름으로 부르는 까닭을 살핀다.",
      mentions: ["네 가지 뜻"],
    },
  ],
};
