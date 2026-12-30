import { chain } from "../../../../../content/book-toc/flow/ai/articles/branch-chain.ts";

/** 절 머리 그림: overview, same-model, task-ledger, small-beats-large, horizon, budget. quarterly·saturation은 price·flaw 쇼츠. */
export const CAP_OVERVIEW_SHORT = {
  id: "cap-overview",
  ...chain({
    tag: "예산 회의", question: "13분의 1로 잡을까?",
    nodes: [["claim", "연 13배", "분석 보고"], ["what", "무엇의 값", "문턱 최저가"], ["score", "점수", "믿을 만한가"], ["mine", "내 예산", "다시 잼"]],
    scenes: [
      { label: "주장", title: "값이 해마다 약 13배 내려간다", subtitle: "Epoch AI, 2026년 9월", show: 3, on: ["claim"], takeaway: "**연 13배**는 실제 분석의 값이다", narration: "회의에서 연 13배를 그대로 예산에 옮기자는 말이 나온다.", mentions: ["연 13배"] },
      { label: "나눔", title: "가격과 점수를 따로 본다", subtitle: "두 갈래로 확인", show: 3, on: ["what", "score"], takeaway: "**무엇의 값**과 **점수**를 나눠 본다", narration: "무엇의 값인지와 그 점수를 믿을 수 있는지를 따로 따진다.", mentions: ["무엇의 값", "점수"] },
      { label: "내 것", title: "내 과제로 다시 재야 한다", subtitle: "분석 값은 출발점", show: 4, on: ["mine"], takeaway: "**내 예산**에는 내 평가 세트가 필요하다", narration: "분석 값을 내 예산에 옮기려면 확인이 더 필요하다.", mentions: ["내 예산"] },
    ],
  }),
};

export const CAP_SAME_SHORT = {
  id: "cap-same-model",
  ...chain({
    tag: "고정 기준", question: "무엇을 고정했나?",
    nodes: [["same", "같은 모델", "로그 0.07"], ["adj", "품질 보정", "로그 0.51"], ["thr", "문턱 최저가", "로그 2.6"], ["care", "빼지 않음", "다른 질문"]],
    scenes: [
      { label: "같은 것", title: "같은 모델의 값은 천천히 내렸다", subtitle: "자연로그 가정, 연 6.8%", show: 3, on: ["same"], takeaway: "**같은 모델**은 연 6.8퍼센트 내렸다", narration: "같은 모델의 토큰당 값은 조금만 내렸다.", mentions: ["같은 모델"] },
      { label: "보정", title: "품질을 보정하면 연 약 40%", subtitle: "95% 구간 0.11~0.89", show: 3, on: ["adj"], takeaway: "**품질 보정** 하락은 구간이 넓다", narration: "품질 보정 지수는 더 빨리 내렸다. 저자 한 명의 워크숍 포스터다.", mentions: ["품질 보정"] },
      { label: "비교", title: "문턱 값과 직접 빼지 않는다", subtitle: "서로 다른 질문", show: 4, on: ["thr", "care"], takeaway: "**문턱 최저가**는 다른 것을 잰다", narration: "문턱 최저가와 크기가 아주 다르지만 빼지 않음이 원칙이다.", mentions: ["문턱 최저가", "빼지 않음"] },
    ],
  }),
};

export const CAP_LEDGER_SHORT = {
  id: "cap-task-ledger",
  ...chain({
    tag: "과제당 값", question: "5배 싸면 과제도?",
    nodes: [["price", "출력 단가", "5배 인하"], ["tok", "출력 토큰", "2배"], ["task", "과제당 값", "2.7배"], ["eval", "평가 세트", "내 것"]],
    scenes: [
      { label: "단가", title: "목록 가격은 5배 내렸다", subtitle: "설명용 가정", show: 3, on: ["price"], takeaway: "**출력 단가**만 보면 5분의 1이다", narration: "새 모델의 출력 단가는 5분의 1이다.", mentions: ["출력 단가"] },
      { label: "토큰", title: "출력 토큰을 두 배 쓴다", subtitle: "3,000 → 6,000토큰", show: 3, on: ["tok", "task"], takeaway: "**과제당 값**은 옛 모델이 새 모델의 약 2.7배다", narration: "입력은 두 모델 모두 2,000토큰이다. 출력 토큰은 3,000개에서 6,000개로 늘었다. 입력비까지 더한 과제당 값은 옛 모델이 0.034달러, 새 모델이 0.0128달러다.", mentions: ["출력 토큰", "과제당 값"] },
      { label: "측정", title: "내 평가 세트로 다시 잰다", subtitle: "노력 단계마다 다르다", show: 4, on: ["eval"], takeaway: "**평가 세트**로 재야 안다", narration: "토큰이 얼마나 늘지는 평가 세트로 확인한다.", mentions: ["평가 세트"] },
    ],
  }),
};

