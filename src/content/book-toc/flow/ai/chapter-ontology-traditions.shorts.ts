import type { ShortExplainerSpec, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { snakeFlow } from "./adapt-ontology-diagrams.ts";
import { withBranches } from "./chapter-branches.ts";

/** 4권 5부 20장 ‘온톨로지라는 말의 네 가지 뜻’ 흐름. 부 그림의 20장 칸에서 확대한다(origin 222, 99).
 * 본문 대응: ontology-four-traditions. */
const focus = snakeFlow({ path: ["4권 만들기", "업무 개체 모델", "네 가지 뜻"], origin: { x: 222, y: 99 } }, [
  ["지연 주문", "SO-1042/2"],
  ["네 가지 뜻", "같은 라인 적기"],
  ["거꾸로 설계", "21장"],
]);

export const ONTOLOGY_TRADITIONS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-onto-words",
  tag: "20장 네 뜻",
  question: "온톨로지란 무엇일까?",
  scenes: ([
    {
      label: "도입",
      title: "한 회의의 네 사람이 다른 것을 말한다",
      subtitle: "같은 라인, 네 표기",
      diagram: focus(0),
      takeaway: "**지연 주문** 하나를 네 방식으로 적어 본다",
      narration: "지연 주문을 온톨로지로 풀자는 말이 나왔다고 하자. 네 사람이 떠올린 물건은 서로 다르다.",
      mentions: ["지연 주문"],
    },
    {
      label: "20.1",
      title: "수량 40을 어디에 적느냐부터 갈린다",
      subtitle: "네 가지 뜻 글에서 확대",
      diagram: focus(1, { 0: "네 번 적음", 1: "그래프와 객체" }),
      takeaway: "**네 가지 뜻**은 쓰기와 검사에서 차이가 난다",
      narration: "네 가지 뜻은 트리플, 속성 그래프, 업무 객체, 지표 정의다. 약속 납기를 한 번 고쳐 보면 네 방식의 차이가 드러난다.",
      mentions: ["네 가지 뜻"],
    },
    {
      label: "다음",
      title: "뜻을 정했으면 결정에서 설계한다",
      subtitle: "다음: 거꾸로 설계",
      diagram: focus(2, { 0: "뜻을 정함" }),
      takeaway: "다음 칸 **거꾸로 설계**에 결과를 넘긴다",
      narration: "21장은 거꾸로 설계다. 무엇을 만들지 정한 뒤에 개체와 키를 고른다.",
      mentions: ["거꾸로 설계"],
    },
  ] satisfies ShortScene[]).map(withBranches("ontology-traditions")),
};
