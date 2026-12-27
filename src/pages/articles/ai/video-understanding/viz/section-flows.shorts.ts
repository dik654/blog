import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/video-understanding의 절 머리 흐름 그림. 숫자는 본문 값이다. */
type Box = readonly [label: string, role: string];
const SLOTS = [
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

/** ‘영상 하나’에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(role: string, label: string, title: string, subtitle: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [{ id: "video", label: "영상 하나", role, x: C[1], y: R[0], tone: "base" }];
  boxes.forEach(([l, r], i) => {
    nodes.push({ id: `s${i + 1}`, label: l, role: r, ...SLOTS[i], tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "video" : `s${i}`, to: `s${i + 1}` }));
  const last = edges[edges.length - 1];
  return { label, title, subtitle, diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], highlight: [last.to] }, takeaway, narration, mentions };
}

export const VU_CHECK: ShortExplainerSpec = {
  id: "vu-check",
  tag: "6절 확인",
  question: "세 값은 왜 다를까?",
  scenes: [
    scene("16장", "간격", "점 16개, 간격 15개", "확인 · 관측 시간", [["간격 15개", "1.5초"]], "**간격 15개**가 1.5초를 만든다", "영상 하나의 관측점은 16개지만 간격 15개에 세 칸씩이라 1.5초다.", ["간격 15개"]),
    scene("16장", "빈도", "덮은 시간과 빈도는 다르다", "확인 · 초당 관측", [["간격 15개", "1.5초"], ["초당 10번", "30÷3"]], "**초당 10번**은 따로 계산한다", "1.5초를 덮어도 빠른 움직임은 초당 10번이라는 빈도가 가른다.", ["초당 10번"]),
    scene("16장", "겹침", "두 회전이 같은 점을 남긴다", "확인 · aliasing", [["간격 15개", "1.5초"], ["초당 10번", "30÷3"], ["+8Hz, −2Hz", "같은 sample"]], "**+8Hz, −2Hz**는 구분되지 않는다", "+8Hz, −2Hz 회전은 0.1초마다 보면 같은 sample을 만든다.", ["+8Hz, −2Hz"]),
  ],
};
