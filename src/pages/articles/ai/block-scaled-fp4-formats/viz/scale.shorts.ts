import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: why-scale(여덟 값) → hand-quantize(네 값 블록과 두 배율) → bits(값당 비트).
 * 숫자는 ../../block-scaled-fp4-formats.tsx 머리 주석의 공유 숫자. 블록 값 (0.02, 0.11, −0.30, 0.07)은 설명용 가정이다.
 * 배율 0.05는 최댓값 0.30 ÷ 6(부동소수 배율), 0.0625는 OCP MX 사양의 변환 규칙(2의 거듭제곱 배율)에서 나온 값이다.
 */

const VALS = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "vals", label: "값 4개", role, x: C[0], y: R[0], tone });
const SCALE = (label: string, role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "scale", label, role, x: C[1], y: R[0], tone });

export const FP4_SCALE_SHORT: ShortExplainerSpec = {
  id: "fp4-scale-by-block",
  tag: "4비트 부동소수 · 블록 배율",
  question: "4비트로 어떻게 0.02도 0.30도 같이 담을까?",
  scenes: [
    {
      label: "여덟 값",
      title: "4비트가 표현하는 크기는 여덟 개뿐입니다",
      subtitle: "부호 1, 지수 2, 가수 1",
      diagram: {
        nodes: [{ id: "code", label: "4비트", role: "부호·지수·가수", x: C[0], y: R[0], tone: "store" }, { id: "grid", label: "크기 8개", role: "0부터 6까지", x: C[1], y: R[0], tone: "accent" }],
        edges: [{ from: "code", to: "grid", dir: "none" }],
        marks: [{ x: 144, y: R[1] + 24, text: "0 · 0.5 · 1 · 1.5 · 2 · 3 · 4 · 6", tone: "accent", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "부호가 음수 쪽을 같은 모양으로", tone: "muted", anchor: "middle" }],
        highlight: ["grid"],
      },
      takeaway: "크기 8개로는 0.02와 0.30을 **함께** 못 담습니다",
      narration: "4비트는 부호 1, 지수 2, 가수 1이라 크기가 0, 0.5, 1, 1.5, 2, 3, 4, 6 여덟 개뿐입니다. 0.02도 0.30도 이 눈금에는 없어서 값을 눈금 안으로 옮겨 주는 장치가 필요합니다.",
      mentions: ["크기 8개", "4비트"],
    },
    {
      label: "블록",
      title: "이웃 값이 배율 하나를 나눠 씁니다",
      subtitle: "블록 = 값 몇 개 + 배율 하나",
      diagram: {
        nodes: [VALS("0.02 … −0.30"), SCALE("배율", "블록이 하나 공유")],
        edges: [{ from: "vals", to: "scale", label: "나눔" }],
        pulses: [{ from: "vals", to: "scale", kind: "request" }],
        marks: [{ x: 144, y: R[1] + 24, text: "값 ÷ 배율 → 가까운 눈금", tone: "accent", anchor: "middle" }],
        highlight: ["scale"],
      },
      takeaway: "값 4개가 **배율** 하나를 나눠 씁니다",
      narration: "블록에 든 값 네 개를 하나의 배율로 나눠 눈금 안으로 옮긴 뒤 가까운 눈금으로 반올림하고, 읽을 때는 배율을 다시 곱합니다.",
      mentions: ["값 4개", "배율"],
    },
    {
      label: "배율 0.05",
      title: "부동소수 배율은 최댓값을 6에 맞춥니다",
      subtitle: "0.30 ÷ 6 = 0.05",
      diagram: {
        nodes: [VALS("0.02 … −0.30", "muted"), SCALE("배율 0.05", "최댓값 ÷ 6")],
        edges: [{ from: "vals", to: "scale", dir: "none" }],
        marks: [
          { x: 144, y: R[1] + 24, text: "÷0.05: 0.4 2.2 −6 1.4", tone: "muted", anchor: "middle" },
          { x: 144, y: R[2] + 24, text: "눈금: 0.5 2 −6 1.5", tone: "accent", anchor: "middle" },
          { x: 144, y: R[3] + 24, text: "오차 0.005 0.01 0 0.005", tone: "accent", anchor: "middle" },
        ],
        highlight: ["scale"],
      },
      takeaway: "배율 0.05면 오차가 **0.01 이하**입니다",
      narration: "최댓값 0.30을 눈금의 끝 6에 맞추면 배율 0.05가 됩니다. 나눈 값을 가까운 눈금으로 옮겨 되돌렸을 때 오차는 가장 큰 것이 0.01입니다.",
      mentions: ["배율 0.05", "0.01"],
    },
    {
      label: "배율 0.0625",
      title: "2의 거듭제곱 배율은 눈금이 덜 맞습니다",
      subtitle: "표준 MX 사양의 규칙",
      diagram: {
        nodes: [VALS("0.02 … −0.30", "muted"), SCALE("배율 0.0625", "2의 거듭제곱", "warn")],
        edges: [{ from: "vals", to: "scale", dir: "none" }],
        marks: [
          { x: 144, y: R[1] + 24, text: "÷0.0625: 0.32 1.76 −4.8 1.12", tone: "muted", anchor: "middle" },
          { x: 144, y: R[2] + 24, text: "눈금: 0.5 2 −4 1", tone: "warn", anchor: "middle" },
          { x: 144, y: R[3] + 24, text: "오차 0.011 0.015 0.05 0.0075", tone: "warn", anchor: "middle" },
        ],
        highlight: ["scale"],
      },
      takeaway: "배율 격자가 가장 큰 값의 **오차**를 키웁니다",
      narration: "배율을 2의 거듭제곱으로만 고르면 배율 0.0625가 되어 가장 큰 값 0.30이 눈금의 끝 6에 닿지 못하고 −4로 떨어집니다. 오차가 0.05까지 커집니다.",
      mentions: ["배율 0.0625", "오차"],
    },
    {
      label: "값당 비트",
      title: "배율까지 세면 값 하나가 4.25~4.5비트입니다",
      subtitle: "배율 8비트를 값이 나눠 씁니다",
      diagram: {
        nodes: [{ id: "std", label: "표준 MX", role: "4 + 8/32", x: C[0], y: R[0], tone: "base" }, { id: "nv", label: "NVFP4", role: "4 + 8/16", x: C[1], y: R[0], tone: "accent" }],
        edges: [{ from: "std", to: "nv", dir: "none" }],
        marks: [
          { x: 70, y: R[1] + 24, text: "4.25비트", tone: "base", anchor: "middle" },
          { x: 226, y: R[1] + 24, text: "4.5비트", tone: "accent", anchor: "middle" },
          { x: 144, y: R[2] + 24, text: "16비트의 약 1/3.6", tone: "accent", anchor: "middle" }, { x: 144, y: R[3] + 24, text: "배율 8비트를 값이 나눠 가짐", tone: "muted", anchor: "middle" },
        ],
        highlight: ["nv"],
      },
      takeaway: "16비트의 **약 1/3.6**입니다",
      narration: "표준 MX는 값 32개가 8비트 배율을 나누니 4.25비트, NVFP4는 16개가 나누니 4.5비트입니다. 16비트와 견주면 3.76배와 3.56배 작습니다.",
      mentions: ["표준 MX", "NVFP4"],
    },
  ],
};
