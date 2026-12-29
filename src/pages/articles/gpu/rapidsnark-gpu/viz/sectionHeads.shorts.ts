import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// input-contract
export const FILES: ShortExplainerSpec = {
  id: "gp43-files", tag: "입력", question: "요청 42번의 두 파일이 맞을까?",
  scenes: hardwareScenes(["실행 기록", "요청 42번"], [
    ["증인 값", "변수 8개", "증인 값은 여덟 개다", "이 예의 증인 값은 BN254 스칼라체를 쓰고 변수는 여덟 개다."],
    ["증명 키", "공개 값 2개", "증명 키의 변수 수도 여덟이다", "증명 키에도 변수가 여덟 개다. 공개 값 2개가 전체보다 적고 그로스16의 계산 지점 수는 여덟이다."],
    ["요약값", "각각 확인", "요약값까지 확인한다", "두 파일의 법과 변수 수가 같아도 다른 회로에 속할 수 있다. 제안한 경로는 각 요약값까지 확인한다."],
  ]),
};

// gpu-boundary
export const DELAY: ShortExplainerSpec = {
  id: "gp43-delay", tag: "대기", question: "4ms가 10ms로 늘어난다면?",
  scenes: hardwareScenes(["실행 기록", "기준 18ms"], [
    ["계산 5ms", "GPU", "계산 5ms에 전송과 동기화를 더한다", "가정한 GPU 경로는 계산 5ms에 입력 전송 3ms, 출력 전송과 동기화 각 1ms가 든다. 대기 전 합계는 10ms다."],
    ["대기 4ms", "전체 14ms", "대기 4ms라면 4ms를 아낀다", "대기 4ms를 더하면 전체 14ms다. 기준보다 4ms 짧다."],
    ["대기 10ms", "전체 20ms", "대기 10ms이면 기준보다 느리다", "대기가 4ms라면 14ms다. 대기 10ms로 늘면 전체 20ms가 돼 기준 18ms보다 2ms 더 걸린다."],
  ]),
};

// release-gate
export const COUNT: ShortExplainerSpec = {
  id: "gp43-count", tag: "승인", question: "GPU가 맡은 건수는 몇 건일까?",
  scenes: hardwareScenes(["실행 기록", "요청 100건"], [
    ["GPU 성공", "90건", "GPU 성공은 90건이다", "100건 중 GPU 성공이 90건이라고 하자."],
    ["CPU 전환", "10건", "CPU 전환도 따로 센다", "CPU 전환 10건도 별도 검증기의 승인을 받았다."],
    ["전체 승인", "100건", "전체 승인 수와 장치별 건수를 나눈다", "CPU 전환 10건과 GPU 성공 90건을 합치면 전체 승인 수는 100건이다. 실패는 0건이다."],
  ]),
};
