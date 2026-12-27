import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../hardwareScenes.ts";

// incident
export const INCIDENT: ShortExplainerSpec = {
  id: "gp03-incident", tag: "장착", question: "GPU 네 장이 다 보이면 될까?",
  scenes: hardwareScenes(["모델 파일", "읽기 요청"], [
    ["장치 목록", "GPU 네 장", "장치 목록에 네 장이 모두 보인다", "GPU 네 장을 데스크톱에 꽂았다고 가정한다."],
    ["공유 슬롯", "두 곳", "공유 슬롯에서는 전송 폭이 줄었다", "두 곳이 다른 장치에 레인을 내준다."],
    ["원격 조치", "개별 제어 불가", "원격 조치도 한 장씩 할 수 없었다", "한 장에 문제가 생겨도 그 카드만 따로 끄는 원격 조치가 불가능했다."],
  ]),
};

// path
export const PATH: ShortExplainerSpec = {
  id: "gp03-path", tag: "경로", question: "자료와 관리 명령은 어디로 갈까?",
  scenes: hardwareScenes(["모델 파일", "장치로 이동"], [
    ["계산 경로", "메모리 연결", "계산 경로에서 여러 장치가 자료를 읽는다", "메모리 연결을 여러 장치가 공유할 수 있다."],
    ["동시 전송", "경합 가능", "동시 전송에서는 속도가 떨어질 수 있다", "동시 전송 때 같은 통로에 자료가 몰린다."],
    ["관리 경로", "전원 제어", "관리 경로도 따로 시험한다", "전원 제어와 상태 확인에는 작업이 멈춰도 쓸 수 있는 통로가 필요하다."],
  ]),
};

// why
export const WHY: ShortExplainerSpec = {
  id: "gp03-why", tag: "정비", question: "성능 시험으로 알 수 없는 것은?",
  scenes: hardwareScenes(["모델 파일", "처리 완료"], [
    ["단일 시험", "정상 완료", "단일 시험에서는 일을 끝냈다", "한 번의 단일 시험이 성공한 상황을 가정한다."],
    ["부품 고장", "작업 중단", "부품 고장이 나면 시간이 더 든다", "작업 중단 시간에 원인 확인 시간도 들어간다."],
    ["정비 시간", "교체와 복귀", "정비 시간이 중단 비용을 바꾼다", "고장 부품을 찾고 교체한 뒤 작업을 재개할 때까지가 정비 시간에 들어간다."],
  ]),
};

// names
export const NAMES: ShortExplainerSpec = {
  id: "gp03-names", tag: "용어", question: "서로 다른 세 경로를 뭐라 부를까?",
  scenes: hardwareScenes(["모델 파일", "경로 추적"], [
    ["PCIe", "장치 연결", "PCIe 레인을 따라 슬롯을 찾는다", "PCIe 레인 총수만으로 슬롯별 폭은 알 수 없다."],
    ["NUMA", "메모리 거리", "NUMA에서는 메모리 위치가 중요하다", "NUMA 배치에 따라 CPU가 메모리에 닿는 비용이 다르다."],
    ["BMC", "별도 관리", "BMC로 장비 상태를 읽는다", "BMC가 응용 프로그램을 자동으로 복구해 주지는 않는다."],
  ]),
};

// mechanism
export const MECHANISM: ShortExplainerSpec = {
  id: "gp03-mechanism", tag: "규모", question: "원본과 임시 자료를 합치면?",
  scenes: hardwareScenes(["모델 파일", "24시간 작업"], [
    ["원본 자료", "8 TiB", "원본 자료를 읽는다", "24시간 작업에서 8 TiB를 다룬다고 가정한다."],
    ["임시 공간", "2 TiB", "임시 공간에서 2 TiB를 읽고 쓴다", "임시 공간은 가속기와 저장 장치가 함께 움직일 때도 필요하다."],
    ["전체 규모", "10 TiB", "전체 규모와 메모리 사용량은 구분한다", "합계 10 TiB 중 동시에 메모리에 남길 양은 따로 잰다."],
  ]),
};

// workload-envelope
export const MEMORY: ShortExplainerSpec = {
  id: "gp03-memory", tag: "메모리", question: "작업 메모리는 얼마나 필요할까?",
  scenes: hardwareScenes(["모델 파일", "자주 쓰는 값"], [
    ["작업과 OS", "40 + 8 GiB", "작업과 OS에 48 GiB를 둔다", "작업과 OS가 각각 40 GiB와 8 GiB를 쓴다. OS 몫에는 캐시가 포함된다."],
    ["두 작업 추가", "72 GiB", "두 작업 추가 후 합계는 72 GiB다", "작업당 12 GiB가 더 필요해 합계가 72 GiB가 된다."],
    ["여유 25%", "90 GiB", "여유 25%를 더하면 90 GiB다", "72 GiB에 1.25를 곱한 90 GiB를 실제 사용 가능한 용량과 비교한다."],
  ]),
};

// release-gate
export const UPTIME: ShortExplainerSpec = {
  id: "gp03-uptime", tag: "가용성", question: "15분 동안 멈추면 가용성은?",
  scenes: hardwareScenes(["모델 파일", "하루 관찰"], [
    ["관찰 시간", "1,440분", "관찰 시간 24시간을 분으로 바꾼다", "24에 60을 곱하면 1,440분이다."],
    ["중단 시간", "15분", "중단 시간을 관찰 시간으로 나눈다", "사용자가 작업을 끝내지 못한 15분을 전체 1,440분으로 나눈다."],
    ["관찰 가용성", "약 98.96%", "하루 동안의 관찰 가용성은 약 98.96%다", "1에서 15분의 비중을 뺀 관찰 가용성으로 연간 고장 확률을 단정할 수 없다."],
  ]),
};

// field-lab
export const LAB: ShortExplainerSpec = {
  id: "gp03-lab", tag: "배선", question: "전원이 두 개면 한쪽이 끊겨도 될까?",
  scenes: hardwareScenes(["모델 파일", "실행 유지"], [
    ["공급 장치", "두 개 장착", "공급 장치가 두 개다", "공급 장치 두 개의 상태를 읽는다."],
    ["배전 경로", "A와 A", "배전 경로가 A 하나뿐일 수 있다", "A와 A로 연결했다면 한 경로에 의존한다."],
    ["독립 경로", "A와 B", "독립 경로를 확인하고 복구를 시험한다", "A와 B로 나뉘었는지 실제 배선을 보고 한쪽이 끊긴 경우도 시험한다."],
  ]),
};
