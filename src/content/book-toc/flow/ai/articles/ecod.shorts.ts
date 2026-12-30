// 장면 1 overview, 장면 2 algorithm, 장면 3 implementation, 장면 4 comparison
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/ecod. 8장 곁가지(더 읽기)로, 본편 gradient-boosting(8.1)에서 갈라진다. 구체물은 1절의 넷째 거래 row(₩910K·39초)이고, 비율 1/4과 점수 1.39·2.77은 본문 값이다. */
const ZOOM = { path: ["4권 만들기", "표 데이터", "부스팅", "ECOD"], origin: { x: 222, y: 25 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 거래 넷째에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, row: readonly [string, string], boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [{ id: "row", label: row[0], role: row[1], x: C[0], y: R[0], tone: "base" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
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
  id: "ecod-head",
  tag: "8장 더 읽기",
  question: "정답 없이 누구부터 볼까?",
  scenes: [
    scene("순위", "정답 없이 열마다 순위를 센다", "1절 · 탐지 계약", ["거래 넷째", "₩910K·39초"], [["오른쪽 비율", "두 열 1/4"]], "**오른쪽 비율** 1/4은 드묾이지 fraud label이 아니다", "거래 넷째는 ₩910K·39초라서 두 열 모두 오른쪽 비율이 1/4이다. 정답 label 없이 순위만 센 값이다.", ["거래 넷째", "오른쪽 비율"]),
    scene("점수", "드문 비율이 큰 점수가 된다", "2절 · −log와 합산", ["거래 넷째", "₩910K·39초"], [["오른쪽 비율", "두 열 1/4"], ["tail 점수", "2×ln 4 ≈ 2.77"]], "**tail 점수**는 두 열의 −log를 더한다", "거래 넷째는 두 열 모두 비율이 1/4이다. 각 열의 −log 값은 약 1.39다. 반올림하기 전에 두 값을 더하면 tail 점수는 약 2.77이다.", ["거래 넷째", "tail 점수"]),
    scene("문턱", "점수와 alert는 따로 정한다", "3절 · PyOD 산출물", ["거래 넷째", "₩910K·39초"], [["오른쪽 비율", "두 열 1/4"], ["tail 점수", "2×ln 4 ≈ 2.77"], ["threshold", "alert를 정함"]], "**threshold**는 점수를 행동으로 바꾸는 별도 규칙이다", "거래 넷째의 연속 점수를 alert로 바꾸려면 contamination으로 정한 threshold가 따로 필요하다.", ["거래 넷째", "threshold"]),
    scene("한계", "열 조합만 이상하면 놓칠 수 있다", "4절 · 실패와 평가", ["거래 넷째", "₩910K·39초"], [["오른쪽 비율", "두 열 1/4"], ["tail 점수", "2×ln 4 ≈ 2.77"], ["threshold", "alert를 정함"], ["조합 이상", "놓칠 수 있다"]], "**조합 이상**은 다른 detector로 확인한다", "거래 넷째처럼 한 열 끝에 있는 row는 잘 잡지만, 열 하나씩은 평범한 조합 이상은 놓칠 수 있다.", ["거래 넷째", "조합 이상"]),
  ],
};
