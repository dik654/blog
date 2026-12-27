// 장면 1 overview, 장면 2 mixup, 장면 3 cutmix, 장면 4 mosaic
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/mixup-cutmix. 1장 data-features의 곁가지이며 data-augmentation에서 갈라진다. 구체물은 서로 섞이는 사진이다. */
const ZOOM = { path: ["4권 만들기", "입력 만들기", "허용 변화", "표본 조합"], origin: { x: 66, y: 99 } } as const;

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
  id: "flow-mix-art",
  tag: "1.3 더 읽기",
  question: "정답은 어떻게 섞나?",
  scenes: [
    scene("함께 섞기", "input을 섞으면 정답도 다시 만든다", "1절 · 세 방법", "원본 사진", [["섞은 정답", "같은 규칙"]], "**섞은 정답**은 input과 같은 규칙이다", "자료 한 행을 다른 사진과 섞으면 섞은 정답도 같은 조합 규칙으로 만들어야 증거와 정답이 맞는다.", ["섞은 정답"], ZOOM),
    scene("Mixup", "두 tensor와 두 정답에 같은 λ", "2절 · λ=.7", "원본 사진", [["섞은 정답", "같은 규칙"], ["λ 보간", "70 대 30"]], "**λ 보간**은 양쪽에 같이 쓴다", "자료 한 행과 다른 사진을 λ=.7로 섞는 λ 보간에서는 input과 target이 모두 70:30이다.", ["λ 보간"], ZOOM),
    scene("CutMix", "잘린 patch는 실제 면적으로 센다", "3절 · clip 뒤", "원본 사진", [["섞은 정답", "같은 규칙"], ["λ 보간", "70 대 30"], ["실제 면적", "clip 뒤 비율"]], "**실제 면적**이 정답 비율이다", "자료 한 행에 patch를 붙인 뒤 canvas에서 잘리면, 처음 λ 대신 남은 mask의 실제 면적으로 target을 다시 잰다.", ["실제 면적"], ZOOM),
    scene("Mosaic", "네 장은 annotation까지 합쳐야 한다", "4절 · tile", "원본 사진", [["섞은 정답", "같은 규칙"], ["λ 보간", "70 대 30"], ["실제 면적", "clip 뒤 비율"], ["box 합치기", "tile별 변환"]], "**box 합치기**가 Mosaic의 본체다", "자료 한 행이 tile 하나가 되면 box를 tile 좌표로 옮기고 잘라 기준을 통과한 것만 box 합치기에 넣는다.", ["box 합치기"], ZOOM),
  ],
};
