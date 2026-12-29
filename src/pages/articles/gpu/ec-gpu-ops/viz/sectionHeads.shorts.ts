import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// field-layout
export const LAYOUT: ShortExplainerSpec = {
  id: "gp34-layout", tag: "표현", question: "513을 네 자리에 어떻게 쓸까?",
  scenes: hardwareScenes(["증명 요청", "수 513"], [
    ["8비트", "0부터 255", "한 자리는 8비트다", "8비트에 담을 수 있는 수는 0부터 255까지다."],
    ["1과 2", "가중치 1과 256", "513은 1과 2로 나뉜다", "513을 256으로 나누면 나머지와 몫이 각각 1과 2다."],
    ["앞자리 1", "뒤에 2, 0, 0", "앞자리 1부터 읽어 513이 된다", "앞자리 1의 가중치는 1이고 그다음 2의 가중치는 256이다. 1+2×256=513이다."],
  ]),
};

// point-ops
export const SCALE: ShortExplainerSpec = {
  id: "gp34-scale", tag: "좌표", question: "Z가 2인 점은 어떻게 읽을까?",
  scenes: hardwareScenes(["증명 요청", "세 좌표"], [
    ["Z=2", "유한한 점", "Z=2이면 두 좌표를 복원한다", "Z=2인 점을 아핀 좌표로 되돌린다. Z가 0인 무한원점은 따로 확인한다."],
    ["가로축", "X/4", "가로축은 X를 4로 나눈다", "가로축에 붙은 축척은 2의 제곱이다."],
    ["세로축", "Y/8", "세로축은 Y를 8로 나눈다", "세로축에는 2의 세제곱이 붙어 있다. X/4와 Y/8을 구해 CPU가 낸 좌표와 비교한다."],
  ]),
};

// release-gate
export const BENCH: ShortExplainerSpec = {
  id: "gp34-bench", tag: "측정", question: "변환에 8ms가 더 걸리면?",
  scenes: hardwareScenes(["증명 요청", "덧셈 100만 번"], [
    ["정답 대조", "모두 일치", "정답 대조부터 한다", "정규화한 점으로 정답 대조를 하니 100만 번 모두 일치했다."],
    ["커널 2ms", "초당 5억 번", "커널 2ms면 초당 5억 번이다", "커널 2ms 동안 덧셈 100만 번을 처리했다."],
    ["전체 10ms", "초당 1억 번", "전체 10ms면 초당 1억 번이다", "변환에 8ms를 더 쓰면 전체 10ms다. 같은 일도 측정 구간에 따라 초당 처리 횟수가 달라진다."],
  ]),
};
