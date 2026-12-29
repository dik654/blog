import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// baseline
export const BASE: ShortExplainerSpec = {
  id: "bc37-base", tag: "비교", question: "한 번에 무엇을 바꿀까?",
  scenes: hardwareScenes(["비교 대상", "세 설정"], [
    ["기준 A", "기본값", "기준 A는 기본값을 쓴다", "기준 A의 버퍼와 병합 설정을 모두 기록한다. 이 상태에서 복구 결과를 먼저 확인한다."],
    ["후보 B", "버퍼 변경", "후보 B는 버퍼만 바꾼다", "후보 B에서만 버퍼 한 가지를 바꿔 지연이 달라지는지 본다."],
    ["후보 C", "병합 변경", "후보 C는 병합 방식만 바꾼다", "후보 C를 시험할 때는 버퍼를 원래대로 돌린다. 병합 방식이 비용에 미친 영향을 따로 살핀다."],
  ]),
};

// experiment
export const TRIAL: ShortExplainerSpec = {
  id: "bc37-trial", tag: "시험", question: "k-04 뒤에 무엇을 확인할까?",
  scenes: hardwareScenes(["시험 대상", "같은 변경"], [
    ["작업 기록", "ops-v3", "작업 기록으로 입력을 맞춘다", "작업 기록 ops-v3을 같은 순서로 두 설정에 적용한다."],
    ["중단 지점", "k-04", "중단 지점 k-04를 맞춘다", "중단 지점 k-04에 이르렀을 때 시험용 프로그램만 종료한다."],
    ["대조표", "oracle-v2", "대조표와 한 건씩 맞춘다", "다시 연 뒤 대조표 oracle-v2와 한 건씩 맞춰 본다. 차이가 하나라도 있으면 시험을 중단한다."],
  ]),
};

// metrics
export const COST: ShortExplainerSpec = {
  id: "bc37-cost", tag: "비용", question: "누적 수치는 어떻게 읽을까?",
  scenes: hardwareScenes(["시간", "측정 구간"], [
    ["시작값", "누적량", "시작값을 기록한다", "쓰기를 시작할 때 측정 항목별 시작값과 시각을 기록한다."],
    ["구간 차이", "끝값−시작값", "구간 차이를 계산한다", "도중에 값이 초기화되지 않았는지 보고 구간 차이를 구한다."],
    ["지연 원인", "기록과 대조", "지연 원인은 같은 시각에 찾는다", "p50과 p99가 어떻게 변했는지 살핀다. 같은 시각의 로그에서 지연 원인과 당시 읽고 쓴 양을 찾는다."],
  ]),
};

// recovery
export const RESTORE: ShortExplainerSpec = {
  id: "bc37-restore", tag: "복귀", question: "옛 버전으로 파일이 열릴까?",
  scenes: hardwareScenes(["실패", "문제 확인"], [
    ["시험 중지", "후보 격리", "시험 중지 뒤 쓰기를 막는다", "오류가 나면 시험 중지 사실을 기록하고 후보가 새로 쓰지 못하게 한다."],
    ["형식 비교", "읽기 호환", "형식 비교로 호환성을 본다", "형식 비교에서 파일 구조와 압축 방식, 키 비교 규칙을 확인한다."],
    ["복구 경로", "사본 재구성", "복구 경로를 확인한 뒤 돌아간다", "호환되지 않으면 사본에서 다시 만들거나 이전 백업으로 복구하는 경로가 필요하다. 복구 경로가 검증될 때까지 변경을 보류한다."],
  ]),
};

// decision
export const DECIDE: ShortExplainerSpec = {
  id: "bc37-decide", tag: "판정", question: "평균이 빨라도 기각할까?",
  scenes: hardwareScenes(["결정 기록", "변경 제안"], [
    ["정확성", "결과 대조", "정확성이 먼저다", "성공을 알린 쓰기를 잃었다면 정확성 조건에서 탈락한다. 평균이 좋아도 기각한다."],
    ["비용 판정", "지연과 용량", "비용 판정은 그다음이다", "정확성과 복구가 모두 확인된 경우에만 비용 판정을 진행한다."],
    ["현재 상태", "제안 단계", "현재 상태는 제안 단계다", "아직 시험을 하지 않아 현재 상태는 제안 단계다. 승인하려면 여러 번 시험해 지연과 처리량, 장치의 여유를 확인한다."],
  ]),
};

// evidence
export const SOURCE: ShortExplainerSpec = {
  id: "bc37-source", tag: "근거", question: "64와 256은 실측값일까?",
  scenes: hardwareScenes(["병합", "기본 한도"], [
    ["밀린 양", "64GiB", "밀린 양이 64GiB에 닿는다", "병합을 기다리는 밀린 양이 64GiB이면 기본 지연 기준에 닿는다."],
    ["중단 한도", "256GiB", "중단 한도는 네 배다", "중단 한도는 네 배인 256GiB다."],
    ["측정 결과", "아직 없음", "측정 결과는 아직 없다", "두 수는 소스에서 확인한 기준이다. 시험하려는 서비스에서 얻은 측정 결과는 아직 없다."],
  ]),
};
