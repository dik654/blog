import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: bloch(블로흐 구 읽는 법). 구의 점을 상자로 놓고 게이트를 그 사이 선으로 그린다.
 * 사실: 북극 |0⟩, 남극 |1⟩, 적도의 +와 −는 (1,±1)/√2. X는 북극과 남극을 맞바꾸고 Z는 +와 −를 맞바꾼다.
 * 측정 확률 P(0) = (1 + 높이)/2, 높이는 화살표 끝의 세로 좌표(cos θ).
 */

const N = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "n", label: "북극", role: "항상 0", x: C[0], y: R[0], tone });
const S = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "s", label: "남극", role: "항상 1", x: C[1], y: R[0], tone });
const P = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "p", label: "적도 +", role: "확률 반반·앞", x: C[0], y: R[2], tone });
const M = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "m", label: "적도 −", role: "확률 반반·뒤", x: C[1], y: R[2], tone });

export const BLOCH_SPHERE_SHORT: ShortExplainerSpec = {
  id: "bloch-sphere-tour",
  tag: "큐비트 하나 · 블로흐 구",
  question: "구 위의 점으로 큐비트 하나를 어떻게 읽나?",
  scenes: [
    {
      label: "두 극",
      title: "북극은 0, 남극은 1입니다",
      subtitle: "재면 확정되는 두 점",
      diagram: { nodes: [N("accent"), S("accent"), { id: "lat", label: "위도", role: "0과 1의 확률 비율", x: C[0], y: R[1], w: 284, tone: "muted" }], edges: [], highlight: ["n", "s"] },
      takeaway: "**북극**은 항상 0, **남극**은 항상 1입니다",
      narration: "구의 북극은 0이 확정되는 상태이고 남극은 1이 확정되는 상태입니다. 위도가 0과 1의 확률 비율을 정합니다. 위도는 북극에서 내려온 각입니다.",
      mentions: ["북극", "남극", "위도"],
    },
    {
      label: "적도",
      title: "적도에는 반반인 점이 모여 있습니다",
      subtitle: "앞쪽 +와 뒤쪽 −는 정반대 점",
      diagram: {
        nodes: [N("muted"), S("muted"), P("accent"), M("accent")],
        edges: [{ from: "p", to: "m", dir: "none" }],
        highlight: ["p", "m"],
      },
      takeaway: "적도 **+**와 **−**는 확률이 같고 위치는 정반대입니다",
      narration: "적도 위의 점은 0과 1이 반반입니다. 경도가 위상을 정하므로 앞쪽 적도 +와 뒤쪽 적도 −는 확률이 같아도 구 위에서 정반대 점입니다.",
      mentions: ["적도 +", "적도 −"],
    },
    {
      label: "X",
      title: "X 게이트는 북극과 남극을 맞바꿉니다",
      subtitle: "0과 1을 뒤집는 반 바퀴",
      diagram: {
        nodes: [N(), S(), P("muted"), M("muted")],
        edges: [{ from: "n", to: "s", dir: "both" }],
        marks: [{ x: 144, y: 42, text: "X", tone: "accent", anchor: "middle" }],
        pulses: [{ from: "n", to: "s", kind: "payload" }],
        highlight: ["n", "s"],
      },
      takeaway: "**X 게이트**는 북극과 남극을 맞바꿉니다",
      narration: "X 게이트는 구를 가로축 둘레로 반 바퀴 돌려 북극과 남극을 맞바꿉니다. 0과 1이 뒤바뀌고 가로축 위에 있는 적도의 두 점은 움직이지 않습니다.",
      mentions: ["X", "북극", "남극"],
    },
    {
      label: "Z",
      title: "Z 게이트는 적도 위에서 반 바퀴 돕니다",
      subtitle: "+와 −가 맞바뀜",
      diagram: {
        nodes: [N("muted"), S("muted"), P(), M()],
        edges: [{ from: "p", to: "m", dir: "both" }],
        marks: [{ x: 144, y: 192, text: "Z", tone: "accent", anchor: "middle" }],
        pulses: [{ from: "p", to: "m", kind: "payload" }],
        highlight: ["p", "m"],
      },
      takeaway: "**Z 게이트**는 적도 +와 −를 맞바꿉니다",
      narration: "Z 게이트는 세로축 둘레로 반 바퀴를 돌려 경도만 180도 바꿉니다. 적도 +와 적도 −가 맞바뀌고 북극과 남극은 움직이지 않으니, 바로 재서는 보이지 않는 변화입니다.",
      mentions: ["Z", "적도 +", "적도 −"],
    },
    {
      label: "측정",
      title: "측정은 축을 골라 높이를 읽습니다",
      subtitle: "P(0) = (1 + 높이) ÷ 2",
      diagram: {
        nodes: [N("muted"), S("muted"), P("muted"), M("muted"),
          { id: "meas", label: "측정", role: "고른 축에 그림자", x: C[0], y: R[3], tone: "accent" },
          { id: "prob", label: "확률", role: "(1+높이)÷2", x: C[1], y: R[3], tone: "store" }],
        edges: [{ from: "p", to: "meas", dir: "none" }, { from: "meas", to: "prob" }],
        pulses: [{ from: "meas", to: "prob", kind: "payload" }],
        highlight: ["meas", "prob"],
      },
      takeaway: "**측정**은 고른 축 위의 높이로 확률을 정합니다",
      narration: "측정은 축 하나를 골라 화살표 끝이 그 축에서 얼마나 높은지 읽습니다. 높이가 1이면 확률 1, 0이면 반반이라 적도는 어느 극으로도 반반입니다.",
      mentions: ["측정", "확률"],
    },
  ],
};
