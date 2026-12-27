import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(4권 10장). 부 그림의 10장 칸 확대이고, 장면은 도입 1(target null) + 본문 글 6편이다.
 * 본문 대응: sentence-embeddings → contrastive-learning → domain-finetuning → bi-encoder-retrieval → vector-search-and-ann-indexes → embedding-evaluation.
 * 주인공 ‘요청 하나’는 분홍 원 점이고 이 장에서는 문장 하나의 모습이다. 더 읽기·사례 글은 주 흐름에 넣지 않는다.
 */
const ZOOM = { path: ["4권 만들기", "과제별 모델", "임베딩 검색"], origin: { x: 66, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "문장 하나", x: C[0], y: R[0] },
  { id: "a1", label: "문장 벡터", role: "길이 고정", x: C[1], y: R[0] },
  { id: "a2", label: "대조 학습", role: "쌍의 뜻", x: C[1], y: R[1] },
  { id: "a3", label: "적응 지도", role: "바꿀 곳 고름", x: C[0], y: R[1] },
  { id: "a4", label: "이중 인코더", role: "문서 미리 계산", x: C[0], y: R[2] },
  { id: "a5", label: "ANN 색인", role: "일부만 비교", x: C[1], y: R[2] },
  { id: "a6", label: "검색 평가", role: "정답과 비용", x: C[1], y: R[3] },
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

export const EMBEDDING_RETRIEVAL_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-embedding",
  tag: "10장 임베딩",
  question: "가까운 글은 어떻게?",
  scenes: ([
    {
      label: "문장",
      title: "문장 하나로 가까운 문서를 찾으려 한다",
      subtitle: "벡터에서 평가까지",
      diagram: focus(0),
      takeaway: "**요청 하나**는 이 장에서 문장 하나다",
      narration: "요청 하나가 문장 하나로 들어온다. 글자 그대로는 뜻이 가까운 문서를 찾기 어려워 벡터로 바꾸고, 가까움의 뜻을 가르치는 데서 출발한다.",
      mentions: ["요청 하나", "문장 하나"],
    },
    {
      label: "10.1",
      title: "token 상태를 모아 벡터 하나를 만든다",
      subtitle: "10.1 · pooling과 관계",
      diagram: focus(1),
      takeaway: "**문장 벡터**의 가까움은 학습한 관계를 뜻한다",
      narration: "encoder가 낸 token마다의 상태를 평균해 길이가 같은 문장 벡터로 만든다. 무엇이 가까워야 하는지는 pooling이 아니라 학습에 쓴 쌍이 가르친다.",
      mentions: ["문장 벡터"],
    },
    {
      label: "10.2",
      title: "가까울 쌍과 멀 쌍을 업무가 정한다",
      subtitle: "10.2 · positive와 negative",
      diagram: focus(2),
      takeaway: "**대조 학습**은 loss보다 쌍의 뜻이 먼저다",
      narration: "같은 상품의 밝은 crop은 당기고 다른 상품은 밀어낸다. 대조 학습은 이 관계를 벡터 거리로 옮기며, 확인되지 않은 쌍은 어느 쪽으로도 정하지 않는다.",
      mentions: ["대조 학습"],
    },
    {
      label: "10.3",
      title: "틀린 원인의 자리를 먼저 찾는다",
      subtitle: "10.3 · 지식, 형식, 실행",
      diagram: focus(3, { 0: "환불 조항은?" }),
      takeaway: "**적응 지도**는 가장 작은 개입을 고르게 한다",
      narration: "최신 환불 조항을 묻는 질문에 옛 규정이 나온다. 적응 지도는 부족한 것이 지식인지 말투인지 실행 조건인지 가른 뒤, 바꿀 자리를 정한다.",
      mentions: ["적응 지도", "환불"],
    },
    {
      label: "10.4",
      title: "문서 벡터는 한 번 만들어 두고 다시 쓴다",
      subtitle: "10.4 · 후보와 재정렬",
      diagram: focus(4),
      takeaway: "**이중 인코더**는 반복 계산을 앞당긴다",
      narration: "질문마다 모든 문서를 함께 읽히면 계산이 끝없이 반복된다. 이중 인코더는 문서 벡터를 미리 저장하고, 좁힌 후보만 다시 정렬한다.",
      mentions: ["이중 인코더"],
    },
    {
      label: "10.5",
      title: "백만 문서를 다 보지 않고 가까운 것을 찾는다",
      subtitle: "10.5 · IVF와 PQ",
      diagram: focus(5, { 0: "충전 오류" }),
      takeaway: "**ANN 색인**은 비교를 줄이고 놓칠 위험을 진다",
      narration: "배터리 충전 오류를 문서 백만 개에서 찾는다고 하자. ANN 색인은 가까운 구역만 열고 벡터를 짧게 줄이는데, 그만큼 정답이 후보 밖에 남을 수 있다.",
      mentions: ["ANN 색인", "충전 오류"],
    },
    {
      label: "10.6",
      title: "정답 집합을 먼저 고정하고 점수를 낸다",
      subtitle: "10.6 · recall, NDCG, 비용",
      diagram: focus(6, { 0: "연차는 며칠?" }),
      takeaway: "**검색 평가**는 품질과 비용을 함께 놓고 고른다",
      narration: "연차를 묻는 질문에는 정답 문서가 둘일 수 있다. 검색 평가는 그 집합을 먼저 정하고 recall과 순위를 잰 뒤, 지연과 메모리까지 견준다.",
      mentions: ["검색 평가", "연차"],
    },
  ] satisfies ShortScene[]).map(withBranches("embedding-retrieval")),
};
