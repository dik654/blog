// 장면 1 overview, 장면 2 visibility, 장면 3 photometric, 장면 4 normalization
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/image-augmentation-transforms. 1장 data-features의 곁가지이며 data-augmentation에서 갈라진다. 구체물은 100×80 사진의 box 하나이다. */
const ZOOM = { path: ["4권 만들기", "입력 만들기", "허용 변화", "영상 좌표"], origin: { x: 66, y: 99 } } as const;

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

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-imgaug-art",
  tag: "1.3 더 읽기",
  question: "box는 어디로 가나?",
  scenes: [
    scene("같이 옮김", "20px 옮긴 box는 절반만 남는다", "1절 · 100×80 사진", "사진과 box", [["20px 이동", "box도 함께"]], "**20px 이동**에는 box도 따라간다", "자료 한 행의 box (60,20)–(100,60)을 20px 이동으로 옮기면 (80,20)–(120,60)이 되고, canvas 안에는 절반인 0.5만 남는다.", ["20px 이동"], ZOOM),
    scene("네 점", "회전한 box는 네 점에서 다시 만든다", "2절 · visibility", "사진과 box", [["20px 이동", "box도 함께"], ["네 corner", "bbox와 clip"]], "**네 corner**를 옮긴 뒤 면적을 잰다", "자료 한 행의 box는 네 corner를 같은 map으로 옮기고 bbox를 만든 다음, canvas로 clip해 visible ratio를 잰다.", ["네 corner"], ZOOM),
    scene("색 범위", "색 변화는 정답 단서 앞에서 멈춘다", "3절 · photometry", "사진과 box", [["20px 이동", "box도 함께"], ["네 corner", "bbox와 clip"], ["색 변화", "단서는 보존"]], "**색 변화** 범위는 정답을 지키며 정한다", "자료 한 행의 사진에 색 변화를 줄 때는 실제 camera에서 생기는 범위만 쓰고, 색이 정답이면 그 축은 강하게 흔들지 않는다.", ["색 변화"], ZOOM),
    scene("고정 좌표", "마지막은 첫 layer의 좌표로 옮긴다", "4절 · normalization", "사진과 box", [["20px 이동", "box도 함께"], ["네 corner", "bbox와 clip"], ["색 변화", "단서는 보존"], ["정규화", "(x−μ)/σ"]], "**정규화**는 sample을 늘리지 않는다", "자료 한 행의 channel 값은 정규화를 거쳐 첫 layer가 기대하는 좌표가 된다. train·validation·serving이 같은 값을 쓴다.", ["정규화"], ZOOM),
  ],
};
