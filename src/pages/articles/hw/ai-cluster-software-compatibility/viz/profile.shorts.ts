/** 본문 대응: #comparison 절 머리 그림. 값은 본문 값이고 노드 수·이미지 구분은 (가정)이다. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const COMPAT_PROFILE_SHORT: ShortExplainerSpec = {
  id: "cmp-profile",
  tag: "9절 profile",
  question: "어느 profile을 고를까?",
  scenes: [
    {
      label: "기능",
      title: "필요한 기능부터 정한다",
      subtitle: "NIC·DPU·OS",
      diagram: {
        nodes: [
          N("need", "필요한 기능", "NIC·DPU·OS", C[0], R[0], "accent"),
          N("min", "가장 작게", "검증 profile", C[1], R[1], "base"),
        ],
        edges: [{ from: "need", to: "min" }],
        pulses: [{ from: "need", to: "min", kind: "payload" }],
        highlight: ["need"],
      },
      takeaway: "**필요한 기능**을 정하고 가장 작은 profile을 고른다",
      narration: "필요한 NIC·DPU 기능과 지원 OS, firmware를 먼저 정한 다음 가장 작은 검증 profile을 고른다.",
      mentions: ["필요한 기능"],
    },
    {
      label: "선택지",
      title: "ConnectX라면 세 갈래",
      subtitle: "문서의 권장",
      diagram: {
        nodes: [
          N("need", "필요한 기능", "NIC·DPU·OS", C[0], R[0], "base"),
          N("p1", "doca-ofed", "드라이버·도구", C[1], R[1], "accent"),
          N("p2", "doca-roce", "RoCE만", C[0], R[2], "accent"),
        ],
        edges: [{ from: "need", to: "p1" }, { from: "need", to: "p2" }],
        pulses: [{ from: "need", to: "p2", kind: "payload" }],
        highlight: ["p1", "p2"],
      },
      takeaway: "**doca-ofed**와 **doca-roce**는 범위를 좁힌 선택이다",
      narration: "ConnectX에는 networking profile이 권장되고, 드라이버·도구만이면 doca-ofed, RoCE만이면 doca-roce를 제시한다.",
      mentions: ["doca-ofed", "doca-roce"],
      textOnly: ["networking"],
    },
    {
      label: "넓은 쪽",
      title: "BlueField 가속 기능은 더 넓게",
      subtitle: "범위가 늘면 검증도",
      diagram: {
        nodes: [
          N("need", "필요한 기능", "NIC·DPU·OS", C[0], R[0], "base"),
          N("p1", "doca-ofed", "드라이버·도구", C[1], R[1], "base"),
          N("p2", "doca-roce", "RoCE만", C[0], R[2], "base"),
          N("bf", "더 넓게", "BlueField 가속", C[1], R[3], "warn"),
        ],
        edges: [{ from: "need", to: "p1" }, { from: "need", to: "p2" }, { from: "need", to: "bf" }],
        pulses: [{ from: "need", to: "bf", kind: "payload" }],
        highlight: ["bf"],
      },
      takeaway: "**더 넓게** 설치하면 업데이트와 검증 범위도 늘어난다",
      narration: "BlueField의 추가 가속 기능을 쓸 때는 더 넓게 설치하는 profile이 필요할 수 있고, 그만큼 검증할 범위가 늘어난다.",
      mentions: ["더 넓게", "BlueField"],
    },
  ],
};
