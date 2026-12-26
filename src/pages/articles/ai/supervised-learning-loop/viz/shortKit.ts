import type { ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림이 함께 쓰는 상자 만들기. col 0·1은 두 칸, row 0~3은 네 줄이고 wide면 두 칸을 합친 폭이다. */
export const box = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base", wide = false): ShortNode =>
  wide ? { id, label, role, x: C[0], y: R[row], w: 284, tone } : { id, label, role, x: C[col], y: R[row], tone };

/** 이미 나온 상자를 배경(muted)으로 낮춘다. */
export const dim = (n: ShortNode): ShortNode => ({ ...n, tone: "muted" });

/** 첫 장면처럼 상자가 적을 때 무대를 채우도록 키운다(wide면 폭도 두 칸). */
export const big = (n: ShortNode, wide = false): ShortNode => (wide ? { ...n, x: C[0], w: 284, h: 92 } : { ...n, h: 92 });
