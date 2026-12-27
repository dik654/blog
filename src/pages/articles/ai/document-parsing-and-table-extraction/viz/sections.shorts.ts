import { chain } from "../../../../../components/viz/short-rag-chain.ts";
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 절 머리의 작은 흐름 그림: ai/document-parsing-and-table-extraction. */
export const GRID_SPEC: ShortExplainerSpec = {
  id: "rag-tbl-grid",
  tag: "4절 · 표 구조",
  question: "셀 자리는 어떻게 찾나?",
  scenes: chain([
    {"label": "영역", "title": "먼저 표가 있는 영역을 찾는다", "subtitle": "extraction", "takeaway": "**표 영역**만 찾으면 아직 줄글이다", "narration": "첫 일은 문서에서 표 영역을 찾는 것이다. 여기서 멈추면 표는 글 덩어리로 남는다.", "mentions": ["표 영역"], "add": [["표 영역", "bounding box"]]},
    {"label": "행열", "title": "병합을 무시하면 칸 수가 어긋난다", "subtitle": "원본 헤더", "takeaway": "**행과 열**의 칸 수가 서로 다르다", "narration": "행과 열을 그대로 세면 헤더 두 행은 2칸, 데이터 행은 3칸이라 어긋난다.", "mentions": ["행과 열"], "add": [["행과 열", "2칸·2칸·3칸"]]},
    {"label": "펼치기", "title": "병합 셀을 실제 칸으로 펼친다", "subtitle": "rowspan·colspan", "takeaway": "**병합 펼치기**로 세 행이 3칸이 된다", "narration": "병합 펼치기는 2024를 colspan만큼, 지표를 rowspan만큼 늘려 세 행을 3칸으로 맞춘다.", "mentions": ["병합 펼치기"], "add": [["병합 펼치기", "3칸·3칸·3칸"]]},
    {"label": "헤더", "title": "두 헤더 행을 하나로 합친다", "subtitle": "multi-level", "takeaway": "**flat header**가 열 이름 하나를 만든다", "narration": "같은 열의 위아래 헤더를 이어 붙인 flat header가 2024 Q1 같은 열 이름이 된다.", "mentions": ["flat header"], "add": [["flat header", "2024 Q1·Q2"]]},
  ]),
};

export const LINEAR_SPEC: ShortExplainerSpec = {
  id: "rag-tbl-linear",
  tag: "5절 · 선형화",
  question: "표를 글로 어떻게 옮기나?",
  scenes: chain([
    {"label": "규격", "title": "모든 행의 열 개수를 같게 만든다", "subtitle": "normalization", "takeaway": "**규격 표**가 선형화의 출발점이다", "narration": "병합을 모두 펼치고 헤더를 한 행으로 합친 규격 표에서 시작한다.", "mentions": ["규격 표"], "add": [["규격 표", "사각형 grid"]]},
    {"label": "markdown", "title": "표 모양을 그대로 둔다", "subtitle": "방식 1", "takeaway": "**markdown**은 헤더가 맨 위 한 줄이다", "narration": "markdown 표는 열 관계가 한눈에 보이지만 chunk 경계에서 잘리면 뒤 행에 숫자만 남는다.", "mentions": ["markdown"], "add": [["markdown", "열 관계 한눈"]]},
    {"label": "행 문장", "title": "행마다 열 이름을 반복한다", "subtitle": "방식 2", "takeaway": "**row-level**은 떼어 읽어도 뜻이 남는다", "narration": "row-level 문장은 행마다 열 이름을 반복한다. 대신 전체 크기가 markdown보다 커진다.", "mentions": ["row-level"], "add": [["row-level", "열 이름 반복"]]},
  ]),
};

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "rag-tbl-source",
  tag: "6절 · 출처와 조각",
  question: "자른 표를 어디서 찾나?",
  scenes: chain([
    {"label": "metadata", "title": "표에 부가 정보를 붙인다", "subtitle": "table metadata", "takeaway": "**metadata**가 없으면 되짚을 수 없다", "narration": "metadata는 페이지 번호·좌표·원본 파일·컬럼 이름을 표에 붙여 둔다.", "mentions": ["metadata"], "add": [["metadata", "페이지·좌표"]]},
    {"label": "provenance", "title": "값을 원본 위치에 잇는다", "subtitle": "검증 계약", "takeaway": "**provenance**가 답을 검증하게 한다", "narration": "provenance는 추출한 값을 원본의 페이지·bounding box·파일 버전까지 잇는다.", "mentions": ["provenance"], "add": [["provenance", "원본의 자리"]]},
    {"label": "512 경계", "title": "고정 길이로 자르면 표가 갈린다", "subtitle": "일반 규칙", "takeaway": "**512 token** 규칙은 표를 가를 수 있다", "narration": "512 token에서 그대로 자르면 헤더는 앞 조각, 데이터 행 절반은 뒤 조각에 놓인다.", "mentions": ["512 token"], "add": [["512 token", "헤더와 행 분리"]]},
    {"label": "표 단위", "title": "표나 행 단위로만 나눈다", "subtitle": "구조 보존", "takeaway": "**표·행 단위**로 자르면 뜻이 남는다", "narration": "표·행 단위로 나누고, 최대 크기를 넘는 표는 TableChunk로만 가른다.", "mentions": ["표·행 단위"], "add": [["표·행 단위", "TableChunk"]]},
  ]),
};
