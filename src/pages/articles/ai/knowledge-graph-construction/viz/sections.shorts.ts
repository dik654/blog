import { chain } from "../../../../../components/viz/short-rag-chain.ts";
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 절 머리의 작은 흐름 그림: ai/knowledge-graph-construction. */
export const EXTRACT_SPEC: ShortExplainerSpec = {
  id: "rag-kg-extract",
  tag: "2절 · 추출",
  question: "문장에서 무엇을 뽑나?",
  scenes: chain([
    {"label": "원문", "title": "문장 하나에서 시작한다", "subtitle": "d-22", "takeaway": "**d-22 문장**의 위치를 잃지 않는다", "narration": "d-22 문장은 M. Kim이 모바일 앱에서 오류 E401을 보고했다고 적는다.", "mentions": ["d-22 문장", "M. Kim"], "add": [["d-22 문장", "M. Kim의 보고"]]},
    {"label": "mention", "title": "대상을 가리키는 범위를 찾는다", "subtitle": "entity", "takeaway": "**mention 셋**은 아직 따로다", "narration": "M. Kim, 모바일 앱, E401을 mention 셋으로 표시한다.", "mentions": ["mention 셋", "M. Kim"], "add": [["mention 셋", "m-03·04·05"]]},
    {"label": "관계", "title": "두 mention의 연결을 판정한다", "subtitle": "relation", "takeaway": "**관계 후보**는 별도 과제로 뽑는다", "narration": "어떤 대상인지 찾은 뒤에 보고, 발생 위치 같은 관계 후보를 따로 판정한다.", "mentions": ["관계 후보"], "add": [["관계 후보", "보고·발생 위치"]]},
    {"label": "보존", "title": "source_id를 붙여 둔다", "subtitle": "재검사", "takeaway": "**source_id**가 뒤의 판정을 받친다", "narration": "source_id와 원문 범위를 남겨야 식별 판정을 다시 검사할 수 있다.", "mentions": ["source_id", "원문 범위"], "add": [["source_id", "원문 범위"]]},
  ]),
};

export const SCHEMA_SPEC: ShortExplainerSpec = {
  id: "rag-kg-schema",
  tag: "3절 · 관계 이름",
  question: "관계를 뭐라 부를까?",
  scenes: chain([
    {"label": "표현", "title": "문장의 말은 제각각이다", "subtitle": "원문 표현", "takeaway": "**원문 표현**은 그대로 질의하기 어렵다", "narration": "원문 표현은 사용한다, 보고했다처럼 문장마다 다르다.", "mentions": ["원문 표현"], "add": [["원문 표현", "사용한다·보고"]]},
    {"label": "스키마", "title": "정한 이름에 맞추거나 묶는다", "subtitle": "schema·EDC", "takeaway": "**관계 이름**이 정해지면 질의가 쉽다", "narration": "관계 이름을 미리 정한 타입에 맞추거나, EDC처럼 정의를 써서 가까운 표현을 묶는다.", "mentions": ["관계 이름", "EDC"], "add": [["관계 이름", "타입·EDC"]]},
    {"label": "근거", "title": "원문과 추출기 버전을 남긴다", "subtitle": "보존", "takeaway": "**근거**가 있어야 억지 매핑을 찾는다", "narration": "근거로 source_id와 원문 범위, extractor version을 남긴다.", "mentions": ["근거", "source_id"], "add": [["근거", "source_id·버전"]]},
  ]),
};

export const EDGE_SPEC: ShortExplainerSpec = {
  id: "rag-kg-edge",
  tag: "5절 · 저장",
  question: "edge에 무엇을 붙이나?",
  scenes: chain([
    {"label": "node", "title": "같은 ID는 한 번만 만든다", "subtitle": "MERGE", "takeaway": "**U-42**와 E401은 안정 ID로 만든다", "narration": "U-42와 E401 node는 안정 ID로 MERGE해 다시 돌려도 하나다.", "mentions": ["U-42", "E401"], "add": [["U-42", "Person node"], ["E401", "Error node"]]},
    {"label": "edge", "title": "방향 있는 관계를 잇는다", "subtitle": "reported", "takeaway": "**edge_key**가 재시도 중복을 막는다", "narration": "reported edge는 source_id를 담은 edge_key로 중복 없이 기록한다.", "mentions": ["edge_key"], "add": [["edge_key", "d-22 근거"]]},
    {"label": "triple", "title": "RDF는 triple로 적는다", "subtitle": "다른 표현", "takeaway": "**RDF triple**에 메타데이터는 따로 가리킨다", "narration": "RDF triple은 같은 사실을 적고, 관계의 출처를 붙이려면 그 주장을 가리킬 대상이 필요하다.", "mentions": ["RDF triple"], "add": [["RDF triple", "주어·술어·목적어"]]},
  ]),
};

