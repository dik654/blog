import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// evidence
export const PROOF: ShortExplainerSpec = {
  id: "gp25-proof", tag: "근거", question: "칸 수가 달라지는 이유는?",
  scenes: hardwareScenes(["행과 열", "같은 1.2µs"], [
    ["예제 가정", "0.3µs씩", "예제 가정으로는 네 벌이다", "예제 가정에서는 1.2를 0.3으로 나눠 옮기는 중인 네 벌을 센다."],
    ["사양 추정", "약 0.28µs씩", "사양 추정으로는 다섯 벌이다", "사양 추정은 한 벌에 약 0.28µs다. 1.2를 이 값으로 나누면 4를 넘어 5로 올린다."],
    ["한 칸 더", "5칸 또는 6칸", "한 칸 더 세면 5칸 또는 6칸이다", "현재 읽는 자리를 한 칸 더 세면 각각 5칸 또는 6칸이다. 두 시간 모두 실측값은 아니다."],
  ]),
};
