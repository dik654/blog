// 본문 대응: #case — 저항 1 kΩ → 축전기 1 µF(접지), 15.915·159.15·1591.5 Hz → 4.98·3.54·0.50 V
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

export const BODE_CASE_SPEC: ShortExplainerSpec = {
  id: "el-bode-case",
  tag: "가정 회로",
  question: "어떤 회로에 무엇을 넣나?",
  scenes: [
    {
      label: "저항",
      title: "입력은 저항을 먼저 지난다",
      subtitle: "1 kΩ",
      diagram: draw([["in", "입력 5 V", "최대 진폭", 0, 0, "accent"], ["r", "저항", "1 kΩ", 1, 0], ["c", "다음 부품", "접지 쪽", 1, 1, "muted"]], [["in", "r"], ["r", "c"]], ["r"]),
      takeaway: "입력 5 V는 **최대 진폭**이다.",
      narration: "입력 5 V는 실효값이 아닌 최대 진폭이고, 먼저 저항 1 kΩ을 지난다.",
      mentions: ["입력 5 V", "저항"],
    },
    {
      label: "축전기",
      title: "그 뒤에서 축전기가 접지로",
      subtitle: "1 µF",
      diagram: draw([["in", "입력 5 V", "최대 진폭", 0, 0, "accent"], ["r", "저항", "1 kΩ", 1, 0], ["c", "축전기", "1 µF · 접지", 1, 1], ["o", "출력", "C 양끝", 0, 1, "store"]], [["in", "r"], ["r", "c"], ["c", "o"]], ["c", "o"]),
      takeaway: "출력은 **축전기** 양끝에서 읽는다.",
      narration: "저항 뒤의 축전기 1 µF가 접지로 이어지고, 출력은 그 양끝에서 읽는다. 다른 장치가 전류를 끌어가지 않는다고 둔다.",
      mentions: ["축전기", "출력"],
    },
    {
      label: "세 속도",
      title: "열 배씩 빠르게 세 번",
      subtitle: "15.9 · 159 · 1592 Hz",
      diagram: draw([["in", "입력 5 V", "최대 진폭", 0, 0, "accent"], ["r", "저항", "1 kΩ", 1, 0], ["c", "축전기", "1 µF · 접지", 1, 1], ["o", "출력", "C 양끝", 0, 1, "store"], ["s", "세 속도", "15.9~1592 Hz", 0, 2], ["v", "세 출력", "4.98·3.54·0.50", 1, 2, "store"]], [["in", "r"], ["r", "c"], ["c", "o"]], ["s", "v"]),
      takeaway: "어디에서도 **갑자기 끊기지** 않는다.",
      narration: "세 속도를 넣으면 세 출력이 4.98, 3.54, 0.50 V로 차례로 작아진다.",
      mentions: ["세 속도", "세 출력"],
    },
  ],
};
