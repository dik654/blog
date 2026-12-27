// 본문 대응: #db — 0.707 → −3.01 dB → 0.7071, 0.1 → −20 dB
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

export const BODE_DB_SPEC: ShortExplainerSpec = {
  id: "el-bode-db",
  tag: "데시벨",
  question: "비율을 dB로 어떻게 옮기나?",
  scenes: [
    {
      label: "전압 비",
      title: "출력을 입력으로 나눈다",
      subtitle: "경계에서 0.707",
      diagram: draw([["a", "전압 비 A", "0.707", 0, 0, "accent"], ["l", "20 log₁₀", "진폭 비용", 1, 0], ["d", "dB 값", "아직 빈칸", 1, 1, "muted"]], [["a", "l"], ["l", "d"]], ["a"]),
      takeaway: "전압 **진폭 비**에는 20을 곱한다.",
      narration: "전압 비 A 0.707에 20 log₁₀을 적용한다.",
      mentions: ["전압 비 A", "20 log₁₀"],
    },
    {
      label: "옮긴 값",
      title: "dB 눈금에서 읽는다",
      subtitle: "음수는 감소",
      diagram: draw([["a", "전압 비 A", "0.707", 0, 0], ["l", "20 log₁₀", "진폭 비용", 1, 0], ["d", "dB 값", "−3.01 dB", 1, 1, "accent"], ["m", "0.1배", "−20 dB", 0, 1, "store"]], [["a", "l"], ["l", "d"]], ["d", "m"]),
      takeaway: "음수 dB는 **작아졌다**는 뜻이지 음수 전압이 아니다.",
      narration: "dB 값은 −3.01 dB다. 0.1배라면 −20 dB가 된다.",
      mentions: ["dB 값", "0.1배"],
    },
    {
      label: "되돌리기",
      title: "거꾸로 계산하면 원래 비",
      subtitle: "10의 거듭제곱",
      diagram: draw([["a", "전압 비 A", "0.707", 0, 0], ["l", "20 log₁₀", "진폭 비용", 1, 0], ["d", "dB 값", "−3.01 dB", 1, 1], ["m", "0.1배", "−20 dB", 0, 1, "store"], ["b", "10^(dB/20)", "약 0.7071", 1, 2, "accent"]], [["a", "l"], ["l", "d"], ["d", "b"]], ["b"]),
      takeaway: "**10^(dB/20)**로 원래 비에 돌아온다.",
      narration: "dB 값을 10^(dB/20)에 넣으면 약 0.7071로 돌아온다. 출력이 새로 달라진 것은 없다.",
      mentions: ["dB 값", "10^(dB/20)"],
    },
  ],
};