export const CAP_SMALL_SHORT = {
  id: "cap-small-large",
  ...chain({
    tag: "작은 모델", question: "1B가 405B를?",
    nodes: [["small", "1B 모델", "후보 늘림"], ["big", "405B 모델", "한 번 풀이"], ["easy", "쉬운 문제", "근소 우위"], ["hard", "어려운 문제", "크게 뒤짐"]],
    scenes: [
      { label: "방식", title: "작은 쪽은 후보를 늘려 고른다", subtitle: "저자 보고 표", show: 3, on: ["small"], takeaway: "**1B 모델**은 예산을 더 쓴다", narration: "1B 모델은 여러 후보를 만들어 고르고 405B 모델은 한 번 푼다.", mentions: ["1B 모델", "405B 모델"] },
      { label: "조건", title: "넘은 칸은 한 칸이다", subtitle: "예산을 크게 늘렸을 때", show: 3, on: ["easy"], takeaway: "**쉬운 문제**에서만 근소하게 넘었다", narration: "쉬운 문제 벤치마크에서 예산을 크게 키운 경우다.", mentions: ["쉬운 문제"] },
      { label: "반대", title: "어려운 문제에서는 진다", subtitle: "AIME24", show: 4, on: ["hard"], takeaway: "**어려운 문제**에서는 크게 뒤진다", narration: "어려운 문제에서는 같은 예산에서도 크게 진다. 채점 모델 비용은 표에 없다.", mentions: ["어려운 문제"] },
    ],
  }),
};

export const CAP_HORIZON_SHORT = {
  id: "cap-horizon",
  ...chain({
    tag: "과제 길이", question: "점수 대신 길이는?",
    nodes: [["len", "과제 길이", "약 50분"], ["double", "두 배 주기", "약 7개월"], ["limit", "단서", "자동 채점"], ["cost", "성공당 비용", "0.5면 2회"]],
    scenes: [
      { label: "지표", title: "사람 시간으로 잰 난이도", subtitle: "저자 평가, 초록", show: 3, on: ["len", "double"], takeaway: "**과제 길이**가 약 7개월마다 두 배", narration: "과제 길이를 지표로 삼고, 두 배 주기를 약 7개월로 보고했다.", mentions: ["과제 길이", "두 배 주기"] },
      { label: "단서", title: "일한 시간이 아니라 난이도다", subtitle: "16시간 넘으면 불확실", show: 3, on: ["limit"], takeaway: "**단서**: 깨끗한 과제의 결과다", narration: "맥락이 적은 사람 기준이고 자동 채점되는 과제라는 단서가 붙는다.", mentions: ["단서"] },
      { label: "비용", title: "50퍼센트 성공은 두 번 시도", subtitle: "성공당으로 옮긴다", show: 4, on: ["cost"], takeaway: "**성공당 비용**은 성공률로 나눈다", narration: "성공률 0.5면 성공당 비용에 평균 두 번의 시도가 든다.", mentions: ["성공당 비용"] },
    ],
  }),
};

export const CAP_BUDGET_SHORT = {
  id: "cap-budget",
  ...chain({
    tag: "내년 예산", question: "얼마로 잡나?",
    nodes: [["now", "올해", "1만 달러"], ["keep", "그대로", "9,320"], ["swap", "갈아탐", "보정 40%"], ["trust", "문턱 신뢰", "787"]],
    scenes: [
      { label: "그대로", title: "같은 모델이면 조금만 줄어든다", subtitle: "가정한 월 비용", show: 3, on: ["keep"], takeaway: "**그대로** 쓰면 9,320달러", narration: "올해 1만 달러에서 그대로 쓰면 9,320달러다.", mentions: ["올해", "그대로"] },
      { label: "교체", title: "새 모델로 갈아타는 경우", subtitle: "교체 비용은 뺌", show: 3, on: ["swap"], takeaway: "**갈아탐**은 보정 지수 40%를 쓴다", narration: "갈아탐의 경우는 품질 보정 지수의 하락을 적용한다.", mentions: ["갈아탐"] },
      { label: "낙관", title: "추세를 다 믿으면 787달러", subtitle: "전망이 아니라 해석 비교", show: 4, on: ["trust"], takeaway: "**문턱 신뢰**는 가장 낙관적이다", narration: "문턱 신뢰의 경우 787달러다. 세 줄은 전망이 아니다.", mentions: ["문턱 신뢰"] },
    ],
  }),
};
