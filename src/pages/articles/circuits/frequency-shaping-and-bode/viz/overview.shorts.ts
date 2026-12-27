// 본문 대응: #overview — 같은 5 V 입력, 약 16번/1590번에서 4.98 V/0.50 V(가정)
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]];
function draw(cells: readonly Cell[], links: readonly (readonly [string, string])[], highlight: readonly string[]): ShortDiagram {
  return {
    nodes: cells.map(([id, label, role, col, row, tone]) => ({ id, label, role, tone, x: C[col], y: R[row] })),
    edges: links.map(([from, to]) => ({ from, to })),
    pulses: links.map(([from, to], i) => ({ from, to, kind: "payload" as const, delay: i * 0.35 })),
    highlight,
  };
}

export const BODE_OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "el-bode-over",
  tag: "주파수",
  question: "무엇이 남고 무엇이 줄까?",
  scenes: [
    {
      label: "같은 입력",
      title: "크기가 같은 입력을 넣는다",
      subtitle: "최대 5 V의 반복 파형",
      diagram: draw([["in", "입력 5 V", "크기 고정", 0, 0, "accent"], ["rc", "R·C 회로", "1 kΩ·1 µF", 1, 0], ["q", "남는 크기", "속도마다?", 1, 1, "muted"]], [["in", "rc"], ["rc", "q"]], ["in"]),
      takeaway: "바꾸는 것은 **반복 속도**뿐이다.",
      narration: "입력 5 V의 크기를 고정하고 R·C 회로에 넣는다(가정).",
      mentions: ["입력 5 V", "R·C 회로"],
    },
    {
      label: "느리게",
      title: "초당 약 16번 오르내리면",
      subtitle: "느린 반복",
      diagram: draw([["in", "입력 5 V", "크기 고정", 0, 0, "accent"], ["rc", "R·C 회로", "1 kΩ·1 µF", 1, 0], ["slow", "느린 반복", "출력 4.98 V", 1, 1, "store"]], [["in", "rc"], ["rc", "slow"]], ["slow"]),
      takeaway: "**느린 반복**은 거의 그대로 남는다.",
      narration: "느린 반복에서는 출력이 약 4.98 V다.",
      mentions: ["느린 반복", "4.98 V"],
    },
    {
      label: "빠르게",
      title: "초당 약 1590번 오르내리면",
      subtitle: "빠른 반복",
      diagram: draw([["in", "입력 5 V", "크기 고정", 0, 0, "accent"], ["rc", "R·C 회로", "1 kΩ·1 µF", 1, 0], ["slow", "느린 반복", "출력 4.98 V", 1, 1, "store"], ["fast", "빠른 반복", "출력 0.50 V", 0, 1, "warn"]], [["in", "rc"], ["rc", "slow"]], ["fast"]),
      takeaway: "**빠른 반복**은 0.50 V로 작아진다.",
      narration: "빠른 반복에서는 출력이 약 0.50 V에 그친다. 느린 반복의 4.98 V와 견주면 한 회로가 속도를 가르는 셈이다.",
      mentions: ["빠른 반복", "0.50 V", "느린 반복", "4.98 V"],
    },
  ],
};
