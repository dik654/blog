import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #format-boundary — affine INT codebook과 FP8 format의 경계(출처: Transformer Engine FP8 문서). */
const INT: ShortNode = { id: "int", label: "affine INT", role: "s와 z로 복원", x: C[0], y: R[0], tone: "store" };
const FP: ShortNode = { id: "fp", label: "FP8", role: "E4M3·E5M2", x: C[1], y: R[0], tone: "accent" };

export const QUANT_FORMAT_SHORT: ShortExplainerSpec = {
  id: "quant-fp8-edge",
  tag: "양자화 · 형식 경계",
  question: "8-bit면 다 같을까?",
  scenes: [
    {
      label: "INT",
      title: "INT code는 등간격 눈금이다",
      subtitle: "앞 절의 식",
      diagram: {
        nodes: [INT],
        marks: [{ x: 144, y: R[1] + 24, text: "x̂ = s(q − z)", tone: "accent", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "눈금 간격은 s 하나", tone: "muted", anchor: "middle" }],
        highlight: ["int"],
      },
      takeaway: "**affine INT**는 간격 s의 눈금이다",
      narration: "affine INT는 정수 code를 배율 s와 zero-point z로 되돌린다. 눈금 간격은 어디서나 같다.",
      mentions: ["affine INT"],
    },
    {
      label: "FP8",
      title: "FP8은 지수와 가수로 값을 적는다",
      subtitle: "E4M3와 E5M2",
      diagram: {
        nodes: [INT, FP],
        edges: [{ from: "int", to: "fp", dir: "none", dashed: true }],
        marks: [{ x: 144, y: R[1] + 24, text: "같은 8-bit, 다른 code 배치", tone: "warn", anchor: "middle" }],
        highlight: ["fp"],
      },
      takeaway: "**FP8**은 affine INT 식으로 설명되지 않는다",
      narration: "FP8은 E4M3나 E5M2처럼 지수와 가수를 나눠 값을 적는다. 같은 8-bit라도 affine INT와 code 배치가 다르다.",
      mentions: ["FP8", "affine INT", "E4M3"],
    },
    {
      label: "scaling",
      title: "좁은 범위는 amax 기반 배율로 맞춘다",
      subtitle: "current scaling",
      diagram: {
        nodes: [INT, FP, { id: "amax", label: "amax", role: "절댓값 최대", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "int", to: "fp", dir: "none", dashed: true }, { from: "amax", to: "fp", label: "배율" }],
        marks: [{ x: 144, y: R[2] + 24, text: "지원 GPU·shape 조건이 붙음", tone: "muted", anchor: "middle" }],
        highlight: ["amax"],
      },
      takeaway: "FP8의 좁은 범위는 **amax** 배율이 맞춘다",
      narration: "Transformer Engine은 amax를 보고 배율을 정하는 current scaling 단계를 둔다. 지원 GPU와 shape 조건에서만 성립하고, 모든 연산이 FP8로 도는 것은 아니다.",
      mentions: ["amax", "FP8"],
    },
  ],
};
