import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// reduction
export const SUM: ShortExplainerSpec = {
  id: "gp35-sum", tag: "가중치", question: "B3는 왜 세 번 더할까?",
  scenes: hardwareScenes(["증명 요청", "세 통"], [
    ["B3", "한 번", "B3부터 시작한다", "가장 큰 번호인 B3부터 차례로 쌓은 합을 모두 더한다."],
    ["B3+B2", "두 번", "B3+B2를 더해 두 번이 된다", "두 번째로 B3+B2를 더한다. 맨 끝 통이 두 번 들어간다."],
    ["세 통의 합", "세 번", "이제 마지막 통이 세 번 들어간다", "세 통의 합을 한 번 더 더하면 B1+2B2+3B3이다. B3가 세 번 들어간다."],
  ]),
};

// release-gate
export const TIME: ShortExplainerSpec = {
  id: "gp35-time", tag: "시간", question: "CPU의 10ms와 무엇을 비교할까?",
  scenes: hardwareScenes(["증명 요청", "같은 결과"], [
    ["커널", "2ms", "커널은 2ms다", "CPU와 결과가 같을 때 커널의 실행 시간을 잰다. 분해부터 합산까지 2ms다."],
    ["보내기", "3ms", "보내기와 계산까지 5ms다", "GPU로 보내기에 3ms가 들어 두 구간의 합은 5ms다."],
    ["받고 검증", "2ms 추가", "받고 검증하면 총 7ms다", "받고 검증하는 시간까지 세 구간을 합치면 7ms다. CPU의 10ms와 비교하면 약 1.43배다."],
  ]),
};