export const STATES_SPEC: ShortExplainerSpec = {
  id: "rag-kg-states",
  tag: "7절 · 여섯 상태",
  question: "어느 순서로 검사하나?",
  scenes: chain([
    {"label": "읽기", "title": "원문을 먼저 읽는다", "subtitle": "1", "takeaway": "**원문 읽기** 때는 그래프를 안 쓴다", "narration": "원문 읽기에서는 source_id만 챙기고 공개 그래프에 쓰지 않는다.", "mentions": ["원문 읽기"], "add": [["원문 읽기", "source_id"]]},
    {"label": "추출", "title": "mention과 관계를 뽑는다", "subtitle": "2", "takeaway": "**추출**은 원문 범위를 함께 남긴다", "narration": "추출로 mention 7개와 raw relation 4개를 뽑는다.", "mentions": ["추출", "mention 7"], "add": [["추출", "mention 7"]]},
    {"label": "정규화", "title": "관계 이름을 맞춘다", "subtitle": "3", "takeaway": "**정규화**는 원문 표현을 지우지 않는다", "narration": "정규화는 자유 표현을 네 타입으로 맞춘다.", "mentions": ["정규화", "네 타입"], "add": [["정규화", "네 타입"]]},
    {"label": "식별", "title": "같은 유형만 비교한다", "subtitle": "4", "takeaway": "**식별**로 세 mention이 U-42가 된다", "narration": "식별은 근거가 이어진 Person mention 셋을 U-42로 묶는다.", "mentions": ["식별", "U-42"], "add": [["식별", "U-42"]]},
    {"label": "검증", "title": "실패 항목은 남겨 둔다", "subtitle": "5", "takeaway": "**검증** 실패분은 staging에 남는다", "narration": "검증은 유형, source_id, edge_key를 본다. 실패 항목은 staging에 남는다.", "mentions": ["검증", "edge_key"], "add": [["검증", "edge_key"]]},
    {"label": "기록", "title": "통과분만 새 버전에 쓴다", "subtitle": "6", "takeaway": "**기록**한 뒤 조회 포인터를 옮긴다", "narration": "기록 단계에서 검증된 node 5개와 edge 4개만 kg-v43에 쓰고 조회 포인터를 전환한다.", "mentions": ["기록", "kg-v43"], "add": [["기록", "kg-v43"]]},
  ]),
};

export const REVIEW_SPEC: ShortExplainerSpec = {
  id: "rag-kg-review",
  tag: "9절 · 세 질문",
  question: "무엇을 헷갈리기 쉽나?",
  scenes: chain([
    {"label": "병합", "title": "추출 직후 합치지 않는다", "subtitle": "질문 1", "takeaway": "**바로 병합?** 근거 검사가 먼저다", "narration": "바로 병합? 식별 근거를 검사하고 되돌릴 provenance가 있어야 한다.", "mentions": ["바로 병합?", "근거 검사"], "add": [["바로 병합?", "근거 검사 먼저"]]},
    {"label": "85.7%", "title": "줄인 것은 비교량이다", "subtitle": "질문 2", "takeaway": "**85.7%**는 정확도가 아니다", "narration": "85.7%는 blocking이 줄인 비교량 감소 비율이다.", "mentions": ["85.7%", "비교량 감소"], "add": [["85.7%", "비교량 감소"]]},
    {"label": "답변", "title": "그래프만으로 답이 끝나지 않는다", "subtitle": "질문 3", "takeaway": "**kg-v43** 뒤의 탐색은 다음 글 몫이다", "narration": "kg-v43을 만들었다고 multi-hop 답변까지 된 것은 아니다. 탐색은 다음 글에서 다룬다.", "mentions": ["kg-v43", "탐색"], "add": [["kg-v43", "탐색은 다음"]]},
  ]),
};

export const KGSRC_SPEC: ShortExplainerSpec = {
  id: "rag-kg-sources",
  tag: "10절 · 근거 범위",
  question: "문서는 무엇을 받치나?",
  scenes: chain([
    {"label": "정의", "title": "property graph의 용어", "subtitle": "Neo4j 문서", "takeaway": "**개념 정의**는 성능 근거가 아니다", "narration": "Neo4j 문서는 node와 관계의 개념 정의를 준다.", "mentions": ["개념 정의"], "add": [["개념 정의", "node·관계"]]},
    {"label": "방법", "title": "ER과 추출 절차", "subtitle": "survey·EDC", "takeaway": "**방법 논문**의 수치는 저자 실험이다", "narration": "방법 논문의 정밀도와 F1은 저자 실험 범위라 우리 데이터에 옮겨 쓰지 않는다.", "mentions": ["방법 논문"], "add": [["방법 논문", "저자 실험"]]},
    {"label": "표준", "title": "RDF 1.2와 검증 규칙", "subtitle": "W3C", "takeaway": "**W3C 표준**의 지원 여부는 따로 본다", "narration": "W3C 표준 문서는 triple term 초안과 SHACL 검사를 정의한다. 저장소 지원은 따로 확인한다.", "mentions": ["W3C 표준", "SHACL"], "add": [["W3C 표준", "초안과 SHACL"]]},
  ]),
};
