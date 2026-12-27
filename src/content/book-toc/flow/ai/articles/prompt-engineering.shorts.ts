// 장면 1 overview, 장면 2 instruction-following, 장면 3 instruction-evidence, 장면 4 prompt-layer, 장면 5 anti-patterns, 장면 6 prompt-sensitivity, 장면 7 prompt-versioning
/**
 * 글 머리 큰 그림: ai/prompt-engineering (4권 13장의 더 읽기 글). parent는 ai/llm-gateway-and-model-routing이다.
 * 구체물은 요청 하나(상담원용 고객 문의 요약). 92%·71%는 본문의 설명용 예다.
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["4권 만들기", "호출 운영", "게이트웨이"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number): ShortNode => ({ id, label, role, x, y });
const NODES: Record<string, ShortNode> = {
  req: N("req", "요청 하나", "문의 요약", C[0], R[0]),
  gw: N("gw", "게이트웨이", "본편의 칸", C[1], R[0]),
  con: N("con", "요청 계약", "네 질문", C[1], R[1]),
  fol: N("fol", "지시 따르기", "SFT·RLHF", C[0], R[1]),
  sep: N("sep", "지시와 자료", "칸을 나눔", C[0], R[2]),
  lay: N("lay", "model 설정", "근거·decoder", C[1], R[2]),
  bad: N("bad", "실패 분류", "고칠 계층", C[1], R[3]),
  phr: N("phr", "표현 흔들기", "92% 대 71%", C[0], R[3]),
  ver: N("ver", "버전 비교", "canary·rollback", C[1], R[0]),
};
type Edge = { from: string; to: string; label?: string; dashed?: boolean };
const EDGES: readonly Edge[] = [
  { from: "req", to: "fol" },
  { from: "fol", to: "con" },
  { from: "fol", to: "sep" },
  { from: "sep", to: "lay" },
  { from: "lay", to: "bad" },
  { from: "bad", to: "phr" },
  { from: "ver", to: "con", label: "다시 시험" },
];
const FIRST: readonly Edge[] = [
  { from: "req", to: "gw" },
  { from: "gw", to: "con", label: "갈라짐", dashed: true },
];

/** ids까지 그린다. fresh는 이번 장면에서 새로 더한 상자다. */
function draw(ids: readonly string[], fresh: readonly string[], base: readonly Edge[] = EDGES) {
  const nodes = ids.map((id): ShortNode => ({ ...NODES[id], tone: fresh.includes(id) ? "accent" : "base" }));
  const edges = base.filter((edge) => ids.includes(edge.from) && ids.includes(edge.to));
  const last = edges.filter((edge) => fresh.includes(edge.to) || fresh.includes(edge.from)).at(-1);
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: fresh, zoom: ZOOM };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-prompt-eng",
  tag: "13장 더 읽기",
  question: "요청에 무엇을 적나?",
  scenes: [
    {
      label: "계약",
      title: "게이트웨이 곁에서 요청의 빈칸을 채운다",
      subtitle: "1절 · 판정할 수 있는 요청",
      diagram: draw(["req", "gw", "con"], ["con"], FIRST),
      takeaway: "**요청 계약**은 네 질문을 채운 요청이다",
      narration: "요청 하나를 모델에 보내는 게이트웨이에서 갈라져, 무엇을 적어야 판정할 수 있는지를 본다. 그 답이 요청 계약이다.",
      mentions: ["요청 하나", "게이트웨이", "요청 계약"],
    },
    {
      label: "따르기",
      title: "지시를 따르는 것은 학습된 능력이다",
      subtitle: "2절 · SFT와 RLHF",
      diagram: draw(["req", "con", "fol"], ["fol"]),
      takeaway: "**지시 따르기**가 돼야 계약이 지켜진다",
      narration: "지시 따르기는 SFT와 RLHF를 거쳐 학습되며, 이것이 있어야 요청 계약에 적은 조건이 지켜진다.",
      mentions: ["지시 따르기", "SFT", "RLHF", "요청 계약"],
    },
    {
      label: "나누기",
      title: "지시와 자료를 다른 칸에 둔다",
      subtitle: "3절 · 구분 표시의 한계",
      diagram: draw(["req", "con", "fol", "sep"], ["sep"]),
      takeaway: "**지시와 자료**를 나눠도 권한은 따로다",
      narration: "지시와 자료를 label로 나눠 자료 속 문장이 지시처럼 읽히지 않게 한다. 권한은 runtime이 따로 강제한다.",
      mentions: ["지시와 자료"],
    },
    {
      label: "바깥 층",
      title: "문장 바깥의 설정과 근거도 결과를 바꾼다",
      subtitle: "4절 · prompt는 한 계층",
      diagram: draw(["req", "con", "fol", "sep", "lay"], ["lay"]),
      takeaway: "**model 설정**과 근거는 문장만으로 못 채운다",
      narration: "같은 문장도 model 설정이 바뀌면 결과가 달라지고, 없는 근거는 RAG나 tool로 보충해야 한다.",
      mentions: ["model 설정", "근거"],
    },
    {
      label: "실패",
      title: "실패는 원인이 있는 계층에서 고친다",
      subtitle: "5절 · 안티패턴",
      diagram: draw(["req", "con", "fol", "sep", "lay", "bad"], ["bad"]),
      takeaway: "**실패 분류**가 어디를 고칠지 정한다",
      narration: "실패 분류는 지시, 근거, 강제 가운데 어느 계층이 문제인지 가려 prompt만 늘리지 않게 한다.",
      mentions: ["실패 분류", "근거"],
    },
    {
      label: "표현",
      title: "표현만 바꿔도 성공률이 갈릴 수 있다",
      subtitle: "6절 · 설명용 예",
      diagram: draw(["req", "con", "fol", "sep", "lay", "bad", "phr"], ["phr"]),
      takeaway: "**표현 흔들기**로 평균과 최저를 함께 본다",
      narration: "표현 흔들기를 하면 예시 값으로 92% 대 71%처럼 갈릴 수 있어 여러 표현의 평균과 최저를 함께 보고한다.",
      mentions: ["표현 흔들기", "92% 대 71%"],
    },
    {
      label: "버전",
      title: "바꿀 때마다 같은 case로 다시 시험한다",
      subtitle: "7절 · canary와 rollback",
      diagram: draw(["req", "con", "fol", "sep", "lay", "bad", "phr", "ver"], ["ver"]),
      takeaway: "**버전 비교**를 통과해야 traffic을 늘린다",
      narration: "버전 비교는 같은 case로 다시 시험하고 canary를 지난 뒤 traffic을 늘리며, 기준선을 넘으면 rollback한다.",
      mentions: ["버전 비교", "다시 시험", "canary", "rollback"],
    },
  ],
};
