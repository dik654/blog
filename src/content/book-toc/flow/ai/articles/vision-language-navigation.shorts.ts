// 장면 1 overview, 장면 2 vln-taxonomy, 장면 3 slam-controller-and-selective-reasoning,
// 장면 4 trajectory-and-spatial-temporal-memory, 장면 5 two-level-alignment, 장면 6 comparison-and-boundary.
// 30장 로봇과 행동 모델 흐름(chapter-robot-action)의 "실행 간극" 칸에서 갈라지는 곁가지 글이다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { chain } from "./branch-chain.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-vln",
  ...chain({
    tag: "길 찾아가기",
    question: "말대로 어떻게 갈까?",
    zoom: { path: ["1권 이론", "필요할 때 읽는 주제", "로봇과 행동 모델"], origin: { x: 222, y: 173 } },
    branch: true,
    nodes: [["gap", "실행 간극", "본 흐름"], ["ask", "왼쪽 방", "말 지시"], ["way", "경유점", "0.25~4m"], ["slam", "SLAM 제어", "가끔 추론"], ["mem", "지나온 기억", "anchor"], ["rew", "두 보상", "결과·과정"], ["cmp", "실패 나눔", "네 층"]],
    scenes: [
      { label: "곁가지", title: "실행 간극 칸에서 ‘걸어가기’가 갈라진다", subtitle: "1절 · 지시 한 줄", show: 3, on: ["ask"], takeaway: "**왼쪽 방**이라는 지시를 이동으로 바꾼다", narration: "30장 실행 간극 칸에서 갈라지는 곁가지다. ‘복도 끝에서 왼쪽 방’ 지시를 따라간다.", mentions: ["실행 간극", "왼쪽 방"] },
      { label: "경유점", title: "다음에 갈 지점을 고른다", subtitle: "2절 · graph에서 연속으로", show: 3, on: ["way"], takeaway: "**경유점**이 한 번의 이동 단위다", narration: "10m 경로를 예로 든다. 그래프에서는 연결 5개를 고른다. 한 번에 0.25m씩 움직이면 전진 40번에 회전도 필요하다. 거리 0.25~4m의 경유점을 고르는 방식이면 4m, 3m, 3m로 나눌 수 있다.", mentions: ["경유점"] },
      { label: "제어", title: "이동은 controller, 추론은 필요할 때", subtitle: "3절 · 판단이 필요한 지점", show: 4, on: ["slam"], takeaway: "**SLAM 제어**가 걷고 추론은 가끔 켠다", narration: "SLAM 제어가 경유점까지 이동을 맡는다. 갈림길이나 새 표지물처럼 판단이 필요한 곳에서 다음 목표를 다시 정한다.", mentions: ["SLAM 제어"] },
      { label: "기억", title: "중요한 곳만 자세히 남긴다", subtitle: "4절 · 위치와 시간", show: 5, on: ["mem"], takeaway: "**지나온 기억**이 재방문을 알아본다", narration: "anchor만 자세히 남긴 지나온 기억이 같은 곳을 다시 알아본다.", mentions: ["지나온 기억"] },
      { label: "보상", title: "도착과 가는 길을 따로 채점한다", subtitle: "5절 · outcome·process", show: 6, on: ["rew"], takeaway: "**두 보상**이 계획과 제어를 나눠 고친다", narration: "결과 보상과 과정 보상, 두 보상을 따로 둔다.", mentions: ["두 보상"] },
      { label: "비교", title: "네 층은 서로를 대신하지 않는다", subtitle: "6절 · 경계", show: 7, on: ["cmp"], takeaway: "**실패 나눔**으로 원인 층을 찾는다", narration: "네 층의 실패 나눔을 해야 어느 층이 틀렸는지 보인다.", mentions: ["실패 나눔"] },
    ],
  }),
};
