// 장면 1 overview, 2 averaging, 3 stacking, 4 blending, 5 practice
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/ensemble-methods(4권 1부 6.3). 장 흐름의 "모델 합치기" 칸(C0·R1)을 확대한 그림이다.
 * 주인공 ‘자료 한 행’(분홍 원)은 C0·R0에 있고, 절마다 그 행이 겪는 일이 다음 모양으로 바뀐다. 숫자는 모두 글의 값(대부분 설명용 가정)이다.
 */
const ZOOM = { path: ["자료에서 모델", "탐색·앙상블", "모델 합치기"], origin: { x: 66, y: 173 } } as const;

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
  id: "art-ensemble",
  tag: "6.3 모델 합치기",
  question: "합치면 무엇이 남나?",
  scenes: [
    scene("두 행", "반대로 틀리면 지워지고 같으면 남는다", "1절 · row 42와 row 17", "두 모델이 답함", [["row 42", "+0.6·−0.5"], ["row 17", "+0.8·+0.7"], ["평균 42", "+0.05"], ["평균 17", "+0.75", "warn"]], "**평균 42**는 +0.05, **평균 17**은 +0.75다", "자료 한 행인 row 42의 두 error는 +0.6과 −0.5이고 row 17은 +0.8과 +0.7이다. 평균 42는 +0.05, 평균 17은 +0.75다.", ["자료 한 행", "row 42", "row 17", "평균 42", "평균 17"]),
    scene("평균", "점수의 눈금이 다르면 각 모델의 순위를 평균한다", "2절 · .2와 .8", "점수 둘", [["같은 척도", "0.2와 0.8"], ["가중치", "0.25·0.75"], ["결합", "0.65"], ["순위 평균", "순서만 남김"]], "두 점수에 **가중치**를 곱해 더하면 **결합** 점수는 0.65다", "같은 척도로 매긴 두 점수 0.2와 0.8에 가중치 0.25와 0.75를 주면 결합 점수는 0.05+0.60=0.65다. 점수의 크기보다 순서만 믿을 만하다면 모델별 백분위로 바꿔 순위 평균을 구한다.", ["같은 척도", "가중치", "결합", "순위 평균"]),
    scene("Stacking", "보지 않은 행의 예측으로 결합을 배운다", "3절 · OOF matrix Z", "보지 않은 행", [["fold 분리", "row i 제외"], ["OOF 행", "Z_i,A·Z_i,B"], ["meta 학습", "Z와 y"], ["test 평균", "fold 모델별"]], "**OOF 행**만 **meta 학습**에 들어간다", "row i의 fold 분리 뒤 낸 예측이 OOF 행이 된다. meta 학습은 Z와 target으로 하고, test 평균도 같은 뜻을 만든다.", ["fold 분리", "OOF 행", "meta 학습", "test 평균"]),
    scene("Blending", "한 번 떼어 낸 holdout에서 배운다", "4절 · α=.2", "둘 중 한쪽", [["n", "10,000행"], ["base fit", "8,000행"], ["meta fit", "2,000행"], ["새 평가", "나중 기간"]], "**base fit**은 8,000행, **meta fit**은 2,000행이다", "n 10,000행에서 α=.2를 떼면 base fit은 8,000행, meta fit은 2,000행을 본다. 새 평가는 나중 기간에서 한다.", ["n", "base fit", "meta fit", "새 평가"]),
    scene("채택", "손실이 줄어도 응답이 늦어지면 모델을 추가할까?", "5절 · A+C", "서비스 입력", [["A", ".214·8ms"], ["A+C", ".201·15ms"], ["지연 한도", "12ms", "warn"], ["채택 판단", "보류"]], "**A+C**는 손실이 0.013 줄지만 **지연 한도**를 3ms 넘긴다", "A에 C를 추가하면 손실은 0.214에서 0.201로 줄고 응답 시간의 95백분위는 8ms에서 15ms로 늘어난다. 지연 한도는 12ms다. 채택 판단을 보류하고 C를 빼거나 실행 시간을 줄여 다시 평가한다.", ["A+C", "지연 한도", "채택 판단"]),
  ],
};
