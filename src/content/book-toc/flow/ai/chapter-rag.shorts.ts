import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(4권 11장). 부 그림의 11장 칸 확대이고, 장면은 도입 1(target null) + 본문 글 4편이다.
 * 본문 대응: rag-pipeline → rag-ingestion-and-chunking → retrieval-ranking-funnel → rag-context-assembly-and-evaluation.
 * 주인공 ‘환불 질문’은 분홍 원 점이고 이 장에서는 환불 규정 질문의 모습이다. 더 읽기·사례 글은 주 흐름에 넣지 않는다.
 */
const ZOOM = { path: ["4권 만들기", "LLM 제품", "문서 RAG"], origin: { x: 222, y: 25 } } as const;
const SLOTS = [
  { id: "req", label: "환불 질문", role: "환불 규정은?", x: C[0], y: R[0] },
  { id: "a1", label: "RAG 전체", role: "찾고 답하기", x: C[1], y: R[0] },
  { id: "a2", label: "수집과 청킹", role: "원문을 조각", x: C[1], y: R[1] },
  { id: "a3", label: "검색 재정렬", role: "넓게 찾고 좁힘", x: C[0], y: R[1] },
  { id: "a4", label: "문맥 조립", role: "근거와 답 대조", x: C[0], y: R[2] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. example은 이 글에서 다룰 대상과 시작값이다. */
function focus(active: number, example?: readonly [label: string, role: string]) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    label: i === 0 && example ? example[0] : slot.label,
    role: i === 0 && example ? example[1] : slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  const edges = SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const RAG_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-rag",
  tag: "11장 RAG",
  question: "근거는 어떻게 붙이나?",
  scenes: ([
    {
      label: "질문",
      title: "바뀐 환불 규정을 묻는 질문이 온다",
      subtitle: "수집에서 평가까지",
      diagram: focus(0),
      takeaway: "**환불 질문**에 답하려면 최신 규정을 찾아야 한다",
      narration: "지난달에 바뀐 환불 규정을 묻는 질문이 왔다. 모델 가중치만으로는 최신 내용과 출처를 확인할 수 없어 문서를 거치는 길을 만든다.",
      mentions: ["환불 질문", "환불 규정"],
    },
    {
      label: "11.1",
      title: "찾은 문서를 넣고 답과 원문을 다시 잇는다",
      subtitle: "11.1 · 전체 경로 한 바퀴",
      diagram: focus(1, ["환불 질문", "환불 규정은?"]),
      takeaway: "**RAG 전체** 경로는 어디서나 끊길 수 있다",
      narration: "먼저 RAG 전체 경로를 한 번 돈다. 원문을 자르고 검색해 문맥에 넣고 답하는데, 못 찾거나 잘리거나 근거와 다르게 말하면 여전히 틀린다.",
      mentions: ["RAG 전체"],
    },
    {
      label: "11.2",
      title: "원래 위치를 알 수 있도록 문서를 자른다",
      subtitle: "11.2 · 판, 구조, 경계",
      diagram: focus(2, ["규정 원문", "환불 v17"]),
      takeaway: "**수집과 청킹**은 조각마다 출처를 남긴다",
      narration: "환불 규정이 v16에서 v17로 바뀌었다. 수집과 청킹은 제목과 표, 원문 위치를 지키며 자르고, 옛 판의 조각이 더는 검색되지 않게 한다.",
      mentions: ["수집과 청킹"],
    },
    {
      label: "11.3",
      title: "넓게 모은 뒤 비싼 판단으로 좁힌다",
      subtitle: "11.3 · 단어 검색과 의미 검색",
      diagram: focus(3, ["질의 둘", "XR-17B·로그인"]),
      takeaway: "**검색 재정렬**은 놓치지 않기가 먼저다",
      narration: "제품 코드 XR-17B는 글자가 맞아야 하고, ‘로그인이 계속 풀린다’는 같은 뜻의 다른 표현도 찾아야 한다. 검색 재정렬은 둘을 합쳐 넓게 모은 뒤, 작은 후보만 꼼꼼히 다시 줄 세운다.",
      mentions: ["검색 재정렬"],
    },
    {
      label: "11.4",
      title: "답의 주장마다 근거가 있는지 확인한다",
      subtitle: "11.4 · 조립과 실패 위치",
      diagram: focus(4, ["요청 q-732", "두 질문"]),
      takeaway: "**문맥 조립** 뒤에는 답이 근거를 썼는지 잰다",
      narration: "요청 q-732에서는 두 질문의 근거를 찾았지만 답에 근거 없는 주장도 섞였다. 문맥 조립 단계에서 어떤 근거를 남겼는지부터 살피고, 기록에서 처음 어긋난 곳을 찾는다.",
      mentions: ["문맥 조립"],
    },
  ] satisfies ShortScene[]).map(withBranches("rag")),
};
