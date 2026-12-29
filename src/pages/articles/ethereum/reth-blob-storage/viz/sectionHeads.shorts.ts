import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// store-contract
export const KEY: ShortExplainerSpec = {
  id: "bc59-key", tag: "검색 키", question: "블록 번호로 찾으면 안 될까?",
  scenes: hardwareScenes(["채택된 거래", "블록 N"], [
    ["갈래 변경", "N에서 빠짐", "갈래 변경으로 T₀가 빠진다", "갈래 변경으로 블록 N에 들어갔던 T₀를 다시 대기열에 넣어야 한다고 하자."],
    ["같은 해시", "H₀ 유지", "같은 해시 H₀로 조회한다", "T₀의 자료를 찾을 때 해시 H₀를 쓴다. 블록이 바뀌어도 같은 해시를 쓴다."],
    ["저장한 값", "S₀", "저장한 값이 있으면 재사용한다", "저장한 값 S₀에는 블롭과 검증에 쓰인 자료가 들어 있다. 별도 색인은 버전이 붙은 해시를 H₀에 연결한다."],
  ]),
};

// write-read
export const READ: ShortExplainerSpec = {
  id: "bc59-read", tag: "쓰기와 읽기", question: "파일은 언제 읽을까?",
  scenes: hardwareScenes(["입력 자료", "S₀"], [
    ["메모리 갱신", "색인과 캐시", "메모리 갱신이 먼저다", "S₀를 RLP 형식으로 바꾸고 메모리 갱신을 시작한다. 색인과 캐시를 먼저 바꾼다."],
    ["디스크 기록", "H₀ 파일", "디스크 기록은 그다음이다", "디스크 기록에는 H₀를 파일명으로 쓴다. 캐시에서 바로 찾으면 파일을 읽을 필요가 없다."],
    ["캐시 누락", "파일 조회", "캐시에 없으면 파일을 읽는다", "캐시 누락으로 S₀를 못 찾으면 파일을 읽는다. 내용을 해석해 S₀를 얻으면 캐시에도 다시 넣는다."],
  ]),
};

// paper-reth-blobstore
export const SOURCE: ShortExplainerSpec = {
  id: "bc59-source", tag: "근거", question: "다시 시작하면 복구될까?",
  scenes: hardwareScenes(["디스크 방식", "v2.8.1"], [
    ["시작 함수", "open", "시작 함수를 확인한다", "Reth v2.8.1의 디스크 저장소는 시작 함수에서 기존 블롭 디렉터리를 지운다."],
    ["빈 디렉터리", "새로 생성", "빈 디렉터리에서 다시 시작한다", "빈 디렉터리를 만든 다음 예전 쓰기 작업을 복구하는 절차는 없다."],
    ["보관 목적", "노드 내부", "보관 목적은 자료의 재사용이다", "이 노드의 보관 목적은 거래에 딸린 자료를 다시 쓰는 데 있다. 이를 네트워크 전체의 자료 보존 약속으로 볼 수 없다."],
  ]),
};
