// 장면 1 overview, 장면 2 prompt-roles, 장면 3 prompt-template, 장면 4 few-shot, 장면 5 example-selection, 장면 6 example-order, 장면 7 example-cost
/**
 * 글 머리 큰 그림: ai/prompt-few-shot (4권 13장의 더 읽기 글). parent는 ai/llm-gateway-and-model-routing이다.
 * 구체물은 요청 하나(고객 감정 분류). pool 500·top-5·순서 6가지는 본문 값이다.
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["4권 만들기", "호출 운영", "게이트웨이"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number): ShortNode => ({ id, label, role, x, y });
const NODES: Record<string, ShortNode> = {
  req: N("req", "요청 하나", "감정 분류", C[0], R[0]),
  gw: N("gw", "게이트웨이", "본편의 칸", C[1], R[0]),
  demo: N("demo", "예시 한 쌍", "입력 → 출력", C[1], R[1]),
  role: N("role", "메시지 역할", "system·user", C[0], R[1]),
  tpl: N("tpl", "template", "빈칸 채우기", C[0], R[2]),
  icl: N("icl", "few-shot", "weight 그대로", C[1], R[2]),
  sel: N("sel", "예시 고르기", "500에서 top-5", C[1], R[3]),
  ord: N("ord", "순서 흔들기", "순서 6가지", C[0], R[3]),
  cost: N("cost", "반복 비용", "요청마다", C[1], R[0]),
};
type Edge = { from: string; to: string; label?: string; dashed?: boolean };
const EDGES: readonly Edge[] = [
  { from: "req", to: "role" },
  { from: "role", to: "demo" },
  { from: "role", to: "tpl" },
  { from: "tpl", to: "icl" },
  { from: "icl", to: "sel" },
  { from: "sel", to: "ord" },
  { from: "cost", to: "demo", label: "매번" },
];
const FIRST: readonly Edge[] = [
  { from: "req", to: "gw" },
  { from: "gw", to: "demo", label: "갈라짐", dashed: true },
];

/** ids까지 그린다. fresh는 이번 장면에서 새로 더한 상자다. */
function draw(ids: readonly string[], fresh: readonly string[], base: readonly Edge[] = EDGES) {
  const nodes = ids.map((id): ShortNode => ({ ...NODES[id], tone: fresh.includes(id) ? "accent" : "base" }));
  const edges = base.filter((edge) => ids.includes(edge.from) && ids.includes(edge.to));
  const last = edges.filter((edge) => fresh.includes(edge.to) || fresh.includes(edge.from)).at(-1);
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: fresh, zoom: ZOOM };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-prompt-fs",
  tag: "13장 더 읽기",
  question: "예시는 무엇을 바꾸나?",
  scenes: [
    {
      label: "한 쌍",
      title: "게이트웨이 곁에서 요청에 예시를 싣는다",
      subtitle: "1절 · 예시 한 개의 모양",
      diagram: draw(["req", "gw", "demo"], ["demo"], FIRST),
      takeaway: "**예시 한 쌍**은 이번 요청의 조건이다",
      narration: "요청 하나를 보내는 게이트웨이에서 갈라져, 그 요청에 예시 한 쌍을 실으면 무엇이 바뀌는지를 본다.",
      mentions: ["요청 하나", "게이트웨이", "예시 한 쌍"],
    },
    {
      label: "역할",
      title: "고정 규칙과 이번 입력의 자리가 다르다",
      subtitle: "2절 · system과 user",
      diagram: draw(["req", "demo", "role"], ["role"]),
      takeaway: "**메시지 역할**이 예시가 놓일 자리를 정한다",
      narration: "메시지 역할은 고정 규칙을 system에, 이번 입력을 user에 두고 예시를 그 곁에 놓게 한다.",
      mentions: ["메시지 역할", "system", "user"],
    },
    {
      label: "치환",
      title: "template의 빈칸에 예시와 입력을 채운다",
      subtitle: "3절 · 변수 치환",
      diagram: draw(["req", "demo", "role", "tpl"], ["tpl"]),
      takeaway: "**template**은 뼈대를 두고 예시만 갈아 끼운다",
      narration: "template은 이름 붙은 빈칸을 채워 최종 문자열을 만들어, 예시 개수만 바꾼 비교를 하게 한다.",
      mentions: ["template"],
    },
    {
      label: "ICL",
      title: "바뀌는 것은 context이고 weight는 그대로다",
      subtitle: "4절 · 경계와 coverage",
      diagram: draw(["req", "demo", "role", "tpl", "icl"], ["icl"]),
      takeaway: "**few-shot**은 학습이 아니라 이번 조건이다",
      narration: "few-shot은 weight를 바꾸지 않고 이번 context의 예시로 동작을 조건화한다.",
      mentions: ["few-shot", "weight"],
    },
    {
      label: "고르기",
      title: "요청마다 닮은 예시를 찾을 수도 있다",
      subtitle: "5절 · 무작위와 유사도",
      diagram: draw(["req", "demo", "role", "tpl", "icl", "sel"], ["sel"]),
      takeaway: "**예시 고르기**는 관련성과 지연의 맞바꿈이다",
      narration: "예시 고르기에서 500에서 top-5를 검색하면 관련성은 오르고 지연이 더해진다. 평가 묶음과는 갈라 둔다.",
      mentions: ["예시 고르기", "500에서 top-5"],
    },
    {
      label: "순서",
      title: "같은 세 예시도 순서는 여섯 가지다",
      subtitle: "6절 · 기준선과 비교",
      diagram: draw(["req", "demo", "role", "tpl", "icl", "sel", "ord"], ["ord"]),
      takeaway: "**순서 흔들기**로 한 순서의 요행을 거른다",
      narration: "순서 흔들기는 순서 6가지를 zero-shot 기준선과 비교해 마지막 예시에 끌리는지 본다.",
      mentions: ["순서 흔들기", "순서 6가지"],
    },
    {
      label: "비용",
      title: "예시 token은 요청마다 되풀이된다",
      subtitle: "7절 · 다른 방법과 비교",
      diagram: draw(["req", "demo", "role", "tpl", "icl", "sel", "ord", "cost"], ["cost"]),
      takeaway: "**반복 비용**이 크면 다른 방법을 견준다",
      narration: "반복 비용은 예시가 매번 다시 처리되는 데서 나오며, 요청량이 크면 fine-tuning과 비교한다.",
      mentions: ["반복 비용", "매번"],
    },
  ],
};
