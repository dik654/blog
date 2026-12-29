import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// cheap-checks
export const FORM: ShortExplainerSpec = {
  id: "bc58-form", tag: "형식", question: "계정을 읽기 전에 무엇을 볼까?",
  scenes: hardwareScenes(["해석한 T₀", "유형 3"], [
    ["포크 확인", "칸쿤", "포크 확인부터 한다", "포크 확인에서는 유형 3 거래와 블롭을 쓸 수 있는 시점인지 살핀다."],
    ["가스와 크기", "거래 입력", "가스와 크기를 검사한다", "가스와 크기를 검사할 때 거래 입력과 접근 목록, 한도와 수수료도 확인한다."],
    ["블롭 개수", "1개", "블롭 개수도 범위에 맞는다", "T₀의 블롭 개수는 하나다. 이 값이 적용 중인 한도 안에 있어야 계정을 읽는다."],
  ]),
};

// state-kzg
export const STATE: ShortExplainerSpec = {
  id: "bc58-state", tag: "계정", question: "순번이 모두 7이면 통과할까?",
  scenes: hardwareScenes(["기준 블록", "H"], [
    ["계정 조회", "순번 7", "계정 조회로 순번을 확인한다", "계정 조회가 끝나면 거래와 계정의 순번 7을 비교한다. 보낸 사람의 코드도 확인한다."],
    ["잔액 비교", "비용 이상", "잔액 비교도 통과해야 한다", "잔액 비교에서는 T₀가 쓸 수 있는 최대 금액을 감당하는지 본다. 예시의 계정에는 충분히 남아 있다."],
    ["부속 자료", "v0 한 묶음", "부속 자료도 거래와 맞아야 한다", "부속 자료 v0을 허용하는 시점이라고 하자. 새 자료는 거래와 맞는지 확인하고 검증 함수의 성공 여부까지 본다."],
  ]),
};

// outcomes
export const RESULT: ShortExplainerSpec = {
  id: "bc58-result", tag: "판정", question: "실패한 두 경우를 어떻게 가릴까?",
  scenes: hardwareScenes(["검사 결과", "세 가지"], [
    ["조회 실패", "Error", "조회 실패는 노드 쪽 오류다", "조회 실패로 계정 검사를 끝내지 못했다. 거래에 문제가 있다고 단정할 수 없다."],
    ["규칙 위반", "Invalid", "규칙 위반은 거래 쪽 문제다", "계정의 순번이 8인데 T₀의 순번은 7이면 규칙 위반이다. 이미 지난 순번이기 때문이다."],
    ["모두 통과", "Valid", "모두 통과하면 등록을 시도한다", "검사를 모두 통과한 거래는 딸려 온 자료와 함께 넘어간다. 실제로 남을지는 다음 단계에서 결정한다."],
  ]),
};

// paper-reth-blob-validation
export const SOURCE: ShortExplainerSpec = {
  id: "bc58-source", tag: "근거", question: "표준이 대기 순서를 정할까?",
  scenes: hardwareScenes(["표준 규칙", "EIP-4844"], [
    ["자료 형식", "블롭과 거래", "자료 형식은 표준에서 확인한다", "자료 형식과 거래가 가리키는 값은 EIP-4844에서 확인한다."],
    ["검사 순서", "Reth", "검사 순서는 코드에서 확인한다", "검사 순서와 결과를 넘기는 방식은 Reth v2.8.1 코드에서 읽는다."],
    ["노드 설정", "용량 한도", "노드 설정에 따라 한도가 다르다", "노드 설정에 따라 대기열의 한도가 다르다. 표준은 각 노드에서 어떤 거래를 먼저 뺄지 정하지 않는다."],
  ]),
};

// review
export const REVIEW: ShortExplainerSpec = {
  id: "bc58-review", tag: "복습", question: "T₀가 남으려면 무엇이 필요할까?",
  scenes: hardwareScenes(["새 거래", "순번 7"], [
    ["입력 확인", "유형과 개수", "입력 확인 뒤 계정을 읽는다", "입력 확인을 마치면 같은 시점의 계정을 읽는다. 거래에 딸린 자료도 검사한다."],
    ["정상 판정", "등록 시도", "정상 판정은 등록할 기회다", "정상 판정을 받은 뒤에야 대기열에 넣어 본다. 중복과 교체 규칙은 여기서 확인한다."],
    ["최종 목록", "네 건", "최종 목록은 네 건이다", "한도가 네 칸인 예에서 최종 목록에 T₀가 남으려면 다른 후보가 빠져야 한다."],
  ]),
};
