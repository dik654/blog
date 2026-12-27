// 장면 1 multi-query, 장면 2 hyde, 장면 3 step-back, 장면 4 adaptive-loop, 장면 5 self-rag-crag
import { chain } from "../../../../../components/viz/short-rag-chain.ts";
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/query-transformation-and-adaptive-retrieval. 11장 곁가지(더 읽기). */
const ZOOM = { path: ["4권 만들기", "문서 RAG", "검색 재정렬", "질의 변환"], origin: { x: 66, y: 99 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-querytr",
  tag: "11장 더 읽기",
  question: "언제 질문을 바꾸나?",
  scenes: chain([
    {"label": "바꾸기", "title": "모호한 질문을 다시 쓰고 나눈다", "subtitle": "1절 · 질문 변환", "takeaway": "**질문 둘로** 나눠 근거를 따로 찾는다", "narration": "q-732는 대상이 빠졌고 요구가 둘이다. 문장을 다시 쓰고 질문 둘로 나눈다.", "mentions": ["q-732", "질문 둘로"], "add": [["q-732", "그거 자꾸 풀려"], ["질문 둘로", "설정과 보안"]]},
    {"label": "HyDE", "title": "답 비슷한 글로 검색하는 길", "subtitle": "2절 · 고르지 않은 길", "takeaway": "**가상 답변**은 근거가 아니라 검색어다", "narration": "가상 답변을 써서 그 벡터로 찾는 방법도 있다. q-732에서는 고르지 않았다.", "mentions": ["가상 답변", "q-732"], "add": [["가상 답변", "검색용 벡터"]]},
    {"label": "원리", "title": "한 걸음 물러나 원리를 묻는다", "subtitle": "3절 · step-back", "takeaway": "**상위 원리** 묻기의 검증은 추론 과제다", "narration": "상위 원리를 먼저 묻는 방법의 논문 수치는 추론 과제 결과라서 검색 회수율은 따로 잰다.", "mentions": ["상위 원리"], "add": [["상위 원리", "추론 과제 검증"]]},
    {"label": "재검색", "title": "충분하거나 한도면 멈춘다", "subtitle": "4절 · 루프", "takeaway": "**재검색 루프**는 종료 이유를 남긴다", "narration": "재검색 루프가 d-17과 d-04를 얻어 반복 1에서 끝나고, 종료 이유를 기록한다.", "mentions": ["재검색 루프"], "add": [["재검색 루프", "d-17·d-04"]]},
    {"label": "판정", "title": "누가 검색 상태를 바꾸는가", "subtitle": "5절 · Self-RAG와 CRAG", "takeaway": "**판정 주체**는 하나여야 한다", "narration": "Self-RAG는 모델 안 토큰이, CRAG는 외부 평가기가 판정한다. 판정 주체는 하나로 정한다.", "mentions": ["판정 주체"], "add": [["판정 주체", "하나로 정함"]]},
  ], ZOOM),
};
