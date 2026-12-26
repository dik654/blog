// 절 머리 그림: black-box, why-replicated, names, vllm-source, field-report, agents, review-questions.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

export const MLA_IO_HEAD: ShortExplainerSpec = {
  id: "mla-io",
  tag: "입출력",
  question: "무엇이 용량을 정할까?",
  scenes: [
    {
      label: "모델",
      title: "config의 세 값이 들어온다",
      subtitle: "K2.5",
      diagram: {
        nodes: [N("n0", "층 61", "config", C[0], R[0]), N("n1", "폭 576", "512+64", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**층 61**과 **폭 576**이 기록을 정한다",
      narration: "config에서 층 61과 폭 576을 읽는다.",
      mentions: ["층 61", "폭 576"],
    },
    {
      label: "장비",
      title: "GPU 수·나눔·byte를 고른다",
      subtitle: "설정 셋",
      diagram: {
        nodes: [N("n0", "폭 576", "512+64", C[1], R[0]), N("n1", "GPU 8장", "TP", C[1], R[1]), N("n2", "D·byte", "설정", C[0], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "장비 쪽 손잡이는 **GPU 8장**과 **D·byte**다",
      narration: "GPU 8장, 그리고 token을 나눌 D와 byte 폭을 정한다. 폭 576은 모델 값이다.",
      mentions: ["GPU 8장", "D·byte", "폭 576"],
    },
    {
      label: "출력",
      title: "담는 token과 대화 수가 나온다",
      subtitle: "서비스 규모",
      diagram: {
        nodes: [N("n0", "D·byte", "설정", C[0], R[1]), N("n1", "동시 대화", "서비스 규모", C[1], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**동시 대화**가 서비스 규모를 먼저 정한다",
      narration: "D·byte가 정하는 담는 token을 대화 길이로 나눈 것이 동시 대화다.",
      mentions: ["동시 대화", "D·byte"],
    },
  ],
};

export const MLA_MQA_HEAD: ShortExplainerSpec = {
  id: "mla-mqa",
  tag: "weight absorption",
  question: "왜 모두 같은 걸 읽을까?",
  scenes: [
    {
      label: "GQA",
      title: "head를 나누면 KV도 나뉜다",
      subtitle: "TP8",
      diagram: {
        nodes: [N("n0", "query head", "8장에 나눔", C[0], R[0]), N("n1", "KV head", "같이 나눔", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "GQA는 **KV head**가 나뉜다",
      narration: "query head를 나누면 KV head도 함께 나뉜다.",
      mentions: ["KV head", "query head"],
    },
    {
      label: "MLA",
      title: "key·value를 latent 하나로 압축",
      subtitle: "head 공유",
      diagram: {
        nodes: [N("n0", "KV head", "같이 나눔", C[1], R[0], "muted"), N("n1", "latent 576", "head 공유", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "MLA의 **latent 576**은 head가 나눠 갖지 않는다",
      narration: "MLA는 KV head 대신 latent 576 하나를 모든 head가 쓴다.",
      mentions: ["latent 576", "KV head"],
    },
    {
      label: "복제",
      title: "query만 나뉘고 latent는 복제된다",
      subtitle: "TP8",
      diagram: {
        nodes: [N("n0", "latent 576", "head 공유", C[1], R[1]), N("n1", "8장 복제", "TP8", C[0], R[0], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "query를 8장에 나눠도 **8장 복제**다",
      narration: "latent 576을 8장이 모두 들어 8장 복제가 된다.",
      mentions: ["8장 복제", "latent 576"],
    },
  ],
};

export const MLA_NAMES_HEAD: ShortExplainerSpec = {
  id: "mla-names",
  tag: "이름",
  question: "무엇을 줄이는 설정일까?",
  scenes: [
    {
      label: "현상",
      title: "TP가 2부터 KV를 복제한다",
      subtitle: "MLA 층",
      diagram: {
        nodes: [N("n0", "TP 8장", "head 분산", C[0], R[0]), N("n1", "KV 복제", "70,272 B", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**KV 복제**는 MLA에서 TP2부터 생긴다",
      narration: "TP 8장에서 token당 70,272byte가 KV 복제된다.",
      mentions: ["TP 8장", "KV 복제"],
    },
    {
      label: "나눔",
      title: "DCP는 token 축으로 나눈다",
      subtitle: "decode",
      diagram: {
        nodes: [N("n0", "KV 복제", "70,272 B", C[1], R[0]), N("n1", "DCP 8", "8,784 B", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**DCP 8**이면 장당 평균 8,784byte",
      narration: "KV 복제를 DCP 8이 token 축 분할로 바꾼다.",
      mentions: ["DCP 8", "KV 복제"],
    },
    {
      label: "byte",
      title: "FP8은 숫자당 1 byte",
      subtitle: "dtype",
      diagram: {
        nodes: [N("n0", "DCP 8", "8,784 B", C[1], R[1]), N("n1", "FP8 KV", "35,136 B", C[0], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**FP8 KV**는 token당 35,136byte로 줄인다",
      narration: "DCP 8과 별개로 FP8 KV는 token당 35,136byte다.",
      mentions: ["FP8 KV", "DCP 8"],
    },
  ],
};

export const MLA_VLLM_HEAD: ShortExplainerSpec = {
  id: "mla-vllm",
  tag: "vLLM 원문",
  question: "엔진은 몇 개로 셀까?",
  scenes: [
    {
      label: "head 수",
      title: "MLA면 바로 1",
      subtitle: "get_num_kv_heads",
      diagram: {
        nodes: [N("n0", "kv head 함수", "config/model", C[0], R[0]), N("n1", "1개", "MLA", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**1개**로 세어 rank마다 하나를 든다",
      narration: "kv head 함수는 MLA면 1개를 돌려준다.",
      mentions: ["kv head 함수", "1개"],
    },
    {
      label: "상한",
      title: "DCP가 TP까지 열린다",
      subtitle: "MLA 예외",
      diagram: {
        nodes: [N("n0", "1개", "MLA", C[1], R[0]), N("n1", "DCP 상한", "TP 크기", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "MLA는 **DCP 상한** 검사를 건너뛴다",
      narration: "KV head가 1개라 DCP 상한이 TP 크기까지 올라간다.",
      mentions: ["DCP 상한", "1개"],
    },
    {
      label: "결합",
      title: "lse를 모아 출력을 더한다",
      subtitle: "ops/dcp.py",
      diagram: {
        nodes: [N("n0", "DCP 상한", "TP 크기", C[1], R[1]), N("n1", "LSE 병합", "reduce-scatter", C[0], R[0])],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**LSE 병합**이 부분 출력을 하나로 만든다",
      narration: "DCP 상한 안에서 나눈 결과를 LSE 병합으로 합친다.",
      mentions: ["LSE 병합", "DCP 상한"],
    },
  ],
};

export const MLA_FIELD_HEAD: ShortExplainerSpec = {
  id: "mla-field",
  tag: "측정표",
  question: "네 칸은 식과 맞을까?",
  scenes: [
    {
      label: "기준",
      title: "BF16 DCP1은 약 19만 token",
      subtitle: "rtx6kpro",
      diagram: {
        nodes: [N("n0", "BF16 DCP1", "19만", C[0], R[0]), N("n1", "BF16 DCP8", "150만", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**BF16 DCP8**은 약 7.9배다",
      narration: "BF16 DCP1 19만에서 BF16 DCP8 150만으로 는다.",
      mentions: ["BF16 DCP8", "BF16 DCP1"],
    },
    {
      label: "FP8",
      title: "1 byte로 저장한 두 칸",
      subtitle: "dtype",
      diagram: {
        nodes: [N("n0", "BF16 DCP1", "19만", C[0], R[0]), N("n1", "FP8 DCP1", "45만", C[0], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**FP8 DCP1**은 2.37배로 2보다 크다",
      narration: "BF16 DCP1 19만 대비 FP8 DCP1은 45만 token이다.",
      mentions: ["FP8 DCP1", "BF16 DCP1"],
    },
    {
      label: "둘 다",
      title: "FP8 DCP8은 362만 token",
      subtitle: "최대",
      diagram: {
        nodes: [N("n0", "FP8 DCP1", "45만", C[0], R[1]), N("n1", "FP8 DCP8", "362만", C[1], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**FP8 DCP8**은 362만 token이다",
      narration: "FP8 DCP1에서 FP8 DCP8로 8.05배다.",
      mentions: ["FP8 DCP8", "FP8 DCP1"],
    },
  ],
};

export const MLA_AGENT_HEAD: ShortExplainerSpec = {
  id: "mla-agents",
  tag: "에이전트",
  question: "몇 개가 상주할까?",
  scenes: [
    {
      label: "GPU",
      title: "205K 세션은 17개",
      subtitle: "FP8 DCP8",
      diagram: {
        nodes: [N("n0", "205K", "호출당", C[0], R[0]), N("n1", "17개", "GPU 상주", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "FP8 DCP8 노드는 **17개**를 담는다",
      narration: "205K 세션 가정에서 GPU에는 17개가 상주한다.",
      mentions: ["17개", "205K"],
    },
    {
      label: "넘침",
      title: "자리가 모자라면 다시 만든다",
      subtitle: "캐시 붕괴",
      diagram: {
        nodes: [N("n0", "17개", "GPU 상주", C[1], R[0]), N("n1", "재계산", "적중률↓", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "넘친 대화는 **재계산** 비용을 낸다",
      narration: "17개를 넘으면 기록을 지우고 재계산한다.",
      mentions: ["재계산", "17개"],
    },
    {
      label: "호스트",
      title: "DRAM에 내려 두는 계층",
      subtitle: "LMCache",
      diagram: {
        nodes: [N("n0", "재계산", "적중률↓", C[1], R[1]), N("n1", "1.5TB DRAM", "약 213개", C[0], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**1.5TB DRAM**은 약 213개 대화를 담는다",
      narration: "재계산 대신 1.5TB DRAM에 내려 두면 약 213개다.",
      mentions: ["1.5TB DRAM", "재계산"],
    },
  ],
};

export const MLA_REVIEW_HEAD: ShortExplainerSpec = {
  id: "mla-review",
  tag: "예측 문제",
  question: "무엇이 달라질까?",
  scenes: [
    {
      label: "GPU 늘림",
      title: "TP16에 DCP를 끄면",
      subtitle: "장당 token",
      diagram: {
        nodes: [N("n0", "TP16", "DCP 끔", C[0], R[0]), N("n1", "장당 기록", "그대로", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "MLA의 **장당 기록**은 TP로 줄지 않는다",
      narration: "TP16을 걸어도 장당 기록은 그대로다.",
      mentions: ["장당 기록", "TP16"],
    },
    {
      label: "GQA",
      title: "DCP 4를 요청하면",
      subtitle: "상한 2",
      diagram: {
        nodes: [N("n0", "장당 기록", "그대로", C[1], R[0]), N("n1", "DCP 상한", "TP÷head", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "GQA의 **DCP 상한**은 TP÷head다",
      narration: "장당 기록과 달리 GQA는 DCP 상한이 따로 있다.",
      mentions: ["DCP 상한", "장당 기록"],
    },
    {
      label: "LSE",
      title: "평균만 내면 4.538",
      subtitle: "분모",
      diagram: {
        nodes: [N("n0", "DCP 상한", "TP÷head", C[1], R[1]), N("n1", "단순 평균", "4.538", C[0], R[0], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**단순 평균**은 분모 비율을 버린다",
      narration: "DCP로 나눈 뒤 단순 평균하면 틀린다. DCP 상한과는 별개다.",
      mentions: ["단순 평균", "DCP 상한"],
    },
  ],
};
