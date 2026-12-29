import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// release-gate
export const ROUTE: ShortExplainerSpec = {
  id: "gp32-route", tag: "실행", question: "언제 CPU에 맡길까?",
  scenes: hardwareScenes(["증명 요청", "같은 입력"], [
    ["기준값", "CPU 출력", "기준값부터 구한다", "CPU 출력과 비교해 지원하는 입력에서 점과 배열이 일치해야 한다."],
    ["지원 확인", "메모리와 근", "지원 확인 뒤 전체 시간을 잰다", "지원 확인에는 쓸 수 있는 메모리와 단위근, 장치 구현이 포함된다."],
    ["실행 경로", "GPU 또는 CPU", "실행 경로는 전체 결과로 정한다", "전송을 넣은 전체 시간도 비교한다. 지원하지 않는 입력은 CPU가 처리할 수 있는지 확인해 실행 경로를 정한다."],
  ]),
};
