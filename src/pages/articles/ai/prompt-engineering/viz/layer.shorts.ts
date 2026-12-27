/** 본문 대응: #prompt-layer — 절 머리 그림. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const P = N("p", "prompt", "같은 문장", C[0], R[0]);
const OUT = N("out", "결과", "달라질 수 있음", C[1], R[1]);

export const PE_LAYER_SHORT: ShortExplainerSpec = {
  id: "pe-layer",
  tag: "prompt 바깥",
  question: "문장만 고치면 되나?",
  scenes: [
    {
      label: "설정",
      title: "문장이 같아도 설정이 바뀌면 달라진다",
      subtitle: "snapshot·template·decoding",
      diagram: {
        nodes: [P, N("cfg", "model 설정", "temperature 등", C[1], R[0], "accent"), OUT],
        edges: [{ from: "p", to: "cfg" }, { from: "cfg", to: "out" }],
        pulses: [{ from: "cfg", to: "out", kind: "request" }],
        highlight: ["cfg", "out"],
      },
      takeaway: "**model 설정**이 바뀌면 **결과**도 달라질 수 있다",
      narration: "같은 prompt라도 model snapshot과 chat template, temperature 같은 model 설정이 바뀌면 결과가 달라질 수 있다.",
      mentions: ["prompt", "model 설정", "결과"],
    },
    {
      label: "근거",
      title: "없는 근거는 문장으로 만들 수 없다",
      subtitle: "RAG나 tool로 보충한다",
      diagram: {
        nodes: [P, N("cfg", "model 설정", "temperature 등", C[1], R[0]), OUT, N("ev", "RAG·tool", "근거 보충", C[0], R[1], "accent")],
        edges: [{ from: "p", to: "cfg" }, { from: "cfg", to: "out" }, { from: "ev", to: "out" }],
        pulses: [{ from: "ev", to: "out", kind: "payload" }],
        highlight: ["ev"],
      },
      takeaway: "근거가 모자라면 **RAG·tool**이 채운다",
      narration: "model에 필요한 근거가 없으면 문장을 다듬어도 사실이 생기지 않으므로 RAG·tool로 evidence를 보충한다.",
      mentions: ["RAG·tool"],
    },
    {
      label: "평가",
      title: "한 번 좋은 답으로는 끝나지 않는다",
      subtitle: "실패 case는 다음 시험이 된다",
      diagram: {
        nodes: [P, N("cfg", "model 설정", "temperature 등", C[1], R[0]), OUT, N("ev", "RAG·tool", "근거 보충", C[0], R[1]), N("reg", "회귀 묶음", "대표·경계 case", C[1], R[2], "accent")],
        edges: [{ from: "p", to: "cfg" }, { from: "cfg", to: "out" }, { from: "ev", to: "out" }, { from: "out", to: "reg" }],
        pulses: [{ from: "out", to: "reg", kind: "request" }],
        highlight: ["reg"],
      },
      takeaway: "**회귀 묶음**에서 품질·위반·지연·비용을 본다",
      narration: "prompt를 바꾸면 대표·경계 case에서 품질, 위반, 지연, token 비용을 비교하고 실패한 case를 회귀 묶음에 넣는다.",
      mentions: ["회귀 묶음", "prompt"],
    },
  ],
};
