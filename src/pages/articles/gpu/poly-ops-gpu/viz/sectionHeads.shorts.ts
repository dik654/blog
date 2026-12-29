import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// coset-plan
export const MOVE: ShortExplainerSpec = {
  id: "gp40-move", tag: "지점 이동", question: "세 배 옮긴 지점의 값은 얼마일까?",
  scenes: hardwareScenes(["실행 기록", "계수 1, 2"], [
    ["첫 칸", "1×1=1", "첫 칸은 그대로 둔다", "다항식 1+2X에 3X를 넣는다. 첫 칸은 상수항이므로 3의 0제곱인 1을 곱한다."],
    ["둘째 칸", "2×3=6", "둘째 칸은 세 배가 된다", "둘째 칸에는 3의 1제곱을 곱한다. 새 계수는 1과 6이다."],
    ["변환", "세 배 옮긴 점", "변환하면 옮긴 지점의 값이 나온다", "새 계수 (1, 6)에 수론적 변환을 적용하면 원래 다항식을 세 배 옮긴 점에서 계산한 값이 나온다."],
  ]),
};
