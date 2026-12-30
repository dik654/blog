import { pathsFor } from "../../../../../content/book-toc/flow/blockchain/articles/reth-mev-paths.ts";
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// case
export const CASE: ShortExplainerSpec = {
  id: "bcmev-case", tag: "후보", question: "부모가 P인 후보는 무엇일까?",
  scenes: hardwareScenes(["요청", "부모 P"], [
    ["로컬 후보", "L 값 4", "로컬 후보는 따로 준비한다", "로컬 후보 L의 값은 4다."],
    ["외부 후보", "A 5·B 9·C 7", "외부 후보의 부모를 살핀다", "외부 후보 중 B는 값이 9여도 부모가 Q다."],
    ["외부 선별", "A 5·C 7", "외부 선별 결과는 A와 C다", "외부 선별 단계에서 A와 C가 남는다. 다른 검사도 제때 통과해야 두 값을 비교한다."],
  ]).map(pathsFor("external")),
};

// roles
export const ROLES: ShortExplainerSpec = {
  id: "bcmev-roles", tag: "역할", question: "외부 후보는 누구를 거칠까?",
  scenes: hardwareScenes(["외부 빌더", "후보 조립"], [
    ["중계자", "제안 전달", "중계자가 제안을 전달한다", "중계자는 외부 빌더의 제안을 받아 전달한다."],
    ["mev-boost", "응답 모으기", "mev-boost는 응답을 모은다", "mev-boost는 여러 중계자의 응답을 모은다."],
    ["제안자", "최종 서명", "최종 서명은 제안자가 맡는다", "합의 클라이언트가 경로를 조정하고 제안자가 서명한다."],
  ]),
};

// builder-api
export const BUILDER_API: ShortExplainerSpec = {
  id: "bcmev-builder-api", tag: "준비", question: "기한이 지나면 무엇이 남을까?",
  scenes: hardwareScenes(["같은 슬롯", "부모 P"], [
    ["로컬 작업", "L 갱신", "로컬 작업은 계속한다", "로컬 작업을 맡은 Reth는 대기열의 거래로 L을 갱신한다."],
    ["외부 요청", "응답 대기", "두 경로는 동시 진행한다", "동시에 외부 요청을 보낸 쪽은 응답을 기다린다."],
    ["결정 시각", "한 경로 선택", "결정 시각에는 한 경로를 고른다", "결정 시각까지 쓸 외부 제안이 없으면 준비해 둔 L을 선택할 수 있다."],
  ]).map(pathsFor("parallel")),
};

// validation
export const VALIDATION: ShortExplainerSpec = {
  id: "bcmev-validation", tag: "검사", question: "어떤 제안이 비교 대상일까?",
  scenes: hardwareScenes(["세 제안", "A·B·C"], [
    ["요청 조건", "B 제외", "요청 조건에 맞는지 먼저 본다", "요청 조건의 부모는 P이므로 Q인 B를 제외한다."],
    ["기한 확인", "A와 C", "기한 확인까지 마쳐야 한다", "나머지 검사와 기한 확인을 A와 C가 통과했다고 하자."],
    ["외부 선택", "C 값 7", "외부 선택 결과는 C다", "5와 7을 비교한 외부 선택 결과는 C다. 본문은 아직 없다."],
  ]),
};

// selection
export const SELECTION: ShortExplainerSpec = {
  id: "bcmev-selection", tag: "서명", question: "C에 서명하면 무엇이 달라질까?",
  scenes: hardwareScenes(["준비된 후보", "L과 C"], [
    ["서명 전", "경로 결정", "서명 전에는 L도 남아 있다", "서명 전에는 준비된 L을 선택할 수 있다."],
    ["서명 완료", "C의 헤더", "서명 완료 뒤에는 C에 맞춰야 한다", "서명 완료 뒤에는 다른 헤더로 바꿀 수 없다."],
    ["다음 단계", "C의 본문", "다음 단계는 일치 여부 확인이다", "다음 단계에서 C의 본문을 받아 헤더와 맞는지 확인한다."],
  ]),
};

// failure-boundary
export const FAILURE_BOUNDARY: ShortExplainerSpec = {
  id: "bcmev-failure-boundary", tag: "실패", question: "어느 시점에서 멈췄을까?",
  scenes: hardwareScenes(["실패 기록", "멈춘 단계"], [
    ["서명 여부", "먼저 확인", "서명 여부부터 확인한다", "서명 여부에 따라 남은 선택지가 달라진다."],
    ["서명 전", "후보 없음", "서명 전이라면 대안이 남는다", "서명 전까지 유효한 외부 제안이 없으면 준비된 L을 쓸 수 있다."],
    ["서명 뒤", "본문 미도착", "서명 뒤의 실패는 별개다", "반면 서명 뒤에는 유효한 본문이 오지 않아도 L로 바꿀 수 없다."],
  ]).map(pathsFor("failure")),
};

// private-orderflow
export const PRIVATE_ORDERFLOW: ShortExplainerSpec = {
  id: "bcmev-private-orderflow", tag: "창구", question: "무엇을 보낸 쪽인가?",
  scenes: hardwareScenes(["기록 한 건", "호출자 확인"], [
    ["거래 묶음", "검색자 쪽", "거래 묶음을 맡기는 쪽이 있다", "검색자가 거래 묶음을 제출하는 창구가 있다."],
    ["헤더 요청", "제안자 쪽", "헤더 요청의 호출자는 다르다", "반면 헤더 요청을 하는 쪽은 제안자 측 클라이언트다."],
    ["기록 구분", "요청과 응답", "기록 구분의 기준은 호출자다", "기록 구분을 위해 호출자와 주고받은 내용을 함께 확인한다."],
  ]).map(pathsFor("parallel")),
};

// evidence
export const EVIDENCE: ShortExplainerSpec = {
  id: "bcmev-evidence", tag: "근거", question: "전달 성공률도 알 수 있을까?",
  scenes: hardwareScenes(["고정한 버전", "규격과 구현"], [
    ["규격", "메시지 형식", "규격에서 형식을 확인한다", "규격으로 헤더와 본문을 주고받는 형식을 확인한다."],
    ["구현", "검사와 선택", "구현에서 선택 과정을 본다", "선택한 버전의 구현에서 제안과 본문을 검사하는 흐름을 읽는다."],
    ["미측정", "전달 지연", "전달 지연은 미측정이다", "대상 환경의 전달 지연과 제안 성공률은 미측정이다."],
  ]),
};

// self-check
export const SELF_CHECK: ShortExplainerSpec = {
  id: "bcmev-self-check", tag: "복습", question: "C를 고르면 제안이 끝날까?",
  scenes: hardwareScenes(["부모 P", "B는 부모 Q"], [
    ["후보 검사", "A 5·C 7", "후보 검사 뒤 A와 C가 남는다", "후보 검사에서 B를 제외한다. A와 C가 제때 검사를 마쳤다고 하자."],
    ["선택 기록", "C를 고름", "선택 기록에 C를 적는다", "선택 기록에는 값 7인 C를 적는다."],
    ["전달 기록", "본문 대조", "전달 기록으로 본문을 확인한다", "전달 기록에는 C의 본문이 제때 왔는지, 헤더와 일치했는지를 따로 남긴다."],
  ]),
};
