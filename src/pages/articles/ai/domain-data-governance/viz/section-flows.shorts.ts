import type { ShortDiagram, ShortEdge, ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/domain-data-governance의 확인 절 머리 흐름 그림. 숫자는 본문의 설명용 값이다. */
const BOXES: Record<string, Omit<ShortNode, "id">> = {
  start: { label: "row 12개", role: "방문 기록", x: 2, y: 2 },
  q1: { label: "환자 4명", role: "단위는 몇 개?", x: 158, y: 76 },
  q2: { label: "두 교집합", role: "row와 환자 ID", x: 2, y: 76 },
  q3: { label: "cell 12개", role: "9개가 통과", x: 2, y: 150 },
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

export const GOV_REVIEW: ShortExplainerSpec = {
  id: "dg-review",
  tag: "5절 확인",
  question: "무엇을 셀 수 있을까?",
  scenes: [
    {
      label: "단위",
      title: "먼저 독립 단위를 센다",
      subtitle: "5절 · 환자 수",
      diagram: draw(["start", "q1"], 2),
      takeaway: "**환자 4명**이 배포 단위인지 묻는다",
      narration: "row 12개를 만든 환자 4명을 놓고 독립 deployment unit이 몇 개인지 답해 본다.",
      mentions: ["row 12개", "환자 4명"],
    },
    {
      label: "교집합",
      title: "행 ID만 봐서는 부족하다",
      subtitle: "5절 · 누수 검사",
      diagram: draw(["start", "q1", "q2"], 1),
      takeaway: "**두 교집합**을 따로 검사한다",
      narration: "row ID와 환자 ID의 두 교집합을 왜 따로 보는지 말해 본다.",
      mentions: ["두 교집합", "row"],
    },
    {
      label: "범위",
      title: "통과한 cell의 비율을 낸다",
      subtitle: "5절 · coverage",
      diagram: draw(["start", "q1", "q2", "q3"], 1),
      takeaway: "**cell 12개** 중 9개로 coverage를 낸다",
      narration: "필수 cell 12개 가운데 9개가 최소 근거 수를 넘을 때 coverage를 계산해 본다.",
      mentions: ["cell 12개", "9개"],
    },
  ],
};
