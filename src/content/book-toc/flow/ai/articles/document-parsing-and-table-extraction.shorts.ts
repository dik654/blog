// 장면 1 problem, 장면 2 layout-and-order, 장면 3 ocr, 장면 4 table-structure, 장면 5 table-normalization, 장면 6 metadata-and-chunking
import { chain } from "../../../../../components/viz/short-rag-chain.ts";
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/document-parsing-and-table-extraction. 11장 곁가지(더 읽기). */
const ZOOM = { path: ["4권 만들기", "문서 RAG", "수집과 청킹", "문서 구조"], origin: { x: 222, y: 99 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-docparse",
  tag: "11장 더 읽기",
  question: "표의 뜻은 어떻게 남나?",
  scenes: chain([
    {"label": "문제", "title": "병합 정보를 버리면 열을 잃는다", "subtitle": "1절 · 3열 표", "takeaway": "**병합 헤더**가 사라지면 120의 열을 모른다", "narration": "표 한 장을 글자만 뽑으면 병합 헤더 2024가 어느 두 숫자를 덮는지 사라진다.", "mentions": ["표 한 장", "병합 헤더"], "add": [["표 한 장", "매출 120·150"], ["병합 헤더", "2024 두 칸"]]},
    {"label": "순서", "title": "영역을 나누고 읽는 순서를 세운다", "subtitle": "2절 · layout", "takeaway": "**영역과 순서**가 어긋나면 문장이 섞인다", "narration": "영역과 순서를 먼저 정한다. 2단 컬럼을 저장 순서로 이으면 다른 문장이 붙을 수 있다.", "mentions": ["영역과 순서"], "add": [["영역과 순서", "제목·문단·표"]]},
    {"label": "OCR", "title": "좌표를 쥔 채 글자를 읽는다", "subtitle": "3절 · 스캔 문서", "takeaway": "**좌표 OCR**은 글자를 칸에 잇는다", "narration": "스캔한 표라면 좌표 OCR이 영역을 먼저 나눠 인식한 글자를 칸에 이어 붙인다. 글자 자체의 정확도는 높여 주지 않는다.", "mentions": ["좌표 OCR"], "add": [["좌표 OCR", "칸에 글자"]]},
    {"label": "셀 구조", "title": "병합 셀을 펼쳐 3열을 맞춘다", "subtitle": "4절 · 구조 인식", "takeaway": "**셀 구조**를 펼쳐야 열 개수가 맞는다", "narration": "셀 구조 인식은 rowspan과 colspan을 실제 칸 수로 펼쳐 모든 행이 3칸이 되게 한다.", "mentions": ["셀 구조"], "add": [["셀 구조", "3열로 펼침"]]},
    {"label": "문장", "title": "규격 표를 글로 옮긴다", "subtitle": "5절 · linearization", "takeaway": "**문장으로** 옮기면 값에 열 이름이 붙는다", "narration": "규격화한 표를 문장으로 옮기면 2024 Q1=120처럼 열 이름이 값에 직접 붙는다.", "mentions": ["문장으로"], "add": [["문장으로", "2024 Q1=120"]]},
    {"label": "출처", "title": "페이지와 좌표를 남겨 자른다", "subtitle": "6절 · chunking", "takeaway": "**출처와 조각**이 함께 남아야 답을 검증한다", "narration": "출처와 조각을 함께 지킨다. 표나 행 단위로 자르고 페이지·좌표 metadata를 남긴다.", "mentions": ["출처와 조각"], "add": [["출처와 조각", "페이지·좌표"]]},
  ], ZOOM),
};
