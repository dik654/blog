import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/imbalance-resampling의 절 머리 흐름 그림. 구체물은 글 머리 그림과 같은 자료 한 행이고, 숫자는 해당 절 본문의 값이다. */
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
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: row, x: C[0], y: R[0], tone: "base" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], zoom, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const RS_SMOTE: ShortExplainerSpec = {
  id: "resample-smote",
  tag: "3절 선분",
  question: "(3,5)는 어떻게 나오나?",
  scenes: [
    scene("두 점", "seed와 이웃을 고른다", "train fold 안", "seed (2,4)", [["이웃 (6,8)", "같은 class"]], "**이웃 (6,8)**은 같은 class다", "자료 한 행 seed (2,4)의 이웃은 같은 class와 train fold에서 고른 이웃 (6,8)이다.", ["이웃 (6,8)"]),
    scene("방향", "이웃에서 seed를 뺀다", "x_j − x_i", "seed (2,4)", [["이웃 (6,8)", "같은 class"], ["방향 (4,4)", "x_j − x_i"]], "**방향 (4,4)**를 먼저 구한다", "자료 한 행에서 이웃까지의 차이는 방향 (4,4)다.", ["방향 (4,4)"]),
    scene("줄이기", "방향에 λ=.25를 곱한다", "λd", "seed (2,4)", [["이웃 (6,8)", "같은 class"], ["방향 (4,4)", "x_j − x_i"], ["이동 (1,1)", "×.25"]], "**이동 (1,1)**은 선분 안쪽이다", "자료 한 행의 방향에 .25를 곱하면 이동 (1,1)이 된다.", ["이동 (1,1)"]),
    scene("더하기", "seed에 더해 새 점을 만든다", "x_i + λd", "seed (2,4)", [["이웃 (6,8)", "같은 class"], ["방향 (4,4)", "x_j − x_i"], ["이동 (1,1)", "×.25"], ["새 점 (3,5)", "seed+이동"]], "**새 점 (3,5)**가 나온다", "자료 한 행에 이동을 더하면 새 점 (3,5)다. 두 점 사이 중간값이 현실적인 record인지는 따로 검사한다.", ["새 점 (3,5)"]),
  ],
};

export const RS_RELEASE: ShortExplainerSpec = {
  id: "resample-release",
  tag: "4절 release",
  question: "언제 되돌리나?",
  scenes: [
    scene("남기기", "만든 조건을 receipt에 남긴다", "split·seed", "synthetic 점", [["receipt", "split·seed"]], "**receipt**로 다시 만들 수 있다", "자료 한 행의 synthetic 점에는 split digest, source ID, sampling ratio, neighbor metric·k, encoder, seed를 receipt에 남긴다.", ["receipt"]),
    scene("원 비율", "검증은 원래 prevalence로 한다", "validation", "synthetic 점", [["receipt", "split·seed"], ["원 비율", "검증 유지"]], "**원 비율**의 검증에서 판단한다", "자료 한 행을 늘려도 validation은 원 비율 그대로 둔다.", ["원 비율"]),
    scene("비교", "순위·보정·비용을 비교한다", "세 지표", "synthetic 점", [["receipt", "split·seed"], ["원 비율", "검증 유지"], ["세 지표", "순위·보정·비용"]], "**세 지표**를 함께 비교한다", "자료 한 행의 노출을 바꾼 모델은 ranking·calibration·threshold cost 세 지표로 비교한다.", ["세 지표"]),
    scene("복귀", "단순 방법보다 낫지 않으면 되돌린다", "baseline", "synthetic 점", [["receipt", "split·seed"], ["원 비율", "검증 유지"], ["세 지표", "순위·보정·비용"], ["복제와 비교", "못 이기면 복귀"]], "**복제와 비교**해 이겨야 남긴다", "자료 한 행을 다루는 sampler가 단순 duplication이나 class weight와의 복제와 비교에서 낫지 않으면 되돌린다.", ["복제와 비교"]),
  ],
};
