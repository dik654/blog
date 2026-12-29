import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// port
export const PORT: ShortExplainerSpec = {
  id: "bc33-port", tag: "선택", question: "선택되지 않은 값은 왜 남길까?",
  scenes: hardwareScenes(["명령줄 옵션", "포트 세 개"], [
    ["기본값", "8545", "기본값은 8545다", "이 예에서 기본값은 8545다. 실제 릴리스에서는 도움말로 기본값을 확인한다."],
    ["설정 파일", "9545", "설정 파일은 9545를 쓴다", "설정 파일에 9545가 있고 파일이 기본값보다 앞서면 후보가 바뀐다."],
    ["명령줄", "10545", "명령줄의 10545를 고른다", "여기서는 명령줄에서 정한 값이 가장 앞선다. 고른 값 10545와 출처, 가려진 두 값을 함께 남긴다."],
  ]),
};

// record
export const RECORD: ShortExplainerSpec = {
  id: "bc33-record", tag: "판본", question: "같은 명령이 같은 노드를 만들까?",
  scenes: hardwareScenes(["명령줄 옵션", "다시 시작"], [
    ["실행 파일", "v2.8.1", "실행 파일의 버전을 적는다", "실행 파일이 v2.8.1이라면 그 판본과 커밋, 빌드할 때 켠 기능을 기록한다."],
    ["체인 설정", "요약값", "체인 설정의 요약값을 맞춘다", "체인 설정과 저장 형식도 같은지 대조한다."],
    ["실행 환경", "장비와 경로", "실행 환경을 함께 남긴다", "체인과 저장 형식이 같아도 경로와 포트가 다를 수 있다. 실행 환경을 함께 남겨야 같은 조건을 확인할 수 있다."],
  ]),
};
