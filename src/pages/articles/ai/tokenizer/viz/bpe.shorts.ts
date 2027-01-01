import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #bpe(merge rank 만들기) → #byte-level-tokenization(초기 알파벳 byte 256개).
 * 값은 글의 l·o·w·e·r 예(rank 0 e r → er, rank 1 l o → lo, rank 2 lo w → low)와 ‘안’ = EC 95 88.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const SEQ = (role: string): ShortNode => N("seq", "lower", role, C[0], R[0], "accent");
const CORPUS: ShortNode = N("corpus", "말뭉치", "단어 6개", C[1], R[0], "muted");
const COUNT = (role: string): ShortNode => N("count", "쌍 세기", role, C[1], R[1]);
const R0: ShortNode = N("r0", "rank 0", "e r → er (4회)", C[0], R[1], "store");
const R1: ShortNode = N("r1", "rank 1", "l o → lo (3회)", C[0], R[2], "store");
const R2: ShortNode = N("r2", "rank 2", "lo w → low (2회)", C[1], R[2], "store");
const BASE: ShortNode = N("base", "시작 알파벳", "바이트 256개", C[1], R[0], "base");

export const BPE_SHORT: ShortExplainerSpec = {
  id: "tokenizer-bpe",
  tag: "BPE 한 판",
  question: "자주 붙는 쌍은 어떻게 순서 있는 병합표가 될까?",
  scenes: [
    {
      label: "쌍 세기",
      title: "단어 안에서 이웃한 글자 쌍을 센다",
      subtitle: "lower, low, lo 각 1회, er 3회로 가정한다",
      diagram: { nodes: [SEQ("l o w e r"), CORPUS, COUNT("e r 4회")], edges: [{ from: "seq", to: "corpus", dir: "none", dashed: true }, { from: "corpus", to: "count" }], pulses: [{ from: "corpus", to: "count", kind: "request" }], highlight: ["seq", "count"] },
      takeaway: "말뭉치 전체에서 **e r**이 네 번으로 가장 많다",
      narration: "이 말뭉치에는 lower, low, lo가 한 번씩, er가 세 번 나온다. 그림에서는 lower가 어떻게 바뀌는지 따라간다. 쌍 세기는 단어 6개 모두에서 한다. e r은 lower에서 한 번, er에서 세 번 나온다. l o는 세 번, o w는 두 번, w e는 한 번 나온다.",
      mentions: ["lower", "말뭉치", "쌍 세기", "e r"],
    },
    {
      label: "rank 0",
      title: "네 곳에서 e와 r을 합친 뒤 다시 센다",
      subtitle: "병합 순번은 0부터 매긴다",
      diagram: { nodes: [SEQ("l o w er"), CORPUS, COUNT("l o 3회"), R0], edges: [{ from: "corpus", to: "count" }, { from: "r0", to: "seq" }], pulses: [{ from: "r0", to: "seq", kind: "payload" }], highlight: ["r0", "count"] },
      takeaway: "**rank 0**으로 e와 r을 합치면 다음은 **l o**다",
      narration: "첫 규칙을 병합표의 rank 0에 적는다. lower는 l o w er로 바뀐다. 쌍 세기를 다시 하면 lower, low, lo에 한 번씩 남은 l o가 세 번으로 가장 많다.",
      mentions: ["rank 0", "lower", "쌍 세기", "l o"],
    },
    {
      label: "rank 1",
      title: "세 곳에서 l과 o를 합친 뒤 다시 센다",
      subtitle: "lo가 한 기호가 되면 그 옆의 w와 짝을 이룬다",
      diagram: { nodes: [SEQ("lo w er"), CORPUS, COUNT("lo w 2회"), R0, R1], edges: [{ from: "corpus", to: "count" }, { from: "r0", to: "r1" }], pulses: [{ from: "r0", to: "r1", kind: "payload" }], highlight: ["r1", "count"] },
      takeaway: "**rank 1**로 l과 o를 합치면 다음은 **lo w**다",
      narration: "두 번째 규칙을 rank 1에 적는다. lower는 lo w er로, low는 lo w로 바뀐다. 다시 세면 lo w는 두 번, w er는 한 번 나온다.",
      mentions: ["rank 1", "lower", "lo w"],
    },
    {
      label: "rank 2",
      title: "두 곳에서 lo와 w를 합친다",
      subtitle: "이 예에서는 세 번째 규칙까지 배운다",
      diagram: { nodes: [SEQ("low er"), CORPUS, COUNT("low er 1회"), R0, R1, R2], edges: [{ from: "corpus", to: "count" }, { from: "r0", to: "r1" }, { from: "r1", to: "r2" }], pulses: [{ from: "r1", to: "r2", kind: "payload" }], highlight: ["r2", "seq"] },
      takeaway: "**rank 2**까지 적용하면 lower는 **low er**로 나뉜다",
      narration: "세 번째 규칙을 rank 2에 적는다. 말뭉치에 남은 유일한 쌍은 lower에서 한 번 나오는 low er다. 여기서 학습을 멈춘다. 새 입력을 인코딩할 때는 쌍 세기를 생략하고 적용할 수 있는 규칙 중 순번이 작은 것부터 쓴다.",
      mentions: ["rank 2", "lower", "쌍 세기", "low er"],
      footnote: "실제 결과는 시작 기호, 사전 분리 규칙, 병합표 전체에 따라 달라진다.",
    },
    {
      label: "바이트 시작",
      title: "‘안’의 세 바이트를 두 번 합쳐 한 토큰으로 만든다",
      subtitle: "EC와 95를 먼저 합치는 병합표를 가정한다",
      diagram: {
        nodes: [
          N("seq", "글자 열", "‘안’ 한 글자", C[0], R[0], "accent"),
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
