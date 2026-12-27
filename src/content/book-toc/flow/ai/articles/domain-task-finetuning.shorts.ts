// 장면 1 overview, 장면 2 demonstration, 장면 3 response-loss, 장면 4 update-scope, 장면 5 behavior-release, 장면 6 self-check
import type { ShortDiagram, ShortEdge, ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/domain-task-finetuning. 10.3 적응 지도의 곁가지(더 읽기)이고 숫자는 본문의 설명용 가정이다. */
const ZOOM = { path: ["4권 만들기", "임베딩 검색", "적응 지도", "과제 학습"], origin: { x: 66, y: 138 } } as const;

const BOXES: Record<string, Omit<ShortNode, "id">> = {
  map: { label: "적응 지도", role: "출력 행동 갈래", x: 2, y: 2 },
  sent: { label: "의료 문장", role: "혈압·흉통 부인", x: 158, y: 76 },
  demo: { label: "한 예시", role: "JSON·거절 규칙", x: 2, y: 76 },
  loss: { label: "response 채점", role: "평균 0.467", x: 2, y: 150 },
  scope: { label: "바꿀 범위", role: "Full·LoRA·head", x: 158, y: 150 },
  v1: { label: "v1 중지", role: "사실성 0.84", x: 158, y: 224, tone: "warn" },
  v2: { label: "v2 후보", role: "네 gate 통과", x: 2, y: 224, tone: "store" },
  q: { label: "세 질문", role: "다시 풀기", x: 158, y: 2 },
};

const LINKS: readonly ShortEdge[] = [
  { from: "map", to: "sent" },
  { from: "sent", to: "demo" },
  { from: "demo", to: "loss" },
  { from: "loss", to: "scope" },
  { from: "scope", to: "v1" },
  { from: "v1", to: "v2", dir: "none", dashed: true },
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
  id: "flow-taskft",
  tag: "10.3 더 읽기",
  question: "행동은 어떻게 가르칠까?",
  scenes: [
    {
      label: "갈라짐",
      title: "아는 것과 시키는 대로 답하는 것",
      subtitle: "1절 · 출력 행동",
      diagram: draw(["map", "sent"], 2, ZOOM),
      takeaway: "**의료 문장**의 답 형식은 따로 가르친다",
      narration: "적응 지도의 출력 행동 갈래다. 의료 문장을 읽고 설명할 줄 아는 모델도 요구한 JSON schema를 어길 수 있어서, 그 행동을 예시로 가르친다.",
      mentions: ["적응 지도", "의료 문장"],
    },
    {
      label: "예시",
      title: "거절 행동까지 한 예시에 적는다",
      subtitle: "2절 · demonstration",
      diagram: draw(["map", "sent", "demo"], 1, ZOOM),
      takeaway: "**한 예시**에 정답과 거절 규칙이 함께 있다",
      narration: "의료 문장과 원하는 JSON, 근거가 없을 때의 null과 review, 채점 규칙까지 한 예시에 담아 같은 revision으로 고정한다.",
      mentions: ["한 예시", "의료 문장", "JSON"],
    },
    {
      label: "채점",
      title: "prompt는 읽고 답만 채점한다",
      subtitle: "3절 · loss mask",
      diagram: draw(["map", "sent", "demo", "loss"], 1, ZOOM),
      takeaway: "**response 채점**의 평균은 약 0.467이다",
      narration: "prompt token은 문맥으로만 읽고 response token의 오차 0.2, 0.4, 0.8만 평균한다. response 채점 결과는 약 0.467이다.",
      mentions: ["response 채점"],
    },
    {
      label: "범위",
      title: "같은 loss로 바꿀 곳만 달리한다",
      subtitle: "4절 · update scope",
      diagram: draw(["map", "sent", "demo", "loss", "scope"], 1, ZOOM),
      takeaway: "**바꿀 범위**는 학습 목표와 다른 축이다",
      narration: "무엇을 정답으로 볼지는 그대로 두고, 바꿀 범위를 Full, LoRA, head 가운데에서 비교한다.",
      mentions: ["바꿀 범위", "Full", "LoRA"],
    },
    {
      label: "판정",
      title: "형식만 맞는 v1은 멈춘다",
      subtitle: "5절 · 네 행동 gate",
      diagram: draw(["map", "sent", "demo", "loss", "scope", "v1", "v2"], 2, ZOOM),
      takeaway: "**v1 중지**, 네 문을 다 지난 **v2 후보**",
      narration: "v1은 형식이 맞아도 사실성 0.84가 기준 0.90에 못 미쳐 v1 중지다. 형식, 사실성, 거절, 일반 능력을 모두 통과한 v2 후보만 남는다.",
      mentions: ["v1 중지", "v2 후보"],
    },
    {
      label: "복습",
      title: "mask, 축, gate를 다시 푼다",
      subtitle: "6절 · 확인 질문",
      diagram: draw(["map", "sent", "demo", "loss", "scope", "v1", "v2", "q"], 1, ZOOM),
      takeaway: "**세 질문**이 채점과 판정 순서를 되짚는다",
      narration: "세 질문은 response 평균 loss, SFT와 LoRA가 다른 축인 이유, 사실성이 모자랄 때의 release 값을 묻는다.",
      mentions: ["세 질문", "response", "LoRA"],
    },
  ],
};
