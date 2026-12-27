// 장면 1 problem, 장면 2 extraction, 장면 3 schema-guided-extraction, 장면 4 dedup, 장면 5 property-graph, 장면 6 validation, 장면 7 pipeline, 장면 8 graph-traversal, 장면 9 review, 장면 10 evidence
import { chain } from "../../../../../components/viz/short-rag-chain.ts";
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/knowledge-graph-construction. 11장 곁가지(더 읽기). */
const ZOOM = { path: ["4권 만들기", "문서 RAG", "수집과 청킹", "지식 그래프"], origin: { x: 222, y: 99 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-kgbuild",
  tag: "11장 더 읽기",
  question: "흩어진 사실을 어떻게 잇나?",
  scenes: chain([
    {"label": "문제", "title": "같은 사람이 세 표기로 흩어졌다", "subtitle": "1절 · 원문", "takeaway": "**문서 세 건**의 사실을 잇고 원문은 남긴다", "narration": "문서 세 건에 같은 사람이 다른 표기로 나온다. 원문을 버리지 않고 이어야 한다.", "mentions": ["문서 세 건"], "add": [["문서 세 건", "d-17·22·31"]]},
    {"label": "추출", "title": "표현과 관계를 원문에 묶는다", "subtitle": "2절 · extraction", "takeaway": "**mention 7**개는 아직 합치지 않는다", "narration": "mention 7개와 관계 후보 4개를 원문 위치와 함께 뽑는다.", "mentions": ["mention 7", "관계 후보 4"], "add": [["mention 7", "관계 후보 4"]]},
    {"label": "이름", "title": "자유 표현을 관계 이름에 맞춘다", "subtitle": "3절 · schema", "takeaway": "**관계 이름**을 맞춰야 질의할 수 있다", "narration": "관계 이름을 usesAccount, reported 같은 네 타입으로 맞추고 원문 표현은 남긴다.", "mentions": ["관계 이름"], "add": [["관계 이름", "네 타입"]]},
    {"label": "식별", "title": "세 표기를 U-42로 묶는다", "subtitle": "4절 · resolution", "takeaway": "**U-42** 하나에 근거 있는 표기만 모은다", "narration": "Person mention 셋을 근거에 따라 U-42 하나로 묶는다.", "mentions": ["U-42"], "add": [["U-42", "mention 셋"]]},
    {"label": "그래프", "title": "대상과 관계에 근거를 붙인다", "subtitle": "5절 · property graph", "takeaway": "**node 5·edge 4**에 source_id가 남는다", "narration": "node 5·edge 4를 기록하며 edge에 source_id와 추출 버전을 남긴다.", "mentions": ["node 5·edge 4"], "add": [["node 5·edge 4", "출처 보존"]]},
    {"label": "검증", "title": "검사 전에는 공개본을 안 바꾼다", "subtitle": "6절 · staging", "takeaway": "**staging** 통과분만 조회 경로가 본다", "narration": "staging에 쓰고 유형·source_id·중복 키를 검사한 뒤에 조회 경로를 옮긴다.", "mentions": ["staging"], "add": [["staging", "검사 뒤 전환"]]},
    {"label": "절차", "title": "여섯 상태를 거쳐 버전이 된다", "subtitle": "7절 · pipeline", "takeaway": "**kg-v43**까지 상태마다 검사할 수 있다", "narration": "원문부터 기록까지 여섯 상태를 거쳐 kg-v43이 된다.", "mentions": ["kg-v43"], "add": [["kg-v43", "새 버전"]]},
    {"label": "탐색", "title": "문서 하나에 없던 답이 생긴다", "subtitle": "8절 · 다음 검색", "takeaway": "**두 경로**가 만나 답을 만든다", "narration": "tenant-a 쪽과 오류 쪽 두 경로가 U-42에서 만난다. 탐색과 문맥화는 다음 글의 몫이다.", "mentions": ["두 경로", "U-42"], "add": [["두 경로", "U-42에서 만남"]]},
    {"label": "확인", "title": "바로 합치면 왜 안 되는가", "subtitle": "9절 · 세 질문", "takeaway": "**U-42**는 근거 검사 뒤에 생긴다", "narration": "U-42를 추출 직후에 만들면 잘못된 병합을 되돌릴 근거가 없다. 세 질문으로 되짚는다.", "mentions": ["U-42", "근거 검사"], "set": {"3": "근거 검사 뒤"}},
    {"label": "근거", "title": "정의와 방법의 범위를 나눈다", "subtitle": "10절 · 출처", "takeaway": "**node 5·edge 4** 정의는 구현 성능이 아니다", "narration": "node 5·edge 4를 설명하는 제품 문서와 논문은 정의와 방법의 근거이지 우리 데이터의 정확도 근거는 아니다.", "mentions": ["node 5·edge 4", "정의와 방법"], "set": {"4": "정의와 방법"}},
  ], ZOOM),
};
