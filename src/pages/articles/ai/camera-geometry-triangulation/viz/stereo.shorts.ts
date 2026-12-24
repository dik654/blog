import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: parallax(Z = f·B/d) → error(오차는 거리의 제곱).
 * 숫자(설명용 가정): f=1000px, B=0.2m. 왼쪽 x=690, 오른쪽 x=650 → d=40 → Z=1000×0.2/40=5m.
 *   d=39 → Z=200/39=5.128m(오차 약 13cm). 먼 점 d=4 → 50m, d=3 → 66.7m(오차 약 17m).
 */
export const STEREO_SHORT: ShortExplainerSpec = {
  id: "camera-geometry-stereo",
  tag: "카메라 · 삼각측량",
  question: "카메라를 옆으로 옮기면 깊이가 어떻게 되살아나나?",
  scenes: [
    {
      label: "두 사진",
      title: "같은 점이 두 사진에서 다른 자리에 찍힙니다",
      subtitle: "나란한 두 카메라, 간격 B = 0.2m",
      diagram: {
        nodes: [
          { id: "left", label: "왼쪽 사진", role: "x = 690", x: C[0], y: R[0], tone: "base" },
          { id: "right", label: "오른쪽 사진", role: "x = 650", x: C[1], y: R[0], tone: "base" },
        ],
        edges: [{ from: "left", to: "right", dir: "both", dashed: true }],
        marks: [{ x: 144, y: 100, text: "같은 점, 같은 높이 v", anchor: "middle" }],
        highlight: ["left", "right"],
      },
      takeaway: "같은 점이 **다른 자리**에 찍힙니다",
      narration: "두 카메라가 같은 방향을 보고 0.2m 떨어져 있으면, 같은 점이 왼쪽 사진에서는 x가 690, 오른쪽 사진에서는 650에 찍힙니다.",
      mentions: ["왼쪽 사진", "오른쪽 사진"],
    },
    {
      label: "시차",
      title: "두 자리의 차이가 시차입니다",
      subtitle: "d = 690 − 650 = 40px",
      diagram: {
        nodes: [
          { id: "left", label: "왼쪽 사진", role: "x = 690", x: C[0], y: R[0], tone: "base" },
          { id: "right", label: "오른쪽 사진", role: "x = 650", x: C[1], y: R[0], tone: "base" },
          { id: "d", label: "시차", role: "d = 40px", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "left", to: "d" }, { from: "right", to: "d" }],
        pulses: [{ from: "left", to: "d", kind: "payload" }, { from: "right", to: "d", kind: "payload", delay: 0.5 }],
        highlight: ["d"],
      },
      takeaway: "가까울수록 시차가 **큽니다**",
      narration: "왼쪽 690에서 오른쪽 650을 빼면 시차 40px입니다. 가까운 점은 이 값이 크고 먼 점은 작습니다.",
      mentions: ["시차"],
    },
    {
      label: "깊이",
      title: "시차에서 깊이가 나옵니다",
      subtitle: "Z = f · B ÷ d",
      diagram: {
        nodes: [
          { id: "left", label: "왼쪽 사진", role: "x = 690", x: C[0], y: R[0], tone: "base" },
          { id: "right", label: "오른쪽 사진", role: "x = 650", x: C[1], y: R[0], tone: "base" },
          { id: "d", label: "시차", role: "d = 40px", x: C[1], y: R[1], tone: "base" },
          { id: "z", label: "깊이", role: "= 5m", x: C[0], y: R[1], tone: "store" },
        ],
        edges: [{ from: "left", to: "d" }, { from: "right", to: "d" }, { from: "d", to: "z" }],
        pulses: [{ from: "d", to: "z", kind: "payload" }],
        highlight: ["z"],
      },
      takeaway: "초점 거리와 **간격**을 알면 깊이가 나옵니다",
      narration: "초점 거리 1000px와 간격 0.2m를 곱해 시차 40으로 나누면 깊이 5m가 나옵니다. 간격 B를 알아야 한다는 점이 중요합니다.",
      mentions: ["시차", "깊이"],
    },
    {
      label: "1px 틀림",
      title: "시차가 1px 틀리면 가까운 점은 13cm 틀립니다",
      subtitle: "d = 39이면 Z = 5.128m",
      diagram: {
        nodes: [
          { id: "d", label: "시차", role: "40 → 39px", x: C[0], y: R[0], tone: "warn" },
          { id: "z", label: "깊이", role: "5m → 5.128m", x: C[1], y: R[0], tone: "base" },
          { id: "err", label: "오차", role: "약 13cm", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "d", to: "z" }, { from: "z", to: "err" }],
        pulses: [{ from: "d", to: "z", kind: "payload" }],
        highlight: ["err"],
      },
      takeaway: "가까운 점은 오차가 **작습니다**",
      narration: "매칭이 1픽셀 틀려 시차가 39가 되면 깊이는 5.128m가 되어 13cm가량 틀립니다. 가까운 점이라 이 정도로 끝납니다.",
      mentions: ["시차", "깊이", "오차"],
    },
    {
      label: "먼 점",
      title: "같은 1px 오차가 먼 점에서는 17m가 됩니다",
      subtitle: "d = 4px(50m)가 d = 3px가 되면 66.7m",
      diagram: {
        nodes: [
          { id: "d", label: "시차", role: "4 → 3px", x: C[0], y: R[0], tone: "warn" },
          { id: "z", label: "깊이", role: "50m → 66.7m", x: C[1], y: R[0], tone: "base" },
          { id: "err", label: "오차", role: "약 17m", x: C[1], y: R[1], tone: "warn" },
          { id: "fix", label: "간격 B를 넓히면", role: "시차가 커져 오차 감소", x: C[0], y: R[2], w: 284, tone: "accent" },
        ],
        edges: [{ from: "d", to: "z" }, { from: "z", to: "err" }, { from: "err", to: "fix", dashed: true }],
        pulses: [{ from: "d", to: "z", kind: "payload" }],
        highlight: ["err", "fix"],
      },
      takeaway: "오차는 거리의 **제곱**으로 커집니다",
      narration: "같은 1픽셀 오차가 먼 점에서는 깊이가 17m 틀립니다. 간격 B를 넓히면 같은 거리의 시차가 커져 이 오차가 줄어듭니다.",
      mentions: ["시차", "깊이", "오차", "간격 B를 넓히면"],
    },
  ],
};
