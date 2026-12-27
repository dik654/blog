// 장면 1 overview, 장면 2 corpus-mixture, 장면 3 comparable-perplexity, 장면 4 forgetting-release, 장면 5 review
import type { ShortDiagram, ShortEdge, ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/continued-pretraining. 10.3 적응 지도의 곁가지(더 읽기)이고 숫자는 본문의 설명용 가정이다. */
const ZOOM = { path: ["4권 만들기", "임베딩 검색", "적응 지도", "추가 학습"], origin: { x: 66, y: 138 } } as const;

const BOXES: Record<string, Omit<ShortNode, "id">> = {
  map: { label: "적응 지도", role: "언어 패턴 갈래", x: 2, y: 2 },
  doc: { label: "특허 문서", role: "더 읽힐 자료", x: 158, y: 76 },
  ledger: { label: "입고 장부", role: "출처·중복 고정", x: 2, y: 76 },
  mix: { label: "mixed loss", role: "8:2로 2.2", x: 2, y: 150 },
  ppl: { label: "PPL 4", role: "네 token .25", x: 158, y: 150 },
  good: { label: "10k 선택", role: "+4 / -0.5", x: 158, y: 224, tone: "store" },
  bad: { label: "30k 탈락", role: "+4.2 / -5", x: 2, y: 224, tone: "warn" },
  q: { label: "세 질문", role: "다시 풀기", x: 158, y: 2 },
};

const LINKS: readonly ShortEdge[] = [
  { from: "map", to: "doc" },
  { from: "doc", to: "ledger" },
  { from: "ledger", to: "mix" },
  { from: "mix", to: "ppl" },
  { from: "ppl", to: "good" },
  { from: "good", to: "bad", dir: "none", dashed: true },
];

/** ids에 든 상자만 그린다. 마지막 fresh개가 이번 장면의 새 요소이고, 선은 양 끝이 모두 있을 때만 잇는다. */
function draw(ids: readonly string[], fresh: number, zoom?: ShortZoom): ShortDiagram {
  const added = ids.slice(ids.length - fresh);
  const nodes = ids.map((id): ShortNode => ({ id, ...BOXES[id], tone: added.includes(id) ? (BOXES[id].tone ?? "accent") : "base" }));
  const edges = LINKS.filter((edge) => ids.includes(edge.from) && ids.includes(edge.to));
  const last = [...edges].reverse().find((edge) => added.includes(edge.to) && edge.dir !== "none");
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], zoom, highlight: added };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cpt",
  tag: "10.3 더 읽기",
  question: "남길 checkpoint는?",
  scenes: [
    {
      label: "갈라짐",
      title: "특허 문서를 더 읽히는 길이 갈라진다",
      subtitle: "1절 · 다음 token 예측",
      diagram: draw(["map", "doc"], 2, ZOOM),
      takeaway: "**특허 문서**를 더 읽히고 checkpoint는 따로 고른다",
      narration: "적응 지도의 언어 패턴 갈래에서 이 글이 시작한다. 특허 문서를 더 읽혀 같은 방식으로 다음 token을 맞히게 하되, 어느 checkpoint를 남길지는 따로 판단한다.",
      mentions: ["적응 지도", "특허 문서"],
    },
    {
      label: "섞기",
      title: "장부를 고정하고 8대 2로 섞는다",
      subtitle: "2절 · corpus와 token 비중",
      diagram: draw(["map", "doc", "ledger", "mix"], 2, ZOOM),
      takeaway: "**입고 장부**가 먼저, **mixed loss**는 2.2다",
      narration: "특허 문서의 출처와 중복 규칙을 입고 장부에 고정한 다음 전문 8, 일반 2로 섞는다. 평균 loss 2와 3을 비중대로 더한 mixed loss는 2.2다.",
      mentions: ["입고 장부", "mixed loss"],
    },
    {
      label: "재기",
      title: "네 token에 0.25씩이면 PPL은 4",
      subtitle: "3절 · 같은 token 경계",
      diagram: draw(["map", "doc", "ledger", "mix", "ppl"], 1, ZOOM),
      takeaway: "**PPL 4**는 같은 조건에서만 비교한다",
      narration: "관측한 네 token에 모두 0.25를 주면 평균 오차는 ln 4이고 PPL 4가 나온다. tokenizer와 채점 위치가 같아야 다른 checkpoint와 견줄 수 있다.",
      mentions: ["PPL 4"],
    },
    {
      label: "고르기",
      title: "30k가 아니라 10k를 남긴다",
      subtitle: "4절 · 이득과 망각",
      diagram: draw(["map", "doc", "ledger", "mix", "ppl", "good", "bad"], 2, ZOOM),
      takeaway: "허용 회귀 1에서 **10k 선택**, **30k 탈락**",
      narration: "10k는 전문 +4에 일반 -0.5라서 통과한다. 30k는 전문 +4.2를 얻고도 일반 -5로 내려가 허용 회귀 1을 넘으므로 10k 선택, 30k 탈락이다.",
      mentions: ["10k 선택", "30k 탈락"],
    },
    {
      label: "복습",
      title: "비중, PPL, checkpoint를 다시 푼다",
      subtitle: "5절 · 확인 질문",
      diagram: draw(["map", "doc", "ledger", "mix", "ppl", "good", "bad", "q"], 1, ZOOM),
      takeaway: "**세 질문**으로 계산 순서를 되짚는다",
      narration: "마지막 세 질문은 mixed loss 계산, PPL 비교 조건, 남길 checkpoint를 차례로 묻는다.",
      mentions: ["세 질문", "mixed loss", "PPL"],
    },
  ],
};
