// 장면 1 problem, 2 loss, 3 bias, 4 collapse, 5 sparsity, 6 evidence
import { chain } from "./branch-chain.ts";

/** 글 머리 큰 그림: 16장 '전문가 여럿' 칸에서 갈라지는 곁가지. 주인공은 '토큰 하나'가 모인 slot이다. 숫자는 글의 예시 구성이다. */
export const ARTICLE_FLOW_SPEC = {
  id: "flow-moe-route",
  ...chain({
    tag: "부하 균형",
    question: "쏠림을 어떻게 풀까?",
    zoom: { path: ["1권 이론", "넓히기", "전문가 여럿"], origin: { x: 222, y: 25 } },
    branch: true,
    nodes: [
      ["from", "전문가 여럿", "16장의 칸"],
      ["tok", "토큰 하나", "Top-2 선택"],
      ["skew", "쏠림", "614 slot"],
      ["loss", "벌점 항", "f×P 합"],
      ["bias", "선택 bias", "±0.001"],
      ["drop", "버림", "294 slot"],
      ["ratio", "활성 비율", "25%"],
      ["src", "근거", "논문 다섯"],
    ],
    scenes: [
      { label: "갈림", title: "토큰 하나가 몇 전문가에만 몰린다", subtitle: "16장 전문가 여럿 칸의 곁가지", show: 3, on: ["skew"],
        takeaway: "**쏠림**은 되먹임으로 스스로 커진다",
        narration: "16장의 전문가 여럿 칸에서 갈라진다. 8 expert에 slot 2,048개면 균등은 256인데, 쏠림이 생기면 expert 0이 614를 받는다. 토큰 하나는 Top-2를 고른다.", mentions: ["전문가 여럿", "쏠림", "토큰 하나"] },
      { label: "벌점", title: "배정 비율과 평균 확률을 곱해 더한다", subtitle: "2절 · load balancing loss", show: 4, on: ["loss"],
        takeaway: "**벌점 항**은 균등할 때 가장 작다",
        narration: "배정 비율은 미분할 수 없어 평균 확률과 곱한다. 예시에서 벌점 항은 0.01에서 약 0.0115로 커진다.", mentions: ["벌점 항"] },
      { label: "bias", title: "선택 점수만 0.001씩 움직인다", subtitle: "3절 · auxiliary-loss-free", show: 5, on: ["bias"],
        takeaway: "**선택 bias**는 합치는 가중치를 건드리지 않는다",
        narration: "과부하 expert의 선택 bias는 내리고 부족한 쪽은 올린다. 합칠 때는 원래 확률을 쓴다.", mentions: ["선택 bias"] },
      { label: "붕괴", title: "상한 320을 넘은 294 slot이 버려진다", subtitle: "4절 · collapse와 capacity", show: 6, on: ["drop"], set: { skew: "collapse" },
        takeaway: "**버림**은 상한을 넘은 몫이 계산되지 않는 것이다",
        narration: "균형이 깨진 채 상한 320을 넘으면 버림이 생긴다. 예시에서는 614 중 294 slot, 약 48%다.", mentions: ["버림"] },
      { label: "비율", title: "저장한 것 중 실제로 쓰는 몫", subtitle: "5절 · sparsity ratio", show: 7, on: ["ratio"],
        takeaway: "**활성 비율**은 8 expert·k=2면 약 25%다",
        narration: "active를 total로 나눈 활성 비율은 k를 그대로 두고 expert를 늘리면 낮아진다. 속도를 말해 주는 숫자는 아니다.", mentions: ["활성 비율"] },
      { label: "근거", title: "예시 숫자와 논문 값은 다르다", subtitle: "6절 · 다섯 논문", show: 8, on: ["src"],
        takeaway: "**근거**는 논문, 2,048·614는 이 글의 예시다",
        narration: "GShard·Switch·ST-MoE·Mixtral·DeepSeek-V3가 근거다. 2,048, 614, 320, 294는 논문 값이 아니라 본문의 예시 계산이다.", mentions: ["근거"] },
    ],
  }),
};
