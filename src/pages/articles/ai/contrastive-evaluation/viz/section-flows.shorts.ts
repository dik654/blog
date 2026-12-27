/** ai/contrastive-evaluation의 절 머리 흐름 그림. 값은 해당 절 본문의 것이다. */
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";


type Box = readonly [label: string, role: string];
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
  { x: C[1], y: R[3] },
  { x: C[0], y: R[3] },
] as const;

/** 상자를 차례로 잇는다. active번째 상자가 이번 장면의 주인공이다. 상자가 둘뿐인 장면은 키를 키워 무대를 채운다. */
function scene(label: string, title: string, subtitle: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[], active = boxes.length - 1, zoom?: ShortZoom) {
  const nodes: ShortNode[] = boxes.map(([name, role], i) => ({ id: `n${i}`, label: name, role, x: SLOTS[i].x, y: SLOTS[i].y, h: boxes.length <= 2 ? 90 : undefined, tone: i === active ? "accent" : "base" }));
  const edges = boxes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` }));
  const pulses = active > 0 ? [{ ...edges[active - 1], kind: "request" as const }] : [];
  return { label, title, subtitle, diagram: { nodes, edges, pulses, zoom, highlight: [`n${active}`] }, takeaway, narration, mentions };
}

export const CEV_BASELINE: ShortExplainerSpec = {
  id: "cev-baseline",
  tag: "2절 기준선",
  question: "누가 무엇을 쓰나?",
  scenes: [
    scene("후보", "후보 기록은 build pipeline만 쓴다", "2절 · candidate receipt", [["새 encoder", "encoder-v8"], ["후보 기록", "build pipeline"]], "**후보 기록**은 평가 중에 바뀌지 않는다", "encoder, miner, index, filter 버전을 담은 후보 기록은 build pipeline만 쓴다.", ["후보 기록", "build pipeline"], 1),
    scene("판정", "reviewer는 관계 판정만 쓴다", "2절 · pair verdict", [["새 encoder", "encoder-v8"], ["후보 기록", "build pipeline"], ["pair 판정", "reviewer"]], "**pair 판정**은 후보 목록을 고치지 않는다", "reviewer는 후보 기록을 읽고 pair 판정만 쓴다.", ["pair 판정", "reviewer"], 2),
    scene("지표", "평가 job은 지표 기록만 쓴다", "2절 · metric receipt", [["새 encoder", "encoder-v8"], ["후보 기록", "build pipeline"], ["pair 판정", "reviewer"], ["지표 기록", "평가 job"]], "**지표 기록**은 배포 상태를 건드리지 않는다", "평가 job은 같은 split과 seed의 지표 기록을 남길 뿐 배포 상태를 바꾸지 않는다.", ["지표 기록", "평가 job"], 3),
    scene("결정", "최종 상태는 release owner만 바꾼다", "2절 · release decision", [["새 encoder", "encoder-v8"], ["후보 기록", "build pipeline"], ["pair 판정", "reviewer"], ["지표 기록", "평가 job"], ["출시 결정", "release owner"]], "**출시 결정**의 writer는 하나다", "통과하지 못하면 encoder-v7을 계속 서비스한다는 출시 결정도 release owner 한 곳에서 쓴다.", ["출시 결정", "release owner"], 4),
  ],
};

export const CEV_DECISION: ShortExplainerSpec = {
  id: "cev-decision",
  tag: "6절 판정",
  question: "왜 내보내지 않나?",
  scenes: [
    scene("감사", "높은 구간에서 8/20이 숨은 정답이다", "6절 · pair audit", [["새 encoder", "encoder-v8"], ["pair 감사", "8/20 숨은 정답"]], "**pair 감사**에 위험이 남았다", "pair 감사의 높은 유사도 구간에서 8/20이 숨은 정답이었고, 실제 한도는 아직 정하지 않았다.", ["pair 감사", "8/20"], 1),
    scene("비교", "짝지은 평균 gain은 0이다", "6절 · downstream", [["새 encoder", "encoder-v8"], ["pair 감사", "8/20 숨은 정답"], ["downstream", "평균 gain 0"]], "**downstream** 개선 근거가 없다", "downstream의 paired 차이에서는 개선 근거가 생기지 않았다. 평균 gain 0이다.", ["downstream", "평균 gain 0"], 2),
    scene("판정", "출시 대신 수정한다", "6절 · decision", [["새 encoder", "encoder-v8"], ["pair 감사", "8/20 숨은 정답"], ["downstream", "평균 gain 0"], ["REVISE", "v7 유지"]], "**REVISE**는 pair policy를 고치라는 뜻이다", "그래서 REVISE를 적고 v7을 유지한 채 duplicate, multi-positive filter와 rubric을 고친다.", ["REVISE", "v7"], 3),
    scene("뒤집기", "세 한도를 함께 넘어야 뒤집는다", "6절 · 조건", [["새 encoder", "encoder-v8"], ["pair 감사", "8/20 숨은 정답"], ["downstream", "평균 gain 0"], ["REVISE", "v7 유지"], ["세 한도", "미리 합의"]], "**세 한도**를 모두 통과해야 결론이 바뀐다", "새 revision은 미리 합의한 세 한도, 곧 pair 위험, downstream gain, 가장 나쁜 slice의 회귀를 함께 통과해야 한다.", ["세 한도", "downstream"], 4),
  ],
};
