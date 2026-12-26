import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/ensemble-methods의 절 머리 흐름 그림. 구체물은 OOF 두 행(row 42, row 17)이다.
 * 절 본문 앞에서 그 절의 흐름을 먼저 보인다. 숫자는 모두 해당 절 본문의 값(대부분 설명용 가정)이다.
 */
type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, from: string, tone?: ShortNode["tone"]];
interface Step {
  label: string;
  title: string;
  subtitle: string;
  /** 앞에서부터 그림에 놓는 상자 수 */
  show: number;
  takeaway: string;
  narration: string;
  mentions: readonly string[];
  /** 이 장면에서 바뀌는 상자의 역할 말 */
  roles?: Readonly<Record<string, string>>;
}

/** 상자를 장면마다 앞에서부터 더해 가며 from → 자기 선을 잇는다. 마지막으로 더한 상자가 켜진다. */
function flow(tag: string, question: string, boxes: readonly Box[], steps: readonly Step[]): Omit<ShortExplainerSpec, "id"> {
  return {
    tag,
    question,
    scenes: steps.map(({ show, roles, ...text }) => {
      const shown = boxes.slice(0, show);
      const nodes = shown.map(([key, label, role, col, row, , tone], i): ShortNode => ({ id: key, label, role: roles?.[key] ?? role, x: C[col], y: R[row], tone: tone ?? (i === shown.length - 1 ? "accent" : "base") }));
      const edges = shown.filter((box) => box[5] !== "").map((box) => ({ from: box[5], to: box[0] }));
      const last = edges[edges.length - 1];
      return { ...text, diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], highlight: [shown[shown.length - 1][0]] } };
    }),
  };
}

export const ENS_OVERVIEW: ShortExplainerSpec = {
  id: "ens-overview",
  ...flow(
  "1절 두 행",
  "평균하면 사라지나?",
  [
    ["r42", "row 42", "+0.6·−0.5", 0, 0, ""],
    ["m42", "평균 42", "+0.05", 0, 1, "r42"],
    ["r17", "row 17", "+0.8·+0.7", 1, 1, "m42"],
    ["m17", "평균 17", "+0.75", 1, 2, "r17", "warn"],
  ],
  [
    { label: "반대", title: "row 42의 두 error는 방향이 반대다", subtitle: "model A와 B", show: 2, takeaway: "**평균 42**는 +0.05로 줄어든다", narration: "row 42의 error +0.6과 −0.5를 평균 42에서 +0.05로 줄인다.", mentions: ["row 42", "평균 42"] },
    { label: "같은 방향", title: "row 17은 두 error가 같은 방향이다", subtitle: "+0.8과 +0.7", show: 3, takeaway: "**row 17**은 상쇄할 것이 없다", narration: "row 17의 error는 +0.8과 +0.7이다.", mentions: ["row 17"] },
    { label: "남는 오류", title: "같은 방향 error는 평균해도 남는다", subtitle: "평가도 OOF에서", show: 4, takeaway: "**평균 17**은 +0.75가 남는다", narration: "평균 17은 +0.75다. weight와 meta-model은 OOF에서 골라야 test가 최종 평가로 남는다.", mentions: ["평균 17"] },
  ],
  ),
};

