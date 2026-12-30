// 장면 1 overview, 장면 2 range-test, 장면 3 one-cycle, 장면 4 release-boundary
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/one-cycle-scheduling. 5장 곁가지(더 읽기). 구체물은 학습률을 따라 갱신되는 자료 한 행이고, 값(.2·.3·1,000·300·700)은 본문의 설명용 가정이다. */
const ZOOM = { path: ["4권 만들기", "학습 돌리기", "학습률 일정", "OneCycle"], origin: { x: 66, y: 82 } } as const;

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
  id: "flow-onecyc-art",
  tag: "5.3 더 읽기",
  question: "최대 LR는 어디서?",
  scenes: [
    scene("두 run", "진단과 실행은 다른 run이다", "1절 · 후보와 정책", "갱신에 실림", [["range test", "짧은 별도 run"]], "**range test**가 후보를 먼저 만든다", "자료 한 행이 실릴 실제 run보다 앞서, 짧은 range test가 LR를 올려 최대 후보를 찾는다.", ["range test"], ZOOM),
    scene("급증", "η=0.2 급증보다 낮게 고른다", "2절 · log 눈금", "진단 batch", [["range test", "짧은 별도 run"], ["급증 경계", "η≈0.2"]], "**급증 경계**는 최댓값이 아니다", "자료 한 행이 든 진단 batch에서 loss가 η≈0.2 부근에서 급증하면, 그 급증 경계보다 낮은 후보를 고른다.", ["급증 경계"], ZOOM),
    scene("두 구간", "1,000번을 300과 700으로 나눈다", "3절 · 상승과 하강", "300번째 갱신", [["range test", "짧은 별도 run"], ["급증 경계", "η≈0.2"], ["rise 300", "뒤는 decay 700"]], "**rise 300**번 뒤 700번을 내린다", "자료 한 행이 300번째 갱신에 실리면 rise 300의 끝이라 maximum LR 지점이고, 그 뒤 700번은 내려간다.", ["rise 300"], ZOOM),
    scene("되돌리기", "학습이 불안정해지면 어느 시점으로 되돌릴까?", "4절 · rollback", "진단 상태 버림", [["range test", "짧은 별도 run"], ["급증 경계", "η≈0.2"], ["rise 300", "뒤는 decay 700"], ["rollback", "정상 저장본"]], "학습을 시작하기 전에 되돌리기 조건과 **rollback**에 쓸 저장본을 정한다", "진단 실행에서 만든 상태는 버리고 본 학습을 시작한다. 학습 중 손실 비율이나 갱신 크기가 미리 정한 한도를 넘으면 마지막 정상 저장본으로 돌아간다. 이를 rollback이라고 한다.", ["rollback"], ZOOM),
  ],
};
