// 본문 대응: #legality — 행위 당시의 법과 사후에 만든 금지를 시간 순서로 견준다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const law = { id: "law", label: "행위 때 법", role: "미리 정한다", tone: "store", x: C[0], y: R[0] } as const;
const act = { id: "act", label: "H의 행동", role: "법 다음", tone: "accent", x: C[0], y: R[1] } as const;
const late = { id: "late", label: "사후 금지", role: "소급 처벌 X", tone: "warn", x: C[1], y: R[1] } as const;
const sources = { id: "src", label: "두 조문", role: "형법 1조·7조", x: C[0], y: R[2] } as const;
const scope = { id: "scope", label: "해석 범위", role: "법체계마다", x: C[1], y: R[2] } as const;
const down = { from: "law", to: "act" } as const;

export const LEGALITY_SHORT: ShortExplainerSpec = {
  id: "pl-cp-legal",
  tag: "죄형법정주의",
  question: "뒤에 만든 법으로 벌할까?",
  scenes: [
    {
      label: "순서",
      title: "법이 먼저, 행동이 다음",
      subtitle: "(가정) H의 행동 시점",
      diagram: { nodes: [law, act], edges: [down], pulses: [{ ...down, kind: "request" }], highlight: ["law"] },
      takeaway: "**행위 때 법**이 H의 행동보다 먼저 있어야 한다.",
      narration: "억제를 따져도 금지와 결과를 미리 알 수 있어야 선택이 바뀐다. 행위 때 법이 있고 그다음에 H의 행동이 온다.",
      mentions: ["행위 때 법", "H의 행동"],
    },
    {
      label: "소급",
      title: "행동 뒤의 금지",
      subtitle: "임의로 벌해서는 안 된다",
      diagram: { nodes: [law, act, late], edges: [down], highlight: ["late"] },
      takeaway: "**사후 금지**를 거꾸로 적용해 벌할 수 없다.",
      narration: "국가는 행동 뒤에 사후 금지를 만들거나 예측하기 어려운 해석으로 처벌 범위를 넓혀 사람을 임의로 벌해서는 안 된다.",
      mentions: ["사후 금지"],
    },
    {
      label: "조문",
      title: "두 문서가 정한 기준",
      subtitle: "서로 다른 법체계의 자료",
      diagram: { nodes: [law, act, late, sources], edges: [down], highlight: ["src"] },
      takeaway: "**두 조문** 모두 행위 당시의 법을 기준으로 삼는다.",
      narration: "두 조문은 대한민국 형법 제1조와 유럽인권협약 제7조다. 앞은 대한민국법, 뒤는 비교 법제의 기준이며 서로의 해석 근거로 바꾸지 않는다.",
      mentions: ["두 조문"],
    },
    {
      label: "경계",
      title: "해석은 어디까지일까?",
      subtitle: "법체계마다 다른 부분",
      diagram: { nodes: [law, act, late, sources, scope], edges: [down], highlight: ["scope"] },
      takeaway: "**해석 범위**는 법체계마다 다르다.",
      narration: "성문법과 판례의 관계, 허용되는 해석 범위는 법체계마다 다르다. 모든 범죄가 한 문장으로 적혀야 한다고 단순화할 수 없다.",
      mentions: ["해석 범위", "법체계마다"],
    },
  ],
};
