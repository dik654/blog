import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/video-clip-sampling의 절 머리 흐름 그림. 구간과 값은 본문의 설명용 가정이다. */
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

export const VC_UNION: ShortExplainerSpec = {
  id: "vc-union",
  tag: "2절 합집합",
  question: "몇 초를 봤을까?",
  scenes: [
    scene("10초", "구간", "clip 셋의 시각을 늘어놓는다", "2절 · 구간", [["세 구간", "[0,2]·[1,3]·[8,10]"]], "**세 구간**의 길이 합은 6초다", "영상 하나에서 읽은 세 구간은 [0,2], [1,3], [8,10]초다.", ["세 구간"]),
    scene("10초", "겹침", "앞 두 구간이 1초 겹친다", "2절 · 겹침", [["세 구간", "[0,2]·[1,3]·[8,10]"], ["겹침 1초", "[1,2]"]], "**겹침 1초**는 두 번 세지 않는다", "겹침 1초는 [1,2]초이고 첫 두 clip이 함께 읽은 시간이다.", ["겹침 1초"]),
    scene("10초", "합집합", "남는 시간은 5초다", "2절 · union", [["세 구간", "[0,2]·[1,3]·[8,10]"], ["겹침 1초", "[1,2]"], ["합집합 5초", "[0,3]·[8,10]"]], "**합집합 5초**가 실제로 본 시간이다", "합집합 5초는 [0,3]의 3초와 [8,10]의 2초를 더한 값이고, [3,8]은 비어 있다.", ["합집합 5초"]),
    scene("10초", "비율", "영상 길이로 나눈다", "2절 · coverage", [["세 구간", "[0,2]·[1,3]·[8,10]"], ["겹침 1초", "[1,2]"], ["합집합 5초", "[0,3]·[8,10]"], ["비율 0.5", "5초÷10초"]], "**비율 0.5**가 temporal coverage다", "5초를 영상 10초로 나눈 비율 0.5가 coverage다. 중요한 사건을 담았다는 뜻은 아니다.", ["비율 0.5"]),
  ],
};

export const VC_CHECK: ShortExplainerSpec = {
  id: "vc-check",
  tag: "6절 확인",
  question: "어디서 갈라질까?",
  scenes: [
    scene("10초", "범위", "길이를 더하면 겹침이 남는다", "확인 · coverage", [["겹침 제외", "5초"]], "**겹침 제외** 뒤에 5초가 남는다", "겹침 제외를 거치면 길이 합 6초가 관측 시간 5초가 된다.", ["겹침 제외"]),
    scene("10초", "선택", "같은 segment, 다른 frame", "확인 · 학습과 평가", [["겹침 제외", "5초"], ["frame 선택", "무작위·중앙"]], "**frame 선택** 규칙은 목적이 다르다", "frame 선택은 학습에서는 다양성을 위해 무작위, 평가에서는 재현을 위해 중앙이다.", ["frame 선택"]),
    scene("10초", "경계", "tensor가 같으면 그 뒤를 본다", "확인 · 재현 기록", [["겹침 제외", "5초"], ["frame 선택", "무작위·중앙"], ["첫 불일치", "clip score부터"]], "**첫 불일치**를 clip score부터 찾는다", "첫 불일치는 clip score부터 본다. 다르면 model·dtype·runtime, 같으면 reducer와 threshold를 확인한다.", ["첫 불일치", "clip score"]),
  ],
};
