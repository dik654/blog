import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// responsibility
export const OWNERS_FLOW: ShortExplainerSpec = {
  id: "bc11-owners-flow", tag: "역할", question: "계산이 끝나면 체인도 정해질까?",
  scenes: hardwareScenes(["실행 요청", "블록 후보"], [
    ["실행 쪽", "규칙 확인", "실행 쪽은 규칙을 확인한다", "실행 쪽은 부모 블록이 남긴 상태에서 거래를 실행하고 계산 결과가 블록에 적힌 값과 맞는지 확인한다."],
    ["결과 보고", "유효 여부", "결과 보고는 유효성에 관한 답이다", "실행 쪽의 결과 보고가 유효로 나와도 다른 분기를 따를 수 있다."],
    ["합의 쪽", "분기 선택", "합의 쪽이 분기를 고른다", "합의 쪽에서 어느 분기를 따를지 정하고 노드에 그 분기의 끝을 알린다."],
  ]),
};

// trace
export const TRACE: ShortExplainerSpec = {
  id: "bc11-trace", tag: "기록", question: "실행이 끝나면 어디까지 왔을까?",
  scenes: hardwareScenes(["실행 요청", "0x6a…"], [
    ["수신", "검증 대기", "수신한 자료에는 검사가 남았다", "블록을 수신한 시점에는 아직 규칙에 맞는지 알 수 없다."],
    ["실행 완료", "영수증 R₁", "실행 완료로 영수증 R₁이 생긴다", "규칙을 확인하고 거래를 실행했다. 실행 완료 기록이 있어도 이 분기가 채택된다는 보장은 없다."],
    ["저장 지점", "기록한 위치", "저장 지점을 따로 남긴다", "이 분기를 채택한 뒤에도 저장 지점을 따로 기록한다. 노드가 멈추면 이 기록으로 재개할 단계를 찾는다."],
  ]),
};

// routes
export const PATH: ShortExplainerSpec = {
  id: "bc11-path", tag: "구성", question: "이 과정을 소스에서 찾으려면?",
  scenes: hardwareScenes(["실행 요청", "블록 한 건"], [
    ["시작 설정", "체인과 규칙", "시작 설정에서 체인을 고른다", "시작 설정에서 어떤 체인의 규칙을 적용할지 확인한다."],
    ["입력 경로", "수신과 동기화", "입력 경로에서 자료를 받는다", "블록을 내려받거나 합의 쪽에서 받는다. 입력 경로에 따라 중단 뒤 이어 갈 곳이 다르다."],
    ["저장과 조회", "같은 블록", "저장과 조회의 기준을 맞춘다", "거래를 실행한 뒤에는 저장과 조회가 같은 블록을 가리키는지 확인한다. 실행 확장도 이 기준으로 살펴본다."],
  ]),
};
