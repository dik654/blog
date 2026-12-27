import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/mixup-cutmix의 절 머리 흐름 그림. 구체물은 글 머리 그림과 같은 자료 한 행이고, 숫자는 해당 절 본문의 값이다. */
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

export const MIX_MIXUP: ShortExplainerSpec = {
  id: "mix-mixup",
  tag: "2절 Mixup",
  question: "λ는 어디에 쓰이나?",
  scenes: [
    scene("뽑기", "Beta에서 섞는 비율을 뽑는다", "0과 1 사이", "사진 i", [["λ 뽑기", "Beta(α,α)"]], "**λ 뽑기**는 학습마다 새로 한다", "자료 한 행 i와 다른 사진 j를 섞기 전에 λ 뽑기를 한다. α는 λ가 모이는 모양을 정한다.", ["λ 뽑기"]),
    scene("input", "두 input을 몫대로 더한다", "λ와 1−λ", "사진 i", [["λ 뽑기", "Beta(α,α)"], ["input 섞기", "λ : 1−λ"]], "**input 섞기**로 tensor 하나가 된다", "자료 한 행 i에 λ, 다른 사진에 1−λ를 곱해 더하는 input 섞기로 한 장의 tensor가 된다.", ["input 섞기"]),
    scene("정답", "정답 확률에도 같은 λ를 쓴다", "soft target", "사진 i", [["λ 뽑기", "Beta(α,α)"], ["input 섞기", "λ : 1−λ"], ["정답 섞기", "같은 λ"]], "**정답 섞기**도 같은 λ로 한다", "자료 한 행의 one-hot 정답과 다른 정답을 정답 섞기로 합치면 합이 1인 soft target이 된다.", ["정답 섞기"]),
    scene("보기", "λ=.7이면 양쪽이 70:30", "예시 값", "사진 i", [["λ 뽑기", "Beta(α,α)"], ["input 섞기", "λ : 1−λ"], ["정답 섞기", "같은 λ"], ["70 대 30", "input=정답"]], "**70 대 30**이 양쪽에서 같다", "자료 한 행의 몫이 .7이면 input과 target이 모두 70 대 30이다. 이산·인과 feature에서는 이 보간이 현실적이지 않을 수 있다.", ["70 대 30"]),
  ],
};
