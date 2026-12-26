import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/data-augmentation의 절 머리 흐름 그림. 구체물은 글 머리 그림과 같은 자료 한 행이고, 숫자는 해당 절 본문의 값이다. */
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

export const DA_BOUNDARY: ShortExplainerSpec = {
  id: "da-boundary",
  tag: "4절 release gate",
  question: "무엇부터 실패시키나?",
  scenes: [
    scene("정답 변화", "뒤집으면 뜻이 달라지는 fixture", "target이 달라진다", "숫자 6 회전", [["정답 반례", "뜻이 달라짐"]], "**정답 반례**를 먼저 실패시킨다", "자료 한 행의 숫자 6을 회전하면 9가 될 수 있다. 정답 반례는 변환 전후에 target이 달라지는 fixture이며, gate는 이것부터 실패시킨다.", ["정답 반례"]),
    scene("좌표 어긋남", "사진과 box가 따로 움직인 fixture", "annotation이 어긋난다", "image만 flip", [["정답 반례", "뜻이 달라짐"], ["어긋난 box", "빈 자리를 가리킴"]], "**어긋난 box**도 통과시키지 않는다", "image에는 flip을 하고 box에는 하지 않으면 정답이 빈 자리를 가리킨다. 어긋난 box fixture 역시 먼저 실패해야 한다.", ["어긋난 box"]),
    scene("source 혼입", "validation sample이 원본이 된 fixture", "split이 깨진다", "검증 sample", [["정답 반례", "뜻이 달라짐"], ["어긋난 box", "빈 자리를 가리킴"], ["split 격리", "train만 source"]], "**split 격리**까지 확인한 뒤에 tuning한다", "validation sample을 augmentation의 source로 쓰면 평가가 오염된다. split 격리를 확인하고 나서야 transform strength와 probability를 조정한다.", ["split 격리"]),
  ],
};
