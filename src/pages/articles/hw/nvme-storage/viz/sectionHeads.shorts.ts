import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../hardwareScenes.ts";

// incident
export const INCIDENT: ShortExplainerSpec = {
  id: "gp06-incident", tag: "지속 쓰기", question: "처음 속도가 끝까지 이어질까?",
  scenes: hardwareScenes(["실행 중인 값", "저장 요청"], [
    ["짧은 읽기", "처음 10초", "짧은 읽기에서 초당 7 GB를 냈다", "처음 10초만 읽은 장치의 속도를 쟀다고 가정한다."],
    ["계속 쓰기", "8 TB", "계속 쓰기에서 속도가 떨어졌다", "8 TB를 쓰는 동안 내부 정리가 시작되고 온도도 올랐다."],
    ["느린 요청", "지연 증가", "느린 요청은 더 오래 걸렸다", "장치가 속도를 낮추면 느린 요청의 지연이 특히 길어질 수 있다."],
  ]),
};

// number
export const NUMBER: ShortExplainerSpec = {
  id: "gp06-number", tag: "시간", question: "8 TB를 쓰는 데 얼마나 걸릴까?",
  scenes: hardwareScenes(["실행 중인 값", "저장할 상태"], [
    ["체크포인트", "8,000 GB", "체크포인트 크기를 GB로 바꾼다", "십진 단위의 8 TB는 8,000 GB다."],
    ["초당 7 GB", "약 19분", "초당 7 GB로 쓰면 약 19분이다", "8,000을 7로 나누면 1,143초로 약 19분이다."],
    ["초당 3 GB", "약 44분", "초당 3 GB로 떨어지면 약 44분이다", "8,000을 3으로 나눈 약 44분에는 파일 관리와 보호용 복사 시간이 빠졌다."],
  ]),
};

// why
export const WHY: ShortExplainerSpec = {
  id: "gp06-why", tag: "내부 정리", question: "짧은 시험으로 놓치는 것은?",
  scenes: hardwareScenes(["실행 중인 값", "반복 쓰기"], [
    ["남은 공간", "캐시 사용", "남은 공간에 우선 쓴다", "남은 공간과 캐시가 충분하면 처음에는 빠르다."],
    ["추가 기록", "기존 값 이동", "추가 기록이 생기면 쓸 양이 늘어난다", "기존 값 이동까지 더하면 장치가 처리할 일이 늘어난다."],
    ["지속 속도", "온도와 지연", "지속 속도와 지연을 따로 잰다", "장시간 쓸 때는 지속 속도와 함께 온도와 지연도 변한다."],
  ]),
};

// names
export const NAMES: ShortExplainerSpec = {
  id: "gp06-names", tag: "용어", question: "어디에 기록해야 값이 남을까?",
  scenes: hardwareScenes(["실행 중인 값", "제출 준비"], [
    ["NVMe", "명령과 응답", "NVMe 대기열이 명령과 응답을 나눈다", "NVMe에서는 요청을 제출하고 처리한 결과를 받는다."],
    ["FTL", "주소 변환", "FTL이 실제 기록 위치를 찾는다", "주소 변환을 맡은 FTL이 논리 주소를 플래시 위치에 연결한다."],
    ["전원 보호", "처리 중 자료", "전원 보호가 맡는 구간을 확인한다", "전원 보호 기능이 있어도 프로그램이 요구한 보존 조건은 따로 시험한다."],
  ]),
};

// mechanism
export const MECHANISM: ShortExplainerSpec = {
  id: "gp06-mechanism", tag: "장착", question: "같은 명령이면 같은 자리에 꽂을까?",
  scenes: hardwareScenes(["실행 중인 값", "NVMe SSD"], [
    ["M.2", "내부 모듈", "M.2는 작은 내부 모듈에 쓰인다", "M.2의 장착 공간과 식힐 통로를 살핀다."],
    ["E1.S", "두께 대조", "E1.S는 두께도 맞아야 한다", "E1.S의 두께와 전면 장착부를 대조한다."],
    ["맞는 슬롯", "단자 확인", "맞는 슬롯인지 단자까지 대조한다", "맞는 슬롯을 찾은 뒤 전력과 냉각, 교체 방법도 확인한다."],
  ]),
};

// protocol-form-factor
export const MOUNT: ShortExplainerSpec = {
  id: "gp06-mount", tag: "규격", question: "명령이 맞으면 장착할 수 있을까?",
  scenes: hardwareScenes(["실행 중인 값", "NVMe SSD"], [
    ["기본 규격", "대기열과 명령", "기본 규격에서 동작을 확인한다", "기본 규격은 명령 제출과 완료 보고 방식을 정한다."],
    ["전송 방식", "PCIe 등", "전송 방식은 별도 규격을 따른다", "PCIe 등 전송 방식에 따라 명령을 전달하는 방법이 달라진다."],
    ["장착부", "크기와 단자", "장착부의 크기와 단자를 맞춘다", "실제 장착부에서는 기판과 펌웨어의 지원 여부도 확인한다."],
  ]),
};

// thermal-serviceability
export const HEAT: ShortExplainerSpec = {
  id: "gp06-heat", tag: "냉각", question: "열이 오른 뒤에도 빠를까?",
  scenes: hardwareScenes(["실행 중인 값", "지속 전송"], [
    ["실제 섀시", "이웃 슬롯", "실제 섀시의 빈자리를 확인한다", "이웃 슬롯에 장치가 꽂히면 공기 흐름이 바뀔 수 있다."],
    ["팬과 방열판", "열 배출", "팬과 방열판이 열을 빼낸다", "팬과 방열판이 실제 장비와 같은 조건인지 확인한다."],
    ["속도 제한", "온도와 전력", "속도 제한이 시작되는지 기록한다", "온도와 전력, 전송량을 함께 기록해야 속도 제한과 연결 상태를 구분할 수 있다."],
  ]),
};

// release-gate
export const TEST: ShortExplainerSpec = {
  id: "gp06-test", tag: "안정 상태", question: "초당 몇 건을 처리할까?",
  scenes: hardwareScenes(["실행 중인 값", "요청 반복"], [
    ["처리 중", "평균 32개", "처리 중인 요청은 평균 32개다", "성능이 안정된 상태에서 평균 32개가 대기하거나 실행 중이다."],
    ["평균 지연", "250 µs", "평균 지연은 250 µs다", "250 µs는 0.00025초다."],
    ["초당 완료", "128,000건", "초당 완료한 요청은 128,000건이다", "32를 0.00025로 나눈 초당 완료 건수로는 지연의 99백분위수를 알 수 없다."],
  ]),
};

// field-lab
export const LAB: ShortExplainerSpec = {
  id: "gp06-lab", tag: "상태", question: "속도가 떨어진 원인을 찾으려면?",
  scenes: hardwareScenes(["실행 중인 값", "검수 기록"], [
    ["장치 온도", "82도", "장치 온도는 82도였다", "느린 사례의 장치 온도와 경고 시간을 본다."],
    ["지원 폭", "x4", "지원 폭은 x4다", "지원 폭은 장치가 연결할 수 있는 최대 폭이다."],
    ["실제 폭", "x2", "실제 폭은 x2로 줄어들었다", "실제 폭과 온도를 확인해 슬롯과 냉각을 점검한다. 매체 오류가 있으면 교체 절차가 우선이다."],
  ]),
};
