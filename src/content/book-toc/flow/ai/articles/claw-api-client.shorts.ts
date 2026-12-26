// 장면 1 overview, 장면 2 anthropic, 장면 3 openai-compat, 장면 4 prompt-cache
/**
 * 글 머리 큰 그림: ai/claw-api-client(3권 6장의 사례 글). 장 흐름(chapter-cache-and-cost)의 "앞부분 캐시" 칸(C1·R0)에서 갈라지는 글이라 zoom.origin이 그 칸 가운데(222, 25)다.
 * 주인공 "요청 하나"(속이 빈 분홍 원)는 장 그림과 같은 C0·R0에 있고, 이 글에서는 weather-17이라는 날씨 요청이다.
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "앞부분 캐시", "갈라짐"], origin: { x: 222, y: 25 } } as const;
const NODES: readonly ShortNode[] = [
  { id: "req", label: "요청 하나", role: "weather-17", x: C[0], y: R[0] },
  { id: "main", label: "앞부분 캐시", role: "6장의 본 흐름", x: C[1], y: R[0] },
  { id: "br", label: "공통 모델", role: "차이를 감춘다", x: C[1], y: R[1] },
  { id: "anth", label: "block 조립", role: "stop에서 완료", x: C[0], y: R[1] },
  { id: "oai", label: "계약 테스트", role: "200은 부족", x: C[0], y: R[2] },
  { id: "cache", label: "두 cache", role: "계산과 응답", x: C[1], y: R[2] },
];
const EDGES = [
  { from: "req", to: "main" },
  { from: "main", to: "br", label: "갈라짐", dashed: true },
  { from: "br", to: "anth" },
  { from: "anth", to: "oai" },
  { from: "oai", to: "cache" },
] as const;

function upto(count: number) {
  const nodes = NODES.slice(0, count).map((node, i): ShortNode => ({ ...node, tone: i === count - 1 ? "accent" : "base" }));
  const ids = new Set(nodes.map((node) => node.id));
  const edges = EDGES.filter((edge) => ids.has(edge.from) && ids.has(edge.to));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" as const }], zoom: ZOOM, highlight: [nodes[count - 1].id] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-claw-api",
  tag: "6장 갈라짐 · API",
  question: "공급자가 달라도 같을까?",
  scenes: [
    {
      label: "공통 모델",
      title: "요청 하나를 공통 의미로 바꾼다",
      subtitle: "1절 · 공급자 차이를 감춘다",
      diagram: upto(3),
      takeaway: "**공통 모델**이 요청, event, error, usage를 받는다",
      narration: "요청 하나가 앞부분 캐시 칸에서 갈라진다. Claw의 API client는 공급자마다 다른 형식을 공통 모델로 옮겨, 런타임이 그 차이를 모르게 한다.",
      mentions: ["요청 하나", "앞부분 캐시", "공통 모델"],
    },
    {
      label: "block",
      title: "조각난 인자는 stop에서 완성된다",
      subtitle: "2절 · Anthropic stream",
      diagram: upto(4),
      takeaway: "**block 조립**은 index별로 모아 stop에서 parse한다",
      narration: "Anthropic의 block 조립은 조각난 JSON을 index별 buffer에 모은다. stop이 없는 tool 호출은 실행하지 않는다.",
      mentions: ["block 조립"],
    },
    {
      label: "계약",
      title: "HTTP 200은 호환의 증거가 아니다",
      subtitle: "3절 · OpenAI 호환",
      diagram: upto(5),
      takeaway: "**계약 테스트**로 event 순서와 usage를 맞춘다",
      narration: "OpenAI 호환이라는 이름만 믿지 않고 계약 테스트를 한다. 같은 fixture의 event 순서, call identity, usage가 맞아야 호환으로 적는다.",
      mentions: ["계약 테스트"],
    },
    {
      label: "cache",
      title: "계산 cache와 응답 cache는 다르다",
      subtitle: "4절 · side effect 주의",
      diagram: upto(6),
      takeaway: "**두 cache**는 계산 재사용과 응답 재사용이다",
      narration: "두 cache 가운데 provider 쪽은 같은 앞부분의 계산을 다시 쓰고, 로컬 쪽은 응답 JSON을 다시 돌려준다. 뒤쪽은 tool 호출을 되풀이시킬 수 있다.",
      mentions: ["두 cache"],
    },
  ],
};
