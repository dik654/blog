import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// twiddle-contract
export const TWIDDLE: ShortExplainerSpec = {
  id: "gp36-twiddle", tag: "계산", question: "17로 나눈 나머지를 쓰면?",
  scenes: hardwareScenes(["두 요청", "두 입력 3과 2"], [
    ["회전 인자", "4를 곱함", "회전 인자는 4다", "첫 입력 3은 두고 둘째 입력 2에 회전 인자 4를 곱하면 8이다."],
    ["합 11", "3+8", "합 11을 첫 칸에 쓴다", "합 11은 17보다 작아 그대로 둔다."],
    ["차 12", "3−8 ≡ 12", "차 12를 둘째 칸에 쓴다", "3−8은 −5다. 17을 더해 12로 나타낸다. 합 11과 차 12를 모두 기록한 뒤 다음 단계로 넘어간다."],
  ]),
};

// release-gate
export const BYTES: ShortExplainerSpec = {
  id: "gp36-bytes", tag: "전송량", question: "세 단계의 요청량은 얼마일까?",
  scenes: hardwareScenes(["두 요청", "원소 8개"], [
    ["32바이트", "총 256바이트", "32바이트씩 여덟 개다", "원소 하나에 32바이트다. 배열 하나를 읽으면 모두 256바이트다."],
    ["읽고 쓰기", "512바이트", "읽고 쓰기에 512바이트가 든다", "한 번 읽고 쓰기에 512바이트를 요청한다."],
    ["세 단계", "1,536바이트", "세 단계에 1,536바이트를 요청한다", "세 단계마다 전부 읽고 쓰면 1,536바이트다. 실제 장치에서 전송한 양은 따로 잰다."],
  ]),
};
