import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// input
export const INPUT: ShortExplainerSpec = {
  id: "bc49-input", tag: "입력", question: "순서를 뒤집으면 어떻게 될까?",
  scenes: hardwareScenes(["부모 상태", "10·0·0"], [
    ["원래 순서", "Alice 먼저", "원래 순서로는 3 ETH가 들어온다", "원래 순서로는 Alice가 가진 10 ETH 중 3 ETH를 Bob에게 먼저 보낸다."],
    ["다음 거래", "Bob 송금", "다음 거래가 앞의 결과를 읽는다", "다음 거래에서 Bob은 받은 돈으로 2 ETH와 수수료를 낸다."],
    ["반대 순서", "잔액 부족", "반대 순서로는 첫 거래부터 막힌다", "반대 순서라면 Bob이 가진 돈은 여전히 0이다. 거래가 같아도 본문의 순서가 달라지면 결과가 달라진다."],
  ]),
};

// evm-config
export const ENV: ShortExplainerSpec = {
  id: "bc49-env", tag: "환경", question: "어느 시점의 규칙을 쓸까?",
  scenes: hardwareScenes(["블록 헤더", "번호와 시각"], [
    ["체인 설정", "적용 규칙", "체인 설정에서 규칙을 찾는다", "헤더에 적힌 번호와 시각을 체인 설정에 대입한다. 그때 효력이 있던 규칙을 고른다."],
    ["기본 요금", "1 gwei", "기본 요금은 1 gwei로 둔다", "이 예의 기본 요금은 가스 하나당 1 gwei다. 별도 팁은 없다."],
    ["실행 환경", "당시 기준", "실행 환경은 당시 규칙을 따른다", "실행 환경에 수수료와 적용 규칙을 넣는다. 최신 규칙을 과거 블록에 그대로 적용하면 결과가 달라질 수 있다."],
  ]),
};

// execution
export const SEND: ShortExplainerSpec = {
  id: "bc49-send", tag: "계산", question: "수수료를 내면 얼마가 남을까?",
  scenes: hardwareScenes(["건별 가스", "21,000씩"], [
    ["보낸 쪽", "6.999979", "보낸 쪽은 송금액과 수수료를 낸다", "Alice가 3 ETH와 0.000021 ETH를 내면 6.999979 ETH가 남는다."],
    ["받은 쪽", "0.999979", "받은 쪽은 받은 3 ETH에서 지불한다", "Bob이 2 ETH와 같은 수수료를 내면 0.999979 ETH가 남는다. Carol은 2 ETH를 받는다."],
    ["누적 가스", "42,000", "누적 가스는 42,000이다", "한 건에 21,000씩 두 건이다. 누적 가스는 42,000이고 기본 수수료 0.000042 ETH가 소각된다."],
  ]),
};

// validation-boundary
export const VERIFY: ShortExplainerSpec = {
  id: "bc49-verify", tag: "검사", question: "실행이 끝나면 블록을 받을까?",
  scenes: hardwareScenes(["실행 반환", "영수증 2건"], [
    ["계산한 값", "42,000", "계산한 값은 42,000이다", "두 송금에서 쓴 가스를 합쳐 계산한 값은 42,000이다. 헤더의 수치와 비교한다."],
    ["추가 대조", "영수증 등", "추가 대조에 영수증도 포함한다", "추가 대조 항목에는 영수증 루트와 로그 블룸, 적용 규칙에 따른 해시가 있다."],
    ["상태 루트", "불일치 거절", "상태 루트도 일치해야 한다", "실행 뒤 상태 루트도 따로 비교한다. 하나라도 다르면 블록을 거절한다."],
  ]),
};

// failure-boundaries
export const FAIL: ShortExplainerSpec = {
  id: "bc49-fail", tag: "실패", question: "무엇이 틀렸는지에 따라 다를까?",
  scenes: hardwareScenes(["판단 대상", "블록 하나"], [
    ["내부 실패", "영수증 남음", "내부 실패는 기록될 수 있다", "거래 내부 실패로 변경을 되돌려도 가스와 실패 영수증은 남는다. 블록은 유효할 수 있다."],
    ["거래 규칙", "논스 오류", "거래 규칙 위반은 블록 거절이다", "거래의 논스가 틀리면 거래 규칙에 어긋나므로 그 거래가 담긴 블록을 거절한다."],
    ["자료 오류", "판단 보류", "자료 오류는 따로 처리한다", "저장소를 읽지 못하는 자료 오류라면 실행을 끝낼 수 없다. 그 사실만으로 블록 자체가 틀렸다고 판단하지 않는다."],
  ]),
};

// source
export const SOURCE: ShortExplainerSpec = {
  id: "bc49-source", tag: "코드", question: "실행기에서 볼 수 있는 것은?",
  scenes: hardwareScenes(["Reth", "v2.8.1"], [
    ["거래 전", "사전 처리", "거래 전의 변경을 확인한다", "실행기는 첫 거래 전에 해당 규칙이 요구하는 사전 처리를 한다."],
    ["본문대로", "두 건 실행", "본문대로 순서가 이어진다", "Alloy와 Reth의 코드를 따라가면 본문대로 거래를 처리한 뒤 사후 변경을 적용한다."],
    ["검증 코드", "별도 비교", "검증 코드는 따로 읽는다", "실행 결과를 돌려주는 곳과 헤더를 비교하는 검증 코드는 서로 다른 함수다."],
  ]),
};

// self-check
export const CHECK: ShortExplainerSpec = {
  id: "bc49-check", tag: "복습", question: "잔액과 판정을 다시 짚어 볼까?",
  scenes: hardwareScenes(["Bob 계정", "0 ETH"], [
    ["입금 뒤", "3 ETH", "입금 뒤 3 ETH를 읽는다", "입금 뒤 Bob에게 생긴 3 ETH는 같은 블록의 다음 송금에서 바로 쓸 수 있다."],
    ["조회 실패", "저장소 확인", "캐시 조회 실패 뒤 저장소를 본다", "캐시와 변경 묶음의 조회 실패가 그 계정이 없다는 뜻은 아니다. 저장소에서도 찾아야 한다."],
    ["헤더 불일치", "블록 거절", "헤더 불일치로 블록을 거절한다", "실패 영수증이 있는 블록도 유효할 수 있다. 실행 결과가 헤더와 다르면 블록을 거절한다."],
  ]),
};
