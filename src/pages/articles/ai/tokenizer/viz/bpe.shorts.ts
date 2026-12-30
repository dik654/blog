import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #bpe(merge rank 만들기) → #byte-level-tokenization(초기 알파벳 byte 256개).
 * 값은 글의 l·o·w·e·r 예(rank 0 e r → er, rank 1 l o → lo, rank 2 lo w → low)와 ‘안’ = EC 95 88.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const SEQ = (role: string): ShortNode => N("seq", "글자 열", role, C[0], R[0], "accent");
const CORPUS: ShortNode = N("corpus", "말뭉치", "단어와 빈도", C[1], R[0], "muted");
const COUNT: ShortNode = N("count", "쌍 세기", "이웃 쌍 빈도", C[1], R[1]);
const R0: ShortNode = N("r0", "rank 0", "e r → er", C[0], R[1], "store");
const R1: ShortNode = N("r1", "rank 1", "l o → lo", C[0], R[2], "store");
const R2: ShortNode = N("r2", "rank 2", "lo w → low", C[1], R[2], "store");
const BASE: ShortNode = N("base", "시작 알파벳", "바이트 256개", C[1], R[0], "base");

export const BPE_SHORT: ShortExplainerSpec = {
  id: "tokenizer-bpe",
  tag: "BPE 한 판",
  question: "자주 붙는 쌍은 어떻게 순서 있는 병합표가 될까?",
  scenes: [
    {
      label: "쌍 세기",
      title: "이웃한 쌍의 빈도를 센다",
      subtitle: "학습은 글자 열에서 출발한다",
      diagram: { nodes: [SEQ("l o w e r"), CORPUS, COUNT], edges: [{ from: "seq", to: "corpus", dir: "none", dashed: true }, { from: "corpus", to: "count" }], pulses: [{ from: "corpus", to: "count", kind: "request" }], highlight: ["seq", "count"] },
      takeaway: "**쌍 세기**로 가장 자주 붙는 이웃을 찾는다",
      narration: "BPE 학습은 글자 열 l o w e r에서 시작해 이웃한 쌍이 말뭉치에서 몇 번 나오는지 쌍 세기로 센다. 가장 많은 쌍이 다음에 합칠 후보이다.",
      mentions: ["글자 열", "말뭉치", "쌍 세기"],
    },
    {
      label: "rank 0",
      title: "1등 쌍이 새 기호가 되고 순번 0을 받는다",
      subtitle: "합친 뒤에는 다시 센다",
      diagram: { nodes: [SEQ("l o w er"), CORPUS, COUNT, R0], edges: [{ from: "corpus", to: "count" }, { from: "count", to: "r0" }], pulses: [{ from: "count", to: "r0", kind: "payload" }], highlight: ["r0"] },
      takeaway: "첫 병합 **rank 0**은 e r을 er로 만든다",
      narration: "가장 많은 쌍 e r이 새 기호 er가 되어 rank 0에 적힌다. 글자 열이 l o w er로 바뀌었으므로 이웃 관계가 달라지고, 쌍 세기를 다시 한다.",
      mentions: ["rank 0", "글자 열", "쌍 세기"],
    },
    {
      label: "rank 1",
      title: "다시 센 뒤 두 번째 쌍이 합쳐진다",
      subtitle: "순서가 곧 우선순위이다",
      diagram: { nodes: [SEQ("lo w er"), CORPUS, COUNT, R0, R1], edges: [{ from: "count", to: "r0" }, { from: "r0", to: "r1" }], pulses: [{ from: "r0", to: "r1", kind: "payload" }], highlight: ["r1"] },
      takeaway: "**rank 1**은 l o를 lo로 만든다",
      narration: "새로 센 결과로 l o가 lo가 되어 rank 1에 적힌다. 글자 열은 lo w er가 된다.",
      mentions: ["rank 1", "글자 열"],
    },
    {
      label: "rank 2",
      title: "세 번째 병합까지 쌓으면 병합표가 된다",
      subtitle: "인코딩은 이 순서만 쓴다",
      diagram: { nodes: [SEQ("low er"), CORPUS, COUNT, R0, R1, R2], edges: [{ from: "r0", to: "r1" }, { from: "r1", to: "r2" }], pulses: [{ from: "r1", to: "r2", kind: "payload" }], highlight: ["r2"] },
      takeaway: "인코딩은 빈도를 안 세고 **rank 순서**만 따른다",
      narration: "rank 2에서 lo w가 low가 되어 글자 열은 low er가 된다. 인코딩 때는 쌍 세기를 하지 않고 rank 0, 1, 2의 순서대로 입력을 합친다.",
      mentions: ["rank 2", "글자 열", "쌍 세기"],
      footnote: "작은 예다. 실제 결과는 초기 알파벳, pre-tokenizer, 병합표 전체에 달려 있다.",
    },
    {
      label: "바이트 시작",
      title: "‘안’의 세 바이트를 두 번 합쳐 한 토큰으로 만든다",
      subtitle: "EC와 95를 먼저 합치는 병합표를 가정한다",
      diagram: {
        nodes: [
          SEQ("‘안’ 한 글자"),
          BASE,
          N("bytes", "UTF-8", "EC 95 88", C[1], R[1]),
          N("r0", "두 토큰", "EC95 · 88", C[0], R[1], "store"),
          N("r1", "한 토큰", "EC9588", C[0], R[2], "accent"),
        ],
        edges: [{ from: "seq", to: "bytes" }, { from: "base", to: "bytes", dashed: true }, { from: "bytes", to: "r0" }, { from: "r0", to: "r1" }],
        pulses: [{ from: "r0", to: "r1", kind: "payload" }],
        highlight: ["r0", "r1"],
      },
      takeaway: "첫 병합 뒤에는 **두 토큰**, 둘째 병합 뒤에는 **한 토큰**이 남는다",
      narration: "시작 알파벳에 바이트 256개가 모두 있으면 어떤 입력도 표현할 수 있어 UNK 비율이 0이다. ‘안’을 UTF-8로 쓰면 EC 95 88이다. 이 예에서는 첫 병합으로 EC와 95를 합치고, 둘째 병합으로 EC95와 88을 합친다. 드문 글자는 병합 기회가 적어 여러 토큰으로 남을 수 있다.",
      mentions: ["시작 알파벳", "UTF-8", "EC 95 88", "두 토큰", "한 토큰"],
    },
  ],
};
