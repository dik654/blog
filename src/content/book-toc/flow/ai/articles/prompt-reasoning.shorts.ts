// 장면 1 overview, 장면 2 chain-of-thought, 장면 3 self-consistency, 장면 4 faithfulness
/**
 * 글 머리 큰 그림: ai/prompt-reasoning(3권 4장의 더 읽기 글. 장 흐름(chapter-reasoning-with-tools)의 "더 생각하기" 칸에서 갈라진다. 한 문제의 풀이 경로가 답 집계와 설명 점검을 지난다.)
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "더 생각하기", "갈라짐"], origin: { x: 222, y: 25 } } as const;
const NODES: Record<string, ShortNode> = {
  req: { id: "req", label: "풀이 과정", role: "답이 나오는 길", x: C[0], y: R[0] },
  main: { id: "main", label: "더 생각하기", role: "4장의 본 흐름", x: C[1], y: R[0] },
  br: { id: "br", label: "풀이와 판정", role: "셋을 분리", x: C[1], y: R[1] },
  s: { id: "s", label: "중간 풀이", role: "식과 상태", x: C[0], y: R[1] },
  v: { id: "v", label: "답 집계", role: "42가 4표", x: C[0], y: R[2] },
  f: { id: "f", label: "설명 점검", role: "단서를 말하나", x: C[1], y: R[2] },
};
const EDGES: readonly { from: string; to: string; label?: string; dashed?: boolean }[] = [
  { from: "req", to: "main" },
  { from: "main", to: "br", label: "갈라짐", dashed: true },
  { from: "br", to: "s" },
  { from: "s", to: "v" },
  { from: "v", to: "f" },
];

/** ids까지 그린다. fresh는 이번 장면에서 새로 더한 상자, warn은 함정 색 상자다. */
function draw(ids: readonly string[], fresh: readonly string[], warn: readonly string[] = []) {
  const nodes = ids.map((id): ShortNode => ({ ...NODES[id], tone: warn.includes(id) ? "warn" : fresh.includes(id) ? "accent" : "base" }));
  const edges = EDGES.filter((edge) => ids.includes(edge.from) && ids.includes(edge.to));
  const last = edges.filter((edge) => fresh.includes(edge.to)).at(-1);
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: fresh, zoom: ZOOM };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-pr-paths",
  tag: "4장 갈라짐 · 추론",
  question: "풀이를 언제 믿나?",
  scenes: [
    {
      label: "분리",
      title: "풀이, 답, 판정은 서로 다른 것이다",
      subtitle: "1절 · 풀이 경계",
      diagram: draw(["req", "main", "br"], ["req", "main", "br"]),
      takeaway: "**풀이와 판정**을 섞지 않는 것이 출발점이다",
      narration: "더 생각하기에서 살펴본 풀이와 판정을 구분한다. 풀이 과정을 적은 문장, 최종 답, 외부에서 내린 판정은 서로 다르다.",
      mentions: ["풀이 과정", "더 생각하기", "풀이와 판정"],
    },
    {
      label: "풀이",
      title: "중간 식을 만들게 유도한다",
      subtitle: "2절 · CoT",
      diagram: draw(["req", "main", "br", "s"], ["s"]),
      takeaway: "**중간 풀이**는 정답 증명서가 아니다",
      narration: "CoT는 식과 상태를 담은 중간 풀이를 끌어내지만, 맞는지는 밖에서 확인해야 한다.",
      mentions: ["중간 풀이", "식"],
    },
    {
      label: "집계",
      title: "여러 풀이의 답만 세어 고른다",
      subtitle: "3절 · self-consistency",
      diagram: draw(["req", "main", "br", "s", "v"], ["v"]),
      takeaway: "**답 집계**에서 42가 4표를 얻어도 증명은 아니다",
      narration: "답 집계는 일곱 풀이의 최종 답을 세어 42를 고른다. 같은 잘못된 전제를 함께 가질 수 있다.",
      mentions: ["답 집계", "42"],
    },
    {
      label: "설명",
      title: "설명이 답에 영향을 준 단서를 말하나",
      subtitle: "4절 · faithfulness",
      diagram: draw(["req", "main", "br", "s", "v", "f"], ["f"]),
      takeaway: "**설명 점검**은 설명과 실제 원인을 따로 잰다",
      narration: "설명 점검은 편향 단서를 넣어 답이 바뀔 때 설명이 그 단서를 말하는지 본다.",
      mentions: ["설명 점검", "단서"],
    },
  ],
};
