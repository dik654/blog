import { chain } from "../../../../../components/viz/short-rag-chain.ts";
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 절 머리의 작은 흐름 그림: ai/query-transformation-and-adaptive-retrieval. */
export const CHOOSE_SPEC: ShortExplainerSpec = {
  id: "rag-q-choose",
  tag: "1절 · 변환 선택",
  question: "무엇을 바꿔 묻나?",
  scenes: chain([
    {"label": "실패", "title": "첫 검색의 실패 모양을 본다", "subtitle": "q-732", "takeaway": "**첫 검색**은 근거를 하나도 못 찾았다", "narration": "첫 검색은 필요한 근거 두 건 중 하나도 찾지 못했다.", "mentions": ["첫 검색"], "add": [["첫 검색", "근거 0 / 2"]]},
    {"label": "재작성", "title": "생략된 대상을 채워 다시 쓴다", "subtitle": "rewriting", "takeaway": "**다시 쓰기**가 빠진 대상을 채운다", "narration": "직전 대화의 XR-17B 앱을 넣어 다시 쓰기를 한다.", "mentions": ["다시 쓰기", "XR-17B"], "add": [["다시 쓰기", "XR-17B 앱"]]},
    {"label": "분해", "title": "요구 둘을 질문 둘로 나눈다", "subtitle": "decomposition", "takeaway": "**질문 나누기**로 근거를 따로 모은다", "narration": "설정 위치와 보안 영향은 다른 답이라 질문 나누기를 고른다.", "mentions": ["질문 나누기"], "add": [["질문 나누기", "설정·보안"]]},
    {"label": "합치기", "title": "두 결과를 합친다", "subtitle": "합집합", "takeaway": "**합집합**의 회수율이 2/2다", "narration": "두 질문의 결과를 합집합으로 모으면 d-17과 d-04가 모두 남는다. 회수율은 사후 평가값이다.", "mentions": ["합집합", "d-17", "d-04"], "add": [["합집합", "d-17·d-04"]]},
  ]),
};

export const STEPBACK_SPEC: ShortExplainerSpec = {
  id: "rag-q-stepback",
  tag: "3절 · step-back",
  question: "원리를 먼저 물으면?",
  scenes: chain([
    {"label": "구체", "title": "숫자와 이름에만 매달린다", "subtitle": "원 질문", "takeaway": "**구체 질문**은 원리를 놓칠 수 있다", "narration": "구체 질문에 숫자와 고유명사가 많으면 일반 원리를 놓칠 수 있다.", "mentions": ["구체 질문"], "add": [["구체 질문", "숫자·고유명사"]]},
    {"label": "상위", "title": "상위 개념을 먼저 묻는다", "subtitle": "물러서기", "takeaway": "**상위 질문**의 답을 배경으로 쓴다", "narration": "한 단계 물러선 상위 질문을 먼저 묻고, 그 답을 원 질문의 배경으로 쓴다.", "mentions": ["상위 질문"], "add": [["상위 질문", "원리를 묻기"]]},
    {"label": "검증", "title": "논문이 잰 것은 추론이다", "subtitle": "측정 범위", "takeaway": "**논문 평가**는 검색 회수율이 아니다", "narration": "논문 평가는 물리·화학 같은 추론 과제를 쟀다. 검색 효과는 따로 실험한다.", "mentions": ["논문 평가"], "add": [["논문 평가", "추론 과제"]]},
  ]),
};

export const LOOP_SPEC: ShortExplainerSpec = {
  id: "rag-q-loop",
  tag: "4절 · 재검색",
  question: "언제 멈추고 기록하나?",
  scenes: chain([
    {"label": "검색", "title": "복원한 질문으로 찾는다", "subtitle": "첫 시도", "takeaway": "**검색** 결과의 후보 ID를 남긴다", "narration": "복원한 질문으로 검색하고 후보 ID와 설정을 기록한다.", "mentions": ["검색", "후보 ID"], "add": [["검색", "후보 ID"]]},
    {"label": "평가", "title": "주장마다 근거를 확인한다", "subtitle": "필수 주장 2", "takeaway": "**근거 판정**은 정답 집합을 모른다", "narration": "근거 판정은 설정 위치와 보안 영향에 인용 가능한 문서가 있는지 본다.", "mentions": ["근거 판정"], "add": [["근거 판정", "설정·보안"]]},
    {"label": "변환", "title": "빠진 것만 겨냥해 바꾼다", "subtitle": "부족할 때", "takeaway": "**변환**은 누락 원인에 맞춘다", "narration": "근거가 모자라면 누락 원인에 맞는 변환을 고르고 새 결과를 합친다.", "mentions": ["변환", "누락 원인"], "add": [["변환", "누락 원인"]]},
    {"label": "종료", "title": "충분함과 한도를 다르게 적는다", "subtitle": "max_iter=2", "takeaway": "**종료 이유** 둘은 다른 기록이다", "narration": "종료 이유가 충분함인지 반복 한도 2인지 다르게 남긴다. 한도는 가정이다.", "mentions": ["종료 이유"], "add": [["종료 이유", "충분 / 한도"]]},
  ]),
};

export const JUDGE_SPEC: ShortExplainerSpec = {
  id: "rag-q-judge",
  tag: "5절 · 판정 주체",
  question: "누가 다시 찾자 하나?",
  scenes: chain([
    {"label": "안쪽", "title": "생성 모델이 토큰으로 판단", "subtitle": "Self-RAG", "takeaway": "**Self-RAG**는 학습한 모델이 필요하다", "narration": "Self-RAG는 Retrieve·IsRel·IsSup·IsUse 토큰을 내도록 학습한 모델이 판단한다.", "mentions": ["Self-RAG"], "add": [["Self-RAG", "모델 안 토큰"]]},
    {"label": "바깥", "title": "검색 뒤 평가기가 판단", "subtitle": "CRAG", "takeaway": "**CRAG**는 점수로 교정 동작을 고른다", "narration": "CRAG는 별도 평가기의 문서 신뢰도로 정제, 외부 검색, 둘 다를 고른다.", "mentions": ["CRAG"], "add": [["CRAG", "외부 평가기"]]},
    {"label": "한 곳", "title": "상태를 바꿀 곳은 하나", "subtitle": "실험 조건", "takeaway": "**주체 하나**를 정해야 원인이 보인다", "narration": "둘이 동시에 검색 상태를 바꾸지 않게 주체 하나를 정해 비용과 실패 원인을 나눠 본다.", "mentions": ["주체 하나"], "add": [["주체 하나", "상태 소유"]]},
  ]),
};
