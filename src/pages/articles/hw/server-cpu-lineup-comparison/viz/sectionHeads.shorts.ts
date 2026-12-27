import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../hardwareScenes.ts";

// incident
export const INCIDENT: ShortExplainerSpec = {
  id: "gp04-incident", tag: "선택", question: "코어가 많으면 충분할까?",
  scenes: hardwareScenes(["모델 파일", "GPU 8장"], [
    ["CPU 선택", "코어 수 기준", "코어 수 기준으로 골랐다", "GPU 8장을 쓰는 서버에서 코어 수 기준으로 CPU를 고른 예다."],
    ["장치 연결", "레인 부족", "장치 연결에 쓸 레인이 모자랐다", "네트워크 카드와 저장 장치까지 더하니 레인 부족이 드러났다."],
    ["다른 소켓", "메모리 우회", "다른 소켓까지 가는 장치도 있었다", "메모리 우회가 필요한 장치를 보드 배선도에서 찾는다."],
  ]),
};

// path
export const PATH: ShortExplainerSpec = {
  id: "gp04-path", tag: "공급", question: "데이터는 어디를 거칠까?",
  scenes: hardwareScenes(["모델 파일", "읽기 대기"], [
    ["CPU", "읽기와 통신", "CPU가 데이터를 읽는다", "CPU는 파일에서 데이터를 읽고 통신을 준비한다."],
    ["메모리 채널", "자료 공급", "메모리 채널에서 자료를 읽는다", "메모리 채널이 비면 초당 전송할 양도 줄어든다."],
    ["장치 통로", "GPU로 이동", "장치 통로가 좁으면 GPU가 기다린다", "계산이 빨라도 장치 통로가 막히면 자료를 제때 보내지 못한다."],
  ]),
};

// number
export const NUMBER: ShortExplainerSpec = {
  id: "gp04-number", tag: "합계", question: "전부 직접 연결하려면?",
  scenes: hardwareScenes(["모델 파일", "장치 목록"], [
    ["GPU 8장", "128레인", "GPU 8장에 128레인이 든다", "GPU 8장에 각각 16레인을 배정한다."],
    ["NIC 2장", "32레인", "NIC 2장에 32레인을 더한다", "NIC 2장도 한 장에 16레인씩 쓴다."],
    ["NVMe 4개", "16레인", "NVMe 4개에 16레인을 더한다", "NVMe 4개에 4레인씩 배정한다."],
    ["직접 연결", "176레인", "직접 연결에는 176레인이 필요하다", "128과 32에 16을 더하면 176레인이다."],
  ]),
};

// why
export const WHY: ShortExplainerSpec = {
  id: "gp04-why", tag: "대기", question: "코어를 늘려도 늦는 이유는?",
  scenes: hardwareScenes(["모델 파일", "처리 대기"], [
    ["코어 추가", "계산 여유", "코어 추가로 계산에는 여유가 생긴다", "코어 추가가 도움이 되는 건 CPU가 계산에 바쁠 때다."],
    ["통로 포화", "전송 지연", "통로 포화로 전송이 늦을 수 있다", "입출력에서 생긴 전송 지연은 그대로 남을 수 있다."],
    ["CPU 부하", "압축과 통신", "반대로 CPU 부하가 커도 GPU가 쉰다", "통로가 충분해도 압축과 통신 제어에 걸린 시간을 따로 잰다."],
  ]),
};

// names
export const NAMES: ShortExplainerSpec = {
  id: "gp04-names", tag: "자원", question: "무엇을 각각 세야 할까?",
  scenes: hardwareScenes(["모델 파일", "실행 준비"], [
    ["코어", "나눠 할 계산", "코어는 계산을 나눠 맡는다", "코어 수만큼 빨라지려면 계산을 잘 나눌 수 있어야 한다."],
    ["채널", "메모리 읽기", "채널은 메모리 읽기에 쓰인다", "실제로 모듈을 꽂은 채널 수를 센다."],
    ["레인", "장치 연결", "레인은 장치 연결에 쓰인다", "레인 수와 보드의 실제 배선을 대조한다."],
  ]),
};

// mechanism
export const MECHANISM: ShortExplainerSpec = {
  id: "gp04-mechanism", tag: "배선", question: "128레인에 모두 꽂으려면?",
  scenes: hardwareScenes(["모델 파일", "176레인"], [
    ["한 소켓", "128레인", "한 소켓에서 128레인을 쓸 수 있다", "한 소켓의 외부 장치용 레인이 128개라고 가정한다."],
    ["부족한 양", "48레인", "부족한 양은 48레인이다", "176에서 128을 빼면 48레인이다."],
    ["스위치", "상위 폭 공유", "스위치에 네 장을 묶는 방법이 있다", "GPU 네 장이 스위치 위에서 16레인을 공유하면 48레인을 아끼지만 동시 전송은 느려질 수 있다."],
  ]),
};

// field-lab
export const LAB: ShortExplainerSpec = {
  id: "gp04-lab", tag: "검증", question: "사양표의 x16이 실제 폭일까?",
  scenes: hardwareScenes(["모델 파일", "장치 확인"], [
    ["지원 폭", "x16", "지원 폭은 x16이다", "GPU3이 지원하는 폭은 x16이다."],
    ["실제 폭", "x8", "실제 폭은 x8로 줄었다", "장치 상태에서 x8 연결을 확인한다."],
    ["배치 대조", "0번과 1번", "배치 대조로 두 소켓의 차이를 본다", "GPU3은 0번에 있고 모든 NIC는 1번에 있다. 배치 대조 후 라이저와 BIOS도 확인한다."],
  ]),
};
