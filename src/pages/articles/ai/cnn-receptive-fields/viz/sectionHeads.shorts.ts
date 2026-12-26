import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 1개: 본문 절 4개 가운데 3절 effective(실제 영향 측정)만 h2 바로 아래에 절 전체를 보이는 그림이 없어 새로 만들었다.
 * 1절(ReceptiveFieldViz)·2절(StackedSpanViz)·4절(DilationGapViz)은 h2 바로 아래에 이미 절 전체를 보이는 장면형 Viz가 있어 그대로 둔다.
 * 장면은 3개이고 값은 본문에 있는 것만 쓴다: output scalar y, |∂y/∂xᵢⱼ| heatmap, pixel perturbation, 여러 image·위치의 distribution.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: SLOTS[i].x,
        y: SLOTS[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      const diagram: ShortDiagram = {
        nodes,
        edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }],
        highlight: nodes.slice(before).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return {
        label,
        title,
        subtitle,
        diagram,
        takeaway,
        narration,
        mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const EFFECTIVE_HEAD_SHORT: ShortExplainerSpec = { id: "rf-head-effective", ...head("실제 영향", "연결된 칸 가운데 실제로 output을 흔드는 칸은 어디일까?", [
  ["고정 모델", "모델과 sample"],
  ["output y", "scalar 하나"],
  ["영향 지도", "gradient·교란"],
  ["여러 image", "위치별로 모음"],
  ["분포", "고정 법칙 아님"],
], [
  [3, "고르기", "고정한 모델에서 output scalar y 하나의 영향 지도를 만든다", "3절 · 측정 대상 정하기", "**고정 모델**의 **output y** 하나로 **영향 지도**를 만든다", "실제 영향은 sample·checkpoint·output class에 따라 달라지므로 먼저 모델과 sample을 고정하고 output scalar y를 하나만 고른다. 이 y를 기준으로 input pixel마다 영향 지도를 만든다."],
  [4, "측정", "pixel마다 gradient 크기나 perturbation으로 y의 변화를 잰다", "3절 · 연결된 칸 안의 영향", "**영향 지도**를 |∂y/∂xᵢⱼ|나 perturbation으로 만들어 **여러 image**에 되풀이한다", "input pixel마다 |∂y/∂xᵢⱼ|를 heatmap으로 그리거나 pixel을 교란했을 때 y가 얼마나 바뀌는지 잰다. 연결된 범위 전체가 같은 세기로 쓰이는지는 이 지도를 여러 image와 위치에서 모아 확인한다."],
  [5, "보고", "한 image가 아니라 여러 image와 위치의 분포로 보고한다", "3절 · 고정 법칙으로 일반화하지 않기", "**분포**로 보고하고 한 관찰을 고정 법칙으로 보지 않는다", "영향 지도는 sample·nonlinearity에 따라 달라지므로 여러 image와 위치에서 distribution으로 보고한다. 특정 실험의 Gaussian-like 관찰을 모든 trained CNN의 법칙으로 일반화하지 않는다."],
]) };
