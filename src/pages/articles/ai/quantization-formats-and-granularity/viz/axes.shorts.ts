import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #overview. 같은 quantizer 위의 두 축을 나눈다. */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const FG_AXES_SHORT: ShortExplainerSpec = {
  id: "qfg-axes",
  tag: "두 축",
  question: "무엇이 달라지나?",
  scenes: [
    {
      label: "규약",
      title: "code를 만드는 규약은 하나다",
      subtitle: "scale과 zero-point",
      diagram: { nodes: [N("q", "quantizer", "code 규약", 0, 0, "accent"), N("f", "숫자 형식", "bit와 값", 0, 1, "muted")], edges: [], pulses: [], highlight: ["q"] },
      takeaway: "**quantizer** 규약 위에 선택이 얹힌다",
      narration: "quantizer가 scale과 zero-point로 code를 만드는 규약은 어느 경우에나 같다.",
      mentions: ["quantizer"],
    },
    {
      label: "첫 축",
      title: "몇 bit로 어떤 값을 담을까",
      subtitle: "숫자 형식의 축",
      diagram: { nodes: [N("q", "quantizer", "code 규약", 0, 0), N("f", "숫자 형식", "bit와 값", 0, 1, "accent")], edges: [{ from: "q", to: "f" }], pulses: [{ from: "q", to: "f", kind: "payload" }], highlight: ["f"] },
      takeaway: "**숫자 형식**은 담을 수 있는 값을 정한다",
      narration: "첫 축인 숫자 형식은 정수에서 부동소수, 아주 낮은 bit까지 값을 어떻게 표현할지 정한다.",
      mentions: ["숫자 형식"],
    },
    {
      label: "둘째 축",
      title: "scale 하나를 어디까지 함께 쓸까",
      subtitle: "공유 범위의 축",
      diagram: { nodes: [N("q", "quantizer", "code 규약", 0, 0), N("f", "숫자 형식", "bit와 값", 0, 1), N("g", "공유 범위", "scale 단위", 1, 1, "accent")], edges: [{ from: "q", to: "f" }, { from: "q", to: "g" }], pulses: [{ from: "q", to: "g", kind: "payload" }], highlight: ["g"] },
      takeaway: "**공유 범위**는 scale 개수를 정한다",
      narration: "둘째 축인 공유 범위는 zero-point 선택과 block quantization까지 묶어 scale을 얼마나 잘게 나눌지 정한다.",
      mentions: ["공유 범위"],
    },
  ],
};
