import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// failure
export const MISS: ShortExplainerSpec = {
  id: "bc38-miss", tag: "누락", question: "25가 있는데 왜 못 찾을까?",
  scenes: hardwareScenes(["저장 위치", "새 잎"], [
    ["저장 상태", "25·30·40", "저장 상태에는 25가 있다", "새 잎의 저장 상태를 보면 25와 30, 40이 있다."],
    ["빠진 연결", "부모→새 잎", "빠진 연결이 길을 막는다", "부모에서 가리키는 곳만 따라가는 모형이다. 빠진 연결 때문에 새 잎에 도달할 수 없다."],
    ["조회 실패", "25 못 찾음", "25를 읽지 못하면 조회 실패다", "뿌리에서 시작하면 새 잎을 찾지 못한다. 조회 실패를 막으려면 부모에 경계 25와 새 잎의 위치를 함께 반영한다."],
  ]),
};

// evidence
export const SOURCE: ShortExplainerSpec = {
  id: "bc38-source", tag: "구현", question: "조금 빈 페이지도 합칠까?",
  scenes: hardwareScenes(["살필 동작", "삭제 처리"], [
    ["일반 모형", "최소 2개", "일반 모형은 최소 개수를 둔다", "일반 모형에서 최소 두 개라는 조건을 두었다. 하나만 남으면 이웃에서 빌리거나 합친다."],
    ["실제 구현", "18.6판", "실제 구현은 따로 확인한다", "PostgreSQL 18.6의 실제 구현에서 페이지를 없애는 규칙을 확인한다."],
    ["삭제 대상", "빈 잎", "삭제 대상은 빈 잎에서 찾는다", "이 판본에서 VACUUM이 삭제 대상으로 삼으려면 잎이 비어 있어야 한다. 맨 오른쪽 페이지는 지우지 않는다."],
  ]),
};

// review
export const REVIEW: ShortExplainerSpec = {
  id: "bc38-review", tag: "복습", question: "160과 35, 25는 무슨 뜻일까?",
  scenes: hardwareScenes(["복습", "연결 확인"], [
    ["160갈래", "부모 한 장", "160갈래로 높이를 계산한다", "한 장에 160갈래를 담는다고 보면 부모 32장으로 잎 5,000장을 가리킬 수 있다."],
    ["조회 키", "35", "조회 키는 35다", "조회 키 35를 찾아 그 잎에서 오른쪽 이웃으로 이동하면 62까지 읽을 수 있다."],
    ["삽입 키", "25", "삽입 키 25가 새 경계가 된다", "다른 예에서 삽입 키 25는 나뉜 새 잎의 첫 값이다. 부모에도 그 경계와 연결을 함께 적는다."],
  ]),
};
