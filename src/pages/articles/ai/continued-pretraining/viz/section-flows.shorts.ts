import type { ShortDiagram, ShortEdge, ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/continued-pretraining의 절 머리 흐름 그림(2절 섞기, 5절 확인). 숫자는 본문의 설명용 값이다. */
const BOXES: Record<string, Omit<ShortNode, "id">> = {
  doc: { label: "특허 문서", role: "전문 token", x: 2, y: 2 },
  ledger: { label: "입고 장부", role: "출처·중복·제외", x: 158, y: 76 },
  batch: { label: "8 대 2 배치", role: "전문과 일반", x: 2, y: 76 },
  loss: { label: "mixed loss", role: "2.2", x: 2, y: 150 },
  start: { label: "특허 문서", role: "학습을 마친 뒤", x: 2, y: 2 },
  q1: { label: "비중 0.8", role: "loss 2와 3", x: 158, y: 76 },
  q2: { label: "NLL ln 4", role: "PPL은 얼마?", x: 2, y: 76 },
  q3: { label: "10k와 30k", role: "허용 회귀 1", x: 2, y: 150 },
};

const LINKS: readonly ShortEdge[] = [
  { from: "doc", to: "ledger" },
  { from: "ledger", to: "batch" },
  { from: "batch", to: "loss" },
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

export const CP_MIXTURE: ShortExplainerSpec = {
  id: "cp-mix",
  tag: "2절 섞기",
  question: "무엇을 얼마나 섞나?",
  scenes: [
    {
      label: "장부",
      title: "먼저 다시 찾을 수 있게 적는다",
      subtitle: "2절 · manifest",
      diagram: draw(["doc", "ledger"], 2),
      takeaway: "**입고 장부**가 입력 경계를 정한다",
      narration: "특허 문서는 학습에 넣기 전에 출처, 중복 제거 revision, 평가 겹침을 입고 장부에 적는다.",
      mentions: ["특허 문서", "입고 장부"],
    },
    {
      label: "섞기",
      title: "열 칸 중 여덟이 전문 문서",
      subtitle: "2절 · 노출 비중",
      diagram: draw(["doc", "ledger", "batch"], 1),
      takeaway: "**8 대 2 배치**는 설명용 비중이다",
      narration: "장부가 고정한 문서를 전문 8, 일반 2의 8 대 2 배치로 보여 준다. 권장 비율이 아니라 계산용 값이다.",
      mentions: ["8 대 2 배치", "장부"],
    },
    {
      label: "합치기",
      title: "두 loss를 비중대로 더한다",
      subtitle: "2절 · 하나의 목표",
      diagram: draw(["doc", "ledger", "batch", "loss"], 1),
      takeaway: "줄일 값은 **mixed loss** 하나다",
      narration: "전문 loss 2에 0.8, 일반 loss 3에 0.2를 곱해 더한 mixed loss 2.2를 optimizer가 줄인다.",
      mentions: ["mixed loss", "2.2"],
    },
  ],
};

export const CP_REVIEW: ShortExplainerSpec = {
  id: "cp-review",
  tag: "5절 확인",
  question: "어떤 순서로 되짚나?",
  scenes: [
    {
      label: "비중",
      title: "첫 질문은 mixed loss",
      subtitle: "5절 · 섞기",
      diagram: draw(["start", "q1"], 2),
      takeaway: "**비중 0.8**에서 시작한다",
      narration: "특허 문서를 비중 0.8로 섞고 loss가 2와 3일 때 mixed loss가 얼마인지 먼저 계산해 본다.",
      mentions: ["특허 문서", "비중 0.8"],
    },
    {
      label: "측정",
      title: "둘째 질문은 PPL과 비교 조건",
      subtitle: "5절 · 재기",
      diagram: draw(["start", "q1", "q2"], 1),
      takeaway: "**NLL ln 4**를 PPL로 바꿔 본다",
      narration: "평균 NLL ln 4를 PPL로 바꾸고, tokenizer가 다르면 왜 견줄 수 없는지 답해 본다.",
      mentions: ["NLL ln 4", "PPL"],
    },
    {
      label: "선택",
      title: "셋째 질문은 남길 checkpoint",
      subtitle: "5절 · 고르기",
      diagram: draw(["start", "q1", "q2", "q3"], 1),
      takeaway: "**10k와 30k** 가운데 하나를 남긴다",
      narration: "10k와 30k의 이득과 회귀를 허용 회귀 1에 대 보고 남길 쪽을 고른다.",
      mentions: ["10k와 30k", "허용 회귀 1"],
    },
  ],
};
