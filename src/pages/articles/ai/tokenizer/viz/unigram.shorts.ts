import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #sentencepiece. 값은 글의 ▁안녕 예(▁안 −4.61, 녕 −3.91, ▁안녕 −6.21, 합 −8.52).
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const SP = (role: string): ShortNode => N("sp", "SentencePiece", role, C[0], R[0], "accent");
const BPE: ShortNode = N("bpe", "BPE", "병합표 모델", C[0], R[1]);
const UNI = (tone: ShortNode["tone"] = "accent"): ShortNode => N("uni", "Unigram", "확률 모델", C[1], R[1], tone);
const EM: ShortNode = N("em", "EM 학습", "확률 다시 추정", C[1], R[0]);
const TRIM: ShortNode = N("trim", "조각 줄이기", "덜 쓰는 조각 삭제", C[0], R[1], "store");
const TWO: ShortNode = N("two", "두 조각", "▁안+녕 −8.52", C[1], R[0]);
const ONE: ShortNode = N("one", "한 조각", "▁안녕 −6.21", C[1], R[1], "accent");
const VIT: ShortNode = N("vit", "Viterbi", "큰 쪽을 고름", C[0], R[1], "store");
const SAMPLE: ShortNode = N("sample", "경로 뽑기", "학습에서만", C[1], R[2], "warn");

export const UNIGRAM_SHORT: ShortExplainerSpec = {
  id: "tokenizer-unigram",
  tag: "Unigram 한 판",
  question: "SentencePiece 안에서 Unigram은 어떻게 한 분할을 고를까?",
  scenes: [
    {
      label: "도구와 모델",
      title: "SentencePiece는 도구이고 그 안에 모델이 둘 있다",
      subtitle: "이름만으로는 어느 모델인지 알 수 없다",
      diagram: { nodes: [SP("원문 문장에서 학습"), BPE, UNI("base")], edges: [{ from: "sp", to: "bpe" }, { from: "sp", to: "uni" }], highlight: ["bpe", "uni"] },
      takeaway: "**SentencePiece**는 **BPE**와 **Unigram**을 고르는 도구다",
      narration: "SentencePiece는 공백으로 단어를 나누지 않은 원문 문장에서 학습하는 도구이고, 안에서 BPE와 Unigram을 고를 수 있다. 그래서 SentencePiece를 썼다는 말만으로는 모델을 알 수 없다.",
      mentions: ["SentencePiece", "BPE", "Unigram"],
    },
    {
      label: "EM 학습",
      title: "넓은 시작 목록에서 확률을 다시 추정하며 줄인다",
      subtitle: "E단계와 M단계를 번갈아 돈다",
      diagram: { nodes: [SP("원문 문장에서 학습"), UNI(), EM, TRIM], edges: [{ from: "sp", to: "uni" }, { from: "uni", to: "em" }, { from: "em", to: "trim" }], pulses: [{ from: "uni", to: "em", kind: "request" }], highlight: ["em", "trim"] },
      takeaway: "**EM 학습**과 **조각 줄이기**로 목표 크기까지 줄인다",
      narration: "Unigram은 넓은 시작 목록에서 출발해 EM 학습으로 조각별 기대 횟수와 확률을 다시 추정한다. 몇 번 돈 뒤 로그 우도를 가장 덜 해치는 조각부터 조각 줄이기로 지운다.",
      mentions: ["Unigram", "EM 학습", "조각 줄이기"],
    },
    {
      label: "두 경로",
      title: "문자열을 덮는 경로마다 점수를 매긴다",
      subtitle: "▁안녕을 나누는 두 방법",
      diagram: { nodes: [SP("▁안녕"), TWO, ONE], edges: [{ from: "sp", to: "two" }, { from: "sp", to: "one" }], pulses: [{ from: "sp", to: "two", kind: "payload" }], highlight: ["two", "one"] },
      takeaway: "**두 조각**은 −8.52, **한 조각**은 −6.21이다",
      narration: "문자열 ▁안녕은 ▁안과 녕 두 조각으로도, ▁안녕 한 조각으로도 덮을 수 있다. 조각마다 로그 확률을 더하면 두 조각은 −4.61과 −3.91을 합해 −8.52이고 한 조각은 −6.21이다.",
      mentions: ["두 조각", "한 조각", "−8.52", "−6.21"],
      footnote: "점수는 원리를 보이려고 정한 값이다(가정). 실제 확률은 학습 corpus에서 추정한다.",
    },
    {
      label: "Viterbi",
      title: "0에 가까운 경로를 한 번에 고른다",
      subtitle: "위치마다 최고 점수만 남기는 DP",
      diagram: { nodes: [SP("▁안녕"), TWO, ONE, VIT], edges: [{ from: "sp", to: "two" }, { from: "sp", to: "one" }, { from: "one", to: "vit" }], pulses: [{ from: "one", to: "vit", kind: "request" }], highlight: ["vit"] },
      takeaway: "**Viterbi**는 −6.21의 **한 조각**을 고른다",
      narration: "Viterbi는 위치마다 최고 점수만 남기며 전체 경로를 한 번에 찾는다. −6.21이 −8.52보다 0에 가까우므로 한 조각 경로가 이긴다.",
      mentions: ["Viterbi", "한 조각", "−6.21"],
    },
    {
      label: "경로 뽑기",
      title: "학습에서는 일부러 다른 경로를 뽑기도 한다",
      subtitle: "서비스 인코딩은 항상 한 경로이다",
      diagram: { nodes: [SP("▁안녕"), TWO, ONE, VIT, SAMPLE], edges: [{ from: "one", to: "sample", dashed: true }], highlight: ["sample"] },
      takeaway: "**경로 뽑기**는 학습용이고 서비스는 **Viterbi**로 고정한다",
      narration: "학습할 때는 확률에 따라 두 조각 같은 다른 경로를 뽑는 경로 뽑기를 쓸 수 있다. 서비스의 인코딩은 Viterbi로 한 경로를 고정하는 계약이므로 둘을 분리해 관리한다.",
      mentions: ["경로 뽑기", "Viterbi", "두 조각"],
    },
  ],
};
