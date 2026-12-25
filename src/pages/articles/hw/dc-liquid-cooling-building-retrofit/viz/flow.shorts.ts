import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(바람이 모자란 랙) → small-case(100kW를 공기와 물로) → residual(수냉 랙도 공기 몫 약 13%).
 * 숫자는 ../../dc-liquid-cooling-building-retrofit.tsx 머리 주석의 공유 숫자와 같다: 100kW, ΔT 10K(가정), 공기 29,700m³/h(약 17,500cfm), 물 144L/분,
 * 부피당 열용량 약 3,400배, 수랭 랙의 공기 몫 17 ÷ (115 + 17) = 약 13%(공급자 한 곳의 사양).
 */
export const AIR_VS_WATER_FLOW_SHORT: ShortExplainerSpec = {
  id: "dc-air-vs-water-flow",
  tag: "수냉이 건물에 요구하는 것",
  question: "같은 100kW를 공기로 빼면 얼마, 물로 빼면 얼마일까?",
  scenes: [
    {
      label: "랙",
      title: "랙 하나가 100kW의 열을 냅니다",
      subtitle: "설명용 값, 온도차 10K(가정)",
      diagram: {
        nodes: [{ id: "rack", label: "랙", role: "열 100kW", x: C[0], y: R[0], w: 284, tone: "accent" }],
        marks: [{ x: 144, y: 100, text: "서버가 쓴 전기는 거의 전부 열", anchor: "middle" }, { x: 144, y: 124, text: "뺄 때 온도차는 10K로 가정", anchor: "middle", tone: "muted" }],
        highlight: ["rack"],
      },
      takeaway: "랙 하나가 **100kW**의 열을 냅니다",
      narration: "AI 랙 하나가 100kW의 열을 낸다고 두고, 이 열을 빼는 데 매체별로 얼마를 흘려야 하는지 세어 봅니다.",
      mentions: ["랙", "100kW"],
    },
    {
      label: "공기",
      title: "공기로는 시간당 약 3만 m³를 흘려야 합니다",
      subtitle: "ρ·cp·ΔT로 계산",
      diagram: {
        nodes: [
          { id: "rack", label: "랙", role: "열 100kW", x: C[0], y: R[0] },
          { id: "air", label: "공기", role: "29,700m³/h", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "rack", to: "air", label: "열" }],
        pulses: [{ from: "rack", to: "air", kind: "payload" }],
        marks: [{ x: 144, y: 100, text: "약 17,500cfm", anchor: "middle", tone: "accent" }, { x: 144, y: 124, text: "랙 앞면 1.2m²에 초속 약 7m", anchor: "middle", tone: "muted" }],
        highlight: ["air"],
      },
      takeaway: "공기로는 시간당 **약 3만 m³**를 흘립니다",
      narration: "온도차를 10K로 두면 100kW를 공기로 빼는 데 29,700m³/h, 약 17,500cfm이 들고, 랙 앞면 1.2m²로 다 넣으려면 초속 약 7m의 바람이 되는 셈입니다.",
      mentions: ["공기", "29,700m³/h", "약 17,500cfm"],
    },
    {
      label: "물",
      title: "물로는 분당 144L면 됩니다",
      subtitle: "같은 열, 같은 온도차 10K",
      diagram: {
        nodes: [
          { id: "rack", label: "랙", role: "열 100kW", x: C[0], y: R[0] },
          { id: "air", label: "공기", role: "29,700m³/h", x: C[1], y: R[0], tone: "muted" },
          { id: "water", label: "물", role: "144L/분", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "rack", to: "air", dir: "none" }, { from: "rack", to: "water", label: "열" }],
        pulses: [{ from: "rack", to: "water", kind: "payload" }],
        marks: [{ x: 222, y: 100, text: "안지름 약 39mm", anchor: "middle", tone: "accent" }, { x: 222, y: 124, text: "관 하나(유속 2m/s)", anchor: "middle", tone: "muted" }],
        highlight: ["water"],
      },
      takeaway: "물로는 분당 **144L**면 됩니다",
      narration: "같은 100kW를 물로 빼면 144L/분이고, 유속 2m/s일 때 안지름 약 39mm 관 하나입니다.",
      mentions: ["물", "144L/분", "안지름 약 39mm"],
    },
    {
      label: "비율",
      title: "같은 부피의 물이 열을 약 3,400배 싣습니다",
      subtitle: "밀도 × 비열의 비",
      diagram: {
        nodes: [
          { id: "rack", label: "랙", role: "열 100kW", x: C[0], y: R[0], tone: "muted" },
          { id: "air", label: "공기", role: "29,700m³/h", x: C[1], y: R[0], tone: "muted" },
          { id: "water", label: "물", role: "144L/분", x: C[0], y: R[1] },
        ],
        edges: [{ from: "rack", to: "air", dir: "none" }, { from: "rack", to: "water", dir: "none" }],
        marks: [{ x: 222, y: 100, text: "부피당 약 3,400배", anchor: "middle", tone: "accent" }, { x: 222, y: 124, text: "4,162 ÷ 1.21", anchor: "middle", tone: "muted" }],
        highlight: [],
      },
      takeaway: "같은 부피의 물이 열을 **3,400배** 싣습니다",
      narration: "물은 1m³를 1K 올리는 데 드는 열이 공기의 약 3,400배라서, 같은 부피로 부피당 약 3,400배의 열을 싣습니다. 물 4,162를 공기 1.21로 나눈 값입니다(kJ/m³K).",
      mentions: ["부피당 약 3,400배"],
    },
    {
      label: "남는 공기",
      title: "수랭 랙도 열의 약 13%는 공기로 나갑니다",
      subtitle: "공급자 한 곳의 사양, 115kW와 17kW",
      diagram: {
        nodes: [
          { id: "rack", label: "수랭 랙", role: "열 132kW", x: C[0], y: R[0] },
          { id: "water", label: "물", role: "약 87%", x: C[0], y: R[1] },
          { id: "air", label: "공기", role: "약 13%", x: C[1], y: R[0] },
          { id: "crah", label: "공조기", role: "남은 공기 몫", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "rack", to: "water", label: "115kW" }, { from: "rack", to: "air", dir: "none" }, { from: "air", to: "crah", label: "17kW", labelSide: "flip" }],
        pulses: [{ from: "air", to: "crah", kind: "payload" }],
        highlight: ["crah"],
      },
      takeaway: "수랭 랙도 열의 **13%**는 공기로 나갑니다",
      narration: "한 공급자의 사양은 수랭 랙에서 액체가 115kW, 공기가 17kW를 가져간다고 적습니다. 공기 몫 약 13%를 받으려면 공조기가 여전히 필요합니다.",
      mentions: ["수랭 랙", "공조기", "13%", "115kW", "17kW"],
    },
  ],
};
