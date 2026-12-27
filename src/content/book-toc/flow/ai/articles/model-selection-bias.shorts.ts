// 장면 1 overview, 2 black-box, 3 small-case, 4 inside-selection, 5 why-fresh, 6 selection-terms, 7 maximum, 8 paper-model-selection-bias, 9 boundary, 10 prediction-questions
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/model-selection-bias. 곁가지(더 읽기). */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "첫 기준선", "최고 점수"], origin: {x: 222, y: 99} } as const;

type Scene = readonly [label: string, title: string, subtitle: string, objectRole: string, box: string, role: string, takeaway: string, narration: string];

const SLOTS = [[C[1], R[1]], [C[0], R[1]], [C[0], R[2]], [C[1], R[2]], [C[1], R[3]], [C[0], R[3]]] as const;

/** 한 묶음 안에서는 상자가 하나씩 늘고, 새 묶음은 앞 묶음의 마지막 상자를 이어받아 다시 시작한다. */
function phase(list: readonly Scene[], carry: readonly [string, string] | null) {
  return list.map(([label, title, subtitle, objectRole, box, , takeaway, narration], index) => {
    const boxes: (readonly [string, string, string])[] = list.slice(0, index + 1).map((s, i) => [`${s[4]}-${i}`, s[4], s[5]]);
    if (carry) boxes.unshift(["carry", carry[0], carry[1]]);
    const nodes: ShortNode[] = [
      { id: "obj", label: "후보 B", role: objectRole, x: C[0], y: R[0], tone: "store" },
      ...boxes.map(([id, l, r], i): ShortNode => ({ id, label: l, role: r, x: SLOTS[i][0], y: SLOTS[i][1], tone: i === boxes.length - 1 ? "accent" : "base" })),
    ];
    const ids = nodes.map((n) => n.id);
    const edges = ids.slice(1).map((to, i) => ({ from: ids[i], to }));
    const last = edges[edges.length - 1];
    return {
      label,
      title,
      subtitle,
      diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], zoom: ZOOM, highlight: [last.to] },
      takeaway,
      narration,
      mentions: [box],
    };
  });
}

const PHASE_1: readonly Scene[] = [
  ["섞임", "최고 점수에는 우연도 섞인다", "1절 · 문제", "최고로 뽑힘", "실력+우연", "한 점수에", "**실력+우연**이 한 점수에 들어 있다", "후보 B의 최고 점수에는 실력+우연이 함께 들어 있다."],
  ["순서", "고정한 뒤 새 자료에서 다시 본다", "2절 · 순서", "선택 대상", "새 자료 확인", "안 쓴 자료", "**새 자료 확인**은 선택이 끝난 뒤에 한다", "후보 B를 고르고 고정한 다음 새 자료 확인으로 넘어간다."],
  ["사례", "실제 평균은 0.70, 관측은 0.74", "3절 · 세 후보", "관측 0.74", "평균 0.70", "셋 다 가정", "셋의 **평균 0.70**은 같다고 가정한다", "후보 B는 0.74로 뽑혔지만 평균 0.70은 A·C와 같다."],
  ["분해", "0.74를 두 몫으로 나눈다", "4절 · 흔들림", "0.70+0.04", "흔들림", "B는 +0.04", "**흔들림** 0.04가 보고값에 얹혔다", "후보 B의 0.74는 평균에 이번 흔들림 0.04가 얹힌 값이다."],
  ["재확인", "같은 자료로는 새 검증이 안 된다", "5절 · 재사용", "B를 고정", "같은 자료", "다시 0.74", "**같은 자료**의 0.74는 재현일 뿐이다", "후보 B를 같은 자료에서 다시 재면 0.74가 재현될 뿐이다."],
  ["이름", "낙관 현상에 이름을 붙인다", "6절 · 용어", "뽑힌 후보", "낙관 현상", "optimism", "**낙관 현상**은 최고값을 고를 때 생긴다", "후보 B를 고르며 보고값이 높아지는 낙관 현상에 이름을 붙인다."],
];

const PHASE_2: readonly Scene[] = [
  ["부등식", "최고값의 평균은 0.72가 된다", "7절 · 일반식", "0.66 또는 0.74", "최고 평균", "0.72 > 0.70", "**최고 평균**은 실제 평균보다 작지 않다", "후보 B와 같은 두 독립 후보의 최고 평균은 0.72다."],
  ["논문", "선택 기준에도 과적합한다", "8절 · 2010년 논문", "기록 대상", "시도 기록", "순서·동결", "**시도 기록**에 동결 시점을 남긴다", "후보 B를 고른 과정을 시도 기록으로 남긴다."],
  ["한계", "편향 크기는 후보 수만으로 모른다", "9절 · 한계", "조건에 달림", "달라지는 조건", "상관·자료", "**달라지는 조건**을 함께 본다", "후보 B의 이득은 상관과 자료 같은 달라지는 조건에 달렸다."],
];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-msb-art",
  tag: "2장 더 읽기",
  question: "최고 점수를 믿어도 되나?",
  scenes: [...phase(PHASE_1, null), ...phase(PHASE_2, ["낙관 현상", "optimism"])],
};
