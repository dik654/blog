// 장면 1 overview, 장면 2 budget, 장면 3 relevance, 장면 4 position, 장면 5 cache, 장면 6 compression
/**
 * 글 머리 큰 그림: ai/context-window-optimization(3권 6장의 더 읽기 글). 장 흐름(chapter-cache-and-cost)의 "창 배치" 칸(C1·R1)에서 갈라지는 글이라 zoom.origin이 그 칸 가운데(222, 99)다.
 * 주인공 "요청 하나"(속이 빈 분홍 원)는 장 그림과 같은 C0·R0에 있다. 아래로 그 요청의 창을 검사하는 것을 한 칸씩 더한다.
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "창 배치", "갈라짐"], origin: { x: 66, y: 99 } } as const;
const NODES: readonly ShortNode[] = [
  { id: "req", label: "요청 하나", role: "128k 창", x: C[0], y: R[0] },
  { id: "main", label: "창 배치", role: "6장의 본 흐름", x: C[1], y: R[0], tone: "base" },
  { id: "br", label: "창 검사", role: "세 가지 문제", x: C[1], y: R[1] },
  { id: "budget", label: "token 장부", role: "118k · 10k", x: C[0], y: R[1] },
  { id: "noise", label: "관련 비율", role: "10%에서 5%", x: C[0], y: R[2] },
  { id: "pos", label: "근거 위치", role: "가운데 53.8%", x: C[1], y: R[2] },
  { id: "cache", label: "앞부분 재사용", role: "v7이면 새로", x: C[0], y: R[3] },
  { id: "cut", label: "줄이기", role: "요약·삭제", x: C[1], y: R[3] },
];
const EDGES = [
  { from: "req", to: "main" },
  { from: "main", to: "br", label: "갈라짐", dashed: true },
  { from: "br", to: "budget" },
  { from: "budget", to: "noise" },
  { from: "noise", to: "pos" },
  { from: "noise", to: "cache" },
  { from: "cache", to: "cut" },
] as const;

/** 앞에서부터 count개 칸을 보이고 마지막 칸을 켠다. */
function upto(count: number) {
  const nodes = NODES.slice(0, count).map((node, i): ShortNode => ({ ...node, tone: i === count - 1 ? "accent" : "base" }));
  const ids = new Set(nodes.map((node) => node.id));
  const edges = EDGES.filter((edge) => ids.has(edge.from) && ids.has(edge.to));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" as const }], zoom: ZOOM, highlight: [nodes[count - 1].id] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cw-window",
  tag: "6장 갈라짐 · 창",
  question: "창에 넣으면 다 쓰일까?",
  scenes: [
    {
      label: "세 문제",
      title: "창 배치에서 갈라져 창을 검사한다",
      subtitle: "1절 · 들어간다고 쓰이는 것은 아니다",
      diagram: upto(3),
      takeaway: "**창 검사**는 용량, 활용, 재사용을 따로 본다",
      narration: "요청 하나가 창 배치까지 왔다. 여기서 갈라져 창 검사로 간다. 128k 안에 들어갔다는 사실과 근거가 쓰인다는 사실은 세 가지 문제로 나뉜다.",
      mentions: ["요청 하나", "창 배치", "창 검사", "세 가지"],
    },
    {
      label: "장부",
      title: "답 몫 16k를 먼저 떼고 센다",
      subtitle: "2절 · 8+4+40+30+20+16",
      diagram: upto(4),
      takeaway: "**token 장부**는 118k를 쓰고 10k가 남는다",
      narration: "token 장부에는 지시, 질문, 검색 결과, 기록, 도구 결과에 답 몫까지 넣는다. 합은 118k이고 남는 것은 10k다.",
      mentions: ["token 장부", "118k", "10k"],
    },
    {
      label: "비율",
      title: "무관한 조각이 늘면 비율이 떨어진다",
      subtitle: "3절 · noise와 dilution",
      diagram: upto(5),
      takeaway: "**관련 비율**은 10%에서 5%로 낮아진다",
      narration: "맞는 조각 하나에 무관한 조각이 9개에서 19개가 되면 관련 비율이 10%에서 5%로 떨어진다. 해로운 내용이 없어도 그렇다.",
      mentions: ["관련 비율", "10%에서 5%"],
    },
    {
      label: "위치",
      title: "같은 근거도 가운데에 두면 덜 쓰인다",
      subtitle: "4절 · 20개 문서 실험",
      diagram: upto(6),
      takeaway: "**근거 위치**만 바꿔도 정확도가 75.8%에서 53.8%가 된다",
      narration: "근거 위치를 맨 앞에서 가운데로 옮기면 GPT-3.5-Turbo의 정확도가 75.8%에서 53.8%로 내려간다. 맨 끝은 63.2%다.",
      mentions: ["근거 위치", "53.8%"],
      textOnly: ["75.8%", "63.2%"],
    },
    {
      label: "재사용",
      title: "앞부분은 다시 쓰되 version을 건다",
      subtitle: "5절 · policy-v7 예",
      diagram: upto(7),
      takeaway: "**앞부분 재사용**은 최신이라는 증명이 아니다",
      narration: "앞부분 재사용은 글자가 같은 앞부분의 계산을 다시 쓴다. policy가 v7이면 key도 바꿔야 낡은 v6 계산을 받지 않는다.",
      mentions: ["앞부분 재사용", "v7"],
    },
    {
      label: "압축",
      title: "모자라면 요약하고 token을 지운다",
      subtitle: "6절 · 지운 뒤 다시 확인",
      diagram: upto(8),
      takeaway: "**줄이기** 뒤에도 필수 근거를 다시 확인한다",
      narration: "예산이 모자라면 줄이기를 한다. 근거와 기록은 요약·삭제로 줄이고, 남은 지시는 token 단위로 압축한다. 필요한 근거가 남았는지는 다시 확인한다.",
      mentions: ["줄이기", "요약·삭제"],
    },
  ],
};
