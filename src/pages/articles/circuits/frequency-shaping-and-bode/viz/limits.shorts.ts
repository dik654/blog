// 본문 대응: #limits — 무부하 이상 조건, 부하·기생 성분, 펄스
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

export const BODE_LIMITS_SPEC: ShortExplainerSpec = {
  id: "el-bode-load",
  tag: "적용 범위",
  question: "어디까지 믿을 수 있나?",
  scenes: [
    {
      label: "이상 조건",
      title: "계산이 맞는 조건",
      subtitle: "무부하 정상 상태",
      diagram: draw([["c", "이상 RC", "무부하", 0, 0], ["s", "한 주파수", "오래 반복", 1, 0], ["o", "보드 선도", "한 점씩", 1, 1, "accent"]], [["c", "s"], ["s", "o"]], ["o"]),
      takeaway: "지금까지는 **부하 없는** 정현파의 값이다.",
      narration: "이상 RC에 한 주파수를 오래 넣었을 때의 보드 선도다.",
      mentions: ["이상 RC", "한 주파수", "보드 선도"],
    },
    {
      label: "부하",
      title: "부하와 기생 성분",
      subtitle: "분배가 달라진다",
      diagram: draw([["c", "이상 RC", "무부하", 0, 0], ["s", "한 주파수", "오래 반복", 1, 0], ["o", "보드 선도", "한 점씩", 1, 1], ["l", "부하·기생", "분배가 달라짐", 0, 1, "warn"]], [["c", "s"], ["s", "o"], ["c", "l"]], ["l"]),
      takeaway: "**부하**가 붙으면 다시 계산한다.",
      narration: "축전기에 부하·기생 성분이 끼면 전류가 갈라져 이상 RC의 분배식이 달라진다.",
      mentions: ["부하·기생", "이상 RC"],
    },
    {
      label: "펄스",
      title: "여러 주파수가 섞인 신호",
      subtitle: "시작 과도도 있다",
      diagram: draw([["c", "이상 RC", "무부하", 0, 0], ["s", "한 주파수", "오래 반복", 1, 0], ["o", "보드 선도", "한 점씩", 1, 1], ["l", "부하·기생", "분배가 달라짐", 0, 1, "warn"], ["p", "펄스", "여러 주파수", 0, 2, "warn"], ["m", "먼저 측정", "신호·잡음 범위", 1, 2, "store"]], [["c", "s"], ["s", "o"], ["c", "l"]], ["p", "m"]),
      takeaway: "**펄스**의 파형은 선도 한 점으로 알 수 없다.",
      narration: "펄스에는 여러 주파수가 섞여 있어 보드 선도 한 점으로는 모자란다. 신호와 잡음의 범위를 먼저 측정한다.",
      mentions: ["펄스", "보드 선도", "먼저 측정"],
    },
  ],
};
