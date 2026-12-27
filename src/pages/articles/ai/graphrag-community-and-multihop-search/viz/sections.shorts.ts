import { chain } from "../../../../../components/viz/short-rag-chain.ts";
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 절 머리의 작은 흐름 그림: ai/graphrag-community-and-multihop-search. */
export const INDEX_SPEC: ShortExplainerSpec = {
  id: "rag-gr-index",
  tag: "2절 · 인덱스",
  question: "질문 전에 무엇이 있나?",
  scenes: chain([
    {"label": "graph", "title": "관계와 출처", "subtitle": "상태 1", "takeaway": "**graph**는 관계와 source_id를 담는다", "narration": "graph에는 entity, relationship, source_id가 있다.", "mentions": ["graph", "source_id"], "add": [["graph", "source_id"]]},
    {"label": "report", "title": "묶음별 LLM 요약", "subtitle": "상태 2", "takeaway": "**report**는 community마다 만든다", "narration": "report는 community마다 LLM이 만든 요약이고 level과 rank가 붙는다.", "mentions": ["report", "level"], "add": [["report", "level·rank"]]},
    {"label": "embedding", "title": "시작점 후보", "subtitle": "상태 3", "takeaway": "**embedding**이 질문과 entity를 잇는다", "narration": "embedding은 질문과 가까운 시작 entity를 찾는 데 쓴다.", "mentions": ["embedding", "시작 entity"], "add": [["embedding", "시작 entity"]]},
    {"label": "원문", "title": "entity에서 조각으로", "subtitle": "상태 4", "takeaway": "**text unit**으로 원문에 돌아간다", "narration": "text unit 매핑이 entity에서 원문 조각으로 돌아가는 길이다.", "mentions": ["text unit", "원문 조각"], "add": [["text unit", "원문 조각"]]},
  ]),
};

export const MODES_SPEC: ShortExplainerSpec = {
  id: "rag-gr-modes",
  tag: "4절 · 검색 방식",
  question: "어떤 질문에 무엇을?",
  scenes: chain([
    {"label": "local", "title": "특정 대상을 묻는 질문", "subtitle": "q-882", "takeaway": "**local**은 특정 대상에서 출발한다", "narration": "q-882처럼 특정 entity를 묻는 질문은 local이 맞는다.", "mentions": ["local", "entity"], "add": [["local", "특정 entity"]]},
    {"label": "global", "title": "자료 전체를 묻는 질문", "subtitle": "q-883", "takeaway": "**global**은 출발 entity가 없다", "narration": "q-883처럼 자료 전체를 묻는 질문은 global이 report를 종합한다.", "mentions": ["global", "자료 전체"], "add": [["global", "자료 전체"]]},
    {"label": "DRIFT", "title": "넓게 시작해 파고든다", "subtitle": "q-884", "takeaway": "**DRIFT**는 report에서 세부로 간다", "narration": "q-884는 DRIFT가 report에서 시작해 후속 local 질문으로 내려간다.", "mentions": ["DRIFT"], "add": [["DRIFT", "넓게→세부"]]},
    {"label": "고르기", "title": "자동 router는 없다", "subtitle": "호출자", "takeaway": "**호출자**가 method를 고른다", "narration": "v3.3.0은 별도 method를 제공하고 자동 선택 정책은 호출자 계층이 맡는다.", "mentions": ["호출자", "method"], "add": [["호출자", "method 선택"]]},
  ]),
};

export const GRSRC_SPEC: ShortExplainerSpec = {
  id: "rag-gr-sources",
  tag: "8절 · 근거 범위",
  question: "어디까지가 사실인가?",
  scenes: chain([
    {"label": "논문", "title": "global 요약 실험", "subtitle": "2024", "takeaway": "**2024 논문** 수치는 그 데이터의 것이다", "narration": "2024 논문은 두 corpus에서 global 질문을 평가했다.", "mentions": ["2024 논문", "corpus"], "add": [["2024 논문", "두 corpus 실험"]]},
    {"label": "문서", "title": "현재 query method", "subtitle": "v3.3.0", "takeaway": "**v3.3.0 문서**가 현재 method를 정한다", "narration": "v3.3.0 문서는 local, global, DRIFT, basic을 적는다.", "mentions": ["v3.3.0 문서"], "add": [["v3.3.0 문서", "네 method"]]},
    {"label": "소스", "title": "기본 인자", "subtitle": "v3.3.0", "takeaway": "**v3.3.0 소스**에서 기본 예산을 읽었다", "narration": "v3.3.0 소스에서 8,000과 50%·25% 기본 인자를 확인했다.", "mentions": ["v3.3.0 소스"], "add": [["v3.3.0 소스", "8,000·50·25%"]]},
    {"label": "가정", "title": "설명용 값은 측정이 아니다", "subtitle": "이 글", "takeaway": "**설명용 값**은 측정 결과가 아니다", "narration": "kg-v43과 Q=0.21875, point 점수 83·91은 설명용 값이다.", "mentions": ["설명용 값", "Q=0.21875"], "add": [["설명용 값", "Q=0.21875"]]},
  ]),
};
