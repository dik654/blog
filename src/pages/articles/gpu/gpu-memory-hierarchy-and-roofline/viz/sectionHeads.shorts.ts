import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// overview
export const START: ShortExplainerSpec = {
  id: "gp15-start", tag: "처리량", question: "덧셈 64번에 몇 바이트가 필요할까?",
  scenes: hardwareScenes(["실행 중", "원소 64개"], [
    ["입력 둘", "512 B", "입력 둘을 읽는다", "입력 둘에서 4바이트씩 64개를 읽으면 모두 512 B다."],
    ["출력 하나", "256 B", "출력 하나에 256 B를 쓴다", "출력 하나에 64개 결과를 쓴다."],
    ["유효 데이터", "768 B", "덧셈 64번에 유효 데이터는 768 B다", "유효 데이터 768 B가 어디를 거치는지 살핀다."],
  ]),
};

// case
export const SIZE: ShortExplainerSpec = {
  id: "gp15-size", tag: "비율", question: "1바이트에 몇 번 더할까?",
  scenes: hardwareScenes(["실행 중", "덧셈 64번"], [
    ["읽기", "512바이트", "읽기는 두 배열에서 한다", "읽기로 두 배열의 원소 128개를 가져온다."],
    ["읽고 쓰기", "768바이트", "읽고 쓰기는 총 768바이트다", "읽고 쓰기에 든 양은 512 + 256 = 768바이트다."],
    ["연산 집약도", "64 ÷ 768", "1바이트당 1/12회다", "768바이트로 구한 연산 집약도는 1/12 FLOP/B다."],
  ]),
};

// need
export const REUSE: ShortExplainerSpec = {
  id: "gp15-reuse", tag: "재사용", question: "공유 공간에 옮겨 두면 이득일까?",
  scenes: hardwareScenes(["실행 중", "입력 64개"], [
    ["사용 횟수", "원소당 1회", "사용 횟수는 원소마다 한 번이다", "이번 덧셈의 입력 사용 횟수는 원소마다 한 번이다."],
    ["공유 공간", "추가 복사", "공유 공간에 옮기려면 복사가 든다", "공유 공간으로 옮기고 기다린다."],
    ["절약량", "변화 없음", "재사용할 값이 없어 절약량이 없다", "다시 쓸 값이 없으니 전송 절약량과 복사 비용을 비교한다."],
  ]),
};

// names
export const LEVEL: ShortExplainerSpec = {
  id: "gp15-level", tag: "저장소", question: "어느 범위에서 값을 함께 쓸까?",
  scenes: hardwareScenes(["실행 중", "스레드 32개"], [
    ["레지스터", "각 스레드", "레지스터에는 계산할 값을 둔다", "각 스레드의 레지스터에 계산할 값을 둔다."],
    ["공유 메모리", "한 블록", "공유 메모리는 한 블록이 쓴다", "한 블록이 함께 쓸 값은 공유 메모리에 둘 수 있다."],
    ["L1 캐시", "한 SM", "L1 캐시는 한 SM이 쓴다", "L1 캐시는 주로 한 SM의 요청을 받는다."],
    ["L2 캐시", "여러 SM", "L2 캐시는 여러 SM이 함께 쓴다", "여러 SM이 L2 캐시의 값을 재사용할 수 있다."],
  ]),
};

// source
export const BAND: ShortExplainerSpec = {
  id: "gp15-band", tag: "대역폭", question: "1 μs가 걸리면 유효 대역폭은?",
  scenes: hardwareScenes(["실행 중", "원소 64개"], [
    ["읽은 양", "512 B", "읽은 양은 512 B다", "입력 두 개에서 읽은 양은 512 B다."],
    ["쓴 양", "256 B", "쓴 양은 256 B다", "쓴 양을 더하면 모두 768 B다."],
    ["구간 시간", "1 μs", "구간 시간은 1 μs로 둔다", "구간 시간을 초로 바꾸면 10⁻⁶초다."],
    ["유효 대역폭", "0.768 GB/s", "유효 대역폭은 0.768 GB/s다", "768 B를 1 μs로 나누면 유효 대역폭은 0.768 GB/s다."],
  ]),
};
