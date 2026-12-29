import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// transaction-fee
export const TX: ShortExplainerSpec = {
  id: "bc55-tx", tag: "정산", question: "가스 25,000을 쓰면?",
  scenes: hardwareScenes(["가격 상한", "40 gwei"], [
    ["남은 한도", "19.5 gwei", "남은 한도는 19.5 gwei다", "기본 수수료 20.5를 빼면 남은 한도는 19.5 gwei다. 팁 상한은 3 gwei다."],
    ["실제 팁", "3 gwei", "실제 팁은 둘 중 작은 값이다", "실제 팁 3을 더한 가격은 가스당 23.5 gwei다. 사용량 25,000을 곱한다."],
    ["소각액", "512,500", "소각액은 기본 수수료 몫이다", "기본 수수료에 사용량을 곱하면 소각액은 512,500 gwei다."],
    ["수령액", "75,000", "수령액까지 합쳐 587,500 gwei다", "지정한 주소의 수령액은 팁에 사용량을 곱한 75,000 gwei다. 512,500 gwei는 소각한다."],
  ]),
};

// implementation
export const FLOW: ShortExplainerSpec = {
  id: "bc55-flow", tag: "구현", question: "세 곳이 같은 값을 어떻게 쓸까?",
  scenes: hardwareScenes(["블록 시각", "다음 블록"], [
    ["계수 선택", "체인 규칙", "계수 선택은 Reth가 맡는다", "Reth의 계수 선택에는 블록 시각과 그때 적용하는 규칙이 필요하다."],
    ["가격 계산", "Alloy", "가격 계산은 Alloy가 맡는다", "가격 계산에 부모 블록의 헤더와 Reth가 고른 계수를 쓴다."],
    ["세 경로", "작성·검증·분류", "세 경로가 같은 값을 쓴다", "세 경로는 각각 후보 블록을 만들고, 받은 헤더를 검사하고, 대기 중인 거래를 나눈다."],
  ]),
};

// evidence
export const SOURCE: ShortExplainerSpec = {
  id: "bc55-source", tag: "근거", question: "규칙과 구현은 어디서 확인할까?",
  scenes: hardwareScenes(["표준 문서", "EIP-1559"], [
    ["합의 규칙", "헤더와 거래", "합의 규칙을 표준에서 읽는다", "합의 규칙에서 헤더 가격과 거래 상한, 소각과 팁의 관계를 확인한다."],
    ["호출 지점", "Reth", "호출 지점은 Reth에서 찾는다", "Reth v2.8.1에서 계수를 고르는 곳과 검증 코드의 호출 지점을 찾는다."],
    ["정수 계산", "Alloy", "정수 계산은 Alloy에서 확인한다", "Alloy v2.5.0에서 정수 계산과 팁을 정하는 코드를 읽는다. 다른 버전은 따로 확인한다."],
  ]),
};

// review
export const REVIEW: ShortExplainerSpec = {
  id: "bc55-review", tag: "복습", question: "두 계산은 어디에서 만날까?",
  scenes: hardwareScenes(["지난 사용량", "18M"], [
    ["목표 초과", "3M", "목표 초과로 가격이 오른다", "15M보다 3M 더 썼다. 목표 초과 폭이 20%라 그 8분의 1만큼 기본 수수료가 오른다."],
    ["새 기본료", "20.5 gwei", "새 기본료를 거래에 적용한다", "새 기본료는 20.5 gwei다. Alice의 거래 상한 40에서 이를 뺀 값과 팁 상한 3을 비교한다."],
    ["실제 가격", "23.5 gwei", "실제 가격에 사용량을 곱한다", "팁 3을 더한 실제 가격에 사용량 25,000을 곱하면 Alice가 낸 587,500 gwei가 나온다."],
  ]),
};
