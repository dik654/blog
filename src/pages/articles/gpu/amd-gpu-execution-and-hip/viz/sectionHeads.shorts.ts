import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// overview
export const GROUPS: ShortExplainerSpec = {
  id: "gp13-groups", tag: "이식", question: "37번은 어느 묶음에 속할까?",
  scenes: hardwareScenes(["배열 길이", "64개"], [
    ["작업 번호", "37번", "작업 번호는 37번이다", "작업 번호는 0부터 센다. 두 배열에서 37번끼리 더한다."],
    ["32개씩", "묶음 1의 5번", "32개씩 묶으면 5번 자리에 있다", "32개씩 묶으면 37에서 32를 뺀다."],
    ["64개씩", "묶음 0의 37번", "64개씩 묶으면 37번 자리에 있다", "64개씩 묶으면 첫 번째 묶음의 37번 자리에 놓인다. 답은 같다."],
  ]),
};

// limits
export const TIME: ShortExplainerSpec = {
  id: "gp13-time", tag: "속도", question: "묶음이 적으면 더 빠를까?",
  scenes: hardwareScenes(["배열 길이", "64개"], [
    ["묶음 수", "두 개와 한 개", "묶음 수를 비교한다", "묶음 수는 폭이 32면 두 개이고 64면 한 개다."],
    ["답 대조", "64개 결과", "답 대조부터 한다", "같은 입력으로 CPU가 낸 답과 64개 결과를 대조한다."],
    ["실행 조건", "장치와 버전", "실행 조건을 기록한다", "장치와 버전, 데이터 형식과 실행 설정을 기록한다."],
    ["완료 시간", "같은 기준", "완료 시간을 재야 속도를 안다", "실행을 마친 시점을 같은 기준으로 정하고 전체 시간을 잰다."],
  ]),
};
