import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// overlay
export const OVERLAY: ShortExplainerSpec = {
  id: "bc44-overlay", tag: "변경분", question: "A와 K의 답은 어디서 갈릴까?",
  scenes: hardwareScenes(["실행 기록", "H1000"], [
    ["계정 A", "7", "계정 A의 값은 7이다", "계정 A의 변경분이 7이다. 디스크에 있던 10을 읽을 필요가 없다."],
    ["저장 칸 K", "변경 없음", "저장 칸 K는 바뀌지 않았다", "저장 칸 K는 이 실행 기록에 없다. 이제 같은 블록에 맞춘 이력이나 상태 표를 본다."],
    ["최종 답", "7과 5", "최종 답은 7과 5다", "최종 답에서 두 값의 출처는 달라도 기준은 H1000으로 같다. 계정이 삭제된 경우에도 옛 값을 다시 꺼내지 않는다."],
  ]),
};

// code
export const CODE: ShortExplainerSpec = {
  id: "bc44-code", tag: "코드", question: "해시부터 찾는 이유는?",
  scenes: hardwareScenes(["첫 요청", "H1000"], [
    ["블록 찾기", "메모리부터", "블록 찾기가 먼저다", "블록 찾기에서는 H1000을 메모리와 과거 자료, 대기 중인 블록 순서로 확인한다."],
    ["계정 찾기", "변경분부터", "계정 찾기는 변경분부터다", "계정 찾기는 H1000에서 실행한 결과를 먼저 본다."],
    ["삭제 표시", "None", "삭제 표시가 있으면 끝이다", "삭제 표시가 있으면 계정이 없다는 답으로 끝난다. 저장소에 남은 잔액 10을 답으로 쓰지 않는다."],
  ]),
};

// evidence
export const SOURCE: ShortExplainerSpec = {
  id: "bc44-source", tag: "근거", question: "한 시점에 고정되는 것은?",
  scenes: hardwareScenes(["소스 판본", "v2.8.1"], [
    ["상태 규칙", "실행 뒤", "상태 규칙으로 시점을 정한다", "상태 규칙에서 블록을 선택하면 그 블록을 실행한 뒤의 값을 읽는다고 정한다."],
    ["자료 선택", "메모리 우선", "자료 선택 순서를 확인한다", "자료 선택 코드에서 메모리의 기준 체인을 먼저 잡는지 확인한다."],
    ["별도 표시", "변동 가능", "별도 표시는 바뀔 수 있다", "안전하다고 본 지점과 확정 지점, 대기 중인 블록의 별도 표시는 조회 도중에도 바뀔 수 있다."],
  ]),
};

// review
export const REVIEW: ShortExplainerSpec = {
  id: "bc44-review", tag: "복습", question: "어떤 값까지 한 답으로 묶을까?",
  scenes: hardwareScenes(["기준 해시", "H1000"], [
    ["이전 잔액", "10", "이전 잔액과 다르다", "이전 잔액 10과 변경된 잔액 7 중에서 H1000의 답은 7이다."],
    ["저장 칸", "5", "저장 칸에서는 5를 읽는다", "저장 칸의 변경 내용이 없다면 같은 기준에서 5를 찾는다."],
    ["한 번의 답", "A=7·K=5", "한 번의 답에 두 값을 담는다", "같은 블록을 고른 두 값만 한 번의 답으로 묶는다. 필요한 이력이 사라졌다면 0으로 채우지 않는다."],
  ]),
};
