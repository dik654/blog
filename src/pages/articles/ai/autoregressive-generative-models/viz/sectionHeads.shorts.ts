import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림. overview·factorization·train-sample은 절 안의 기존 Viz(AutoregressiveFactorViz·ProbabilityPathViz·TrainVsSampleViz)가
 * h2 바로 아래에 있어 그대로 절 머리다. 그림이 없던 boundary 절에만 작은 흐름 그림을 둔다.
 * 값은 본문에 있는 것만 쓴다: 순서, 정답 앞부분과 뽑은 앞부분의 노출 간극, 평가 열 NLL·tokens/s·time-to-first-token·memory.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: SLOTS[i].x,
        y: SLOTS[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      const diagram: ShortDiagram = {
        nodes,
        edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }],
        highlight: nodes.slice(before).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return {
        label,
        title,
        subtitle,
        diagram,
        takeaway,
        narration,
        mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const BOUNDARY_HEAD_SHORT: ShortExplainerSpec = { id: "arg-head-boundary", ...head("기록할 것", "정확한 확률 곱 말고 무엇을 함께 기록해야 할까?", [
  ["같은 열", "joint는 그대로"],
  ["읽는 순서", "과제가 달라짐"],
  ["노출 간극", "정답 대 뽑은 값"],
  ["평가 열", "NLL·속도·메모리"],
  ["지연", "첫 토큰까지"],
], [
  [3, "순서와 노출", "읽는 순서와 앞부분의 출처가 조건부 과제를 바꾼다", "4절 · 순서와 exposure gap", "**읽는 순서**와 **노출 간극**은 확률 곱이 대신 답해 주지 않는다", "같은 열의 joint를 쓰더라도 칸을 읽는 순서를 바꾸면 각 위치의 조건부 확률이 맡는 과제가 달라진다. 학습에서는 정답 앞부분을 조건으로 쓰고 생성에서는 모델이 직전에 뽑은 값이 앞부분에 들어가는데, 이 둘이 다르면 학습 때 보지 못한 앞부분에서 오차가 이어질 수 있다."],
  [4, "평가", "품질과 속도와 메모리는 서로 다른 열에 적는다", "4절 · 평가 열을 나누기", "NLL·tokens/s·memory는 **평가 열**을 따로 둔다", "NLL, tokens/s, time-to-first-token, memory는 서로를 대신하지 못하는 평가 열이다. 한 열의 값이 좋다고 다른 열의 값까지 좋아지지는 않는다."],
  [5, "지연", "확률이 정확해도 첫 토큰이 늦을 수 있다", "4절 · 지연을 따로 재기", "확률이 정확하다는 사실은 **지연**이 짧다는 뜻이 아니다", "exact likelihood는 같은 열의 확률을 정확히 계산한다는 장점이고, 첫 토큰이 얼마나 빨리 나오는지는 별개의 문제다. 그래서 time-to-first-token을 NLL과 나란히 따로 기록한다."],
]) };
