// 장면 1 goal-taxonomy, 장면 2 data-tradeoff, 장면 3 forgetting, 장면 4 mitigation, 장면 5 merging, 장면 6 checkpoint-ablation
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/fine-tuning-tradeoffs-forgetting-and-merging. 12장 곁가지(더 읽기). 구체물은 base checkpoint θ=(0,0)이고 값은 본문의 설명용 예다. */
const ZOOM: ShortZoom = { path: ["4권 만들기", "LoRA 맞춤", "바꿈의 대가"], origin: { x: 222, y: 99 } };

type Box = readonly [id: string, label: string, role: string, col: number, row: number, tone?: string];
type Step = readonly [label: string, title: string, subtitle: string, shown: readonly string[], fresh: readonly string[], takeaway: string, narration: string, mentions: readonly string[]];

/** shown의 상자를 그리고 fresh를 강조한다. 선은 links 가운데 양 끝이 모두 보이는 것만 잇는다. */
function scenes(boxes: readonly Box[], links: readonly (readonly string[])[], steps: readonly Step[], zoom?: ShortZoom) {
  return steps.map(([label, title, subtitle, shown, fresh, takeaway, narration, mentions]) => {
    const nodes: ShortNode[] = boxes
      .filter(([id]) => shown.includes(id))
      .map(([id, name, role, col, row, tone]) => ({ id, label: name, role, x: C[col], y: R[row], tone: (tone ?? (fresh.includes(id) ? "accent" : "base")) as ShortNode["tone"] }));
    const edges = links.filter(([from, to]) => shown.includes(from) && shown.includes(to)).map(([from, to]) => ({ from, to }));
    const pulses = edges.filter((edge) => fresh.includes(edge.to)).slice(0, 1).map((edge) => ({ ...edge, kind: "request" as const }));
    return { label, title, subtitle, diagram: { nodes, edges, pulses, zoom, highlight: fresh }, takeaway, narration, mentions };
  });
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-ft-art",
  tag: "12장 더 읽기",
  question: "얻고 무엇을 잃나?",
  scenes: scenes(
    [
      ["base", "base 모델", "θ=(0,0)", 0, 0],
      ["goal", "바꿀 목표", "다섯 갈래", 1, 1],
      ["data", "학습 데이터", "분포가 먼저", 0, 1],
      ["loss", "잊은 능력", "68% → 61%", 0, 2, "warn"],
      ["fix", "완화와 측정", "replay·벌점", 1, 2],
      ["merge", "합치기", "(0.5, 0.3)", 1, 3],
      ["pick", "후보 고르기", "utility", 0, 3],
    ],
    [["base", "goal"], ["goal", "data"], ["data", "loss"], ["loss", "fix"], ["fix", "merge"], ["merge", "pick"]],
    [
      ["목표", "base에서 무엇을 바꿀지 먼저 정한다", "1절 · 다섯 갈래", ["base", "goal"], ["base", "goal"], "**바꿀 목표**가 데이터를 정한다", "같은 base 모델이라도 바꿀 목표가 지시, 분야, 작업, 말투, 행동 중 무엇인지에 따라 길이 갈린다.", ["base 모델", "바꿀 목표"]],
      ["데이터", "목표에 맞는 분포를 모은다", "2절 · 양과 질", ["base", "goal", "data"], ["data"], "**학습 데이터**는 양보다 분포다", "학습 데이터는 배포 입력을 얼마나 닮았는지가 먼저다. 좁으면 문구를 외운다.", ["학습 데이터"]],
      ["망각", "새것을 배우며 옛 능력이 깎인다", "3절 · forgetting", ["base", "goal", "data", "loss"], ["loss"], "**잊은 능력**은 점수로 드러난다", "법률 예에서 일반 상식 점수가 68%에서 61%로 내려간다. 이것이 잊은 능력의 크기다.", ["잊은 능력"]],
      ["완화", "섞고 억제하고 다시 잰다", "4절 · replay와 페널티", ["base", "goal", "data", "loss", "fix"], ["fix"], "**완화와 측정**을 함께 설계한다", "완화와 측정은 짝이다. 옛 데이터를 섞거나 drift에 벌점을 준 뒤 전후 점수를 비교한다.", ["완화와 측정"]],
      ["합치기", "이동 벡터를 더해 하나로 만든다", "5절 · task arithmetic", ["base", "goal", "data", "loss", "fix", "merge"], ["merge"], "**합치기**는 재학습 없이 벡터를 더한다", "domain 이동과 style 이동을 더하면 합치기 결과는 (0.5, 0.3)이다.", ["합치기"]],
      ["선택", "두 지표로 남길 checkpoint를 고른다", "6절 · ablation", ["base", "goal", "data", "loss", "fix", "merge", "pick"], ["pick"], "**후보 고르기**는 점수와 하락폭을 함께 본다", "후보 고르기는 목표 점수에서 하락폭을 뺀 utility를 쓰고, ablation으로 조건의 기여를 확인한다.", ["후보 고르기"]],
    ],
    ZOOM,
  ),
};
