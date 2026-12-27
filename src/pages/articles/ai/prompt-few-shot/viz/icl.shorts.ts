/** 본문 대응: #few-shot — 절 머리 그림. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const INS = N("ins", "instruction", "zero-shot", C[0], R[0]);
const W = N("w", "model weight", "그대로", C[1], R[1], "store");
const OUT = N("out", "completion", "조건에 따라", C[0], R[1]);

export const FS_ICL_SHORT: ShortExplainerSpec = {
  id: "fs-icl",
  tag: "ICL",
  question: "예시는 무엇을 바꾸나?",
  scenes: [
    {
      label: "지시만",
      title: "지시만 주면 zero-shot이다",
      subtitle: "weight는 건드리지 않는다",
      diagram: {
        nodes: [INS, W, { ...OUT, tone: "accent" }],
        edges: [{ from: "ins", to: "out" }, { from: "w", to: "out", dir: "none" }],
        pulses: [{ from: "ins", to: "out", kind: "request" }],
        highlight: ["ins", "out"],
      },
      takeaway: "**instruction**만 넣어도 **completion**이 나온다",
      narration: "instruction만 주는 zero-shot에서도 model weight는 그대로이고 completion은 request에 담긴 조건을 따른다.",
      mentions: ["instruction", "model weight", "completion", "zero-shot"],
    },
    {
      label: "예시",
      title: "입력·출력 예시를 함께 주면 few-shot이다",
      subtitle: "context가 끝나면 사라진다",
      diagram: {
        nodes: [INS, W, OUT, N("demo", "예시", "few-shot", C[1], R[0], "accent")],
        edges: [{ from: "ins", to: "out" }, { from: "w", to: "out", dir: "none" }, { from: "demo", to: "out" }],
        pulses: [{ from: "demo", to: "out", kind: "payload" }],
        highlight: ["demo"],
      },
      takeaway: "**예시**는 조건일 뿐 **model weight**는 그대로다",
      narration: "예시를 더해 few-shot이 되면 completion이 달라질 수 있지만 model weight는 update되지 않는다.",
      mentions: ["예시", "few-shot", "model weight", "completion"],
    },
    {
      label: "덮기",
      title: "개수보다 무엇을 덮는지가 중요하다",
      subtitle: "헷갈리는 경계와 거절까지",
      diagram: {
        nodes: [INS, W, OUT, N("demo", "예시", "few-shot", C[1], R[0]), N("cov", "coverage", "경계·거절 사례", C[0], R[2], "accent")],
        edges: [{ from: "ins", to: "out" }, { from: "w", to: "out", dir: "none" }, { from: "demo", to: "out" }, { from: "cov", to: "out" }],
        pulses: [{ from: "cov", to: "out", kind: "payload" }],
        highlight: ["cov"],
      },
      takeaway: "**coverage**를 넓혀야 예시가 일을 한다",
      narration: "대표 사례와 헷갈리는 경계, 소수 class와 거절까지 담는 coverage가 예시 개수보다 중요하다.",
      mentions: ["coverage", "예시"],
    },
  ],
};