export const ENS_AVG: ShortExplainerSpec = {
  id: "ens-average",
  ...flow(
  "2절 평균",
  "무엇을 지키나?",
  [
    ["same", "같은 뜻 값", "class 순서 같음", 0, 0, ""],
    ["w", "simplex 비중", "0 이상, 합 1", 0, 1, "same"],
    ["out", "결합 0.65", ".2–.8 안", 1, 1, "w"],
    ["rank", "rank 평균", "순서만 남김", 1, 2, "out"],
  ],
  [
    { label: "값", title: "뜻이 같은 값은 그냥 평균할 수 있다", subtitle: "scale이 같을 때", show: 2, takeaway: "**같은 뜻 값**은 평균이 기준선이다", narration: "같은 뜻 값을 simplex 비중으로 평균한다. 처음에는 음수 비중을 쓰지 않는다.", mentions: ["같은 뜻 값", "simplex 비중"] },
    { label: "범위", title: "비중을 주어도 base 범위 안이다", subtitle: ".25와 .75", show: 3, takeaway: "**결합 0.65**는 .2–.8 안에 있다", narration: ".2와 .8에 .25와 .75를 주면 결합 0.65가 된다.", mentions: ["결합 0.65"] },
    { label: "rank", title: "scale을 못 믿으면 순서만 쓴다", subtitle: "percentile", show: 4, takeaway: "**rank 평균**은 거리와 확률 의미를 버린다", narration: "score 범위가 다르면 rank 평균을 쓴다. 0.10, 0.40, 0.40, 0.90에서 0.40의 rank는 .75다.", mentions: ["rank 평균"] },
  ],
  ),
};

export const ENS_BLEND: ShortExplainerSpec = {
  id: "ens-blend",
  ...flow(
  "4절 holdout",
  "몇 행을 보나?",
  [
    ["all", "10,000행", "전체 개발 data", 0, 0, ""],
    ["base", "base fit", "8,000행", 0, 1, "all"],
    ["meta", "meta fit", "2,000행", 1, 1, "base"],
    ["final", "나중 기간", "최종 평가", 1, 2, "meta"],
  ],
  [
    { label: "나눔", title: "전체를 겹치지 않게 둘로 나눈다", subtitle: "α=.2", show: 2, takeaway: "**base fit**은 holdout을 보지 않는다", narration: "10,000행에서 holdout을 떼어 낸 나머지로 base fit을 한다.", mentions: ["base fit", "10,000행"] },
    { label: "meta", title: "남긴 행의 예측으로 combiner를 배운다", subtitle: "2,000행", show: 3, takeaway: "**meta fit**은 2,000행으로 한다", narration: "holdout prediction으로 meta fit을 한다.", mentions: ["meta fit"] },
    { label: "평가", title: "최종 평가는 더 나중 기간에서 한다", subtitle: "재현 기록", show: 4, takeaway: "**나중 기간**은 window를 다시 고르지 않는다", narration: "window와 weight를 다시 고르지 않은 채 나중 기간에서 평가한다.", mentions: ["나중 기간"] },
  ],
  ),
};

export const ENS_PRACTICE: ShortExplainerSpec = {
  id: "ens-practice",
  ...flow(
  "5절 채택",
  "더할 값이 있나?",
  [
    ["a", "A", ".214·8ms", 0, 0, ""],
    ["ac", "A+C", ".201·15ms", 0, 1, "a"],
    ["sla", "hard SLA", "12ms", 1, 1, "ac", "warn"],
    ["stop", "보류·제외", "운영 비용", 1, 2, "sla"],
  ],
  [
    { label: "이득", title: "후보를 더해 줄어든 OOF loss를 본다", subtitle: "paired gain", show: 2, takeaway: "**A+C**의 gain은 .013이다", narration: "A에 C를 더한 A+C는 loss가 .214에서 .201로 줄고 p95는 7ms 는다.", mentions: ["A+C"] },
    { label: "SLA", title: "12ms 상한을 넘으면 뺀다", subtitle: "runtime 제약", show: 3, takeaway: "**hard SLA**가 있으면 A+C도 빠진다", narration: "hard SLA 12ms를 두면 15ms인 A+C는 지금 runtime에서 제외하거나 다시 평가한다.", mentions: ["hard SLA", "A+C"] },
    { label: "멈춤", title: "이득이 작고 비용이 크면 멈춘다", subtitle: "운영 Pareto", show: 4, takeaway: "**보류·제외**도 결정이다", narration: "다음 B는 .002 개선에 9ms를 더 써서 보류·제외 후보가 된다. 이득이 반복되지 않으면 멈춘다.", mentions: ["보류·제외"] },
  ],
  ),
};
