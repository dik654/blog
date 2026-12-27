// 장 그림의 ‘ANN 색인’ 칸에서 갈라지는 곁가지(더 읽기). 장면 1 overview, 장면 2 serialization, 장면 3 truncation, 장면 4 index-artifact,
// 장면 5 qdrant-search-quality, 장면 6 search-latency, 장면 7 index-rollout
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { story } from "../adapt-section-diagrams.ts";

/** 글 머리 큰 그림: ai/embedding-serving-contract. 구체물은 색인과 질의를 함께 묶는 세대 g42이고, 값은 본문의 예시다. */
const ZOOM = { path: ["4권 만들기", "임베딩 검색", "ANN 색인", "서빙 계약"], origin: { x: 66, y: 192 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-emb-serve",
  tag: "10장 더 읽기",
  question: "무엇을 같이 묶나?",
  scenes: story(ZOOM, [
    ["갈라짐", "색인을 만든 설정과 질의 설정이 같아야 한다", "1절 · checkpoint 밖", "**세대 g42**가 설정을 함께 묶는다", "ANN 색인을 서빙하는 자리에서 갈라져, 질의와 색인이 같은 세대 g42를 쓰게 하는 조건을 따라간다.", "ANN 색인|세대 g42", [["ANN 색인", "후보를 찾음"], ["checkpoint", "weight만으론 부족"], ["세대 g42", "설정 한 묶음"]]],
    ["직렬화", "질의와 문서는 앞머리가 다르다", "2절 · prefix", "**query:** 와 **passage:** 를 지킨다", "학습 때 쓴 prefix를 배포에서도 지켜 질문에는 query:, 문서에는 passage:를 붙인다.", "query:|passage:", [["질문", "연차 규정?"], ["query:", "질문 앞"], ["문서", "연차는 15일"], ["passage:", "문서 앞"]]],
    ["예산", "자동 token이 자리를 먼저 쓴다", "3절 · limit 512", "본문 자리는 **480칸**이다", "limit 512에서 special 2와 instruction 30을 빼면 본문 자리는 480칸이다.", "480칸|512", [["limit 512", "전체 자리"], ["자동 token", "32칸"], ["본문 480칸", "나머지"]]],
    ["색인", "크기와 세대를 함께 적는다", "4절 · 1천만 벡터", "raw 색인은 **20.48GB**다", "1천만 벡터를 1,024차원 FP16으로 두면 raw가 20.48GB이고 generation ID에 함께 기록한다.", "20.48GB|generation ID", [["1천만 벡터", "1,024차원"], ["raw 크기", "20.48GB"], ["generation ID", "입력~색인"]]],
    ["품질", "근사 검색이 놓치는 문서를 센다", "5절 · exact 대조", "**일치율 80%**는 E를 놓친 값이다", "Qdrant에서 전수와 근사를 대조하면 A~D만 겹쳐 일치율 80%이고, 정답은 라벨로 따로 잰다.", "일치율 80%|전수", [["전수 검색", "A B C D E"], ["근사 검색", "A B C D F"], ["일치율 80%", "설명용 가정"]]],
    ["지연", "한 요청의 구간을 나눠 잰다", "6절 · 요청 ID", "**p95**는 구간 합이 아니다", "요청 ID로 구간을 나눠 재되 단계별 p95를 더해 전체 p95를 만들지 않는다.", "p95|요청 ID", [["요청 ID", "한 건 추적"], ["인코더 대기", "배치·길이"], ["DB 왕복", "필터·탐색"], ["p95", "따로 직접 계산"]]],
    ["전환", "인코더와 색인을 한 쌍으로 바꾼다", "7절 · 별칭", "**되돌리기**도 둘을 함께 한다", "별칭으로 policy_v2를 가리킬 때 인코더도 함께 바꾸고 되돌리기도 한 쌍으로 한다.", "되돌리기|policy_v2", [["policy_v1", "이전 쌍"], ["policy_v2", "새 쌍"], ["별칭 전환", "원자적"], ["되돌리기", "둘 다"]]],
  ]),
};
