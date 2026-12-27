import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// overview
export const STACK: ShortExplainerSpec = {
  id: "gp16-stack", tag: "덧셈", question: "64번 더하려면 얼마나 옮겨야 할까?",
  scenes: hardwareScenes(["실행 중", "덧셈 64번"], [
    ["두 입력", "512 B", "두 입력에서 512 B를 읽는다", "두 입력에서 4바이트씩 64개를 읽으면 합계 512 B다."],
    ["결과 배열", "256 B", "결과 배열에 256 B를 쓴다", "결과 배열에는 4바이트짜리 값 64개를 저장한다."],
    ["유효량", "768 B", "읽고 쓴 유효량은 모두 768 B다", "유효량 중 처음 32개 작업이 한쪽 배열에서 읽는 양은 128바이트다."],
  ]),
};

// need
export const HEAT: ShortExplainerSpec = {
  id: "gp16-heat", tag: "비용", question: "좁은 통로를 넓히면 무엇이 달라질까?",
  scenes: hardwareScenes(["실행 중", "전송량 부족"], [
    ["선당 속도", "신호 품질", "선당 속도를 높이려면 전력도 든다", "좁은 통로에서 선당 속도를 높이면 신호 품질을 유지하기가 어려워진다."],
    ["선 개수", "가까이 배치", "선 개수를 늘려 함께 보낸다", "선 개수를 늘리고 두 칩을 가까이 두면 데이터를 동시에 많이 옮길 수 있다."],
    ["조립 비용", "연결과 방열", "조립 비용과 발열을 함께 따진다", "조립 비용을 따질 때는 층 사이 연결의 품질과 열을 빼내는 경로도 살핀다."],
  ]),
};

// names
export const PARTS: ShortExplainerSpec = {
  id: "gp16-parts", tag: "부품", question: "세로로 잇는 전극이 데이터 선일까?",
  scenes: hardwareScenes(["실행 중", "읽은 값"], [
    ["관통 전극", "층과 층", "관통 전극이 쌓은 칩을 잇는다", "관통 전극은 쌓은 칩을 세로로 잇는다. 전원과 제어용 연결도 있다."],
    ["인터포저", "칩과 칩", "인터포저가 계산 칩까지 잇는다", "인터포저는 여러 칩 사이를 가로로 잇는 배선판이다."],
    ["데이터 폭", "1,024비트", "데이터 폭은 전극 전체 수와 다르다", "HBM3의 데이터 폭은 64비트씩 16개 통로를 더한 값이다."],
  ]),
};

// comparison
export const BYTES: ShortExplainerSpec = {
  id: "gp16-bytes", tag: "전송량", question: "코드에서 센 양이 그대로 오갈까?",
  scenes: hardwareScenes(["실행 중", "64번 더하기"], [
    ["원소 한 쌍", "읽기와 쓰기", "원소 한 쌍에 총 12바이트가 든다", "원소 한 쌍을 읽고 결과 하나를 쓴다. 셋 다 4바이트다."],
    ["배열 전체", "768바이트", "배열 전체로는 64 × 12 = 768바이트다", "덧셈 64번에 배열 전체에서 읽고 쓴 양이 768바이트다."],
    ["HBM 전송", "별도 측정", "HBM 전송은 따로 측정한다", "캐시에서 입력을 다시 쓰면 HBM 전송이 줄어들 수 있다."],
  ]),
};
