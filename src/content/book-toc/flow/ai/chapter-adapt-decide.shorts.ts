import type { ShortExplainerSpec, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { snakeFlow } from "./adapt-ontology-diagrams.ts";
import { withBranches } from "./chapter-branches.ts";

/** 4권 4부 14장 ‘무엇을 어떻게 맞출지 정한다’ 흐름. 부 그림의 14장 칸에서 확대한다(origin 222, 25).
 * 본문 대응: model-adaptation-project-map → base-model-selection → tokenizer-adaptation-practice. */
const focus = snakeFlow({ path: ["4권 만들기", "도메인 맞춤", "방법 정하기"], origin: { x: 222, y: 25 } }, [
  ["공개 모델", "그대로는 틀림"],
  ["프로젝트 지도", "결핍 나누기"],
  ["모델 고르기", "값싼 확인부터"],
  ["토큰 세기", "어휘 확인"],
  ["자료 거르기", "15장"],
]);

// 모델을 고르는 사례와 토큰을 세는 사례는 입력이 서로 다르다.
function example(active: 2 | 3, label: string, input: string, result: string) {
  const diagram = focus(active, { 0: input, [active]: result });
  const edge = { from: "s0", to: "s" + active };
  return {
    ...diagram,
    nodes: diagram.nodes.map((node, i) => i === 0 ? { ...node, label } : node),
    edges: [edge],
    pulses: [{ ...edge, kind: "request" as const }],
    highlight: [edge.from, edge.to],
  };
}

export const ADAPT_DECIDE_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-decide",
  tag: "14장 정하기",
  question: "무엇부터 정해야 할까?",
  scenes: ([
    {
      label: "도입",
      title: "맞추기 전에 정할 것이 셋 있다",
      subtitle: "방법, 모델, 토크나이저",
      diagram: focus(0),
      takeaway: "틀리는 **공개 모델**을 두고 세 가지를 정한다",
      narration: "공개 모델이 내 일에서 틀린다고 해 보자. 학습을 돌리기 전에 고칠 방법과 쓸 모델, 토크나이저를 차례로 정해야 한다.",
      mentions: ["공개 모델"],
    },
    {
      label: "14.1",
      title: "틀린 46건을 이유별로 나눠 수단을 고른다",
      subtitle: "14.1 · 오답 46건의 원인",
      diagram: focus(1, { 0: "46건 틀림", 1: "46건 나누기" }),
      takeaway: "**프로젝트 지도**는 결핍마다 다른 수단을 고른다",
      narration: "프로젝트 지도는 도서관 규정 도우미가 100문항 가운데 46건을 틀렸다고 가정한다. 지식과 형식과 능력으로 나누면 고칠 수단이 갈린다.",
      mentions: ["프로젝트 지도"],
    },
    {
      label: "14.2",
      title: "라이선스부터 읽고 후보를 여섯에서 둘로 줄인다",
      subtitle: "14.2 · 후보 6개에서 2개로",
      diagram: example(2, "공개 모델", "후보 6개", "남은 후보 2개"),
      takeaway: "**모델 고르기**에서는 라이선스부터 확인한다",
      narration: "모델 고르기에서는 라이선스, 메모리, 한국어 토큰, 템플릿 순서로 거른다. 가상 후보 여섯 가운데 남은 둘만 내 평가셋으로 견준다.",
      mentions: ["모델 고르기"],
    },
    {
      label: "14.3",
      title: "600자 문서가 512토큰 칸에 드는지 세어 본다",
      subtitle: "14.3 · 600자 문서와 512토큰 한도",
      diagram: example(3, "600자 문서", "후보별 어휘", "512토큰 한도"),
      takeaway: "**토큰 세기**로 어휘가 내 글에 맞는지 본다",
      narration: "토큰 세기는 내 분야의 용어와 문서를 후보 토크나이저마다 넣어 보는 일이다. 한국어 세 문장에서 잰 글자당 토큰 수로 600자 문서가 512토큰 안에 들어갈지 가늠해 본다.",
      mentions: ["토큰 세기"],
    },
    {
      label: "다음",
      title: "정한 것을 들고 자료를 모으러 간다",
      subtitle: "다음: 자료 거르기",
      diagram: focus(4, { 0: "쓸 토크나이저" }),
      takeaway: "다음 칸 **자료 거르기**에 결과를 넘긴다",
      narration: "15장에서는 자료 거르기로 넘어간다. 정한 수단과 모델, 토크나이저가 파일 한 줄의 모양을 정한다.",
      mentions: ["자료 거르기"],
    },
  ] satisfies ShortScene[]).map(withBranches("adapt-decide")),
};
