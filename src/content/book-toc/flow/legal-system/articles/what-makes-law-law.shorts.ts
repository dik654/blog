// 장면 1 overview, 장면 2 command-vs-law, 장면 3 validity-chain, 장면 4 form-conditions, 장면 5 why-form-matters, 장면 6 boundary, 장면 7 review
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: legal-system/what-makes-law-law(1권 1장 1.1 법의 효력).
 * 주인공 "사건 한 건"과 분홍 원은 장 그림과 같고, 첫 장면은 장 그림의 "법의 효력" 칸(222,25)을 확대한다.
 * 고지서·문자·숫자는 모두 글의 가정 사례다. 그림은 어느 요구의 결론도 새로 정하지 않는다.
 */
const ZOOM = {
  path: ["1권 규범과 권리", "효력과 해석", "법의 효력"],
  origin: { x: 222, y: 25 },
  sourceView: { x: 0, y: -37, w: 288, h: 272 },
} as const;

const SLOT = {
  c: { x: C[0], y: R[0] },
  r0: { x: C[1], y: R[0] },
  r1: { x: C[1], y: R[1] },
  l1: { x: C[0], y: R[1] },
  l2: { x: C[0], y: R[2] },
  r2: { x: C[1], y: R[2] },
} as const;
type Box = readonly [slot: keyof typeof SLOT, label: string, role: string, tone?: ShortNode["tone"]];

