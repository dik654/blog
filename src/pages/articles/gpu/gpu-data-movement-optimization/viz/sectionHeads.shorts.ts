import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// evidence
export const PROOF: ShortExplainerSpec = {
  id: "gp27-proof", tag: "근거", question: "40.1µs를 다 아낄 수 있을까?",
  scenes: hardwareScenes(["입력 배열", "출력 160MiB"], [
    ["전송 시간", "50.1µs", "전송 시간은 약 50.1µs다", "3.35TB/s로 160MiB를 나누면 전송 시간이 약 50.1µs다."],
    ["연산 시간", "139.0µs", "연산 시간이 더 길다", "행렬 곱셈의 연산 시간은 약 139.0µs다. 두 항만 놓고 완전히 겹치면 긴 쪽을 따른다."],
    ["실측", "응답 시간", "실측으로 절감량을 확인한다", "전송이 10.0µs로 줄어도 연산이 더 길다. 두 시간이 얼마나 겹치는지 실측으로 확인한다."],
  ]),
};
