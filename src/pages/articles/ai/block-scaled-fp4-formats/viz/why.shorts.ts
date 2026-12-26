import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: why-scale — 정수와 부동소수의 눈금 모양, 배율을 어느 단위로 함께 쓰는가. */
const FLT: ShortNode = { id: "flt", label: "부동소수", role: "0 근처 촘촘", x: C[0], y: R[0], tone: "accent" };
const INT: ShortNode = { id: "int", label: "정수", role: "고른 간격", x: C[1], y: R[0], tone: "base" };

export const FP4_WHY_SHORT: ShortExplainerSpec = {
  id: "fp4-why-float",
  tag: "4비트 · 눈금 모양",
  question: "왜 정수가 아닐까?",
  scenes: [
    {
      label: "눈금",
      title: "부동소수 눈금은 0 근처가 촘촘하다",
      subtitle: "4비트 두 형식",
      diagram: {
        nodes: [FLT, INT],
        marks: [{ x: 144, y: R[1] + 24, text: "0 · 0.5 · 1 · 1.5 · 2 · 3 · 4 · 6", tone: "accent", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "큰 쪽은 성기다", tone: "muted", anchor: "middle" }],
        highlight: ["flt"],
      },
      takeaway: "**부동소수**는 작은 값 쪽 눈금을 아끼지 않는다",
      narration: "4비트 부동소수는 0 근처가 촘촘하고 큰 쪽이 성긴 눈금이다. 같은 4비트인 정수는 간격이 고르다.",
      mentions: ["부동소수", "정수"],
    },
    {
      label: "배율",
      title: "가중치는 작은 값이 많고 큰 값이 드물다",
      subtitle: "눈금은 0~6뿐",
      diagram: {
        nodes: [FLT, INT, { id: "one", label: "텐서 하나", role: "이상치가 정함", x: C[0], y: R[1], tone: "warn" }],
        marks: [{ x: 144, y: R[2] + 24, text: "값을 배율로 0~6에 맞춤", tone: "accent", anchor: "middle" }],
        highlight: ["one"],
      },
      takeaway: "배율을 **텐서 하나**에 두면 이상치가 눈금을 정한다",
      narration: "눈금이 0에서 6까지만 뻗으니 값은 배율로 맞춰 넣는다. 배율을 텐서 하나에 두면 가장 큰 이상치가 눈금을 정해 버린다.",
      mentions: ["텐서 하나"],
    },
    {
      label: "블록",
      title: "그 사이에서 블록이 타협이다",
      subtitle: "값 16개나 32개",
      diagram: {
        nodes: [FLT, INT, { id: "one", label: "텐서 하나", role: "이상치가 정함", x: C[0], y: R[1], tone: "muted" }, { id: "blk", label: "블록마다", role: "16개·32개", x: C[1], y: R[1], tone: "accent" }],
        marks: [{ x: 144, y: R[2] + 24, text: "값마다 배율이면 배율이 더 큼", tone: "warn", anchor: "middle" }],
        highlight: ["blk"],
      },
      takeaway: "**블록마다** 배율 하나가 두 극단의 타협이다",
      narration: "값마다 배율을 두면 배율이 값보다 커진다. 그래서 값 16개나 32개가 블록마다 배율 하나를 나눠 쓴다.",
      mentions: ["블록마다"],
    },
  ],
};
