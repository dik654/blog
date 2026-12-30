// 장면 1 overview, 장면 2 imitation-and-behavior-cloning, 장면 3 embodied-data-scaling,
// 장면 4 policy-generalization-taxonomy, 장면 5 sim-to-real-and-domain-randomization, 장면 6 comparison-and-boundary.
// 30장 로봇과 행동 모델 흐름(chapter-robot-action)의 "행동 표현" 칸에서 갈라지는 곁가지 글이다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { chain } from "./branch-chain.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-imitation",
  ...chain({
    tag: "모방 학습",
    question: "따라 하면 어디까지?",
    zoom: { path: ["1권 이론", "필요할 때 읽는 주제", "로봇과 행동 모델"], origin: { x: 222, y: 173 } },
    branch: true,
    nodes: [["action", "행동 표현", "본 흐름"], ["demo", "컵 시연", "오른쪽 2cm"], ["bc", "행동 복제", "차이 벌점"], ["scale", "데이터 규모", "100만 궤적 이상"], ["axis", "일반화 축", "조합·OOD"], ["sim", "무작위화", "sim→real"], ["cmp", "실패 나눔", "네 갈래"]],
    scenes: [
      { label: "곁가지", title: "행동 표현 칸에서 ‘어떻게 배우나’가 갈라진다", subtitle: "1절 · 시연 한 쌍", show: 3, on: ["demo"], takeaway: "**컵 시연** 한 쌍이 출발점이다", narration: "30장 행동 표현 칸에서 갈라지는 곁가지다. 컵을 오른쪽으로 2cm 옮긴 컵 시연을 따라간다.", mentions: ["행동 표현", "컵 시연"] },
      { label: "복제", title: "사람 행동을 정답처럼 맞힌다", subtitle: "2절 · behavior cloning", show: 3, on: ["bc"], takeaway: "**행동 복제**는 차이에 벌점을 준다", narration: "행동 복제는 같은 관측에서 낸 예측과 사람 행동의 차이를 줄인다.", mentions: ["행동 복제"] },
      { label: "규모", title: "여러 기관의 시연을 합친다", subtitle: "3절 · 100만 이상", show: 4, on: ["scale"], takeaway: "**데이터 규모**를 키워 조합 폭을 넓힌다", narration: "21개 기관의 데이터를 합쳐 데이터 규모를 키운다.", mentions: ["데이터 규모"] },
      { label: "축", title: "처음 보는 조합과 처음 보는 물체를 구별한다", subtitle: "4절 · 두 가지 일반화", show: 5, on: ["axis"], takeaway: "**일반화 축**을 나눠서 잰다", narration: "일반화 축을 확인하려고 병과 선반의 조합이 처음인 경우와 프라이팬 자체가 처음인 경우를 나눠 본다. 여기서 프라이팬은 분포 밖(OOD) 사례다.", mentions: ["일반화 축", "OOD"] },
      { label: "sim", title: "가상에서 배워 실제로 옮긴다", subtitle: "5절 · 색·조명·카메라", show: 6, on: ["sim"], takeaway: "**무작위화**로 sim과 real의 틈을 줄인다", narration: "episode마다 환경을 섞는 무작위화가 sim에서 real로 넘어가는 틈을 줄인다.", mentions: ["무작위화"] },
      { label: "비교", title: "네 장치는 서로를 대신하지 않는다", subtitle: "6절 · 경계", show: 7, on: ["cmp"], takeaway: "**실패 나눔**을 해야 원인을 짚는다", narration: "품질·규모·축·무작위화의 실패 나눔으로 어느 장치가 필요한지 고른다.", mentions: ["실패 나눔"] },
    ],
  }),
};
