// 장면 1 overview, 2 equivalence-level, 3 seed-tree, 4 clean-room
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/reproducible-ml-execution(4권 1부 7.3). 장 흐름의 "다시 실행" 칸(C0·R1)을 확대한 그림이다.
 * 주인공 ‘자료 한 행’(분홍 원)은 C0·R0에 있고, 절마다 그 행이 겪는 일이 다음 모양으로 바뀐다. 숫자는 모두 글의 값(대부분 설명용 가정)이다.
 */
const ZOOM = { path: ["자료에서 모델", "등록·재현", "다시 실행"], origin: { x: 66, y: 99 } } as const;

type Tone = ShortNode["tone"];
type Box = readonly [label: string, role: string, tone?: Tone];
const SLOTS = [
  { id: "a", x: C[1], y: R[0] },
  { id: "b", x: C[1], y: R[1] },
  { id: "c", x: C[0], y: R[1] },
  { id: "d", x: C[0], y: R[2] },
] as const;

/** 자료 한 행에서 a→b→c→d로 이어지는 같은 길. */
function scene(label: string, title: string, subtitle: string, rowRole: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: rowRole, x: C[0], y: R[0], tone: "accent" }];
  boxes.forEach(([l, role, tone], i) => nodes.push({ ...SLOTS[i], label: l, role, tone: tone ?? (i === boxes.length - 1 ? "accent" : "base") }));
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], zoom: ZOOM, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-repro",
  tag: "7.3 다시 실행",
  question: "다시 해도 같나?",
  scenes: [
    scene("재현", "승인 기록만 새 worker에 넘긴다", "1절 · repro-31", "재현 입력", [["v21", "고정 버전"], ["promotion-84", "digest 세 개"], ["새 worker", "기록만 받음"], ["repro-31", "재현 실행"]], "**repro-31**은 노트북 상태에 기대지 않는다", "자료 한 행에 답한 v21의 digest를 promotion-84에 고정했다. 새 worker에는 그 기록만 넘겨 repro-31을 돌린다.", ["자료 한 행", "v21", "promotion-84", "새 worker", "repro-31"]),
    scene("같음", "대상마다 같다는 기준을 따로 둔다", "2절 · 100.00과 100.08", "수치 오차", [["byte", "bundle·fixture"], ["tensor", "0.08 ≤ 0.11"], ["분포", "여러 seed"], ["행동", "중요 구간"]], "**tensor**의 오차 0.08은 경계 0.11 안이다", "bundle의 byte, 중간 tensor, 여러 seed의 분포, 중요 구간의 행동을 따로 판정한다. 100.00과 100.08의 차이 0.08은 0.11 안이다.", ["byte", "tensor", "분포", "행동"]),
    scene("난수", "병렬 좌표마다 다른 흐름을 만든다", "3절 · root 24017", "증강 순서", [["root seed", "24017"], ["좌표", "용도·rank·worker"], ["hash", "버전 고정"], ["child seed", "manifest 기록"]], "**child seed**는 다시 계산할 수 있다", "root seed 24017을 그대로 넣지 않는다. 좌표를 묶어 hash해 child seed를 만들고 manifest에 남긴다.", ["root seed", "좌표", "hash", "child seed"]),
    scene("첫 차이", "실행 전 차단과 실행 뒤 최초 차이를 나눈다", "4절 · step 820", "다시 계산됨", [["환경 증명", "91ef ≠ d18c", "warn"], ["시작 차단", "worker 폐기"], ["실행", "입력·환경 일치"], ["첫 차이", "step 820 logits", "warn"]], "**시작 차단**과 **첫 차이** 보고는 다른 일이다", "환경 증명의 digest가 91ef라서 d18c와 다르면 시작 차단을 한다. 맞춘 뒤 실행에서 첫 차이가 step 820 logits에서 난다.", ["환경 증명", "시작 차단", "실행", "첫 차이"]),
  ],
};
