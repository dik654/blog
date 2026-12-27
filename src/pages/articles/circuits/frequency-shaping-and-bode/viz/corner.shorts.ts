// 본문 대응: #corner — RC=1 ms → ωc=1000 rad/s → fc≈159.15 Hz → 3.54 V·−45°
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

export const BODE_CORNER_SPEC: ShortExplainerSpec = {
  id: "el-bode-corner",
  tag: "경계",
  question: "159.15 Hz는 어디서 올까?",
  scenes: [
    {
      label: "저장 시간",
      title: "R과 C를 곱한다",
      subtitle: "1 kΩ × 1 µF",
      diagram: draw([["r", "R·C", "1 kΩ × 1 µF", 0, 0], ["t", "RC", "1 ms", 1, 0, "accent"], ["g", "찾는 것", "경계 속도", 1, 1, "muted"]], [["r", "t"], ["t", "g"]], ["t"]),
      takeaway: "R·C의 곱 **1 ms**가 출발점이다.",
      narration: "R·C를 곱하면 RC는 1 ms다.",
      mentions: ["R·C", "1 ms"],
    },
    {
      label: "각주파수",
      title: "ωRC = 1이 되는 곳",
      subtitle: "역수를 취한다",
      diagram: draw([["r", "R·C", "1 kΩ × 1 µF", 0, 0], ["t", "RC", "1 ms", 1, 0], ["w", "경계 ωc", "1000 rad/s", 1, 1, "accent"]], [["r", "t"], ["t", "w"]], ["w"]),
      takeaway: "경계 각주파수는 **1000 rad/s**다.",
      narration: "RC의 역수가 경계 ωc이고 값은 1000 rad/s다.",
      mentions: ["경계 ωc", "1000 rad/s"],
    },
    {
      label: "Hz",
      title: "1초 반복 횟수로 바꾼다",
      subtitle: "2π로 나눈다",
      diagram: draw([["r", "R·C", "1 kΩ × 1 µF", 0, 0], ["t", "RC", "1 ms", 1, 0], ["w", "경계 ωc", "1000 rad/s", 1, 1], ["f", "경계 fc", "159.15 Hz", 0, 1, "accent"]], [["r", "t"], ["t", "w"], ["w", "f"]], ["f"]),
      takeaway: "2π로 나누면 **159.15 Hz**다.",
      narration: "경계 ωc를 2π로 나눈 경계 fc는 약 159.15 Hz다.",
      mentions: ["경계 ωc", "경계 fc"],
    },
    {
      label: "남는 값",
      title: "경계에서 남는 크기",
      subtitle: "H = 1/(1+jωRC)",
      diagram: draw([["t", "RC", "1 ms", 1, 0], ["w", "경계 ωc", "1000 rad/s", 1, 1], ["f", "경계 fc", "159.15 Hz", 0, 1], ["h", "크기 비", "1/√2 ≈ 0.707", 0, 2, "store"], ["o", "출력", "3.54 V · −45°", 1, 2, "accent"]], [["t", "w"], ["w", "f"], ["f", "h"], ["h", "o"]], ["h", "o"]),
      takeaway: "**차단**은 0 V가 아니라 약 70.7%다.",
      narration: "경계 fc에서 크기 비는 1/√2이고 출력은 3.54 V로 남으며 입력보다 45° 늦다.",
      mentions: ["경계 fc", "크기 비", "출력"],
    },
  ],
};
