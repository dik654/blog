import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// routing
export const ROUTE: ShortExplainerSpec = {
  id: "bc42-route", tag: "분류", question: "같은 블록을 왜 나눠 쓸까?",
  scenes: hardwareScenes(["실행 결과", "1,000번"], [
    ["정적 파일", "영수증", "정적 파일에 이력을 쓴다", "정적 파일에 순서대로 읽을 영수증과 변경 내역을 쓴다."],
    ["과거 색인", "RocksDB", "과거 색인은 따로 만든다", "과거 색인을 RocksDB에 둔다. 예전 값을 찾을 때 쓴다."],
    ["지금 상태", "MDBX", "지금 상태도 갱신한다", "지금 상태와 처리 지점을 MDBX에 기록한다. 자료마다 쓰고 읽는 방식이 다르다."],
  ]),
};

// evidence
export const SOURCE: ShortExplainerSpec = {
  id: "bc42-source", tag: "근거", question: "어디에서 순서를 확인할까?",
  scenes: hardwareScenes(["확인 판본", "v2.8.1"], [
    ["저장 설정", "V2", "저장 설정에서 대상을 찾는다", "저장 설정의 base 함수를 보면 기본으로 V2를 고른다."],
    ["확정 함수", "commit", "확정 함수를 따라간다", "확정 함수에서는 정적 파일을 정리하고 RocksDB에 쓴 뒤 MDBX를 확정한다."],
    ["복구 규칙", "진행 비교", "복구 규칙에서 방향을 찾는다", "복구 규칙은 RocksDB가 얼마나 진행했는지 각 단계와 비교한다. 복구에 걸리는 시간은 직접 재야 한다."],
  ]),
};

// review
export const REVIEW: ShortExplainerSpec = {
  id: "bc42-review", tag: "복습", question: "두 곳에만 썼다면?",
  scenes: hardwareScenes(["중간 종료", "블록 1,000"], [
    ["두 저장소", "1,000", "두 저장소가 앞섰다", "두 저장소에 영수증과 색인을 1,000까지 기록했다."],
    ["마지막 기록", "999", "마지막 기록은 999다", "MDBX의 마지막 기록은 999다. 1,000을 한 세대로 보여 줄 수 없다."],
    ["조정 결과", "세 곳 999", "조정 결과를 대조한다", "1,000에 해당하는 부분을 정리했다. 조정 결과 세 곳에서 읽는 마지막 블록은 모두 999다."],
  ]),
};
