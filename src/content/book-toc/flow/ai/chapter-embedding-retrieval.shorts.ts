import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(4권 10장). 부 그림의 10장 칸 확대이고, 장면은 도입 1(target null) + 본문 글 6편이다.
 * 본문 대응: sentence-embeddings → contrastive-learning → domain-finetuning → bi-encoder-retrieval → vector-search-and-ann-indexes → embedding-evaluation.
 * 주인공 ‘검색 문장’은 분홍 원 점이고 이 장에서는 문장 하나의 모습이다. 더 읽기·사례 글은 주 흐름에 넣지 않는다.
 */
const ZOOM = { path: ["4권 만들기", "과제별 모델", "임베딩 검색"], origin: { x: 66, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "검색 문장", role: "문장 하나", x: C[0], y: R[0] },
  { id: "a1", label: "문장 벡터", role: "길이 고정", x: C[1], y: R[0] },
  { id: "a2", label: "대조 학습", role: "쌍의 뜻", x: C[1], y: R[1] },
  { id: "a3", label: "적응 지도", role: "바꿀 곳 고름", x: C[0], y: R[1] },
  { id: "a4", label: "이중 인코더", role: "문서 미리 계산", x: C[0], y: R[2] },
  { id: "a5", label: "ANN 색인", role: "일부만 비교", x: C[1], y: R[2] },
  { id: "a6", label: "임베딩 평가", role: "정답과 비용", x: C[1], y: R[3] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 입력과 현재 칸을 함께 강조하고 바로 이웃할 때만 잇는다. example은 이 글에서 다룰 대상과 시작값이다. */
function focus(active: number, example?: readonly [label: string, role: string]) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    label: i === 0 && example ? example[0] : slot.label,
    role: i === 0 && example ? example[1] : slot.role,
    tone: i === 0 || i === active ? "accent" : "muted",
  }));
  const edges = active === 1 || active === 2 ? [{ from: "req", to: SLOTS[active].id }] : [];
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: active ? ["req", SLOTS[active].id] : ["req"] };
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
      takeaway: "**검색 문장**을 벡터로 바꿔 뜻이 가까운 문서를 찾는다",
      narration: "문장 하나를 입력하면 표현이 달라도 뜻이 가까운 문서를 찾아야 한다. 어떤 쌍을 가깝게 볼지부터 정하고 그 관계를 벡터로 나타낸다.",
      mentions: ["검색 문장", "문장 하나"],
    },
    {
      label: "10.1",
      title: "token 상태를 모아 벡터 하나를 만든다",
      subtitle: "10.1 · pooling과 관계",
      diagram: focus(1, ["문장 쌍", "문장 A와 B"]),
      takeaway: "**문장 벡터**의 가까움은 학습한 관계를 뜻한다",
      narration: "encoder가 낸 token마다의 상태를 평균해 길이가 같은 문장 벡터로 만든다. 무엇이 가까워야 하는지는 pooling이 아니라 학습에 쓴 쌍이 가르친다.",
      mentions: ["문장 벡터"],
    },
    {
      label: "10.2",
      title: "SKU-42의 정면 사진을 다른 사진 세 장과 비교한다",
      subtitle: "10.2 · positive와 negative",
      diagram: focus(2, ["기준 사진", "SKU-42 정면"]),
      takeaway: "**대조 학습**은 loss보다 쌍의 뜻이 먼저다",
      narration: "대조 학습에서는 같은 상품의 밝은 사진에서 일부를 잘라 낸 이미지의 벡터는 가깝게, 다른 상품의 벡터는 멀게 둔다. 같은 상품인지 확인되지 않은 사진은 판단을 미룬다.",
      mentions: ["대조 학습"],
    },
    {
      label: "10.3",
      title: "틀린 원인의 자리를 먼저 찾는다",
      subtitle: "10.3 · 지식, 형식, 실행",
      diagram: focus(3, ["환불 질문", "환불 조항은?"]),
      takeaway: "**적응 지도**는 가장 작은 개입을 고르게 한다",
      narration: "최신 환불 조항을 묻는 질문에 옛 규정이 나온다. 적응 지도는 부족한 것이 지식인지 말투인지 실행 조건인지 가른 뒤, 바꿀 자리를 정한다.",
      mentions: ["적응 지도", "환불"],
    },
    {
      label: "10.4",
      title: "문서 벡터는 한 번 만들어 두고 다시 쓴다",
      subtitle: "10.4 · 후보와 재정렬",
      diagram: focus(4, ["검색 질문", "새 질문 하나"]),
      takeaway: "**이중 인코더**가 후보를 고르면 재정렬 모델이 순서를 고친다",
      narration: "이중 인코더로 문서 벡터를 미리 만들어 둔다. 새 질문이 오면 질문 벡터와 가까운 문서만 후보로 고른다. 재정렬 모델은 질문과 각 후보를 함께 읽고 순서를 고친다.",
      mentions: ["이중 인코더"],
    },
    {
      label: "10.5",
      title: "백만 문서를 다 보지 않고 가까운 것을 찾는다",
      subtitle: "10.5 · IVF와 PQ",
      diagram: focus(5, ["검색어", "충전 오류"]),
      takeaway: "**ANN 색인**은 비교를 줄이고 놓칠 위험을 진다",
      narration: "배터리 충전 오류를 문서 백만 개에서 찾는다고 하자. ANN 색인은 가까운 구역만 열고 벡터를 짧게 줄이는데, 그만큼 정답이 후보 밖에 남을 수 있다.",
      mentions: ["ANN 색인", "충전 오류"],
    },
    {
      label: "10.6",
      title: "정답 집합을 먼저 고정하고 점수를 낸다",
      subtitle: "10.6 · recall, NDCG, 비용",
      diagram: focus(6, ["평가 질문", "연차는 며칠?"]),
      takeaway: "**임베딩 평가**에서는 검색 품질과 비용을 함께 본다",
      narration: "연차를 묻는 질문에 답하는 문서가 A와 B라고 하자. 임베딩 평가에서는 두 문서 중 몇 개를 찾았는지, 각각 몇 위에 나왔는지 잰다. 지연 시간과 메모리 사용량도 비교한다.",
      mentions: ["임베딩 평가", "연차"],
    },
  ] satisfies ShortScene[]).map(withBranches("embedding-retrieval")),
};
