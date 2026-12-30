import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// overview
export const OVERVIEW: ShortExplainerSpec = {
  id: "bc54-overview", tag: "복원", question: "바뀐 블록에서 T7이 빠졌다면?",
  scenes: hardwareScenes(["바뀐 블록", "T7이 없음"], [
    ["이전 기록", "T7 포함", "이전 기록에 T7이 있다", "이전 기록에는 T7이 들어 있었다."],
    ["새 상태", "T7 재검사", "새 상태로 T7을 다시 검사한다", "새 상태에서 T7이 다시 들어갈 수 있는지 확인한다."],
    ["복원한 거래", "T7 다음 T8", "복원한 거래의 순서를 확인한다", "복원한 거래가 T7이라면 같은 계정의 T8보다 먼저 보이는지 대조한다."],
  ]),
};

// environment
export const ENVIRONMENT: ShortExplainerSpec = {
  id: "bc54-environment", tag: "조건", question: "무엇을 맞춰야 비교할 수 있을까?",
  scenes: hardwareScenes(["기준판", "Reth v2.8.1"], [
    ["실행 조건", "체인과 정책", "실행 조건을 기록한다", "실행 조건에는 체인 규칙과 거래 보관 설정을 적는다."],
    ["시험 자료", "T8 먼저 도착", "시험 자료의 순서도 고정한다", "시험 자료에서 T8이 먼저 왔다면 두 프로그램에 같은 순서로 보낸다."],
    ["블록 일정", "포함 뒤 교체", "블록 일정도 같아야 한다", "블록 일정에는 T7이 포함된 때와 그 블록이 바뀐 때를 적는다."],
  ]),
};

// ownership
export const OWNERSHIP: ShortExplainerSpec = {
  id: "bc54-ownership", tag: "역할", question: "기록을 모으는 쪽도 거래를 옮길까?",
  scenes: hardwareScenes(["입력", "T8 도착"], [
    ["검사기", "판정과 사유", "검사기는 결과와 사유를 남긴다", "검사기는 거래를 검사하고 결과를 돌려준다."],
    ["대기열", "순번 대조", "대기열이 거래의 자리를 정한다", "대기열은 먼저 올 거래가 빠졌는지 확인하고 T8의 자리를 정한다."],
    ["관측자", "변경 없이 기록", "관측자는 결과만 기록한다", "관측자가 직접 T8을 옮기면 어느 프로그램이 판정했는지 알 수 없다."],
  ]),
};

// recovery
export const RECOVERY: ShortExplainerSpec = {
  id: "bc54-recovery", tag: "복구", question: "어떤 기록을 보존할까?",
  scenes: hardwareScenes(["차이 발견", "T8이 먼저 보임"], [
    ["입력 제한", "기록 보존", "입력 제한 뒤 차이를 보존한다", "입력 제한 뒤 원본 거래와 사건 기록, 블록이 바뀐 시각을 보존한다."],
    ["이전 버전", "설정도 복구", "이전 버전과 설정을 되돌린다", "이전 버전의 실행 파일과 설정을 함께 복구한다."],
    ["재검사", "기준 블록부터", "재검사로 대기열을 다시 만든다", "확인한 기준 블록에서 거래를 재검사해 목록을 다시 만든다."],
  ]),
};

// metrics
export const METRICS: ShortExplainerSpec = {
  id: "bc54-metrics", tag: "측정", question: "빨라져도 기각하는 경우는?",
  scenes: hardwareScenes(["두 실행", "같은 자료"], [
    ["정확성", "결과와 순서", "정확성부터 대조한다", "정확성은 거래별 판정과 칸, 빌더가 읽은 순서를 보고 가린다."],
    ["한도", "개수와 바이트", "한도와 복구도 확인한다", "한도 안에서 거래를 보관하는지, 재시작 뒤 복구되는지 확인한다."],
    ["처리량", "측정 전", "처리량 비교는 그다음이다", "앞선 검사를 마친 뒤에 처리량을 비교한다. 대상 장비의 실측값은 아직 없다."],
  ]),
};

// decision
export const DECISION: ShortExplainerSpec = {
  id: "bc54-decision", tag: "판정", question: "지금 변경을 채택할 수 있을까?",
  scenes: hardwareScenes(["변경안", "proposed"], [
    ["채택 조건", "모든 기준 충족", "채택 조건을 먼저 정한다", "채택 조건에는 같은 결과와 순서, 자원 사용량과 복구 기준이 들어간다."],
    ["기각 사유", "오분류 한 건", "오분류 한 건도 기각 사유다", "같은 거래를 다른 칸에 잘못 넣었다면 기각 사유가 된다."],
    ["현재 상태", "검증 전", "현재 상태는 제안이다", "실험 전인 현재 상태는 제안 단계다."],
  ]),
};

// evidence
export const EVIDENCE: ShortExplainerSpec = {
  id: "bc54-evidence", tag: "근거", question: "복원한 거래는 어디서 확인할까?",
  scenes: hardwareScenes(["구현 기준", "Reth v2.8.1"], [
    ["소스 코드", "재검사 경로", "소스 코드에서 경로를 확인한다", "소스 코드에서 옛 블록에만 있던 거래를 다시 검사하는 경로를 찾는다."],
    ["실행 기록", "T7과 T8", "실행 기록으로 순서를 확인한다", "실행 기록에는 T7의 판정과 T8의 순서를 남겨야 한다."],
    ["미측정", "지연과 분포", "미측정 항목은 따로 적는다", "대상 장비의 지연과 거부 사유별 분포는 미측정 항목으로 남는다."],
  ]),
};
