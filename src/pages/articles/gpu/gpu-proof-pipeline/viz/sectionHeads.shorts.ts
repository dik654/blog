import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// stage-dag
export const READY: ShortExplainerSpec = {
  id: "gp37-ready", tag: "시도", question: "다른 시도의 값을 써도 될까?",
  scenes: hardwareScenes(["두 요청", "시도 41과 42"], [
    ["NTT 완료", "시도 42", "NTT 완료를 확인한다", "시도 42의 NTT 완료 이벤트를 받았고 결과도 검증했다."],
    ["질문값 β", "시도 41", "질문값 β는 이전 시도에서 왔다", "질문값 β를 만든 대화 기록은 시도 41에 속한다."],
    ["시작 보류", "번호 불일치", "번호 불일치로 다음 일을 보류한다", "번호 불일치가 확인되므로 질문값을 섞을 수 없다. 같은 시도에서 선행 작업을 다시 마칠 때까지 시작 보류 상태다."],
  ]),
};

// buffer-liveness
export const LIVE: ShortExplainerSpec = {
  id: "gp37-live", tag: "메모리", question: "18GB를 동시에 쓸까?",
  scenes: hardwareScenes(["두 요청", "세 버퍼"], [
    ["시각 0", "A 8GB", "시각 0에 A를 잡는다", "시각 0부터 5 직전까지 A에 8GB를 쓴다."],
    ["시각 3", "B 6GB", "시각 3에는 14GB가 필요하다", "시각 3에 B의 6GB가 더해져 14GB가 된다. B는 시각 8 직전까지 사용한다."],
    ["시각 6", "C 4GB", "시각 6부터는 B와 C가 겹친다", "시각 6에 C가 생기면 A는 이미 끝났다. C는 시각 9 직전까지 쓴다. B와 C는 10GB라서 앞서 쓴 14GB가 최대다."],
  ]),
};
