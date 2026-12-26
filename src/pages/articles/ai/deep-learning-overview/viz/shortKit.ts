import type { ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_COL, SHORT_ROW } from "../../../../../components/viz/short-explainer-types.ts";

/** 이 글의 절 머리 그림이 함께 쓰는 상자 만들기. 열 0·1, 줄 0~3 칸에 놓고 wide면 두 칸을 쓴다. */
export const C = SHORT_COL;
export const R = SHORT_ROW;
export function box(id: string, label: string, role: string | undefined, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base", wide = false): ShortNode {
  return { id, label, role, x: C[wide ? 0 : col], y: R[row], tone, ...(wide ? { w: 284 } : {}) };
}
