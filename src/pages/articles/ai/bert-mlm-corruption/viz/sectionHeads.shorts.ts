import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 2개: overview(1절)와 boundary(4절). corruption과 objective는 절 안의 NestedSplitViz·AlignedTensorsViz가
 * 이미 h2 바로 아래에서 절 전체의 흐름을 보인다.
 * 개요는 모델이 읽는 입력과 원래 정답을 나눠 그린다.
 * 값은 모두 본문에 있는 것이다: 약 15%, 10,000 토큰에서 기대 1,500개, 80·10·10, 1,200·150·150.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[], separate = false): Omit<ShortExplainerSpec, "id"> {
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
      // 정답은 오염된 입력에서 추출하지 않고 원래 토큰 줄에서 가져온다.
      const links = separate
        ? [[0, 1], [1, 2], [0, 3], [2, 4], [3, 4]]
        : nodes.slice(1).map((_, i) => [i, i + 1]);
      const edges = links.filter(([, to]) => to < use).map(([from, to]) => ({ from: nodes[from].id, to: nodes[to].id }));
      const diagram: ShortDiagram = {
        nodes,
        edges,
        pulses: edges.filter(({ to }) => to === nodes[use - 1].id).map((edge) => ({ ...edge, kind: "payload" })),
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

export const OVERVIEW_HEAD_SHORT: ShortExplainerSpec = { id: "mlm-head-overview", ...head("MLM 개요", "정답을 고른 뒤 무엇을 바꾸고 어디에 손실을 줄까?", [
  ["토큰 줄", "원래 토큰 ID"],
  ["선택 집합 M", "약 15%"],
  ["오염 입력 x̃", "80·10·10"],
  ["원래 정답", "오염 전 ID"],
  ["손실 위치", "M에서만"],
], [
  [3, "입력", "선택된 위치에서만 입력을 바꿀 수 있다", "1절 · 선택 집합과 오염 입력", "**오염 입력 x̃**에서도 **선택 집합 M**의 일부는 그대로 둔다", "토큰 줄의 실제 토큰 위치 중 예측 문제로 낼 약 15%가 선택 집합 M이고, 10,000 토큰이면 기대 1,500개다. M의 위치를 80%는 MASK, 10%는 random, 10%는 그대로 보여 준 시퀀스가 오염 입력 x̃이다."],
  [4, "정답", "정답은 어느 방식이든 오염 전 ID이다", "1절 · 원래 정답", "**원래 정답**은 방식과 무관하게 오염 전 ID다", "입력이 random 토큰으로 바뀌어도 정답은 오염 전 어휘 ID다. 정답 토큰을 그대로 두면 양쪽 문맥이 그 위치를 복사할 수 있어서 오염 입력과 정답을 따로 둔다."],
  [5, "손실", "손실은 선택 위치에만 붙는다", "1절 · 손실 위치", "**손실 위치**는 선택된 M뿐이다", "모델은 오염 입력 전체를 읽지만 범주형 NLL은 선택된 위치에서만 계산한다. PAD와 특수 토큰은 선택과 손실에서 제외한다."],
], true) };

export const BOUNDARY_HEAD_SHORT: ShortExplainerSpec = { id: "mlm-head-boundary", ...head("MLM 기록", "원 논문의 값과 실제 학습 recipe는 어디서 달라질까?", [
  ["원 BERT 값", "15%·80·10·10"],
  ["후속 recipe", "자동으로 같지 않음", "warn"],
  ["실제 개수", "기대값과 다름"],
  ["특수 토큰", "선택·손실 제외"],
  ["recipe 기록", "마스킹·제외 규칙"],
], [
  [3, "범위", "원 BERT의 값과 실제 개수는 후속 recipe에 자동으로 이어지지 않는다", "4절 · 인용한 논문의 범위", "**실제 개수**와 **후속 recipe**는 **원 BERT 값**과 자동으로 같지 않다", "원 BERT 논문은 15% 선택과 선택된 위치의 80/10/10 오염, 마스크된 토큰 예측을 정의한다. 후속 동적 마스킹 recipe가 이 값과 자동으로 같다는 뜻은 아니고, 1,200·150·150은 기대값이라 실제 배치의 개수와 정확히 같지 않을 수 있다."],
  [4, "제외", "PAD와 특수 토큰은 선택과 손실에서 뺀다", "4절 · 선택 가능한 위치", "**특수 토큰**은 선택과 손실에서 제외한다", "PAD와 [CLS]·[SEP] 같은 특수 토큰은 선택 가능한 위치에서 빠지고 손실도 받지 않는다."],
  [5, "기록", "마스킹 정책과 제외 규칙을 recipe로 남긴다", "4절 · 정책을 적어 두기", "동적 마스킹과 random 토큰 정책은 **recipe 기록**에 남긴다", "동적 마스킹, random 토큰 정책, 특수 토큰 제외를 recipe 기록으로 남겨 둔다."],
]) };
