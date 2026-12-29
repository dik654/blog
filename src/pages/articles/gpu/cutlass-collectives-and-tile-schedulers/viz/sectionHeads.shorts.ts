import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// evidence
export const PROOF: ShortExplainerSpec = {
  id: "gp24-proof", tag: "근거", question: "16.7%는 무엇을 센 값일까?",
  scenes: hardwareScenes(["행과 열", "타일 20개"], [
    ["총 24자리", "세 차례", "세 차례에 총 24자리다", "블록 8개가 세 차례 일할 수 있어 총 24자리다."],
    ["빈자리", "4 ÷ 24", "빈자리는 약 16.7%다", "총 24자리에서 20자리를 쓰면 빈자리는 네 곳이다."],
    ["실행 시간", "합산 비용 포함", "실행 시간은 따로 잰다", "실행 시간에는 부분합을 합치는 비용도 들어간다. 실제로 잰 값과 빈자리 비율을 구분한다."],
  ]),
};
