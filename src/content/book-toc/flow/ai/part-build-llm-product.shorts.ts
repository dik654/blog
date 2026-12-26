import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 4권 3부 ‘LLM을 제품에 붙인다’ 흐름. 권 그림의 3부 칸(C0·R1) 확대다: zoom.origin이 그 상자 가운데(66, 99)다.
 * 본문 대응: 3부의 세 장(rag → lora → llm-app-operations).
 * 주인공 ‘요청 하나’는 분홍 원 점이고 글에서는 환불 규정을 묻는 질문으로 나타난다.
 */
const ZOOM = { path: ["4권 만들기", "LLM 제품"], origin: { x: 66, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "환불 규정은?", x: C[0], y: R[0] },
  { id: "c11", label: "문서 RAG", role: "찾아서 답함", x: C[1], y: R[0] },
  { id: "c12", label: "LoRA 맞춤", role: "작은 가중치", x: C[1], y: R[1] },
  { id: "c13", label: "호출 운영", role: "분배와 방어", x: C[0], y: R[1] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. roles는 이 장면에서 바뀌는 칸의 말이다. */
function focus(active: number, roles: Partial<Record<number, string>> = {}) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    role: roles[i] ?? slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  const edges = SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const BUILD_LLM_PRODUCT_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-build-llm",
  tag: "3부 LLM 제품",
  question: "LLM을 어떻게 붙이나?",
  scenes: [
    {
      label: "질문",
      title: "모델만으로는 바뀐 규정을 알 수 없다",
      subtitle: "제품의 질문 하나",
      diagram: focus(0),
      takeaway: "**요청 하나**에 문서와 맞춤, 운영이 차례로 붙는다",
      narration: "지난달에 바뀐 환불 규정을 묻는 요청 하나가 제품에 들어온다. 모델 가중치에만 기대면 최신 내용과 출처를 확인하기 어려워 바깥에서 붙일 것이 생긴다.",
      mentions: ["요청 하나", "환불 규정"],
    },
    {
      label: "11장",
      title: "문서를 찾아 근거를 붙여 답한다",
      subtitle: "다음 층에서 확대: 11장의 글 네 편",
      diagram: focus(1),
      takeaway: "**문서 RAG**는 원문을 찾아 답과 다시 잇는다",
      narration: "11장에서 요청 하나는 문서를 먼저 거친다. 문서 RAG는 원문을 자르고 찾고 다시 줄 세운 뒤, 답의 주장마다 근거를 연결한다.",
      mentions: ["요청 하나", "문서 RAG"],
    },
    {
      label: "12장",
      title: "행동을 바꿔야 하면 작은 가중치만 학습한다",
      subtitle: "다음 층에서 확대: 12장의 글 두 편",
      diagram: focus(2, { 0: "답 형식 지켜" }),
      takeaway: "**LoRA 맞춤**은 원래 가중치를 두고 변화량만 배운다",
      narration: "문서를 붙여도 답하는 방식이 요구와 다를 수 있다. LoRA 맞춤은 원래 가중치를 고정한 채 작은 변화량만 학습하고, 확인한 묶음만 내보낸다.",
      mentions: ["LoRA 맞춤"],
    },
    {
      label: "13장",
      title: "많은 호출을 나눠 보내고 지켜본다",
      subtitle: "다음 층에서 확대: 13장의 글 네 편",
      diagram: focus(3, { 0: "몰리는 호출" }),
      takeaway: "**호출 운영**은 분배와 캐시, 관측, 방어를 맡는다",
      narration: "제품이 열리면 호출이 몰린다. 호출 운영은 여러 모델에 나눠 보내고, 같은 답은 다시 쓰고, 느린 곳을 관측하고, 넘치는 요청을 막는다.",
      mentions: ["호출 운영"],
    },
  ],
};
