import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// sm-structure
export const SM: ShortExplainerSpec = {
  id: "gp19-sm", tag: "대기", question: "배치된 워프가 왜 기다릴까?",
  scenes: hardwareScenes(["보관할 값", "원본 타일"], [
    ["SM 배치", "블록 단위", "SM 배치에는 자원 한도가 있다", "SM 배치가 끝나도 계산에 쓸 값이 아직 없을 수 있다."],
    ["입력 대기", "전송 중", "워프가 입력 대기에 들어간다", "입력 대기 중에는 이 조각으로 계산할 수 없다."],
    ["명령 준비", "타일 도착", "타일 도착 뒤 명령 준비를 확인한다", "타일 도착 뒤 언제 계산을 시작하는지 확인하면 기다린 시간을 알 수 있다."],
  ]),
};

// transformer-engine
export const FP: ShortExplainerSpec = {
  id: "gp19-fp", tag: "정밀도", question: "FP8로 바꾸면 학습도 빨라질까?",
  scenes: hardwareScenes(["보관할 값", "같은 모델"], [
    ["입력 형식", "FP8", "입력 형식을 FP8로 정한다", "입력 형식을 FP8로 바꾸면 텐서마다 배율과 수치 범위를 점검한다."],
    ["누산", "정밀도 선택", "누산에는 더 높은 정밀도를 쓸 수 있다", "누산 정밀도도 정해야 같은 조건을 비교할 수 있다."],
    ["품질 확인", "수렴과 시간", "품질 확인과 시간 측정이 함께 필요하다", "품질 확인을 마치고 데이터 이동과 학습 전체에 든 시간을 비교한다."],
  ]),
};

// release-gate
export const TEST: ShortExplainerSpec = {
  id: "gp19-test", tag: "채택", question: "지원하는 장치에서만 확인하면 될까?",
  scenes: hardwareScenes(["보관할 값", "실행 환경"], [
    ["실제 커널", "대상 확인", "실제 커널과 대상을 기록한다", "실제 커널과 자료형, 배율과 컴파일 대상을 기록한다."],
    ["대체 경로", "같은 결과", "대체 경로도 경계 입력을 처리해야 한다", "지원하지 않는 장치의 대체 경로에서도 홀수 크기 입력의 결과를 확인한다."],
    ["전체 시간", "중앙값과 p95", "전체 시간과 품질을 비교해 채택한다", "예열한 뒤 전체 시간과 품질을 같은 조건의 기본 경로와 비교한다."],
  ]),
};
