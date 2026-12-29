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
  question: "두 큐비트가 얽혔을까?",
  scenes: [
    {
      label: "네 칸 표",
      title: "두 큐비트의 진폭을 네 칸에 적는다",
      subtitle: "칸마다 진폭 하나",
      diagram: { nodes: CELLS(["진폭 ½", "진폭 ½", "진폭 ½", "진폭 ½"]), edges: [], highlight: ["c00", "c01", "c10", "c11"] },
      takeaway: "첫 표는 네 칸이 모두 **진폭 ½**이다",
      narration: "두 큐비트에서 가능한 결과는 네 가지다. 칸 00부터 01, 10, 11까지 모두 진폭 ½을 적는다.",
      mentions: ["칸 00", "진폭 ½"],
    },
    {
      label: "ad−bc",
      title: "두 대각선의 곱을 뺀다",
      subtitle: "½×½ − ½×½ = 0",
      diagram: {
        nodes: [...CELLS(["진폭 ½", "진폭 ½", "진폭 ½", "진폭 ½"], "muted"), TEST("½·½ − ½·½ = 0"), VERDICT("곱 상태", "두 큐비트가 독립", "store")],
        edges: [{ from: "test", to: "verdict" }],
        pulses: [{ from: "test", to: "verdict", kind: "payload" }],
        highlight: ["test", "verdict"],
      },
      takeaway: "**ad − bc**가 0이면 두 상태의 곱이다",
      narration: "칸 00과 11의 곱에서 01과 10의 곱을 빼면 ad − bc가 된다. 이 표에서는 그 값이 0이다. 각 칸을 행과 열의 진폭을 곱해 채울 수 있어 곱 상태라고 한다.",
      mentions: ["ad − bc", "곱 상태"],
    },
    {
      label: "다른 표",
      title: "대각선 두 칸만 0.71로 바꾼다",
      subtitle: "칸 00과 칸 11이 0.71",
      diagram: {
        nodes: [...CELLS(["진폭 0.71", "진폭 0", "진폭 0", "진폭 0.71"], "accent"), TEST("계산 전", "muted"), VERDICT("판정 전", "두 곱부터 비교", "muted")],
        edges: [{ from: "test", to: "verdict" }],
        highlight: ["c00", "c11"],
      },
      takeaway: "**칸 00**과 칸 11에만 진폭이 남는다",
      narration: "칸 00과 칸 11에만 1÷√2를 넣는다. 표에는 반올림해서 0.71로 표시했다. 나머지 두 칸을 0으로 바꾸고 ad − bc를 살펴보자.",
      mentions: ["칸 00", "ad − bc"],
    },
    {
      label: "얽힘",
      title: "차이가 0과 다르면 얽혀 있다",
      subtitle: "½ − 0 = ½",
      diagram: {
        nodes: [...CELLS(["진폭 0.71", "진폭 0", "진폭 0", "진폭 0.71"], "muted"), TEST("½ − 0 = ½ ≠ 0"), VERDICT("얽힘", "벨 상태", "warn")],
        edges: [{ from: "test", to: "verdict" }],
        pulses: [{ from: "test", to: "verdict", kind: "payload" }],
        highlight: ["test", "verdict"],
      },
      takeaway: "**ad − bc**가 ½이므로 얽힌 상태다",
      narration: "반올림 전 값으로 계산하면 ad − bc는 ½이다. 두 상태의 곱으로 쓸 수 없는 이런 관계가 얽힘이다. 지금 본 예가 벨 상태다.",
      mentions: ["ad − bc", "얽힘"],
    },
    {
      label: "한쪽 재기",
      title: "같은 방향으로 재면 두 값이 일치한다",
      subtitle: "첫 큐비트가 0이면 둘째도 0",
      diagram: {
        nodes: [...CELLS(["진폭 0.71", "진폭 0", "진폭 0", "진폭 0.71"], "muted"), TEST("½ − 0 = ½ ≠ 0", "muted"), VERDICT("한쪽 재기", "0이면 둘째도 0", "accent")],
        edges: [{ from: "test", to: "verdict" }],
        highlight: ["verdict"],
      },
      takeaway: "이 표에서 첫째가 0이면 **칸 00**만 남는다",
      narration: "한쪽 재기에서 첫 큐비트가 0일 확률은 반이다. 0이 나왔다면 칸 00만 남아 둘째도 반드시 0이다. 첫째가 1이면 둘째도 1이다.",
      mentions: ["한쪽 재기", "칸 00"],
    },
  ],
};
