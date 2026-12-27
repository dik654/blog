/** 본문 대응: #instruction-following — 절 머리 그림. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const ASK = N("req", "요청", "“요약해 줘”", C[0], R[0]);
const PRE = N("pre", "pretraining", "다음 token 잇기", C[1], R[0]);
const CONT = N("cont", "이어쓰기", "지시로 안 읽음", C[1], R[1], "warn");

export const PE_FOLLOW_SHORT: ShortExplainerSpec = {
  id: "pe-follow",
  tag: "지시 따르기",
  question: "왜 지시를 알아듣나?",
  scenes: [
    {
      label: "이어쓰기",
      title: "pretraining만으로는 지시를 놓칠 수 있다",
      subtitle: "글을 잇는 데는 능하다",
      diagram: {
        nodes: [ASK, { ...PRE, tone: "accent" }, CONT],
        edges: [{ from: "req", to: "pre" }, { from: "pre", to: "cont" }],
        pulses: [{ from: "pre", to: "cont", kind: "request" }],
        highlight: ["pre", "cont"],
      },
      takeaway: "**pretraining**만 마치면 **이어쓰기**를 할 수 있다",
      narration: "pretraining만 마친 model은 다음 token을 잇는 데 능하지만 “요약해 줘”라는 요청을 지시로 알아듣지 못하고 이어쓰기를 할 수 있다.",
      mentions: ["pretraining", "요청", "이어쓰기"],
    },
    {
      label: "SFT",
      title: "지시와 응답의 짝을 보여 준다",
      subtitle: "supervised fine-tuning",
      diagram: {
        nodes: [ASK, PRE, CONT, N("sft", "SFT", "지시·응답 쌍", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "pre" }, { from: "pre", to: "cont" }, { from: "req", to: "sft" }],
        pulses: [{ from: "req", to: "sft", kind: "request" }],
        highlight: ["sft"],
      },
      takeaway: "**SFT**가 지시·응답 쌍으로 따르는 법을 보인다",
      narration: "SFT는 pretraining을 마친 model에 instruction과 response의 쌍을 보여 준다.",
      mentions: ["SFT", "pretraining"],
    },
    {
      label: "RLHF",
      title: "사람의 선호로 한 번 더 다듬는다",
      subtitle: "그래서 model마다 결과가 갈린다",
      diagram: {
        nodes: [ASK, PRE, CONT, N("sft", "SFT", "지시·응답 쌍", C[0], R[1]), N("rlhf", "RLHF", "사람의 선호", C[0], R[2], "accent")],
        edges: [{ from: "req", to: "pre" }, { from: "pre", to: "cont" }, { from: "req", to: "sft" }, { from: "sft", to: "rlhf" }],
        pulses: [{ from: "sft", to: "rlhf", kind: "request" }],
        highlight: ["rlhf"],
      },
      takeaway: "**RLHF**까지 거친 model은 같은 요청을 다르게 받는다",
      narration: "RLHF가 SFT 위에서 사람의 선호로 다듬는다. 같은 prompt라도 이 학습을 거쳤는지에 따라 결과가 크게 달라진다.",
      mentions: ["RLHF", "SFT"],
    },
  ],
};
