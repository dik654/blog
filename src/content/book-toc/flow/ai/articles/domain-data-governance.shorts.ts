// 장면 1 overview, 장면 2 group-time-split, 장면 3 rights-lineage, 장면 4 coverage-release, 장면 5 self-check
import type { ShortDiagram, ShortEdge, ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/domain-data-governance. 10.3 적응 지도의 곁가지(더 읽기)이고 숫자는 본문의 설명용 가정이다. */
const ZOOM = { path: ["4권 만들기", "임베딩 검색", "적응 지도", "데이터 경계"], origin: { x: 66, y: 138 } } as const;

const BOXES: Record<string, Omit<ShortNode, "id">> = {
  map: { label: "적응 지도", role: "근거 경계 갈래", x: 2, y: 2 },
  rows: { label: "row 12개", role: "환자는 4명", x: 158, y: 76 },
  split: { label: "환자로 나눔", role: "ABC train·D test", x: 2, y: 76 },
  time: { label: "시간 순서", role: "train이 먼저", x: 2, y: 150 },
  lin: { label: "권리 경로", role: "S-17에서 v2", x: 158, y: 150 },
  cov: { label: "근거 cell", role: "9/12 = 0.75", x: 158, y: 224, tone: "store" },
  out: { label: "cell 3개", role: "주장 밖", x: 2, y: 224, tone: "warn" },
  q: { label: "세 질문", role: "다시 풀기", x: 158, y: 2 },
};

const LINKS: readonly ShortEdge[] = [
  { from: "map", to: "rows" },
  { from: "rows", to: "split" },
  { from: "split", to: "time" },
  { from: "time", to: "lin" },
  { from: "lin", to: "cov" },
  { from: "cov", to: "out" },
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
  id: "flow-datagov",
  tag: "10.3 더 읽기",
  question: "독립 근거는 몇 개일까?",
  scenes: [
    {
      label: "갈라짐",
      title: "열두 줄 뒤에는 환자 넷이 있다",
      subtitle: "1절 · 공유 원인",
      diagram: draw(["map", "rows"], 2, ZOOM),
      takeaway: "**row 12개**의 독립 단위는 환자 4명이다",
      narration: "적응 지도의 근거 경계 갈래다. 환자 네 명이 세 번씩 방문해 row 12개가 생겼지만, 새로 만날 독립 단위는 환자 4명이다.",
      mentions: ["적응 지도", "row 12개"],
    },
    {
      label: "나누기",
      title: "환자째 나누고 시간을 지킨다",
      subtitle: "2절 · group과 시간",
      diagram: draw(["map", "rows", "split", "time"], 2, ZOOM),
      takeaway: "**환자로 나눔**에 **시간 순서**를 더한다",
      narration: "환자로 나눔을 하면 A, B, C는 train에, D는 test에 들어간다. 미래를 예측할 때는 training의 마지막 기록이 test보다 앞서는 시간 순서도 지켜야 한다.",
      mentions: ["환자로 나눔", "시간 순서"],
    },
    {
      label: "권리",
      title: "원본에서 checkpoint까지 잇는다",
      subtitle: "3절 · 권리와 삭제",
      diagram: draw(["map", "rows", "split", "time", "lin"], 1, ZOOM),
      takeaway: "**권리 경로**가 있어야 삭제를 따라간다",
      narration: "source S-17에서 파생물, shard, run을 거쳐 checkpoint v2까지 권리 경로를 이어 둔다. 삭제 요청이 오면 거꾸로 따라간다.",
      mentions: ["권리 경로", "S-17"],
    },
    {
      label: "주장",
      title: "근거가 있는 9 cell까지만 말한다",
      subtitle: "4절 · 평가 범위",
      diagram: draw(["map", "rows", "split", "time", "lin", "cov", "out"], 2, ZOOM),
      takeaway: "**근거 cell**은 9/12, 나머지 **cell 3개**는 밖",
      narration: "필수 cell 12개 가운데 독립 group 30개 이상인 근거 cell은 9개라 coverage가 0.75다. 남은 cell 3개는 주장 밖에 둔다.",
      mentions: ["근거 cell", "cell 3개", "주장 밖"],
    },
    {
      label: "복습",
      title: "단위, 교집합, coverage를 되짚는다",
      subtitle: "5절 · 확인 질문",
      diagram: draw(["map", "rows", "split", "time", "lin", "cov", "out", "q"], 1, ZOOM),
      takeaway: "**세 질문**으로 주장 범위를 다시 잰다",
      narration: "세 질문은 독립 단위의 수, 환자 ID 교집합을 따로 보는 이유, coverage 값을 묻는다.",
      mentions: ["세 질문"],
    },
  ],
};
