import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(같은 마스크, 다른 요구) → routing-gate(동작 → 마스크 규칙 → 모델 → 검사).
 * 사례: 같은 마스크를 쓰는 "벨트를 빨갛게"와 "벨트를 지워". 값은 그리지 않는다.
 */
const RA = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "ra", label: "요청 A", role: "벨트를 빨갛게", x: C[0], y: R[0], tone });
const RB = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "rb", label: "요청 B", role: "벨트를 지워", x: C[1], y: R[0], tone });
const VERB = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "verb", label: "동작 분류", role: "성공 조건", x: C[0], y: R[1], tone });
const MASK = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "mask", label: "마스크", role: "확장 방향", x: C[1], y: R[1], tone });
const MODEL = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "model", label: "모델", role: "동작별 성향", x: C[0], y: R[2], tone });
const CHECK = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "check", label: "검사", role: "안·밖 따로", x: C[1], y: R[2], tone });

export const VERB_ROUTING_SHORT: ShortExplainerSpec = {
  id: "verb-routing",
  tag: "편집 동작 라우팅",
  question: "같은 마스크 편집인데 왜 동작마다 모델이 다를까?",
  scenes: [
    {
      label: "요청",
      title: "벨트를 빨갛게, 벨트를 지워",
      subtitle: "같은 벨트, 같은 마스크",
      diagram: { nodes: [RA("accent"), RB("accent"), MASK("muted")], edges: [{ from: "ra", to: "mask", dir: "none" }, { from: "rb", to: "mask", dir: "none" }], highlight: ["ra", "rb"] },
      takeaway: "겉모양이 같은 두 **요청**이 다른 일을 시킨다",
      narration: "마스크로 벨트를 가리키고 빨갛게 하라는 요청 A와 지우라는 요청 B는 겉모양이 같다. 앞은 있는 것의 색만 바꾸는 일이고 뒤는 있던 것을 비우는 일이다.",
      mentions: ["요청 A", "요청 B"],
    },
    {
      label: "분류",
      title: "먼저 동작을 가른다",
      subtitle: "성공 조건이 다르다",
      diagram: {
        nodes: [RA("muted"), RB("muted"), VERB("accent"), MASK("muted")],
        edges: [{ from: "ra", to: "verb" }, { from: "rb", to: "verb" }],
        pulses: [{ from: "ra", to: "verb", kind: "request" }],
        highlight: ["verb"],
      },
      takeaway: "**동작 분류**가 성공 조건부터 정한다",
      narration: "두 요청은 먼저 동작 분류를 거친다. 성공 조건은 색 변경이 형태 보존, 교체가 새 경계 만들기, 추가가 생성, 삭제가 소거다.",
      mentions: ["동작 분류"],
    },
    {
      label: "마스크",
      title: "마스크를 넓히는 방향은 동작마다 반대다",
      subtitle: "교체는 넓히고 삭제는 넓히지 않는다",
      diagram: {
        nodes: [RA("muted"), RB("muted"), VERB(), MASK("accent")],
        edges: [{ from: "ra", to: "verb" }, { from: "rb", to: "verb" }, { from: "verb", to: "mask", label: "규칙" }],
        pulses: [{ from: "verb", to: "mask", kind: "request" }],
        highlight: ["mask"],
      },
      takeaway: "**마스크** 확장은 동작이 정한 값을 쓴다",
      narration: "동작 분류가 정해지면 마스크 확장 규칙이 따라 나온다. 교체는 새 경계를 이을 여유를 주려고 넓히고, 삭제는 이웃을 지우지 않으려고 넓히지 않는다.",
      mentions: ["동작 분류", "마스크"],
    },
    {
      label: "모델",
      title: "그 동작에 맞는 성향의 모델로 보낸다",
      subtitle: "이름은 사용자가 고르지 않는다",
      diagram: {
        nodes: [VERB(), MASK(), MODEL("accent")],
        edges: [{ from: "verb", to: "mask" }, { from: "verb", to: "model", label: "선택" }],
        pulses: [{ from: "verb", to: "model", kind: "request" }],
        highlight: ["model"],
      },
      takeaway: "**모델**은 동작이 정하고 사용자는 고르지 않는다",
      narration: "모델은 동작 분류 결과를 표에서 찾아 정한다. 사용자도 에이전트도 모델 이름은 말하지 않고 동작만 말한다.",
      mentions: ["모델", "동작 분류"],
    },
    {
      label: "검사",
      title: "결과는 마스크 안과 밖을 따로 본다",
      subtitle: "계측기 검증의 바닥값을 뺀다",
      diagram: {
        nodes: [VERB("muted"), MASK(), MODEL(), CHECK("accent")],
        edges: [{ from: "verb", to: "mask", dir: "none" }, { from: "model", to: "check", label: "결과" }, { from: "mask", to: "check", dir: "none" }],
        pulses: [{ from: "model", to: "check", kind: "payload" }],
        highlight: ["check"],
      },
      takeaway: "**검사**가 마스크 안과 밖을 따로 판정한다",
      narration: "모델의 결과는 검사로 넘어간다. 마스크 안은 요청대로 바뀌었는지, 밖은 바닥값 이상으로 변하지 않았는지를 따로 판정한다.",
      mentions: ["검사", "마스크", "모델"],
    },
  ],
};
