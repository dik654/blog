import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// tradeoff
export const CHOICE: ShortExplainerSpec = {
  id: "gp28-choice", tag: "선택", question: "소프트맥스를 어떻게 구현할까?",
  scenes: hardwareScenes(["입력 배열", "한 행"], [
    ["트라이튼", "블록 연산", "트라이튼으로 한 행을 묶는다", "트라이튼에서 한 행을 묶어 최댓값과 지수, 합을 구한다."],
    ["CUDA", "부분합 직접 처리", "CUDA로 워프마다 값을 모은다", "CUDA로 직접 짜면 워프의 합을 구하고 공유 메모리에 부분합을 둔다."],
    ["비교", "같은 GPU와 크기", "비교할 조건부터 맞춘다", "같은 GPU와 크기로 실행 시간을 비교한다. 개발 비용과 직접 제어할 범위도 따진다."],
  ]),
};

// evidence
export const PROOF: ShortExplainerSpec = {
  id: "gp28-proof", tag: "근거", question: "어느 설명이 지금도 맞을까?",
  scenes: hardwareScenes(["입력 배열", "블록 연산"], [
    ["2019년", "타일 중심 설계", "2019년 논문에 타일이 나온다", "2019년 논문에서 타일로 계산을 표현하는 설계를 확인한다."],
    ["공식 예제", "벡터 덧셈", "공식 예제에서 마지막 묶음을 본다", "공식 예제에서 98,432개를 더하며 유효한 칸만 다룬다."],
    ["고정 판본", "19a5c66", "고정 판본으로 변환 순서를 확인한다", "고정 판본에서 캐시 키와 변환 순서를 읽고 설치한 버전과 대조한다."],
  ]),
};
