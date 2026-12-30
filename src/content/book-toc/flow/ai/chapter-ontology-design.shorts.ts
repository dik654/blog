import type { ShortExplainerSpec, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { snakeFlow } from "./adapt-ontology-diagrams.ts";
import { withBranches } from "./chapter-branches.ts";

/** 4권 5부 21장 ‘결정에서 거꾸로 설계한다’ 흐름. 부 그림의 21장 칸에서 확대한다(origin 66, 99).
 * 본문 대응: ontology-design-from-decisions → ontology-identifiers-time-history. */
const focus = snakeFlow({ path: ["4권 만들기", "업무 개체 모델", "거꾸로 설계"], origin: { x: 66, y: 99 } }, [
  ["지연 주문", "SO-1042/2"],
  ["거꾸로 설계", "질문에서 개체"],
  ["키와 시간", "식별자와 이력"],
  ["표를 객체로", "22장"],
]);

export const ONTOLOGY_DESIGN_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-onto-design",
  tag: "21장 설계",
  question: "개체는 어떻게 뽑을까?",
  scenes: ([
    {
      label: "도입",
      title: "명사를 다 적으면 너무 많아진다",
      subtitle: "개체 고르기와 키",
      diagram: focus(0),
      takeaway: "**지연 주문**의 결정에서 거꾸로 간다",
      narration: "지연 주문의 요구 메모에서 명사를 모두 적으면 열네 개가 나온다. 무엇을 남길지는 결정이 정한다.",
      mentions: ["지연 주문"],
    },
    {
      label: "21.1",
      title: "질문의 답에 행으로 나오는 것이 개체가 된다",
      subtitle: "거꾸로 설계 글에서 확대",
      diagram: focus(1, { 0: "질문으로 쪼갬", 1: "열넷 거르기" }),
      takeaway: "**거꾸로 설계**는 결정 문장에서 시작한다",
      narration: "거꾸로 설계에서는 결정 문장을 질문 다섯으로 쪼갠다. 식별자와 수명, 행위, 답의 행을 물어 개체가 아닌 말을 덜어 낸다.",
      mentions: ["거꾸로 설계"],
    },
    {
      label: "21.2",
      title: "키가 흔들리면 영업의 편집이 다른 줄에 붙는다",
      subtitle: "키와 시간 글에서 확대",
      diagram: focus(2, { 0: "키가 고정됨", 2: "정본 키" }),
      takeaway: "**키와 시간**을 정해야 편집이 제자리에 남는다",
      narration: "키와 시간에서는 재적재 뒤 약속일이 옆 라인에 붙는 사고를 본다. 정본 키와 대응표를 두고 시간 두 축으로 이력을 남긴다.",
      mentions: ["키와 시간"],
    },
    {
      label: "다음",
      title: "설계한 모델에 실제 표를 채운다",
      subtitle: "다음: 표를 객체로",
      diagram: focus(3, { 0: "모델이 정해짐" }),
      takeaway: "다음 칸 **표를 객체로**에 결과를 넘긴다",
      narration: "22장은 표를 객체로 올린다. 정한 키에 맞춰 원천의 행을 옮긴다.",
      mentions: ["표를 객체로"],
    },
  ] satisfies ShortScene[]).map(withBranches("ontology-design")),
};
