import { chain } from "../../../../../content/book-toc/flow/ai/articles/branch-chain.ts";

/** 절 머리 그림: 2·3·5·6절. overview·taxonomy는 각 절의 장면형 그림이 맡는다. */
export const IL_BC_SHORT = {
  id: "il-bc",
  ...chain({
    tag: "행동 복제", question: "무엇을 맞힐까?",
    nodes: [["pair", "시연 쌍", "관측·행동"], ["pred", "정책 예측", "같은 관측"], ["loss", "오차", "두 행동 차이"], ["upd", "갱신", "θ 조정"], ["drift", "낯선 상태", "배운 적 없음"]],
    scenes: [
      { label: "표본", title: "데이터에서 시연 한 쌍을 꺼낸다", subtitle: "(observation, action)", show: 3, on: ["pred"], takeaway: "**시연 쌍**의 관측을 정책에 넣는다", narration: "시연 쌍의 관측으로 정책 예측을 얻는다.", mentions: ["시연 쌍", "정책 예측"] },
      { label: "손실", title: "사람 행동과의 차이를 벌점으로 삼는다", subtitle: "supervised loss", show: 4, on: ["loss", "upd"], takeaway: "**오차**를 줄이는 쪽으로 **갱신**한다", narration: "예측과 사람 행동의 오차를 평균해 정책을 갱신한다.", mentions: ["오차", "갱신"] },
      { label: "이탈", title: "시연에 없던 상태는 배운 적이 없다", subtitle: "배포할 때 생기는 일", show: 5, on: ["drift"], takeaway: "**낯선 상태**는 손실이 낮아도 남는다", narration: "정책이 조금 벗어나 낯선 상태에 놓이면 무엇을 할지 배운 적이 없다.", mentions: ["낯선 상태"] },
    ],
  }),
};

export const IL_SCALE_SHORT = {
  id: "il-scale",
  ...chain({
    tag: "데이터 규모", question: "어떻게 키울까?",
    nodes: [["labs", "21개 기관", "22종 robot"], ["sets", "dataset 60", "제각각"], ["rlds", "공통 형식", "RLDS"], ["traj", "trajectory", "100만 이상"]],
    scenes: [
      { label: "흩어짐", title: "기관마다 따로 모은 시연이 있다", subtitle: "Open X-Embodiment", show: 3, on: ["sets"], takeaway: "**21개 기관**의 **dataset 60**개가 출발점이다", narration: "21개 기관이 22종 robot에서 모은 dataset 60개다.", mentions: ["21개 기관", "dataset 60"] },
      { label: "통일", title: "한 형식으로 바꿔 합친다", subtitle: "표준화", show: 3, on: ["rlds"], takeaway: "**공통 형식**이어야 함께 학습한다", narration: "RLDS라는 공통 형식으로 옮긴다.", mentions: ["공통 형식", "RLDS"] },
      { label: "규모", title: "100만 개 이상의 궤적이 된다", subtitle: "527 skill · 160,266 task", show: 4, on: ["traj"], takeaway: "**trajectory** 총량은 coverage 보장이 아니다", narration: "합친 trajectory는 100만 개 이상이지만 특정 robot의 coverage까지 보장하지는 않는다.", mentions: ["trajectory"] },
    ],
  }),
};

export const IL_SIM_SHORT = {
  id: "il-sim",
  ...chain({
    tag: "sim에서 real로", question: "gap을 어떻게 줄일까?",
    nodes: [["sim", "시뮬레이터", "싸고 안전"], ["rand", "매번 섞기", "색·조명·카메라"], ["train", "학습", "여러 환경"], ["real", "실제 로봇", "40회 중 38회"]],
    scenes: [
      { label: "틈", title: "가상 환경은 실제와 다르다", subtitle: "렌더링·물리·센서", show: 3, on: ["rand"], takeaway: "**매번 섞기**로 한 모습에 매이지 않게 한다", narration: "시뮬레이터의 색상·조명·카메라는 episode마다 매번 섞기로 바꾼다.", mentions: ["시뮬레이터", "매번 섞기"] },
      { label: "학습", title: "무작위 환경 전체에서 배운다", subtitle: "episode 반복", show: 3, on: ["train"], takeaway: "**학습**은 환경 분포를 대상으로 한다", narration: "여러 환경에서 굴린 결과로 정책 학습을 한다.", mentions: ["학습"] },
      { label: "배포", title: "Tobin et al.은 추가 학습 없이 옮겼다", subtitle: "95% 성공 보고", show: 4, on: ["real"], takeaway: "**실제 로봇** 결과는 그 범위 안의 보고다", narration: "실제 로봇에서 40회 중 38회 성공했고, 범위가 좁으면 그대로 유지되지 않는다.", mentions: ["실제 로봇", "40회 중 38회"] },
    ],
  }),
};

export const IL_COMPARE_SHORT = {
  id: "il-compare",
  ...chain({
    tag: "네 실패", question: "무엇이 무엇을 막나?",
    nodes: [["clean", "깨끗한 시연", "목표 잡음↓"], ["scale", "규모 키우기", "조합 폭↑"], ["axis", "축 구분", "조합과 새 물체"], ["rand", "무작위화", "환경 변화"]],
    scenes: [
      { label: "데이터", title: "품질과 규모가 줄이는 실패는 다르다", subtitle: "둘 다 상태 coverage는 미보장", show: 3, on: ["scale"], takeaway: "**깨끗한 시연**과 **규모 키우기**는 다른 일이다", narration: "깨끗한 시연은 목표의 잡음을, 규모 키우기는 조합의 폭을 다룬다.", mentions: ["깨끗한 시연", "규모 키우기"] },
      { label: "축", title: "처음 보는 조합과 처음 보는 물체를 나눠 본다", subtitle: "slice별 평가", show: 3, on: ["axis"], takeaway: "**축 구분**이 있어야 원인을 짚는다", narration: "축 구분을 하지 않으면 실패 원인을 잘못 진단한다.", mentions: ["축 구분"] },
      { label: "환경", title: "섞지 않은 물리량은 그대로 남는다", subtitle: "범위가 좁으면 gap", show: 4, on: ["rand"], takeaway: "**무작위화**는 섞은 축에서만 듣는다", narration: "무작위화는 섞은 범위 안의 변화에만 대비한다.", mentions: ["무작위화"] },
    ],
  }),
};
