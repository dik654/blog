import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// dataflow-dag
export const LEVEL: ShortExplainerSpec = {
  id: "gp44-level", tag: "순서", question: "어떤 값이 있어야 2단계로 갈까?",
  scenes: hardwareScenes(["실행 기록", "시작 대기"], [
    ["0단계", "입력 3과 5", "0단계는 바로 쓸 수 있다", "0단계에는 입력 3과 상수 5가 있다. 앞에서 받아야 할 결과가 없다."],
    ["1단계", "9와 8", "1단계에 9와 8을 얻는다", "1단계에서 3을 제곱해 9를 구한다. 같은 단계에 3과 5를 더해 8도 구한다."],
    ["2단계", "결과 72", "2단계에서 72를 얻는다", "9와 8이 둘 다 나온 뒤인 2단계에서 두 수를 곱한다. 나중에 준비된 값의 바로 다음 단계다."],
  ]),
};

// residency-plan
export const SPACE: ShortExplainerSpec = {
  id: "gp44-space", tag: "메모리", question: "지금 필요한 공간은 얼마일까?",
  scenes: hardwareScenes(["실행 기록", "값 10개"], [
    ["중간값", "320바이트", "중간값은 320바이트다", "다시 읽을 중간값 열 개가 한 개에 32바이트씩 320바이트다."],
    ["명령과 상수", "160바이트", "명령과 상수에 160바이트를 쓴다", "명령과 상수는 각각 96바이트와 64바이트다. 더하면 160바이트다."],
    ["전체", "864바이트", "전체 합은 864바이트다", "명령과 상수 160바이트에 임시 공간 128바이트와 실행 환경의 256바이트까지 포함하면 전체는 864바이트다."],
  ]),
};

// release-gate
export const RATE: ShortExplainerSpec = {
  id: "gp44-rate", tag: "승인", question: "두 개가 검증에 실패하면?",
  scenes: hardwareScenes(["실행 기록", "입력 100개"], [
    ["실패", "2개", "실패한 두 개를 뺀다", "100개 중 마지막 검증에서 실패한 두 개는 빼고 센다."],
    ["통과", "98개", "검증을 통과한 수는 98개다", "통과한 98개만 세고 실패와 재시도에 든 시간은 남겨 둔다."],
    ["초당", "196개", "초당 196개를 처리했다", "검증을 통과한 98개를 걸린 시간 0.5초로 나누면 초당 196개다."],
  ]),
};
