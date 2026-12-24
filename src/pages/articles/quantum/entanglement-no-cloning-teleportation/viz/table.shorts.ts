import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: product(곱으로 쪼개지는 상태와 안 쪼개지는 상태). 네 칸 진폭을 a=00, b=01, c=10, d=11이라 하고 ad−bc로 판별한다.
 * (½,½,½,½): ½·½ − ½·½ = 0 → 쪼개짐. (1/√2,0,0,1/√2): 1/2 − 0 = 1/2 → 얽힘.
 */

const cell = (id: string, label: string, y: number, col: 0 | 1, role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y, tone });
const CELLS = (v: [string, string, string, string], tone: ShortNode["tone"] = "base"): ShortNode[] => [
  cell("c00", "칸 00", R[0], 0, v[0], tone),
  cell("c01", "칸 01", R[0], 1, v[1], tone),
  cell("c10", "칸 10", R[1], 0, v[2], tone),
  cell("c11", "칸 11", R[1], 1, v[3], tone),
];
const TEST = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "test", label: "ad − bc", role, x: C[0], y: R[2], w: 284, tone });
const VERDICT = (label: string, role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "verdict", label, role, x: C[0], y: R[3], w: 284, tone });

export const ENTANGLEMENT_TEST_SHORT: ShortExplainerSpec = {
  id: "entanglement-table-test",
  tag: "큐비트 여러 개 · 얽힘",
  question: "두 큐비트가 얽혔는지 어떻게 가려내나?",
  scenes: [
    {
      label: "네 칸 표",
      title: "두 큐비트의 상태는 네 칸 표입니다",
      subtitle: "칸마다 진폭 하나",
      diagram: { nodes: CELLS(["진폭 ½", "진폭 ½", "진폭 ½", "진폭 ½"]), edges: [], highlight: ["c00", "c01", "c10", "c11"] },
      takeaway: "네 칸 모두 **진폭 ½**인 상태부터 봅니다",
      narration: "두 큐비트의 상태는 칸 00, 01, 10, 11에 진폭을 하나씩 적은 표입니다. 먼저 네 칸이 모두 진폭 ½인 상태를 봅니다.",
      mentions: ["칸 00", "진폭 ½"],
    },
    {
      label: "ad−bc",
      title: "대각 곱에서 반대각 곱을 뺍니다",
      subtitle: "½×½ − ½×½ = 0",
      diagram: {
        nodes: [...CELLS(["진폭 ½", "진폭 ½", "진폭 ½", "진폭 ½"], "muted"), TEST("½·½ − ½·½ = 0"), VERDICT("쪼개짐", "각 큐비트가 독립", "store")],
        edges: [{ from: "test", to: "verdict" }],
        pulses: [{ from: "test", to: "verdict", kind: "payload" }],
        highlight: ["test", "verdict"],
      },
      takeaway: "**ad − bc**가 0이면 두 큐비트로 쪼개집니다",
      narration: "칸 00과 칸 11의 곱에서 칸 01과 칸 10의 곱을 뺀 ad − bc가 0이면 표가 행 머리와 열 머리의 곱으로 채워지는 쪼개짐입니다. 두 큐비트는 서로 독립입니다.",
      mentions: ["ad − bc", "쪼개짐"],
    },
    {
      label: "다른 표",
      title: "대각에만 진폭이 있는 표를 넣습니다",
      subtitle: "칸 00과 칸 11이 0.71",
      diagram: {
        nodes: [...CELLS(["진폭 0.71", "진폭 0", "진폭 0", "진폭 0.71"], "accent"), TEST("계산 전", "muted"), VERDICT("쪼개짐", "각 큐비트가 독립", "muted")],
        edges: [{ from: "test", to: "verdict" }],
        highlight: ["c00", "c11"],
      },
      takeaway: "이번에는 **칸 00**과 칸 11에만 진폭이 있습니다",
      narration: "표를 바꿔 칸 00과 칸 11에만 진폭 0.71을 두고 나머지는 0으로 둡니다. 이 표도 쪼개지는지 ad − bc로 확인합니다.",
      mentions: ["칸 00", "ad − bc"],
    },
    {
      label: "얽힘",
      title: "0이 아니면 쪼갤 수 없습니다",
      subtitle: "½ − 0 = ½",
      diagram: {
        nodes: [...CELLS(["진폭 0.71", "진폭 0", "진폭 0", "진폭 0.71"], "muted"), TEST("½ − 0 = ½ ≠ 0"), VERDICT("얽힘", "벨 상태", "warn")],
        edges: [{ from: "test", to: "verdict" }],
        pulses: [{ from: "test", to: "verdict", kind: "payload" }],
        highlight: ["test", "verdict"],
      },
      takeaway: "**ad − bc**가 0이 아니면 얽힘입니다",
      narration: "이 표는 ad − bc가 ½로 0이 아니어서 어떤 곱으로도 쪼갤 수 없습니다. 이런 상태를 얽힘이라 하고, 이 표는 벨 상태입니다.",
      mentions: ["ad − bc", "얽힘"],
    },
    {
      label: "한쪽 재기",
      title: "한쪽을 재면 다른 쪽이 정해집니다",
      subtitle: "첫 큐비트가 0이면 둘째도 0",
      diagram: {
        nodes: [...CELLS(["진폭 0.71", "진폭 0", "진폭 0", "진폭 0.71"], "muted"), TEST("½ − 0 = ½ ≠ 0", "muted"), VERDICT("한쪽 재기", "0이면 둘째도 0", "accent")],
        edges: [{ from: "test", to: "verdict" }],
        highlight: ["verdict"],
      },
      takeaway: "**한쪽 재기**의 결과가 다른 쪽을 정합니다",
      narration: "첫 큐비트를 재면 0과 1이 반반으로 나오지만, 0이 나왔다면 칸 00만 남아 둘째도 0입니다. 한쪽 재기가 다른 쪽의 결과를 정합니다.",
      mentions: ["한쪽 재기", "칸 00"],
    },
  ],
};
