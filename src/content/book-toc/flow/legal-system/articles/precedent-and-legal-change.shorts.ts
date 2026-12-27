// 장면 1 overview, 장면 2 what-binds, 장면 3 why-follow, 장면 4 distinguishing, 장면 5 when-to-overrule, 장면 6 boundary
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: legal-system/precedent-and-legal-change(1권 1장 1.3 판례 읽기).
 * 주인공 "사건 한 건"과 분홍 원은 장 그림과 같고, 첫 장면은 장 그림의 "판례 읽기" 칸(66,99)을 확대한다.
 * 킥보드·구급차는 글의 가정 사례다. 그림은 구급차 사건의 결론을 정하지 않는다.
 */
const ZOOM = {
  path: ["1권 규범과 권리", "효력과 해석", "판례 읽기"],
  origin: { x: 66, y: 99 },
  sourceView: { x: 0, y: -37, w: 288, h: 272 },
} as const;

const SLOT = {
  c: { x: C[0], y: R[0] },
  r0: { x: C[1], y: R[0] },
  r1: { x: C[1], y: R[1] },
  l1: { x: C[0], y: R[1] },
  r2: { x: C[1], y: R[2] },
  l2: { x: C[0], y: R[2] },
  l3: { x: C[0], y: R[3] },
  r3: { x: C[1], y: R[3] },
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
        tone: highlight.includes(slot) ? "accent" : (tone ?? "base"),
      })),
      edges: links.map(([a, b]) => ({ from: a, to: b, dashed: b === "l1" })),
      pulses: [{ from, to, kind: "request" }],
      highlight,
      zoom: ZOOM,
    },
  };
}

const CASE: Box = ["c", "사건 한 건", "환자 태운 차"];
const PAST: Box = ["r0", "앞 판례", "킥보드 금지"];
const REASON: Box = ["r1", "필요한 이유", "이동·위험"];
const ASIDE: Box = ["l1", "곁들인 말", "방론", "muted"];
const FORCE: Box = ["r2", "판례의 힘", "법원마다 다름"];
const SPLIT: Box = ["l2", "구별", "환자 이송"];
const CHANGE: Box = ["l3", "판례 변경", "두 비용"];
const TIME: Box = ["r3", "적용 시점", "세 사건"];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pl-law-prec",
  tag: "판례 읽기",
  question: "판례는 언제 따르고 바꿀까?",
  scenes: [
    scene(
      {
        label: "두 사건",
        title: "킥보드의 답을 구급차에 붙여도 될까?",
        subtitle: "1절 · 두 사건은 가정",
        takeaway: "**앞 판례**의 결론만 복사해서는 다음 사건을 풀 수 없다",
        narration: "앞 판례는 전동 킥보드의 공원 출입을 금지 대상으로 보았다. 이번에는 환자를 태운 구급차다. 둘 다 동력으로 움직인다는 공통점만으로 같은 답을 내도 되는지 따진다. 필요한 이유가 무엇인지가 먼저다.",
        mentions: ["앞 판례", "환자"],
      },
      [CASE, PAST, ["r1", "필요한 이유", "무엇일까?"]],
      [["c", "r0"], ["r0", "r1"]],
      ["r0"],
    ),
    scene(
      {
        label: "이유",
        title: "넘어가는 것은 결론에 필요했던 이유다",
        subtitle: "2절 · 판결 이유와 방론",
        takeaway: "**필요한 이유**를 곁들인 말과 가려 읽는다",
        narration: "킥보드 판단에서 법적 질문과 중요한 사실을 함께 보고 필요한 이유를 좁혀 읽는다. 곁들인 말은 설득할 수는 있어도 같은 구속력을 갖지 않는다.",
        mentions: ["필요한 이유", "곁들인 말"],
      },
      [CASE, PAST, REASON, ASIDE],
      [["c", "r0"], ["r1", "l1"], ["r0", "r1"]],
      ["r1", "l1"],
    ),
    scene(
      {
        label: "판례의 힘",
        title: "그 이유가 얼마나 구속하는지는 법원마다 다르다",
        subtitle: "3절 · 한국, 미국 연방, 영국",
        takeaway: "**판례의 힘**은 나라와 심급, 같은 사건인지로 갈린다",
        narration: "판례의 힘은 한 문장으로 말할 수 없다. 한국의 환송 기속력, 미국 연방법원의 선례구속, 영국 대법원이 종전 결정을 다루는 방식은 서로 다른 규칙이다.",
        mentions: ["판례의 힘"],
      },
      [CASE, PAST, REASON, ASIDE, FORCE],
      [["c", "r0"], ["r1", "l1"], ["r0", "r1"], ["r1", "r2"]],
      ["r2"],
    ),
    scene(
      {
        label: "구별",
        title: "이유와 관련된 차이라면 구별할 수 있다",
        subtitle: "4절 · 앞 판례는 유지",
        takeaway: "**환자 이송**이 이유와 관련되면 범위를 좁힐 수 있다",
        narration: "앞 이유가 개인 이동과 보행자 위험이었다면 환자 이송은 목적부터 다르다. 그 차이를 설명하면 앞 판례를 부정하지 않고 구별할 수 있다. 색상 같은 무관한 차이로는 안 된다.",
        mentions: ["환자 이송", "구별"],
      },
      [CASE, PAST, REASON, ASIDE, FORCE, SPLIT],
      [["c", "r0"], ["r1", "l1"], ["r0", "r1"], ["r1", "r2"], ["r2", "l2"]],
      ["l2"],
    ),
    scene(
      {
        label: "변경",
        title: "이유를 버리려면 다른 문턱을 넘는다",
        subtitle: "5절 · 변경과 소급효",
        takeaway: "**판례 변경**과 **적용 시점**은 따로 확인한다",
        narration: "판례 변경은 유지 비용과 변경 비용을 함께 보고, 누가 어떤 절차로 바꿀 수 있는지를 확인한다. 바뀌어도 적용 시점은 남는 문제여서 확정 사건이 자동으로 다시 열리지는 않는다.",
        mentions: ["판례 변경", "적용 시점"],
      },
      [CASE, PAST, REASON, ASIDE, FORCE, SPLIT, CHANGE, TIME],
      [["c", "r0"], ["r1", "l1"], ["r0", "r1"], ["r1", "r2"], ["r2", "l2"], ["l2", "l3"], ["l3", "r3"]],
      ["l3", "r3"],
    ),
    scene(
      {
        label: "네 질문",
        title: "새 사건에서는 네 가지를 차례로 묻는다",
        subtitle: "6절 · 이유, 사실, 변경, 범위",
        takeaway: "**질문 1**부터 **질문 4**까지 차례로 확인한다",
        narration: "질문 1은 앞선 이유, 질문 2는 중요한 차이, 질문 3은 바꿀 권한과 비용, 질문 4는 새 판단이 닿는 사건이다. 앞 판례를 외워 둔 결론으로만 읽지 않는다.",
        mentions: ["질문 1", "질문 2", "질문 3", "질문 4"],
      },
      [
        CASE,
        PAST,
        ["r1", "필요한 이유", "질문 1"],
        ASIDE,
        FORCE,
        ["l2", "구별", "질문 2"],
        ["l3", "판례 변경", "질문 3"],
        ["r3", "적용 시점", "질문 4"],
      ],
      [["c", "r0"], ["r1", "l1"], ["r0", "r1"], ["r1", "r2"], ["r2", "l2"], ["l2", "l3"], ["l3", "r3"]],
      ["r1", "l2", "l3", "r3"],
    ),
  ],
};
