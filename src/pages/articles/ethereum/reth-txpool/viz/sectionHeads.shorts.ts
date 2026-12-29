import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// validation
export const VALID: ShortExplainerSpec = {
  id: "bc53-valid", tag: "검증", question: "거래가 틀렸을까, 조회가 막혔을까?",
  scenes: hardwareScenes(["거래 입력", "T7"], [
    ["형식 검사", "유형과 규칙", "형식 검사부터 한다", "형식 검사에서 종류와 크기, 가스 한도와 체인 식별자가 규칙에 맞는지 본다."],
    ["계정 조회", "잔액과 순번", "계정 조회가 필요하다", "계정 조회에 실패했다고 해서 거래가 잘못됐다고 결론 내릴 수 없다."],
    ["검사 통과", "분류 대상", "검사 통과 뒤 분류한다", "검사 통과는 분류할 수 있다는 뜻이다. 지금 보낼 수 있는지는 아직 정해지지 않았다."],
  ]),
};

// evidence
export const SOURCE: ShortExplainerSpec = {
  id: "bc53-source", tag: "근거", question: "어디서 순서와 비용을 나눌까?",
  scenes: hardwareScenes(["기준 코드", "v2.8.1"], [
    ["검증 코드", "입력과 상태", "검증 코드는 통과 여부를 정한다", "검증 코드는 거래 자체와 계정 상태를 차례로 확인한다."],
    ["상태 비트", "네 분류", "상태 비트로 위치를 고른다", "각 조건의 상태 비트를 읽어 네 곳 중 어디에 둘지 고른다."],
    ["후보 선택", "순번 유지", "후보 선택에 순번을 반영한다", "후보 선택 코드는 보낸 사람별로 순번을 지킨다. 실제 블록에 거래가 들어갈지는 따로 결정한다."],
  ]),
};

// review
export const REVIEW: ShortExplainerSpec = {
  id: "bc53-review", tag: "복습", question: "T7이 나가면 T8은 어떻게 될까?",
  scenes: hardwareScenes(["발신자", "순번 7"], [
    ["대기 사유", "비용과 순서", "대기 사유가 다르다", "T7과 T8의 대기 사유는 각각 낮은 수수료 한도와 앞 거래의 지연이다."],
    ["T7 포함", "순번 8", "T7 포함 뒤 순번은 8이 된다", "T7 포함 뒤 T8이 맨 앞에 놓인다. 나머지 조건도 맞으면 실행할 수 있다."],
    ["체인 변경", "다시 분류", "체인 변경 뒤에는 다시 분류한다", "체인 변경으로 T7이 빠지면 새 갈래에서 두 거래의 순번과 비용을 다시 본다."],
  ]),
};
