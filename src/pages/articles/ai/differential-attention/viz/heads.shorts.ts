import { chain } from "../../../../../content/book-toc/flow/ai/articles/branch-chain.ts";
import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 두 지도는 한 입력에서 따로 만든다. 차를 구한 뒤에만 값 V를 곱한다.
const paired: ShortNode[] = [
  { id: "qk", label: "질의와 키", role: "각각 반씩", x: C[0], y: R[0] },
  { id: "a1", label: "신호 A1", role: "Q₁과 K₁", x: C[1], y: R[0] },
  { id: "a2", label: "잡음 A2", role: "Q₂와 K₂", x: C[0], y: R[1] },
  { id: "diff", label: "점수 차", role: "A1−λA2", x: C[1], y: R[1] },
  { id: "v", label: "값 V", role: "폭 2d인 한 벌", x: C[0], y: R[2] },
  { id: "output", label: "출력", role: "(A1−λA2)V", x: C[1], y: R[2] },
];
const pairEdges = [
  { from: "qk", to: "a1" }, { from: "qk", to: "a2" },
  { from: "a1", to: "diff" }, { from: "a2", to: "diff" },
  { from: "v", to: "output" }, { from: "diff", to: "output" },
];

export const DIFF_PAIRS_SHORT: ShortExplainerSpec = {
  id: "diff-pairs",
  tag: "두 지도",
  question: "두 분포는 언제 합칠까?",
  scenes: [
    {
      label: "나눔", title: "질의와 키를 각각 반으로 나눈다", subtitle: "첫 절반은 Q₁과 K₁, 나머지는 Q₂와 K₂",
      diagram: {
        nodes: paired.slice(0, 3), edges: pairEdges.slice(0, 2), highlight: ["qk"],
        pulses: [{ from: "qk", to: "a1", kind: "request" }, { from: "qk", to: "a2", kind: "request" }],
      },
      takeaway: "**질의와 키**를 나눠 두 확률 분포를 따로 구한다",
      narration: "질의와 키를 각각 반으로 나눈다. 첫 절반으로 한 분포를, 나머지 절반으로 다른 분포를 만든다.",
      mentions: ["질의와 키"],
    },
    {
      label: "역할", title: "첫 분포에서 두 번째 분포의 λ배를 뺀다", subtitle: "두 분포 모두 소프트맥스로 구한다",
      diagram: {
        nodes: paired.slice(0, 4), edges: pairEdges.slice(0, 4), highlight: ["a1", "a2", "diff"],
        pulses: [{ from: "a1", to: "diff", kind: "request" }, { from: "a2", to: "diff", kind: "request" }],
      },
      takeaway: "**신호 A1**에서 **잡음 A2**의 λ배를 뺀다",
      narration: "신호 A1과 잡음 A2라는 이름은 두 분포가 맡은 역할을 가리킨다. 잡음 A2에도 답을 찾는 데 필요한 정보가 들어 있을 수 있다.",
      mentions: ["신호 A1", "잡음 A2"],
    },
    {
      label: "값", title: "두 분포의 차에 값 한 벌을 곱한다", subtitle: "값의 폭은 2d다",
      diagram: {
        nodes: paired, edges: pairEdges, highlight: ["v", "output"],
        pulses: [{ from: "diff", to: "output", kind: "request" }, { from: "v", to: "output", kind: "request" }],
      },
      takeaway: "한 헤드에서 두 분포가 **값 V** 한 벌을 함께 쓴다",
      narration: "점수 차에 값 V를 곱해 출력을 구한다. 질의와 키를 두 갈래로 나눠도 값 V는 폭이 2d인 한 벌 그대로다.",
      mentions: ["값 V", "점수 차"],
    },
  ],
};

