import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/imbalanced-classification-evaluation의 절 머리 흐름 그림. 구체물은 글 머리 그림과 같은 자료 한 행이고, 숫자는 해당 절 본문의 값이다. */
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

export const IE_COUNT: ShortExplainerSpec = {
  id: "imbeval-count",
  tag: "2절 네 count",
  question: "왜 둘 다 .8인가?",
  scenes: [
    scene("네 칸", "한 threshold에서 네 수를 센다", "TP·FP·FN·TN", "1,000건", [["네 칸", "40·10·10·940"]], "**네 칸**에서 모든 비율이 나온다", "자료 한 행은 TP·FP·FN·TN 네 칸 중 하나에 들어가며 값은 40·10·10·940이다.", ["네 칸"]),
    scene("alert", "alert는 맞은 것과 틀린 것의 합", "TP+FP", "1,000건", [["네 칸", "40·10·10·940"], ["alert 50", "40+10"]], "**alert 50**이 precision 분모다", "자료 한 행이 alert되면 맞든 틀리든 alert 50에 든다.", ["alert 50"]),
    scene("positive", "실제 positive는 찾은 것과 놓친 것", "TP+FN", "1,000건", [["네 칸", "40·10·10·940"], ["alert 50", "40+10"], ["positive 50", "40+10"]], "**positive 50**이 recall 분모다", "자료 한 행이 실제 positive면 찾았든 놓쳤든 positive 50에 든다.", ["positive 50"]),
    scene("둘 다", "두 분모가 우연히 같아 .8씩", "우연", "1,000건", [["네 칸", "40·10·10·940"], ["alert 50", "40+10"], ["positive 50", "40+10"], ["둘 다 .8", "40÷50"]], "**둘 다 .8**은 우연히 같다", "자료 한 행의 TP 40을 두 분모 50으로 나누면 둘 다 .8이다. threshold를 낮추면 두 지표는 다르게 움직인다.", ["둘 다 .8"]),
  ],
};

export const IE_REPORT: ShortExplainerSpec = {
  id: "imbeval-report",
  tag: "5절 report",
  question: "어떻게 나란히 두나?",
  scenes: [
    scene("순서", "ROC/PR은 순서를 본다", "ranking", "최종 보고", [["순서", "ROC·PR"]], "**순서**는 곡선이 답한다", "자료 한 행의 점수 순서는 ROC/PR curve가 보고한다.", ["순서"]),
    scene("행동", "고른 행동은 count와 비용으로", "decision", "최종 보고", [["순서", "ROC·PR"], ["행동", "count·비용"]], "**행동**은 혼동 행렬이 답한다", "자료 한 행에 내린 행동은 confusion counts, precision, recall, cost로 보고한다.", ["행동"]),
    scene("확률", "확률은 reliability로", "calibration", "최종 보고", [["순서", "ROC·PR"], ["행동", "count·비용"], ["확률", "reliability"]], "**확률**은 따로 보고한다", "자료 한 행의 확률은 reliability diagram과 proper score로 보고한다.", ["확률"]),
    scene("조건", "모든 표에 조건과 구간을 붙인다", "함께 적기", "최종 보고", [["순서", "ROC·PR"], ["행동", "count·비용"], ["확률", "reliability"], ["조건 표기", "비율·구간"]], "**조건 표기** 없이는 비교 못 한다", "자료 한 행을 센 모든 표에 prevalence, threshold, evaluation unit·window, uncertainty interval을 조건 표기로 붙인다.", ["조건 표기"]),
  ],
};
