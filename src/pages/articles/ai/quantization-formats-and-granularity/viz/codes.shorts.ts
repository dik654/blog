import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #integer-formats. 256과 16은 본문 값이다. */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const FG_CODES_SHORT: ShortExplainerSpec = {
  id: "qfg-codes",
  tag: "code 수",
  question: "bit를 반으로 줄이면?",
  scenes: [
    {
      label: "8bit",
      title: "8bit 정수는 256칸이다",
      subtitle: "2의 8제곱",
      diagram: { nodes: [N("a", "INT8", "256 code", 0, 0, "accent"), N("b", "INT4", "16 code", 0, 1, "muted")], edges: [], pulses: [], highlight: ["a"] },
      takeaway: "**INT8**은 256개 code를 같은 간격으로 나눈다",
      narration: "INT8은 2의 8제곱인 256개 code를 같은 간격으로 나눠 갖는다.",
      mentions: ["INT8"],
    },
    {
      label: "4bit",
      title: "bit를 반으로 줄이면 16칸이 남는다",
      subtitle: "16분의 1",
      diagram: { nodes: [N("a", "INT8", "256 code", 0, 0), N("b", "INT4", "16 code", 0, 1, "accent")], edges: [{ from: "a", to: "b" }], pulses: [{ from: "a", to: "b", kind: "payload" }], highlight: ["b"] },
      takeaway: "**INT4**의 code 수는 16분의 1이다",
      narration: "INT4는 2의 4제곱인 16개 code라서, bit가 절반이 될 때 code 수는 256에서 16으로 16분의 1이 된다.",
      mentions: ["INT4"],
    },
    {
      label: "간격",
      title: "같은 범위를 16칸으로 나누면 벌어진다",
      subtitle: "step과 rounding",
      diagram: { nodes: [N("a", "INT8", "256 code", 0, 0), N("b", "INT4", "16 code", 0, 1), N("c", "넓은 step", "오차 증가", 0, 2, "accent")], edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }], pulses: [{ from: "b", to: "c", kind: "payload" }], highlight: ["c"] },
      takeaway: "**넓은 step**만큼 rounding error가 커진다",
      narration: "같은 실수 범위를 적은 code로 나누니 넓은 step이 생기고, 그만큼 반올림 오차가 커진다.",
      mentions: ["넓은 step"],
    },
  ],
};