export const DIFF_MECHANISM_SHORT = {
  id: "diff-mech",
  ...chain({
    tag: "계산 순서", question: "뺀 뒤 무엇을 하나?",
    nodes: [["lam", "λ", "벡터 네 개"], ["sub", "A1−λA2", "음수 가능"], ["norm", "GroupNorm", "head마다"], ["budget", "헤드 수", "절반"]],
    scenes: [
      { label: "빼기", title: "두 분포의 차에 값을 곱한다", subtitle: "합은 1−λ", show: 3, on: ["sub", "lam"], takeaway: "**λ**는 층 안의 head가 함께 쓰는 스칼라다", narration: "두 벡터 쌍의 내적을 각각 지수 함수에 넣고 첫 결과에서 둘째 결과를 뺀다. 여기에 층별 초기값을 더하면 λ다. 이렇게 정한 λ를 써서 A1−λA2를 구한 뒤 값 한 벌을 곱한다.", mentions: ["λ", "A1−λA2"] },
      { label: "정규화", title: "head마다 통계를 맞춘다", subtitle: "고정 배율 스케일", show: 3, on: ["norm"], takeaway: "**GroupNorm**으로 head 사이 크기를 맞춘다", narration: "GroupNorm으로 head마다 정규화한 뒤 고정 배율을 곱한다.", mentions: ["GroupNorm"] },
      { label: "예산", title: "헤드 하나의 출력 폭을 두 배로 늘리고 헤드 수를 절반으로 줄인다", subtitle: "24개 자리에 12개", show: 4, on: ["budget"], takeaway: "이 예에서 **헤드 수**가 절반이어도 전체 폭은 같다", narration: "헤드 하나가 두 분포와 폭이 2d인 값 한 벌을 쓴다. 헤드 수를 24개에서 12개로 줄이면 전체 출력 폭은 24×d와 12×2d로 같다.", mentions: ["헤드 수"] },
    ],
  }),
};

export const DIFF_RESULTS_SHORT = {
  id: "diff-results",
  ...chain({
    tag: "저자 실험", question: "무엇이 달라졌나?",
    nodes: [["find", "검색", "0.03 → 0.27"], ["order", "순서 흔들림", "19 → 4%p"], ["logit", "logit 최댓값", "318 → 38.8"], ["quant", "4-bit", "비슷한 정확도"]],
    scenes: [
      { label: "검색", title: "정답 span의 점수가 올라간다", subtitle: "4K 다중 문서", show: 3, on: ["find"], takeaway: "**검색** 점수가 0.03에서 0.27이 됐다", narration: "검색 실험에서 정답 span 점수가 0.03에서 0.27로, 정확도도 올랐다.", mentions: ["검색"] },
      { label: "강건성", title: "예시 순서에 덜 흔들린다", subtitle: "TREC 순서 섞기", show: 3, on: ["order"], takeaway: "**순서 흔들림**이 19.0%p에서 4.0%p로 줄었다", narration: "예시를 섞었을 때의 순서 흔들림이 작아졌다.", mentions: ["순서 흔들림"] },
      { label: "활성", title: "큰 활성값이 줄어든다", subtitle: "318.0 대 38.8", show: 4, on: ["logit", "quant"], takeaway: "**logit 최댓값**이 작아 **4-bit**도 버틴다", narration: "logit 최댓값이 38.8에 그치고 4-bit 양자화에서도 6-bit 표준과 비슷했다.", mentions: ["logit 최댓값", "4-bit"] },
    ],
  }),
};

export const DIFF_BOUNDARY_SHORT = {
  id: "diff-boundary",
  ...chain({
    tag: "다른 축", question: "무엇을 풀지 않나?",
    nodes: [["sel", "점수 선택", "이 글의 축"], ["mem", "KV 저장", "MLA의 축"], ["group", "noise 공유", "group 변형"], ["cost", "계산량", "줄지 않음"]],
    scenes: [
      { label: "축", title: "점수를 바꾸는 것과 저장을 줄이는 것", subtitle: "서로 다른 병목", show: 3, on: ["sel", "mem"], takeaway: "**점수 선택**은 **KV 저장**을 줄이지 않는다", narration: "점수 선택의 축과 KV 저장의 축은 서로 다른 병목을 푼다.", mentions: ["점수 선택", "KV 저장"] },
      { label: "공유", title: "noise head를 group이 나눠 쓴다", subtitle: "Motif 3의 변형", show: 3, on: ["group"], takeaway: "**noise 공유**로 signal head를 더 둔다", narration: "noise 공유 방식은 적은 noise head를 group이 함께 쓴다.", mentions: ["noise 공유"] },
      { label: "비용", title: "두 번 계산하므로 FLOPs는 비슷하다", subtitle: "직관은 증명이 아니다", show: 4, on: ["cost"], takeaway: "**계산량**은 표준과 비슷하게 맞춰질 뿐이다", narration: "head마다 softmax를 두 번 하므로 계산량은 줄지 않는다.", mentions: ["계산량"] },
    ],
  }),
};
