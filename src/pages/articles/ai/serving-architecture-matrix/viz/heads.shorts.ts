// 절 머리 그림이 없던 절: overview, names-and-rules.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

export const SAM_OVERVIEW_HEAD: ShortExplainerSpec = {
  id: "sam-overview",
  tag: "질문",
  question: "왜 순서가 뒤집힐까?",
  scenes: [
    {
      label: "서버",
      title: "8장에 128K 에이전트를 둔다",
      subtitle: "96GB × 8",
      diagram: {
        nodes: [N("n0", "GPU 8장", "PCIe", C[0], R[0]), N("n1", "128K 문맥", "에이전트", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "같은 **GPU 8장**에 몇 개를 둘지 센다",
      narration: "GPU 8장 서버에 128K 문맥 에이전트를 몇 개 두는지 센다.",
      mentions: ["GPU 8장", "128K 문맥"],
    },
    {
      label: "결과",
      title: "모델에 따라 1개에서 136개까지 들어간다",
      subtitle: "이 글의 계산",
      diagram: {
        nodes: [N("n0", "128K 문맥", "에이전트", C[1], R[0]), N("n1", "1~136개", "모델별", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "모델에 따라 한 서버에 에이전트 **1~136개**가 들어간다",
      narration: "같은 서버에 128K 문맥을 계속 유지하는 에이전트가 모델에 따라 1~136개 들어간다.",
      mentions: ["1~136개", "128K 문맥"],
    },
    {
      label: "원인",
      title: "GPU마다 따로 담으면 한 장에 몇 개가 들어갈까?",
      subtitle: "두 원인",
      diagram: {
        nodes: [N("n0", "1~136개", "모델별", C[1], R[1]), N("n1", "나눔 방식", "17개 × 8장", C[0], R[0], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**나눔 방식**에 따라 한 장에 남은 공간을 따로 계산한다",
      narration: "1~136개의 차이는 남은 메모리와 나눔 방식에서 온다. 모델을 장마다 한 벌씩 두는 예에서는 17개씩 8장에 총 136개가 들어간다.",
      mentions: ["나눔 방식", "1~136개"],
    },
  ],
};

export const SAM_NAMES_HEAD: ShortExplainerSpec = {
  id: "sam-names",
  tag: "이름",
  question: "무엇을 어떻게 나눌까?",
  scenes: [
    {
      label: "기록",
      title: "KV head가 적으면 작아진다",
      subtitle: "attention",
      diagram: {
        nodes: [N("n0", "GQA", "KV head 적게", C[0], R[0]), N("n1", "MLA", "latent 1개", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**MLA**는 head로 쪼갤 수 없다",
      narration: "GQA는 KV head를 줄이고 MLA는 latent 1개만 남긴다.",
      mentions: ["MLA", "GQA"],
    },
    {
      label: "배치",
      title: "기록을 나누는 두 방식",
      subtitle: "decode",
      diagram: {
        nodes: [N("n0", "MLA", "latent 1개", C[1], R[0]), N("n1", "DCP", "token 축", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "MLA 기록은 **DCP**로 token 축을 나눈다",
      narration: "MLA 기록은 DCP가 token 축으로 나눈다.",
      mentions: ["DCP", "MLA"],
    },
    {
      label: "expert",
      title: "expert를 장에 나누면 왕복",
      subtitle: "EP",
      diagram: {
        nodes: [N("n0", "DCP", "token 축", C[1], R[1]), N("n1", "EP", "왕복", C[0], R[0], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**EP**는 token 왕복이라 통신량이 크다",
      narration: "EP는 expert로 token이 왕복한다. DCP와 다른 축이다.",
      mentions: ["EP", "DCP"],
    },
  ],
};
