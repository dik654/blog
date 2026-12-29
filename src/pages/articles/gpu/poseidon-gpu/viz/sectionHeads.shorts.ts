import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// parameter-artifact
export const PROFILE: ShortExplainerSpec = {
  id: "gp39-profile", tag: "설정", question: "어떤 값이 같아야 할까?",
  scenes: hardwareScenes(["두 요청", "A와 B"], [
    ["유한체", "입력 확인", "유한체부터 맞춘다", "A와 B의 입력이 지정한 유한체의 표현과 맞는지 확인한다. 맞지 않으면 실행 전에 거절한다."],
    ["설정표", "상수와 행렬", "설정표의 요약값을 대조한다", "상수와 행렬을 포함한 설정표의 요약값을 맞춘다. 한 칸이라도 달라지면 이전 자료를 다시 쓰지 않는다."],
    ["용도 표식", "따로 확인", "용도 표식도 따로 맞춘다", "설정이 같아도 잎이나 내부 노드처럼 쓰임새에 따라 용도 표식이 달라진다. 호출할 때 따로 확인한다."],
  ]),
};

// release-gate
export const RATE: ShortExplainerSpec = {
  id: "gp39-rate", tag: "검증", question: "네 개가 틀리면 얼마나 처리한 걸까?",
  scenes: hardwareScenes(["두 요청", "총 1,024개"], [
    ["불일치", "4개", "불일치가 네 개다", "두 요청을 포함한 1,024개를 기준값과 대조했다. 불일치가 네 개면 그만큼을 뺀다."],
    ["통과", "1,020개", "통과한 1,020개만 센다", "통과한 1,020개를 전송과 동기화까지 합한 2ms로 나눈다."],
    ["초당", "510,000개", "초당 510,000개지만 배포는 보류한다", "1,020개를 2ms로 나누면 초당 510,000개다. 네 개가 틀린 판은 배포하지 않는다."],
  ]),
};
