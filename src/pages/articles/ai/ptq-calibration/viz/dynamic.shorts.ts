import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #dynamic-static-outliers — scale을 정하는 시점과 outlier가 만드는 문제, 이를 옮기는 두 방법. */
const STATIC: ShortNode = { id: "st", label: "static", role: "배포 전 고정", x: C[0], y: R[0], tone: "accent" };
const DYN: ShortNode = { id: "dy", label: "dynamic", role: "실행 때 계산", x: C[1], y: R[0], tone: "base" };
const OUT: ShortNode = { id: "out", label: "outlier", role: "한 채널이 큼", x: C[0], y: R[1], tone: "warn" };
const FIX: ShortNode = { id: "fix", label: "handling", role: "난이도를 옮김", x: C[1], y: R[1], tone: "accent" };

export const PTQ_DYNAMIC_SHORT: ShortExplainerSpec = {
  id: "ptq-when-scale",
  tag: "PTQ · scale 시점",
  question: "scale은 언제 정하나?",
  scenes: [
    {
      label: "static",
      title: "static은 표본을 흘려 미리 고정한다",
      subtitle: "calibration dataset",
      diagram: {
        nodes: [STATIC],
        marks: [{ x: 144, y: R[1] + 24, text: "표본 → 관측 range → scale", tone: "accent", anchor: "middle" }],
        highlight: ["st"],
      },
      takeaway: "**static**은 매 호출의 관측 비용이 없다",
      narration: "static quantization은 배포 전에 calibration dataset을 흘려 관측한 range로 scale을 고정한다. 표본이 실제 입력을 덮지 못하면 scale이 어긋난다.",
      mentions: ["static"],
    },
    {
      label: "dynamic",
      title: "dynamic은 매번 min/max를 다시 본다",
      subtitle: "표본이 필요 없다",
      diagram: {
        nodes: [STATIC, DYN],
        edges: [{ from: "st", to: "dy", dir: "none", dashed: true }],
        marks: [{ x: 144, y: R[1] + 24, text: "대신 호출마다 관측 비용", tone: "warn", anchor: "middle" }],
        highlight: ["dy"],
      },
      takeaway: "**dynamic**은 표본 대신 호출 비용을 낸다",
      narration: "dynamic quantization은 forward마다 그 순간의 min/max를 보고 scale을 계산한다. static과 달리 표본을 두지 않는 대신 매번 관측한다.",
      mentions: ["dynamic", "static"],
    },
    {
      label: "outlier",
      title: "유독 큰 채널 하나가 눈금을 정한다",
      subtitle: "나머지의 rounding error",
      diagram: {
        nodes: [STATIC, DYN, OUT],
        edges: [{ from: "st", to: "out" }],
        marks: [{ x: 144, y: R[2] + 24, text: "range가 outlier를 따라 넓어짐", tone: "warn", anchor: "middle" }],
        highlight: ["out"],
      },
      takeaway: "**outlier** 하나가 다른 채널의 눈금을 벌린다",
      narration: "한 channel이 훨씬 크면 그 outlier가 tensor 전체의 min/max를 정한다. 그래서 나머지 channel의 rounding error가 커진다.",
      mentions: ["outlier"],
    },
    {
      label: "처리",
      title: "난이도를 weight 쪽으로 옮긴다",
      subtitle: "SmoothQuant와 AWQ",
      diagram: {
        nodes: [STATIC, DYN, OUT, FIX],
        edges: [{ from: "out", to: "fix" }],
        marks: [{ x: 144, y: R[2] + 24, text: "SmoothQuant: weight로 이동", tone: "accent", anchor: "middle" }, { x: 144, y: R[3] + 24, text: "AWQ: 채널마다 다른 scale", tone: "accent", anchor: "middle" }],
        highlight: ["fix"],
      },
      takeaway: "**handling**은 난이도를 없애지 않고 옮긴다",
      narration: "outlier handling은 SmoothQuant처럼 activation과 weight 사이의 동등한 scaling을 넣거나, AWQ처럼 channel마다 scale을 따로 둔다.",
      mentions: ["handling", "outlier", "SmoothQuant", "AWQ"],
    },
  ],
};
