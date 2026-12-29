import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// global-scheduling
export const GAIN: ShortExplainerSpec = {
  id: "gp30-gain", tag: "배정", question: "작업을 어떻게 나눠 맡길까?",
  scenes: hardwareScenes(["대기열", "연산 293개"], [
    ["작업 분할", "13,867개", "작업 분할로 단위를 줄인다", "MPK는 Qwen3-8B의 연산 293개를 작업 13,867개로 나눈다."],
    ["배정할 SM", "4개", "배정할 SM 네 개를 떼어 둔다", "H100의 SM 132개 중 배정할 SM 네 개에 스케줄러 워프 16개를 둔다."],
    ["실행할 SM", "128개", "실행할 SM마다 대기열을 둔다", "나머지 128개는 각자 대기열을 비운다. 앞 연산이 끝나 가면 다음 일로 빈자리를 채운다."],
  ]),
};

// evidence
export const PROOF: ShortExplainerSpec = {
  id: "gp30-proof", tag: "근거", question: "지연 시간은 어느 장치에서 쟀을까?",
  scenes: hardwareScenes(["대기열", "조건 대조"], [
    ["A100", "14.5ms", "A100에서 잰 시간을 고른다", "MPK 논문에서 A100의 Qwen3-8B 비교 기준은 토큰당 14.5ms다."],
    ["같은 장치", "12.5ms", "같은 장치에서 MPK는 12.5ms다", "같은 장치와 모델로 재니 MPK에서 12.5ms가 걸렸다."],
    ["차이", "2ms", "저자들이 보고한 차이는 2ms다", "두 시간의 차이는 2ms다. H100의 배정 예나 볼타의 캐시 용량에서 계산한 값으로 볼 수 없다."],
  ]),
};
