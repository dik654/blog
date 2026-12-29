import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// kernel-stack
export const CHOICE: ShortExplainerSpec = {
  id: "gp26-choice", tag: "구현", question: "어디까지 직접 정할까?",
  scenes: hardwareScenes(["입력 배열", "같은 계산"], [
    ["CUDA", "스레드와 주소", "CUDA로 스레드를 배치한다", "CUDA C++로 각 스레드가 읽을 주소와 값을 정한다."],
    ["CuTe", "타일과 배치", "CuTe로 타일의 배치를 정한다", "CUTLASS와 CuTe로 계산 방식과 타일 배치를 조합한다."],
    ["Triton", "값의 블록", "Triton으로 값의 블록을 다룬다", "Triton에서는 값의 블록을 지정한다. 컴파일러가 스레드 배치를 정한 결과를 확인한다."],
  ]),
};
