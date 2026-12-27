import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../hardwareScenes.ts";

// incident
export const INCIDENT: ShortExplainerSpec = {
  id: "gp05-incident", tag: "오류", question: "2 TB를 꽂아도 왜 멈췄을까?",
  scenes: hardwareScenes(["실행 중인 값", "서버 부팅"], [
    ["모듈 혼용", "합계 2 TB", "모듈 혼용으로 2 TB를 채웠다", "서로 다른 구성의 모듈로 2 TB를 맞춰 부팅했다고 가정한다."],
    ["한 채널", "정정 반복", "한 채널에서 오류가 반복됐다", "한 채널에서 고친 오류가 계속 늘었다."],
    ["교체 지연", "작업 중단", "교체 지연 뒤에 작업이 멈췄다", "교체 지연 끝에 고칠 수 없는 오류가 났다."],
  ]),
};

// path
export const PATH: ShortExplainerSpec = {
  id: "gp05-path", tag: "읽기", question: "주소를 받은 뒤 무슨 일이 생길까?",
  scenes: hardwareScenes(["실행 중인 값", "읽기 요청"], [
    ["메모리 제어기", "주소 분산", "메모리 제어기가 주소를 나눈다", "메모리 제어기는 주소를 보고 어느 통로를 쓸지 정한다."],
    ["채널과 모듈", "데이터 읽기", "채널과 모듈을 거쳐 값을 읽는다", "데이터 읽기 요청이 한쪽에 몰릴 수 있다."],
    ["오류 검사", "위치 기록", "오류 검사 기록을 위치와 연결한다", "오류 검사에서 값을 바로잡았을 때도 시각과 위치를 기록한다."],
  ]),
};

// why
export const WHY: ShortExplainerSpec = {
  id: "gp05-why", tag: "추세", question: "고친 오류도 기록해야 할까?",
  scenes: hardwareScenes(["실행 중인 값", "읽기 완료"], [
    ["첫 오류", "값 복구", "첫 오류에서 값을 바로잡았다", "값 복구에 성공했어도 부품 상태는 더 봐야 한다."],
    ["같은 위치", "반복 발생", "같은 위치에서 되풀이될 수 있다", "같은 위치에서 생기는 오류의 시간당 증가율을 구한다."],
    ["교체 기준", "추세 대조", "제조사의 교체 기준과 대조한다", "오류가 늘어나는 속도와 반복된 자리를 교체 기준에 비춰 본다."],
  ]),
};

// names
export const NAMES: ShortExplainerSpec = {
  id: "gp05-names", tag: "구성", question: "통로와 모듈은 무엇이 다를까?",
  scenes: hardwareScenes(["실행 중인 값", "데이터 이동"], [
    ["메모리 채널", "독립 통로", "메모리 채널을 따라 요청이 간다", "메모리 채널은 DRAM에 병렬로 접근하는 통로다."],
    ["RDIMM", "신호 전달", "RDIMM에서 명령을 다시 보낸다", "RDIMM은 명령과 주소를 받아 다시 구동한다."],
    ["ECC", "오류 정정", "ECC가 다루는 오류에는 한계가 있다", "ECC가 여러 비트나 칩 전체의 오류를 모두 고쳐 주지는 않는다."],
  ]),
};

// mechanism
export const MECHANISM: ShortExplainerSpec = {
  id: "gp05-mechanism", tag: "합계", question: "동시 작업까지 더하면 얼마일까?",
  scenes: hardwareScenes(["실행 중인 값", "최대 RSS"], [
    ["주요 작업", "180 GiB", "주요 작업의 최대 사용량을 읽는다", "프로세스가 메모리에 올린 데이터의 최댓값이 180 GiB인 예다."],
    ["운영체제", "24 GiB", "운영체제와 캐시를 더한다", "운영체제와 캐시에 24 GiB를 배정한다."],
    ["동시 작업", "32 GiB", "동시 작업에 32 GiB를 더한다", "동시 작업이 한꺼번에 필요로 하는 추가 공간이다."],
    ["현재 합계", "236 GiB", "현재 합계는 236 GiB다", "180에 24와 32를 더하면 236 GiB다."],
  ]),
};

// field-lab
export const LAB: ShortExplainerSpec = {
  id: "gp05-lab", tag: "기록", question: "빈 채널과 오류는 어떻게 구별할까?",
  scenes: hardwareScenes(["실행 중인 값", "장치 기록"], [
    ["소켓 1", "채널 5 비움", "소켓 1의 빈 채널을 찾는다", "소켓 1에서 비어 있는 5번 채널은 대역폭 문제다."],
    ["모듈 A7", "한 시간 추적", "모듈 A7의 오류 기록을 읽는다", "모듈 A7에서 고친 오류가 한 시간에 얼마나 늘었는지 비교한다."],
    ["오류 증가", "1,240건", "오류 증가 1,240건은 따로 판단한다", "한 시간에 1,240건 늘어난 기록을 제조사 기준과 비교해 교체 여부를 정한다."],
  ]),
};
