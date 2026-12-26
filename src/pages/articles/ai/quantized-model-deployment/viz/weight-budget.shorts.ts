import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** #weight-budget 절 머리 그림. 27B parameter를 bit 폭으로 byte로 바꾸는 흐름이다. 숫자는 본문 산수(decimal GB)다. */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const P = N("p", "parameter", "27B개", C[0], R[0], "accent");
const BF16 = N("bf16", "BF16 16bit", "약 54 GB", C[0], R[1]);
const FP8 = N("fp8", "FP8 8bit", "약 27 GB", C[1], R[1]);
const INT4 = N("int4", "INT4 4bit", "약 13.5 GB", C[1], R[2]);
const META = N("meta", "metadata", "scale 등", C[0], R[2], "accent");

export const WEIGHT_BUDGET: ShortExplainerSpec = {
  id: "qmd-weight",
  tag: "2절 바닥값",
  question: "가중치는 몇 GB인가?",
  scenes: [
    {
      label: "16bit",
      title: "개수에 bit를 곱하고 8로 나눈다",
      subtitle: "BF16이 기준",
      diagram: { nodes: [P, BF16], edges: [{ from: "p", to: "bf16" }], pulses: [{ from: "p", to: "bf16", kind: "payload" }], highlight: ["bf16"] },
      takeaway: "**parameter** 27B는 BF16에서 약 54 GB다",
      narration: "parameter 27B개에 16bit를 곱하고 8로 나누면 약 54 GB다. 이것이 BF16의 raw 바닥값이다.",
      mentions: ["parameter", "BF16"],
    },
    {
      label: "8과 4",
      title: "bit 폭을 낮추면 바닥값이 비례해 준다",
      subtitle: "packed 형태 가정",
      diagram: { nodes: [P, BF16, FP8, INT4], edges: [{ from: "p", to: "bf16" }, { from: "bf16", to: "fp8" }, { from: "fp8", to: "int4" }], highlight: ["fp8", "int4"] },
      takeaway: "**FP8**은 약 27 GB, **INT4**는 약 13.5 GB다",
      narration: "FP8이면 약 27 GB, packed INT4면 약 13.5 GB다. 모두 겉으로 내세우는 bit 폭만으로 센 값이다.",
      mentions: ["FP8", "INT4"],
    },
    {
      label: "예외",
      title: "scale과 예외 tensor는 따로 더한다",
      subtitle: "실제 파일은 histogram으로",
      diagram: { nodes: [P, BF16, FP8, INT4, META], edges: [{ from: "p", to: "bf16" }, { from: "bf16", to: "fp8" }, { from: "fp8", to: "int4" }, { from: "int4", to: "meta" }], pulses: [{ from: "int4", to: "meta", kind: "request" }], highlight: ["meta"] },
      takeaway: "**metadata**를 더해야 weight 항이 닫힌다",
      narration: "실제 artifact에는 scale 같은 metadata가 있고 일부 tensor는 다른 dtype으로 남는다. tensor별 dtype을 세어 다시 더한다.",
      mentions: ["metadata"],
    },
  ],
};
