import { chain } from "../../../../../content/book-toc/flow/ai/articles/branch-chain.ts";

/** 절 머리 그림: paired-maps, mechanism, properties, boundary. */
export const DIFF_PAIRS_SHORT = {
  id: "diff-pairs",
  ...chain({
    tag: "두 지도", question: "지도를 왜 둘 만들까?",
    nodes: [["qk", "query·key", "반으로 나눔"], ["a1", "신호 A1", "남기는 쪽"], ["a2", "잡음 A2", "빼는 쪽"], ["v", "값 V", "2d 폭"]],
    scenes: [
      { label: "나눔", title: "query와 key를 반으로 나눈다", subtitle: "Q1,K1과 Q2,K2", show: 3, on: ["qk"], takeaway: "**query·key**를 둘로 나눠 지도를 만든다", narration: "query·key를 반씩 나누면 지도 두 벌의 재료가 생긴다.", mentions: ["query·key"] },
      { label: "역할", title: "하나는 남기고 하나는 뺀다", subtitle: "계산식은 같다", show: 3, on: ["a1", "a2"], takeaway: "**신호 A1**에서 **잡음 A2**를 뺀다", narration: "신호 A1과 잡음 A2는 표준 softmax와 같은 방식으로 만든다. 이름은 역할일 뿐이다.", mentions: ["신호 A1", "잡음 A2"] },
      { label: "값", title: "차이를 같은 value에 곱한다", subtitle: "value는 2d 폭", show: 4, on: ["v"], takeaway: "**값 V** 하나를 두 지도가 함께 쓴다", narration: "뺀 결과를 값 V에 곱한다. V는 두 벌이 아니라 2d 폭 하나다.", mentions: ["값 V"] },
    ],
  }),
};

export const DIFF_MECHANISM_SHORT = {
  id: "diff-mech",
  ...chain({
    tag: "계산 순서", question: "뺀 뒤 무엇을 하나?",
    nodes: [["sub", "A1−λA2", "음수 가능"], ["lam", "λ", "벡터 네 개"], ["norm", "GroupNorm", "head마다"], ["budget", "head 수", "절반"]],
    scenes: [
      { label: "빼기", title: "점수 차가 value에 곱해진다", subtitle: "합은 1−λ", show: 3, on: ["sub", "lam"], takeaway: "**λ**는 층 안의 head가 함께 쓰는 스칼라다", narration: "A1−λA2를 value에 곱한다. λ는 벡터 네 개의 내적으로 다시 쓴다.", mentions: ["λ", "A1−λA2"] },
      { label: "정규화", title: "head마다 통계를 맞춘다", subtitle: "고정 배율 스케일", show: 3, on: ["norm"], takeaway: "**GroupNorm**으로 head 사이 크기를 맞춘다", narration: "GroupNorm으로 head마다 정규화한 뒤 고정 배율을 곱한다.", mentions: ["GroupNorm"] },
      { label: "예산", title: "head를 절반으로 줄여 예산을 맞춘다", subtitle: "24개 자리에 12개", show: 4, on: ["budget"], takeaway: "**head 수**를 줄여야 parameter가 같아진다", narration: "head 하나가 값 두 벌을 만들므로 head 수를 24에서 12로 줄인다.", mentions: ["head 수"] },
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
