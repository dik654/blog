import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/video-convolution-architectures 6절 머리 그림. 세 구조가 바꾸는 축을 한 입력에서 가른다. */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const VCA_AXES: ShortExplainerSpec = {
  id: "vca-axes",
  tag: "6절 세 축",
  question: "무엇을 바꾸나?",
  scenes: [
    {
      label: "입력",
      title: "같은 시각과 시간 범위에서 출발한다",
      subtitle: "먼저 고정할 것",
      diagram: { nodes: [N("v", "영상 하나", "30fps 원본", C[0], R[0], "accent"), N("sp", "시간 범위", "먼저 계산", C[1], R[1], "accent")], edges: [{ from: "v", to: "sp" }], pulses: [{ from: "v", to: "sp", kind: "payload" }], highlight: ["sp"] },
      takeaway: "**영상 하나**의 **시간 범위**를 먼저 고정한다",
      narration: "영상 하나의 입력 timestamp와 receptive span을 고정한 다음에 구조를 비교한다.",
      mentions: ["영상 하나", "시간 범위"],
    },
    {
      label: "초기값",
      title: "I3D는 weight를 옮기는 규칙이다",
      subtitle: "2D에서 3D로",
      diagram: { nodes: [N("v", "영상 하나", "30fps 원본", C[0], R[0], "base"), N("sp", "시간 범위", "먼저 계산", C[1], R[1], "base"), N("i", "I3D", "초기 weight", C[0], R[1], "accent")], edges: [{ from: "v", to: "sp" }, { from: "sp", to: "i" }], pulses: [{ from: "sp", to: "i", kind: "payload" }], highlight: ["i"] },
      takeaway: "**I3D**는 초기화 축에 선다",
      narration: "I3D는 2D weight를 video network의 초기값으로 옮긴다.",
      mentions: ["I3D"],
    },
    {
      label: "block",
      title: "R(2+1)D는 연산 경로를 나눈다",
      subtitle: "공간 뒤 시간",
      diagram: { nodes: [N("v", "영상 하나", "30fps 원본", C[0], R[0], "base"), N("sp", "시간 범위", "먼저 계산", C[1], R[1], "base"), N("i", "I3D", "초기 weight", C[0], R[1], "base"), N("r", "R(2+1)D", "block 연산", C[0], R[2], "accent")], edges: [{ from: "v", to: "sp" }, { from: "sp", to: "i" }, { from: "sp", to: "r" }], pulses: [{ from: "sp", to: "r", kind: "payload" }], highlight: ["r"] },
      takeaway: "**R(2+1)D**는 block 하나를 바꾼다",
      narration: "R(2+1)D는 convolution block 하나의 계산 경로를 나눈다.",
      mentions: ["R(2+1)D"],
    },
    {
      label: "경로",
      title: "SlowFast는 network 전체를 나눈다",
      subtitle: "rate와 channel",
      diagram: { nodes: [N("v", "영상 하나", "30fps 원본", C[0], R[0], "base"), N("sp", "시간 범위", "먼저 계산", C[1], R[1], "base"), N("i", "I3D", "초기 weight", C[0], R[1], "base"), N("r", "R(2+1)D", "block 연산", C[0], R[2], "base"), N("s", "SlowFast", "두 pathway", C[1], R[2], "accent")], edges: [{ from: "v", to: "sp" }, { from: "sp", to: "i" }, { from: "sp", to: "r" }, { from: "sp", to: "s" }], pulses: [{ from: "sp", to: "s", kind: "payload" }], highlight: ["s"] },
      takeaway: "**SlowFast**는 배분을 바꾼다",
      narration: "SlowFast는 network 전체의 temporal rate와 channel 배분을 정한다.",
      mentions: ["SlowFast"],
    },
  ],
};
