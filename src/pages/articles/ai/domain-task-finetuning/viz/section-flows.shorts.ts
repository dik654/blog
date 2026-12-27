import type { ShortDiagram, ShortEdge, ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/domain-task-finetuning의 확인 절 머리 흐름 그림. 숫자는 본문의 설명용 값이다. */
const BOXES: Record<string, Omit<ShortNode, "id">> = {
  start: { label: "의료 문장", role: "한 예시", x: 2, y: 2 },
  q1: { label: "mask 여섯 칸", role: "NLL .2 .4 .8", x: 158, y: 76 },
  q2: { label: "SFT와 LoRA", role: "같은 축일까?", x: 2, y: 76 },
  q3: { label: "v1 점수", role: "사실성 0.84", x: 2, y: 150 },
};

const LINKS: readonly ShortEdge[] = [
  { from: "start", to: "q1" },
  { from: "q1", to: "q2" },
  { from: "q2", to: "q3" },
];

/** ids에 든 상자만 그린다. 마지막 fresh개가 이번 장면의 새 요소이고, 선은 양 끝이 모두 있을 때만 잇는다. */
function draw(ids: readonly string[], fresh: number, zoom?: ShortZoom): ShortDiagram {
  const added = ids.slice(ids.length - fresh);
  const nodes = ids.map((id): ShortNode => ({ id, ...BOXES[id], tone: added.includes(id) ? (BOXES[id].tone ?? "accent") : "base" }));
  const edges = LINKS.filter((edge) => ids.includes(edge.from) && ids.includes(edge.to));
  const last = [...edges].reverse().find((edge) => added.includes(edge.to) && edge.dir !== "none");
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], zoom, highlight: added };
}

export const TASK_REVIEW: ShortExplainerSpec = {
  id: "dtf-review",
  tag: "6절 확인",
  question: "무엇을 다시 풀까?",
  scenes: [
    {
      label: "채점",
      title: "평균 loss를 직접 계산한다",
      subtitle: "6절 · mask",
      diagram: draw(["start", "q1"], 2),
      takeaway: "**mask 여섯 칸** 중 뒤 셋만 채점한다",
      narration: "의료 문장 예시에서 mask 여섯 칸과 NLL 세 값을 보고 평균 loss를 계산해 본다.",
      mentions: ["의료 문장", "mask 여섯 칸", "NLL"],
    },
    {
      label: "두 축",
      title: "목표와 범위를 갈라 말한다",
      subtitle: "6절 · SFT와 LoRA",
      diagram: draw(["start", "q1", "q2"], 1),
      takeaway: "**SFT와 LoRA**는 답하는 질문이 다르다",
      narration: "SFT와 LoRA를 한 선택 축에 세우면 안 되는 이유를 말해 본다.",
      mentions: ["SFT와 LoRA"],
    },
    {
      label: "판정",
      title: "기준 0.90에 0.84를 대 본다",
      subtitle: "6절 · release",
      diagram: draw(["start", "q1", "q2", "q3"], 1),
      takeaway: "**v1 점수**로 release 값을 정한다",
      narration: "형식 1.00인 v1 점수에서 사실성 0.84가 기준 0.90에 못 미칠 때 release 값이 얼마인지 답해 본다.",
      mentions: ["v1 점수", "사실성 0.84"],
    },
  ],
};
