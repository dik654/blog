import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// overview
export const FIRST: ShortExplainerSpec = {
  id: "gp17-first", tag: "시작", question: "A가 끝나기 전에 B를 보내도 될까?",
  scenes: hardwareScenes(["실행 중", "입력 A"], [
    ["A 전송", "2 ms", "A 전송이 먼저다", "A 전송이 2 ms 걸린다고 하자."],
    ["A 계산", "5 ms", "A 계산에 5 ms가 걸린다", "A 계산이 이어지는 동안 보내는 통로가 빈다."],
    ["B 전송", "빈 통로", "독립적인 B 전송을 시작한다", "입력과 저장 공간이 따로 있다면 빈 통로로 B 전송을 시작할 수 있다."],
  ]),
};

// case
export const SERIAL: ShortExplainerSpec = {
  id: "gp17-serial", tag: "순차", question: "A가 돌아온 뒤 B를 보내면?",
  scenes: hardwareScenes(["실행 중", "두 묶음"], [
    ["A 완료", "9 ms", "A 완료까지 2 + 5 + 2 = 9 ms다", "A 완료까지 보내고 계산하고 가져오는 세 단계를 거친다."],
    ["B 도착", "11 ms", "9 ms에 보내면 B 도착은 11 ms다", "B 도착까지 2 ms가 더 든다."],
    ["B 완료", "18 ms", "B 완료까지 18 ms가 걸린다", "11 ms부터 5 ms 계산하고 2 ms 옮기면 B 완료 시각은 18 ms다."],
  ]),
};

// names
export const LINE: ShortExplainerSpec = {
  id: "gp17-line", tag: "순서", question: "다른 줄에서 작업을 기다리려면?",
  scenes: hardwareScenes(["실행 중", "작업 A"], [
    ["스트림", "순서 유지", "스트림에 세 단계를 넣는다", "같은 스트림에 입력 복사, 계산, 출력 복사를 순서대로 넣는다."],
    ["이벤트", "완료 표식", "결과 복사 뒤에 이벤트를 기록한다", "이벤트를 기록할 때까지 제출한 작업이 대기 대상이다."],
    ["결과 확인", "호스트의 8", "결과 확인 뒤 버퍼를 읽는다", "호스트에서 완료 표식을 보고 결과 확인을 마치면 8을 읽을 수 있다."],
  ]),
};

// limits
export const CHECK: ShortExplainerSpec = {
  id: "gp17-check", tag: "진단", question: "시간표가 겹치지 않을 때 어디를 볼까?",
  scenes: hardwareScenes(["실행 중", "겹침 없음"], [
    ["정답 검산", "결과 8", "정답 검산이 먼저다", "정답 검산으로 8을 확인하고 다 읽은 뒤 버퍼를 다시 썼는지 살핀다."],
    ["제출 순서", "추가 대기", "제출 순서에 불필요한 대기가 있는지 본다", "제출 순서를 보며 어떤 작업을 기다렸는지 찾는다."],
    ["자원 확인", "복사 통로", "자원 확인에는 경합도 들어간다", "자원 확인 단계에서 복사 통로와 계산이 같은 대역폭을 다투는지 살핀다."],
  ]),
};

// evidence
export const PROOF: ShortExplainerSpec = {
  id: "gp17-proof", tag: "근거", question: "문서에서 14 ms를 보장할까?",
  scenes: hardwareScenes(["실행 중", "공식 예제"], [
    ["원문 입력", "기본값 0", "원문 입력은 0이다", "원문 입력 0을 넣은 자체 검사는 1을 기대한다."],
    ["설명 입력", "가정한 7", "설명 입력 7을 넣으면 8이다", "설명 입력 7로도 원문 식을 따라갈 수 있다."],
    ["시간 모형", "가정 14 ms", "14 ms는 시간 모형에서 나온다", "시간 모형의 값이 실제 장치에서도 나오는지는 따로 측정해야 한다."],
  ]),
};

// review
export const WAIT: ShortExplainerSpec = {
  id: "gp17-wait", tag: "복습", question: "전체 대기를 어디에 두면 될까?",
  scenes: hardwareScenes(["실행 중", "두 묶음"], [
    ["중간 대기", "A가 끝날 때", "중간 대기 뒤에 B를 제출한다", "중간 대기를 넣어 9 ms까지 B를 맡기지 못하면 어떻게 될까?"],
    ["순차 종료", "18 ms", "순차 종료까지 18 ms가 걸린다", "순차 종료 시각을 18 ms로 늦출 수 있다."],
    ["마지막 대기", "14 ms 가능", "마지막 대기만 두면 14 ms도 가능하다", "두 묶음이 독립이고 자원이 허용하면 마지막 대기만 두고 14 ms에 마칠 수 있다."],
  ]),
};
