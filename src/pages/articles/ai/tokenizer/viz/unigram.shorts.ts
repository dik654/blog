import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #sentencepiece. 값은 글의 ▁안녕 예(▁안 −4.61, 녕 −3.91, ▁안녕 −6.21, 합 −8.52).
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const SP = (role: string): ShortNode => N("sp", "SentencePiece", role, C[0], R[0], "accent");
const BPE: ShortNode = N("bpe", "BPE", "병합표 모델", C[0], R[1]);
const UNI = (tone: ShortNode["tone"] = "accent"): ShortNode => N("uni", "Unigram", "확률 모델", C[1], R[0], tone);
const EM: ShortNode = N("em", "EM 학습", "확률 다시 추정", C[1], R[1]);
const TRIM: ShortNode = N("trim", "조각 줄이기", "손실이 작은 순", C[0], R[1], "store");
const TWO: ShortNode = N("two", "두 조각", "▁안+녕 −8.52", C[1], R[0]);
const ONE: ShortNode = N("one", "한 조각", "▁안녕 −6.21", C[0], R[1], "accent");
const VIT: ShortNode = N("vit", "Viterbi", "큰 쪽을 고름", C[1], R[1], "store");
const SAMPLE: ShortNode = N("sample", "경로 뽑기", "학습 예시", C[0], R[0], "base");

export const UNIGRAM_SHORT: ShortExplainerSpec = {
  id: "tokenizer-unigram",
  tag: "Unigram 한 판",
  question: "SentencePiece 안에서 Unigram은 어떻게 한 분할을 고를까?",
  scenes: [
    {
      label: "도구와 모델",
      title: "여기서는 BPE와 Unigram 중 하나를 고른다",
      subtitle: "이름만으로는 어느 모델인지 알 수 없다",
      diagram: { nodes: [SP("원문 문장에서 학습"), BPE, UNI("base")], edges: [{ from: "sp", to: "bpe" }, { from: "sp", to: "uni" }], highlight: ["bpe", "uni"] },
      takeaway: "**SentencePiece**로 **BPE**도 **Unigram**도 학습할 수 있다",
      narration: "SentencePiece를 쓰면 문장을 공백 단위로 미리 나눌 필요가 없다. 같은 원문으로 BPE와 Unigram을 각각 학습할 수 있다. 여기서는 Unigram을 따라가 보자.",
      mentions: ["SentencePiece", "BPE", "Unigram"],
    },
    {
      label: "EM 학습",
      title: "빼도 손실이 작은 조각부터 덜어 낸다",
      subtitle: "한 글자 조각은 어휘표에 남긴다",
      diagram: { nodes: [SP("원문 문장에서 학습"), UNI(), EM, TRIM], edges: [{ from: "sp", to: "uni" }, { from: "uni", to: "em" }, { from: "em", to: "trim" }], pulses: [{ from: "uni", to: "em", kind: "request" }], highlight: ["em", "trim"] },
      takeaway: "어휘표가 목표 크기에 이를 때까지 **EM 학습**과 **조각 줄이기**를 반복한다",
      narration: "Unigram은 EM 학습에서 조각마다 몇 번 쓰일지 계산하고 그 값으로 확률을 다시 추정한다. 한 글자 조각은 남겨 둔다. 나머지는 하나씩 뺐다고 가정하고 말뭉치 전체의 점수인 로그 우도가 얼마나 낮아지는지 따진다. 이 손실이 작은 순서로 조각을 덜어 낸다.",
      mentions: ["Unigram", "EM 학습", "조각 줄이기"],
    },
    {
      label: "두 경로",
      title: "문자열을 덮는 경로마다 점수를 매긴다",
      subtitle: "▁안녕을 나누는 두 방법",
      diagram: { nodes: [SP("▁안녕"), TWO, ONE], edges: [{ from: "sp", to: "two" }, { from: "sp", to: "one" }], pulses: [{ from: "sp", to: "two", kind: "payload" }], highlight: ["two", "one"] },
      takeaway: "**두 조각**은 −8.52, **한 조각**은 −6.21이다",
      narration: "어휘표가 정해졌다. 이제 새 문자열 ▁안녕을 ▁안과 녕 두 조각으로 나눌 때와 ▁안녕 한 조각으로 읽을 때를 비교한다. 조각마다 로그 확률을 더하면 두 조각은 −4.61과 −3.91을 합해 −8.52이고 한 조각은 −6.21이다.",
      mentions: ["두 조각", "한 조각", "−8.52", "−6.21"],
      footnote: "두 경로와 점수는 계산을 보여 주려고 정했다(가정). 실제 조각의 확률은 학습용 말뭉치에서 추정한다.",
    },
    {
      label: "Viterbi",
      title: "로그 확률의 합이 가장 큰 경로를 고른다",
      subtitle: "위치마다 최고 점수와 고른 조각을 적는다",
      diagram: { nodes: [SP("▁안녕"), TWO, ONE, VIT], edges: [{ from: "sp", to: "two" }, { from: "sp", to: "one" }, { from: "two", to: "vit" }, { from: "one", to: "vit" }], pulses: [{ from: "one", to: "vit", kind: "request" }], highlight: ["vit"] },
      takeaway: "**Viterbi**는 −6.21의 **한 조각**을 고른다",
      narration: "Viterbi는 위치마다 최고 점수와 그 점수를 만든 마지막 조각을 적어 둔다. 끝에서부터 조각을 거꾸로 따라가면 경로를 찾을 수 있다. −6.21이 −8.52보다 0에 가까우므로 한 조각 경로가 이긴다.",
      mentions: ["Viterbi", "한 조각", "−6.21"],
    },
    {
      label: "경로 뽑기",
      title: "모델을 학습할 때는 경로를 뽑기도 한다",
      subtitle: "이 서비스에서는 Viterbi로 점수가 가장 높은 경로를 고른다",
      diagram: {
        nodes: [SAMPLE, TWO, { ...VIT, role: "서비스 예시" }, ONE],
        edges: [{ from: "sample", to: "two", dashed: true }, { from: "sample", to: "one", dashed: true }, { from: "vit", to: "one" }],
        highlight: ["sample", "vit"],
      },
      takeaway: "학습할 때는 **한 조각**과 **두 조각** 모두 가능하다. 이 서비스에서는 **한 조각**을 고른다",
      narration: "모델을 학습할 때는 경로마다 확률을 주고 그에 따라 하나를 뽑기도 한다. 같은 문자열이라도 ‘▁안’과 ‘녕’ 두 조각을 뽑을 때도, ‘▁안녕’ 한 조각을 뽑을 때도 있다. 이 서비스에서는 같은 입력을 언제나 같은 방식으로 나누기로 했다. Viterbi로 점수를 비교하면 −6.21이 −8.52보다 크므로 ▁안녕 한 조각을 고른다.",
      mentions: ["Viterbi", "두 조각", "한 조각"],
    },
  ],
};
