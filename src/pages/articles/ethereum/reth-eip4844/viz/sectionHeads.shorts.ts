import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// body-sidecar
export const RECORDS: ShortExplainerSpec = {
  id: "bc57-records", tag: "두 기록", question: "한 쌍을 찾으려면 어느 칸을 읽을까?",
  scenes: hardwareScenes(["유형 3 거래", "블롭 1개"], [
    ["본문 0번", "h₀", "본문 0번은 블롭을 가리킨다", "거래의 참조 목록을 읽는다. 본문 0번에 든 h₀는 32바이트다."],
    ["원문 0번", "B₀", "원문 0번은 사이드카에서 찾는다", "따로 받은 자료에서 원문 0번을 펼치면 131,072바이트의 B₀가 나온다."],
    ["나머지 두 목록", "C₀ · π₀", "나머지 두 목록도 0번을 읽는다", "나머지 두 목록의 맨 앞에는 각각 C₀와 π₀가 있다. 하나는 거래의 참조값을 대조할 때, 다른 하나는 원문과 C₀의 관계를 확인할 때 쓴다."],
  ]),
};

// versioned-binding
export const REFERENCE: ShortExplainerSpec = {
  id: "bc57-reference", tag: "참조값", question: "거래가 가리키는 C₀가 맞을까?",
  scenes: hardwareScenes(["첨부한 C₀", "48바이트"], [
    ["SHA-256", "32바이트", "C₀에서 32바이트를 얻는다", "첨부한 C₀를 SHA-256에 넣는다. 결과는 32바이트다."],
    ["첫 바이트", "0x01", "첫 바이트에 검증 방식의 버전을 쓴다", "첫 바이트만 0x01로 바꾸고 뒤의 31바이트는 그대로 둔다. 전체 길이는 여전히 32바이트다."],
    ["같은 위치", "h₀와 대조", "거래에 적힌 h₀와 대조한다", "거래의 참조 목록에서 C₀와 같은 위치에 있는 값이 h₀다. 두 값이 맞아도 원문과 증명은 따로 확인해야 한다."],
  ]),
};

// validation
export const CHECKS: ShortExplainerSpec = {
  id: "bc57-checks", tag: "세 검사", question: "h₀가 같아도 무엇을 더 확인할까?",
  scenes: hardwareScenes(["거래와 첨부", "목록 네 개"], [
    ["개수와 순서", "각각 한 개", "같은 순번끼리 짝을 짓는다", "네 목록의 개수와 순서를 확인한다. 여기서는 각각 한 개라서 0번끼리 짝을 짓는다."],
    ["참조 대조", "h₀ 일치", "C₀에서 구한 값이 h₀와 같다", "참조 대조에 쓰는 값은 거래의 h₀와 사이드카의 C₀에서 다시 구한 값이다."],
    ["KZG 검증", "true", "검증 결과가 true여야 한다", "B₀와 C₀, π₀를 함께 KZG 검증 함수에 넘긴다. 결과가 true라면 이 예의 세 조건이 모두 맞는다."],
  ]),
};

// implementation
export const HANDOFF: ShortExplainerSpec = {
  id: "bc57-handoff", tag: "구현", question: "검사한 자료는 어디로 갈까?",
  scenes: hardwareScenes(["Reth v2.8.1", "거래 한 건"], [
    ["형식 확인", "v0 허용", "형식 확인에는 포크와 설정이 필요하다", "형식 확인을 마쳤다. 이 예에서는 EIP-4844의 v0 사이드카를 쓸 수 있다."],
    ["Alloy v2.5.0", "거래와 첨부", "거래와 첨부를 함께 검사한다", "Reth가 거래와 첨부 자료를 넘기면 Alloy v2.5.0이 두 기록을 대조하고 증명을 검사한다."],
    ["검증 성공", "저장 단계로", "검증 성공 뒤 저장 단계로 넘어간다", "Reth는 검증 성공까지 걸린 시간을 기록하고 사이드카를 저장 단계로 보낸다. 실패하면 거부 사유를 돌려준다."],
  ]),
};

// paper-eip4844
export const SOURCES: ShortExplainerSpec = {
  id: "bc57-sources", tag: "근거", question: "규격과 구현에서 각각 무엇을 확인할까?",
  scenes: hardwareScenes(["질문", "두 기록의 짝"], [
    ["EIP-4844", "자료 형식", "자료 형식과 대조 조건은 표준에 있다", "EIP-4844에서 유형 3 거래의 필드와 v0 사이드카의 자료 형식, 전송 때 검사할 조건을 읽는다."],
    ["Reth v2.8.1", "버전 선택", "버전 선택은 Reth 코드에서 본다", "Reth v2.8.1에서는 어느 형식을 허용할지 판단한 뒤 거래와 사이드카를 검증하는 함수를 호출한다."],
    ["Alloy v2.5.0", "검증 결과", "Alloy가 검증 결과를 돌려준다", "Alloy v2.5.0 코드에서 두 기록을 확인하는 과정을 읽는다. 검증 결과로 보관 기간이나 처리 속도를 알 수는 없다."],
  ]),
};

// reth-eip4844-review
export const REVIEW: ShortExplainerSpec = {
  id: "bc57-review", tag: "복습", question: "원문 B₀ 하나를 어디서 다시 찾을까?",
  scenes: hardwareScenes(["롤업 자료", "블롭 B₀"], [
    ["본문의 h₀", "32바이트", "본문의 h₀는 원문을 가리킨다", "본문의 h₀는 32바이트다. 여기서 131,072바이트의 원문을 복원할 수는 없다."],
    ["첨부 자료", "B₀ · C₀ · π₀", "첨부 자료 0번에서 세 값을 찾는다", "첨부 자료에서 B₀와 C₀, π₀를 찾았다. C₀에서 다시 만든 참조값이 본문에 적힌 h₀와 맞는지 본다."],
    ["확인한 한 쌍", "세 검사 통과", "확인한 한 쌍을 다음 단계로 보낸다", "개수와 순서, 참조값, 증명이 모두 맞는다. 이렇게 확인한 한 쌍이 실제로 대기열에 들어가는 과정은 다음 글에서 이어진다."],
  ]),
};
