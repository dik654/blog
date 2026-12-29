import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// release-gate
export const PROOF: ShortExplainerSpec = {
  id: "gp29-proof", tag: "채택", question: "9ms라면 바로 채택할까?",
  scenes: hardwareScenes(["대기열", "같은 작업 8건"], [
    ["정답", "누락·중복 0건", "정답과 처리 건수를 본다", "같은 여덟 작업의 정답과 최종 상태를 확인하고 누락과 중복을 센다."],
    ["지연", "95백분위수", "지연이 큰 요청도 따진다", "지연의 중앙값과 95백분위수, 다른 스트림의 진행을 확인한다."],
    ["복귀", "종료 실패 시", "끝나지 않으면 기존 방식으로 복귀한다", "입력을 닫거나 취소해도 멈춘 채 끝나지 않으면 즉시 기존 방식으로 복귀한다."],
  ]),
};
