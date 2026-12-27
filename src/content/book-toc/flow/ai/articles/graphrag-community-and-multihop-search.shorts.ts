// 장면 1 problem, 장면 2 index, 장면 3 community, 장면 4 search-modes, 장면 5 local-search, 장면 6 global-and-drift, 장면 7 multihop, 장면 8 evidence
import { chain } from "../../../../../components/viz/short-rag-chain.ts";
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/graphrag-community-and-multihop-search. 11장 곁가지(더 읽기). */
const ZOOM = { path: ["4권 만들기", "문서 RAG", "검색 재정렬", "GraphRAG"], origin: { x: 66, y: 99 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-graphrag",
  tag: "11장 더 읽기",
  question: "그래프를 어떻게 읽나?",
  scenes: chain([
    {"label": "문제", "title": "그래프만으로는 시작점이 없다", "subtitle": "1절 · kg-v43", "takeaway": "**kg-v43**에는 질문을 받을 준비가 없다", "narration": "kg-v43만으로는 질문과 가까운 entity를 찾거나 전체 주제를 요약할 수 없다.", "mentions": ["kg-v43", "질문"], "add": [["kg-v43", "node 5·edge 4"], ["질문", "q-882·883·884"]]},
    {"label": "인덱스", "title": "질문 전에 상태를 만든다", "subtitle": "2절 · indexing", "takeaway": "**검색 인덱스**는 graph보다 넓다", "narration": "검색 인덱스에는 graph, report, embedding, 원문 연결이 함께 든다.", "mentions": ["검색 인덱스"], "add": [["검색 인덱스", "네 가지 상태"]]},
    {"label": "묶음", "title": "묶음을 나누고 요약한다", "subtitle": "3절 · community", "takeaway": "**report 둘**은 분할과 다른 산출물이다", "narration": "분할한 C-A와 C-B마다 LLM이 요약해 report 둘을 만든다.", "mentions": ["report 둘"], "add": [["report 둘", "C-A와 C-B"]]},
    {"label": "선택", "title": "질문 범위에 맞는 방식을 고른다", "subtitle": "4절 · 세 방식", "takeaway": "**방식 선택**은 자동이 아니다", "narration": "방식 선택은 호출자 몫이다. v3.3.0은 질문을 보고 자동으로 고르지 않는다.", "mentions": ["방식 선택", "호출자"], "add": [["방식 선택", "호출자가 고름"]]},
    {"label": "local", "title": "entity 주변을 예산 안에 모은다", "subtitle": "5절 · local", "takeaway": "**local**은 자료를 조립해 답하게 한다", "narration": "local은 선택 entity 주변 자료를 기본 8,000 token 안에 조립한다.", "mentions": ["local", "8,000 token"], "add": [["local", "8,000 token"]]},
    {"label": "global", "title": "report를 넓게 읽는 두 길", "subtitle": "6절 · global·DRIFT", "takeaway": "**global·DRIFT**는 report에서 넓힌다", "narration": "global·DRIFT는 report에서 출발한다. global은 map-reduce, DRIFT는 후속 local 질문이다.", "mentions": ["global·DRIFT", "report에서 출발"], "add": [["global·DRIFT", "report에서 출발"]]},
    {"label": "여러 hop", "title": "관계를 합성하되 BFS는 아니다", "subtitle": "7절 · multi-hop", "takeaway": "**관계 셋 합성**은 탐색 보장이 아니다", "narration": "q-882의 답은 관계 셋 합성으로 얻는다. 정확한 hop 탐색을 보장하지는 않는다.", "mentions": ["관계 셋 합성"], "add": [["관계 셋 합성", "BFS 보장 아님"]]},
    {"label": "근거", "title": "논문과 현재 구현을 나눈다", "subtitle": "8절 · 범위", "takeaway": "**검색 인덱스** 근거는 v3.3.0에 고정한다", "narration": "검색 인덱스와 검색 방식의 현재 구현 근거는 v3.3.0 tag이고, 논문 실험은 그 데이터에만 귀속된다.", "mentions": ["검색 인덱스", "v3.3.0"], "set": {"2": "v3.3.0 기준"}},
  ], ZOOM),
};
