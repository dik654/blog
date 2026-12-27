import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// overview
export const GAP: ShortExplainerSpec = {
  id: "gp14-gap", tag: "빈자리", question: "네 묶음 중 누가 준비됐을까?",
  scenes: hardwareScenes(["실행 중", "네 묶음"], [
    ["첫 네 번", "A B C D", "첫 네 번은 하나씩 낸다", "첫 네 번은 A부터 D까지 한 번씩 명령을 낸다."],
    ["다섯째", "A 재선택", "다섯째에는 A가 다시 낸다", "다섯째에 A의 결과가 준비된다."],
    ["여섯째", "모두 대기", "여섯째에는 네 묶음이 모두 기다린다", "여섯째에는 가장 빠른 결과도 아직 한 눈금 뒤에 온다."],
  ]),
};

// case
export const DELAY: ShortExplainerSpec = {
  id: "gp14-delay", tag: "지연", question: "A와 B의 첫 결과는 언제 올까?",
  scenes: hardwareScenes(["실행 중", "첫 명령"], [
    ["A 발행", "눈금 1", "A 발행은 눈금 1이다", "눈금 1에 A가 첫 계산을 시작한다."],
    ["A 결과", "1 + 4 = 5", "A 결과는 5에 온다", "A 결과는 발행한 뒤 네 눈금이 지나면 나온다."],
    ["B 읽기", "눈금 2", "B 읽기는 눈금 2에 시작한다", "B 읽기는 여덟 눈금이 걸린다고 하자."],
    ["B 결과", "2 + 8 = 10", "B 결과는 10에 온다", "B 결과는 눈금 2에서 여덟 눈금 뒤인 10에 온다."],
  ]),
};

// why
export const READY: ShortExplainerSpec = {
  id: "gp14-ready", tag: "조건", question: "값이 오면 바로 시작할 수 있을까?",
  scenes: hardwareScenes(["실행 중", "다음 명령"], [
    ["명령 해석", "완료", "명령 해석을 마쳤는지 본다", "명령 해석이 끝나야 다음에 할 일을 안다."],
    ["입력값", "모두 도착", "입력값이 모두 도착해야 한다", "입력값이 도착해야 계산을 시작할 수 있다."],
    ["처리 경로", "사용 가능", "처리 경로에도 여유가 있어야 한다", "처리 경로에 여유가 있어야 세 조건이 맞는다."],
  ]),
};

// names
export const STATE: ShortExplainerSpec = {
  id: "gp14-state", tag: "세 상태", question: "활성 워프 네 개가 모두 후보일까?",
  scenes: hardwareScenes(["실행 중", "클록 5"], [
    ["활성 워프", "4개", "활성 워프는 네 개다", "클록 5에 활성 워프는 A, B, C, D 네 개다."],
    ["발행 후보", "A 하나", "발행 후보는 A 하나다", "A 하나만 앞의 결과를 받았다."],
    ["선택한 워프", "A", "선택한 워프가 명령을 낸다", "선택한 워프 A가 두 번째 명령을 낸다."],
  ]),
};

// trace
export const SIX: ShortExplainerSpec = {
  id: "gp14-six", tag: "시간표", question: "클록 6에 누가 먼저 준비될까?",
  scenes: hardwareScenes(["실행 중", "클록 6"], [
    ["A와 B", "9와 10", "A와 B는 더 기다린다", "A와 B는 각각 클록 9와 10에 준비된다."],
    ["C와 D", "7과 8", "C와 D 중 C가 먼저 준비된다", "C와 D는 각각 7과 8에 준비된다."],
    ["가장 이른 때", "클록 7", "가장 이른 때는 클록 7이다", "클록 7에야 C의 차례가 올 수 있다."],
    ["발행 가능", "0개", "클록 6에 발행 가능한 워프는 0개다", "C의 결과도 7에 오므로 클록 6에는 발행 가능한 워프가 없다."],
  ]),
};

// issue-scoreboard
export const PICK: ShortExplainerSpec = {
  id: "gp14-pick", tag: "후보", question: "클록 5와 6의 차이는 무엇일까?",
  scenes: hardwareScenes(["실행 중", "워프 4개"], [
    ["A의 입력", "5에 도착", "A의 입력이 5에 온다", "A의 입력이 5에 온다. 다른 조건도 갖췄다고 하자."],
    ["클록 5", "후보 1개", "클록 5에는 A를 고른다", "클록 5에는 A 하나만 준비됐다."],
    ["클록 6", "후보 0개", "클록 6에는 보낼 명령이 없다", "클록 6에는 네 워프가 모두 값을 기다린다."],
  ]),
};

// evidence
export const DATA: ShortExplainerSpec = {
  id: "gp14-data", tag: "근거", question: "4클록은 어디서 나온 값일까?",
  scenes: hardwareScenes(["실행 중", "지연 수치"], [
    ["문서의 조건", "CC 7.x", "문서의 조건은 CC 7.x다", "CC 7.x의 일반적인 산술 명령 지연은 4클록이다."],
    ["최대 처리량", "4 × 4 = 16", "최대 처리량에는 전제가 있다", "최대 처리량을 내는 예에서 스케줄러가 넷이고 한 워프가 독립적인 일 하나만 맡는다."],
    ["설명용 지연", "8과 500", "8과 500은 모형에서 정한 값이다", "읽기 지연 8과 500은 예로 둔 수치다. H100의 실측값으로 쓸 수 없다."],
  ]),
};

// limits
export const CHECK: ShortExplainerSpec = {
  id: "gp14-check", tag: "검증", question: "빈자리를 채우면 빨라질까?",
  scenes: hardwareScenes(["실행 중", "첫 6클록"], [
    ["변경 전", "5회 발행", "변경 전에는 한 번 쉰다", "변경 전에는 여섯 번 중 한 번 쉰다."],
    ["B 지연 단축", "8에서 4로", "B 지연 단축으로 빈자리를 채운다", "B 지연 단축으로 6에 결과가 온다."],
    ["변경 뒤", "6회 발행", "변경 뒤에는 여섯 번 모두 낸다", "변경 뒤에도 참여 레인을 확인한다."],
    ["전체 시간", "동일 조건", "전체 시간을 같은 조건에서 잰다", "실제 성능은 같은 조건에서 전체 시간을 재서 판단한다."],
  ]),
};
