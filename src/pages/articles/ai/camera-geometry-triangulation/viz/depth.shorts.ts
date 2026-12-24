import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: pinhole(나눗셈 하나) → same-ray(같은 광선) → 되돌리기.
 * 숫자: f=1000px, 영상 1280×720, 중심 (640, 360). 점 (0.5, -0.2, 5)m와 (1.0, -0.4, 10)m는 설명용으로 고른 값이다.
 *   u = 1000×0.5/5 + 640 = 740, v = 1000×(-0.2)/5 + 360 = 320. 둘째 점도 같은 값.
 */
export const DEPTH_LOST_SHORT: ShortExplainerSpec = {
  id: "camera-geometry-depth-lost",
  tag: "카메라 · 투영",
  question: "사진을 찍으면 3D 점의 무엇이 사라지나?",
  scenes: [
    {
      label: "나눗셈",
      title: "투영은 Z로 나누는 한 줄입니다",
      subtitle: "점 (0.5, −0.2, 5)m가 픽셀이 되기까지",
      diagram: {
        nodes: [
          { id: "pt", label: "3D 점", role: "(0.5, −0.2, 5)m", x: C[0], y: R[0], tone: "base" },
          { id: "div", label: "÷ Z", role: "깊이 Z로 나눔", x: C[1], y: R[0], tone: "accent" },
          { id: "px", label: "픽셀", role: "(740, 320)", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "pt", to: "div" }, { from: "div", to: "px" }],
        pulses: [{ from: "pt", to: "div", kind: "payload" }, { from: "div", to: "px", kind: "payload", delay: 0.8 }],
        marks: [{ x: 144, y: 228, text: "f=1000px, 중심 (640, 360)", anchor: "middle" }],
        highlight: ["div"],
      },
      takeaway: "Z로 **나누는** 순간 Z는 결과에 남지 않습니다",
      narration: "3D 점의 X와 Y를 깊이 Z로(÷ Z) 나누고 초점 거리를 곱한 뒤 중심을 더하면 픽셀 (740, 320)이 나옵니다. 나눈 Z는 결과 어디에도 남지 않습니다.",
      mentions: ["3D 점", "깊이 Z", "픽셀"],
    },
    {
      label: "둘째 점",
      title: "두 배 멀고 두 배 큰 점도 같은 픽셀입니다",
      subtitle: "(1.0, −0.4, 10)m",
      diagram: {
        nodes: [
          { id: "pt", label: "3D 점", role: "(0.5, −0.2, 5)m", x: C[0], y: R[0], tone: "base" },
          { id: "pt2", label: "둘째 점", role: "(1.0, −0.4, 10)m", x: C[0], y: R[1], tone: "warn" },
          { id: "div", label: "÷ Z", x: C[1], y: R[0], tone: "base" },
          { id: "px", label: "픽셀", role: "(740, 320)", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "pt", to: "div" }, { from: "pt2", to: "px" }, { from: "div", to: "px" }],
        pulses: [{ from: "pt2", to: "px", kind: "payload" }],
        highlight: ["pt2"],
      },
      takeaway: "서로 다른 두 점이 **같은 픽셀**로 떨어집니다",
      narration: "둘째 점은 X, Y, Z가 모두 두 배라서 X/Z와 Y/Z가 같고, 그래서 첫째 점과 같은 픽셀 (740, 320)에 찍힙니다.",
      mentions: ["둘째 점", "픽셀"],
    },
    {
      label: "거꾸로",
      title: "픽셀에서 점으로는 거꾸로 갈 수 없습니다",
      subtitle: "한 픽셀은 광선 하나를 뜻합니다",
      diagram: {
        nodes: [
          { id: "px", label: "픽셀", role: "(740, 320)", x: C[0], y: R[0], tone: "store" },
          { id: "back", label: "어느 점?", role: "광선 위 어디든", x: C[1], y: R[0], tone: "warn" },
          { id: "ray", label: "광선", role: "방향만 알 수 있음", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "px", to: "back", dashed: true }, { from: "back", to: "ray" }],
        pulses: [{ from: "px", to: "back", kind: "request" }],
        highlight: ["back"],
      },
      takeaway: "픽셀 한 개는 **방향**만 알려 줍니다",
      narration: "픽셀 (740, 320)로 알 수 있는 것은 카메라에서 어느 방향인지뿐이고, 그 광선 위 어느 거리의 점인지는 알 수 없습니다.",
      mentions: ["픽셀", "광선"],
    },
    {
      label: "깊이 5m",
      title: "깊이를 하나 주면 점이 정해집니다",
      subtitle: "X = (740 − 640) ÷ 1000 × 5 = 0.5",
      diagram: {
        nodes: [
          { id: "px", label: "픽셀", role: "(740, 320)", x: C[0], y: R[0], tone: "store" },
          { id: "z", label: "깊이", role: "Z = 5m", x: C[1], y: R[0], tone: "accent" },
          { id: "pt", label: "3D 점", role: "(0.5, −0.2, 5)m", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "px", to: "pt" }, { from: "z", to: "pt" }],
        pulses: [{ from: "z", to: "pt", kind: "payload" }],
        highlight: ["z", "pt"],
      },
      takeaway: "복원은 **깊이를 어디서 구하나**의 문제입니다",
      narration: "깊이 5m를 따로 알려 주면 픽셀 (740, 320)에서 X가 0.5로 되돌아가 3D 점이 하나로 정해집니다. 복원이 필요로 하는 것은 이 깊이입니다.",
      mentions: ["픽셀", "깊이", "3D 점"],
    },
  ],
};
