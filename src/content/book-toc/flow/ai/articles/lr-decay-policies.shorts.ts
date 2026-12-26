// 장면 1 overview, 장면 2 open-loop, 장면 3 metric-trigger, 장면 4 selection-boundary
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/lr-decay-policies. 5장 곁가지(더 읽기). 구체물은 학습률을 따라 갱신되는 자료 한 행이고, 값(0.1·0.5·100·250)은 모두 본문의 설명용 가정이다. */
const ZOOM = { path: ["4권 만들기", "학습 돌리기", "학습률 일정", "감소 정책"], origin: { x: 66, y: 82 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 자료 한 행에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, row: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[], zoom?: ShortZoom) {
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: row, x: C[0], y: R[0], tone: boxes.length ? "base" : "accent" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom, highlight: [last ? last.to : "row"] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-lrdec-art",
  tag: "5.3 더 읽기",
  question: "언제 LR를 낮출까?",
  scenes: [
    scene("감소 정책", "update 250의 보폭은 0.025", "1절 · 무엇을 읽나", "update 250", [["step 감소", "0.1×0.5²"]], "**step 감소**는 지난 경계 수만 센다", "자료 한 행이 실린 update 250은 경계 두 개를 지나 step 감소로 LR가 0.1에서 0.025가 된다.", ["step 감소"], ZOOM),
    scene("고정 시계", "같은 γ라도 곱하는 횟수가 곡선을 정한다", "2절 · step과 지수", "시계만 읽음", [["step 감소", "0.1×0.5²"], ["지수 감소", "매번 ×0.5"]], "**지수 감소**는 update마다 곱한다", "자료 한 행의 update 번호만 읽는 지수 감소는 같은 0.5를 매번 곱해 t=250에서 약 5.5×10⁻⁷⁷이 된다.", ["지수 감소"], ZOOM),
    scene("검증 반응", "좋아지지 않은 평가를 세다가 낮춘다", "3절 · plateau 상태", "평가 결과", [["step 감소", "0.1×0.5²"], ["지수 감소", "매번 ×0.5"], ["bad-count", "3 > patience 2"]], "**bad-count**가 patience를 넘으면 낮춘다", "자료 한 행을 배운 모델의 검증 점수가 경계만큼 좋아지지 않으면 bad-count가 쌓이고, patience 2를 넘는 3에서 LR를 낮춘다.", ["bad-count"], ZOOM),
    scene("순서 고정", "감소와 종료는 순서를 먼저 정한다", "4절 · 같은 지표", "같은 지표", [["step 감소", "0.1×0.5²"], ["지수 감소", "매번 ×0.5"], ["bad-count", "3 > patience 2"], ["종료 판정", "감소 뒤에 판단"]], "**종료 판정**보다 감소에 먼저 기회를 준다", "자료 한 행의 검증 지표를 감소와 조기 종료가 함께 읽으므로, LR를 낮춘 뒤 몇 update를 더 돌리고 종료 판정을 할지 정해 둔다.", ["종료 판정"], ZOOM),
  ],
};
