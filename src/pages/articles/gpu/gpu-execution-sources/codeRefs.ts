import type { CodeRef, FileNode } from "@/components/code/types";
import cuda from "./codebase/cuda/vectorAdd.cu?raw";
import hip from "./codebase/hip/vectoradd_hip.cpp?raw";

/** Upstream source is unchanged. Full SHA and licenses are in provenance.json and the files. */
export const codeRefs: Record<string, CodeRef> = {
  "cuda-kernel": { path: "cuda/vectorAdd.cu", code: cuda, lang: "c", highlight: [47, 54], desc: "NVIDIA cuda-samples v13.0 · 3f1c50965017932fc81e6d94a3fc9e04c105b312. 원본 배열의 길이는 50,000이다. 여기서는 같은 함수에 64를 대입해 동작을 살핀다.", annotations: [{ lines: [49, 49], color: "sky", note: "블록 번호와 스레드 번호로 원소 번호 64 × 0 + 37 = 37을 구한다." }, { lines: [51, 52], color: "emerald", note: "범위를 확인한 뒤 두 값을 읽어 더하고 결과 하나를 쓴다." }] },
  "cuda-launch": { path: "cuda/vectorAdd.cu", code: cuda, lang: "c", highlight: [135, 149], desc: "원본은 블록당 스레드 256개를 쓰고 필요한 블록 수를 올림해 구한다. 본문의 스레드 64개는 계산을 위한 가정이다.", annotations: [{ lines: [136, 139], color: "amber", note: "실행할 스레드 수가 실제 원소 수보다 많을 수 있다. 함수 안에서 범위를 검사해 남는 스레드가 배열 밖에 접근하지 않게 한다." }] },
  "hip-kernel": { path: "hip/vectoradd_hip.cpp", code: hip, lang: "c", highlight: [46, 61], desc: "ROCm HIP-Examples · cdf9d101acd9a3fc89ee750f73c1f1958cbd5cc3. 원본의 1,024 × 1,024 설정을 그대로 보관했다.", annotations: [{ lines: [51, 54], color: "sky", note: "너비 64, 높이 1인 배열에서 x = 37, y = 0이면 i = 37이다." }, { lines: [55, 56], color: "rose", note: "배열 너비가 블록 너비의 배수가 아니면 i만 검사해서는 각 축의 범위를 보장할 수 없다." }] },
};

export const fileTrees: Record<string, FileNode> = {
  cuda: { name: "NVIDIA cuda-samples · v13.0", type: "dir", children: [{ name: "vectorAdd.cu", type: "file", path: "cuda/vectorAdd.cu", codeKey: "cuda-kernel" }] },
  hip: { name: "ROCm HIP-Examples · cdf9d101", type: "dir", children: [{ name: "vectoradd_hip.cpp", type: "file", path: "hip/vectoradd_hip.cpp", codeKey: "hip-kernel" }] },
};
