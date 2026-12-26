import { chain } from "../../../../../content/book-toc/flow/ai/articles/branch-chain.ts";

/** 절 머리 그림: overview(1절), ledger(3절), count(4절). structure·hrm은 loop·hrm 쇼츠. */
export const LOOP_OVERVIEW_SHORT = {
  id: "loop-overview",
  ...chain({
    tag: "되풀이 깊이", question: "78층인데 106번?",
    nodes: [["cfg", "설정 파일", "은닉층 78"], ["mid", "가운데 묶음", "28층"], ["twice", "두 번", "같은 가중치"], ["path", "지나는 층", "106번"]],
    scenes: [
      { label: "설정", title: "적힌 층 수는 78", subtitle: "가운데 묶음 28층", show: 3, on: ["cfg", "mid"], takeaway: "**설정 파일**에 되풀이 항목이 있다", narration: "설정 파일에는 가운데 묶음이 28층이라고 적혀 있다.", mentions: ["설정 파일", "가운데 묶음"] },
      { label: "반복", title: "같은 가중치를 두 번 쓴다", subtitle: "새 층이 아니다", show: 3, on: ["twice"], takeaway: "**두 번** 돌아도 저장은 그대로다", narration: "가운데 묶음을 두 번 돈다.", mentions: ["가운데 묶음", "두 번"] },
      { label: "경로", title: "입력은 106층을 지난다", subtitle: "26 + 28×2 + 24", show: 4, on: ["path"], takeaway: "**지나는 층**은 106이다", narration: "저장한 층보다 지나는 층이 많다.", mentions: ["지나는 층"] },
    ],
  }),
};

export const LOOP_COST_SHORT = {
  id: "loop-cost",
  ...chain({
    tag: "손 장부", question: "메모리와 연산은?",
    nodes: [["store", "저장 층", "78"], ["pass", "통과 층", "106"], ["mem", "메모리", "0.736배"], ["ops", "연산", "36% 증가"]],
    scenes: [
      { label: "둘", title: "저장과 통과를 따로 센다", subtitle: "층 크기 같다고 가정", show: 3, on: ["store", "pass"], takeaway: "**저장 층**과 **통과 층**은 다르다", narration: "메모리에는 저장 층을, 계산에는 통과 층을 센다.", mentions: ["저장 층", "통과 층"] },
      { label: "메모리", title: "106층 모델의 0.736배", subtitle: "따로 쌓은 것과 비교", show: 3, on: ["mem"], takeaway: "**메모리**는 줄어든다", narration: "따로 106층을 쌓은 것보다 메모리가 작다.", mentions: ["메모리"] },
      { label: "연산", title: "78층 모델보다 36% 더 계산", subtitle: "빠른 구조가 아니다", show: 4, on: ["ops"], takeaway: "**연산**은 늘어난다", narration: "같은 저장량의 78층 모델보다 연산이 약 36% 많다.", mentions: ["연산"] },
    ],
  }),
};

export const LOOP_COUNT_SHORT = {
  id: "loop-count",
  ...chain({
    tag: "바퀴 수", question: "몇 바퀴 돌지 누가?",
    nodes: [["fixed", "고정 바퀴", "설정값 2"], ["learn", "학습한 깊이", "입력마다"], ["kinds", "두 쓰임", "조립·정제"], ["cost", "과제당 비용", "따로 잼"]],
    scenes: [
      { label: "고정", title: "바퀴마다 28층씩 늘어난다", subtitle: "78·106·134·162(가정)", show: 3, on: ["fixed"], takeaway: "**고정 바퀴**를 바꾸면 계산량이 바뀐다", narration: "고정 바퀴 수를 바꾸면 통과 층이 달라진다.", mentions: ["고정 바퀴"] },
      { label: "학습", title: "입력마다 다르게 쓰려면 배워야 한다", subtitle: "저자 평가, 초록만", show: 3, on: ["learn", "kinds"], takeaway: "**학습한 깊이**의 근거는 저자 평가다", narration: "학습한 깊이를 시험한 연구가 있고, 개관 글은 반복을 두 쓰임으로 나눈다.", mentions: ["학습한 깊이", "두 쓰임"] },
      { label: "비용", title: "싸지는지는 과제당으로 잰다", subtitle: "공급자 주장은 미확인", show: 4, on: ["cost"], takeaway: "**과제당 비용**은 아직 확인 못 했다", narration: "생성 토큰이 준다는 주장은 과제당 비용으로 다시 재야 한다.", mentions: ["과제당 비용"] },
    ],
  }),
};