/** 첫 상자가 주인공이다. links는 [from, to] 칸 이름이고 마지막 선에 분홍 원이 간다. */
function scene(
  text: Omit<ShortScene, "diagram">,
  boxes: readonly Box[],
  links: readonly (readonly [keyof typeof SLOT, keyof typeof SLOT])[],
  highlight: readonly (keyof typeof SLOT)[],
): ShortScene {
  const [from, to] = links[links.length - 1];
  return {
    ...text,
    diagram: {
      nodes: boxes.map(([slot, label, role, tone]) => ({
        id: slot,
        ...SLOT[slot],
        label,
        role,
        tone: tone ?? (highlight.includes(slot) ? "accent" : "base"),
      })),
      edges: links.map(([a, b]) => ({ from: a, to: b })),
      pulses: [{ from, to, kind: "request" }],
      highlight,
      zoom: ZOOM,
    },
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pl-law-what",
  tag: "법의 효력",
  question: "어떤 요구가 법일까?",
  scenes: [
    scene(
      {
        label: "두 요구",
        title: "고지서와 개인 문자가 모두 10만 원을 요구한다",
        subtitle: "1절 · 사례와 금액은 가정",
        takeaway: "돈을 요구하고 **불이익**이 따르는 것은 두 쪽이 같다",
        narration: "시청 고지서는 공개된 속도 규칙을 넘었다며 10만 원을 부과한다. 담당 공무원의 개인 문자는 내 계좌로 10만 원을 보내지 않으면 차를 가져가겠다고 한다. 힘의 크기만으로는 둘을 가를 수 없다.",
        mentions: ["시청 고지서", "개인 문자"],
      },
      [["c", "사건 한 건", "10만 원 요구", "accent"], ["r0", "시청 고지서", "공개된 규칙"], ["r1", "개인 문자", "내 계좌로"]],
      [["c", "r1"], ["c", "r0"]],
      ["r0"],
    ),
    scene(
      {
        label: "권한 경로",
        title: "차이는 권한을 확인할 공개된 경로에 있다",
        subtitle: "2절 · 누가, 어떤 조건과 절차로",
        takeaway: "힘이 아니라 **권한과 절차**를 확인할 수 있는지를 본다",
        narration: "시청 고지서는 누가 어떤 조건에서 얼마를 어떤 절차로 부과할 수 있는지 미리 정한 규칙을 가리킨다. 개인 문자에는 그렇게 따라가 볼 권한과 절차가 없다. 담당자도 그 범위를 넘을 수 없다.",
        mentions: ["권한과 절차", "개인 문자"],
      },
      [["c", "사건 한 건", "10만 원 요구", "base"], ["r0", "시청 고지서", "규칙을 가리킴"], ["r1", "개인 문자", "근거 경로 없음", "warn"], ["l1", "권한과 절차", "공개된 경로"]],
      [["c", "r1"], ["c", "r0"], ["r0", "l1"]],
      ["l1"],
    ),
    scene(
      {
        label: "근거 사슬",
        title: "고지서에서 위로 올라가면 공직 관행에 닿는다",
        subtitle: "3절 · 하트의 승인 규칙",
        takeaway: "마지막 기준은 비밀 문서가 아니라 **공직 관행**이다",
        narration: "고지서의 근거는 시 규칙, 법률, 헌법 같은 상위 규칙으로 이어진다. 하트의 설명에서는 공직자가 무엇을 법의 기준으로 실제 쓰는지에서 질문이 멈춘다. 그 공직 관행이 승인의 규칙이다.",
        mentions: ["상위 규칙", "공직 관행", "승인의 규칙"],
      },
      [["c", "사건 한 건", "고지서의 근거", "base"], ["r0", "시청 고지서", "개별 결정"], ["r1", "상위 규칙", "시·법률·헌법"], ["l1", "공직 관행", "승인의 규칙"]],
      [["c", "r0"], ["r0", "r1"], ["r1", "l1"]],
      ["r1", "l1"],
    ),
    scene(
      {
        label: "법치 조건",
        title: "근거가 있어도 숨긴 규칙에는 행동을 맞출 수 없다",
        subtitle: "4절 · 풀러의 여덟 원칙",
        takeaway: "**법치의 조건**은 미리 알고 고를 수 있는지를 본다",
        narration: "시의회가 적법하게 만든 규칙이라도 숨겨 두었다가 단속 뒤에 공개하면 운전자는 피할 수 없다. 숨긴 규칙 말고도 흐린 문장, 소급 적용, 문서와 다른 집행이 법치의 조건을 약하게 만든다.",
        mentions: ["법치의 조건", "숨긴 규칙"],
      },
      [["c", "사건 한 건", "과속 단속", "base"], ["r0", "시청 고지서", "적법한 절차"], ["r1", "법치의 조건", "여덟 방향"], ["l1", "숨긴 규칙", "단속 뒤 공개", "warn"]],
      [["c", "r0"], ["r0", "r1"], ["r1", "l1"]],
      ["r1", "l1"],
    ),
    scene(
      {
        label: "세 판단",
        title: "효력, 법치, 정당성을 따로 적는다",
        subtitle: "5절 · 서로 대신하지 않는 답",
        takeaway: "앞의 둘을 통과해도 **도덕적 정당성**은 자동이 아니다",
        narration: "법적 효력은 권한의 근거를 묻고, 법치의 조건은 미리 행동을 맞출 수 있는지를 묻는다. 도덕적 정당성은 속도와 금액이 공정한지, 복종할 도덕적 이유가 있는지를 따로 묻는다.",
        mentions: ["법적 효력", "법치의 조건", "도덕적 정당성"],
      },
      [["c", "사건 한 건", "세 번 검사", "base"], ["r0", "법적 효력", "권한의 근거"], ["r1", "법치의 조건", "미리 맞추기"], ["l1", "도덕적 정당성", "따로 묻기"]],
      [["c", "r0"], ["r0", "r1"], ["r1", "l1"]],
      ["l1"],
    ),
    scene(
      {
        label: "남는 질문",
        title: "법이라고 확인해도 적용과 복종은 남는다",
        subtitle: "6절 · 이 글이 닿는 범위",
        takeaway: "**해석 질문**과 **복종 의무**는 따로 풀어야 한다",
        narration: "법적 효력과 법치의 조건을 확인해도 62km가 측정 오차를 고려해도 위반인지 하는 해석 질문이 남는다. 도덕적 정당성과 이어지는 복종 의무도 법적 효력만으로는 정해지지 않는다.",
        mentions: ["해석 질문", "복종 의무"],
      },
      [["c", "사건 한 건", "확인한 범위", "base"], ["r0", "법적 효력", "권한의 근거"], ["r1", "법치의 조건", "미리 맞추기"], ["l1", "도덕적 정당성", "따로 묻기"], ["l2", "해석 질문", "62km와 오차"], ["r2", "복종 의무", "왜 따르나"]],
      [["c", "r0"], ["r0", "r1"], ["r1", "l1"], ["l1", "r2"], ["l1", "l2"]],
      ["l2", "r2"],
    ),
    scene(
      {
        label: "새 사례",
        title: "권한 없는 집행이라면 세 칸을 다시 채운다",
        subtitle: "7절 · 직접 판정해 보기",
        takeaway: "**새 사례**에서도 세 판단을 한 문장에 섞지 않는다",
        narration: "이번에는 권한 없는 공무원이 공개되고 분명한 규칙을 만들어 집행한 새 사례다. 법적 효력, 법치의 조건, 도덕적 정당성에 각각 어떤 답을 적을지 먼저 예측해 본다.",
        mentions: ["새 사례", "법적 효력", "도덕적 정당성"],
      },
      [["c", "사건 한 건", "새 사례", "accent"], ["r0", "법적 효력", "어떻게 될까"], ["r1", "법치의 조건", "어떻게 될까"], ["l1", "도덕적 정당성", "어떻게 될까"]],
      [["c", "r0"], ["r0", "r1"], ["r1", "l1"]],
      ["c"],
    ),
  ],
};
