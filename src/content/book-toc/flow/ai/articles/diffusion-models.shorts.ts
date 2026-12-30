// 장면 1 corruption, 장면 2 schedule, 장면 3 target, 장면 4 loss-derivation, 장면 5 score
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/diffusion-models(1권 6부 25장 25.1절). 장 층(chapter:diffusion)의 "손상과 복원" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(5개, 순서 그대로): 위 주석의 목록과 같다. 공통 끝 절은 없다.
 * 무대 틀: 주인공 "잡음 낀 그림"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고, 이 글에서는 잡음이 섞인 그림 한 장 xₜ이다.
 * 첫 장면은 장 층의 해당 장면 상태("손상과 복원" 칸이 켜지고 앞 칸은 흐림)와 이어진다.
 * 숫자는 모두 글에 있는 값이다: βₜ=0.01(이전 상태 √0.99, 잡음 분산 0.01), t=700과 풀이기 30 step,
 * β₁=0.1·β₂=0.2에서 ᾱ₂=0.9×0.8=0.72·잡음 0.28, 예측 대상 ε·x₀·v와 σₜ/αₜ배 증폭, B×4×64×64,
 * L_T+ΣL_{t−1}+L₀와 w_t=1, σₜ=0.5·ε=2에서 점수 −4.
 * 질문 하나: 잡음을 섞은 쌍으로 무엇을 학습하고, 생성은 어떻게 다른가?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "디퓨전과 이미지 생성 모델"], origin: { x: 66, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 학습에서 만든 한 쌍과 잡음에서 출발하는 생성 절차를 구분한다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  layout: "chain" | "roles" = "chain",
) {
  const nodes: ShortNode[] = [{ id: "req", label: "잡음 낀 그림", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  let edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  if (layout === "roles") {
    edges = [
      { from: "req", to: "s1" }, { from: "s1", to: "s2" },
      { from: "s2", to: "s4" }, { from: "s3", to: "s4" },
    ];
  }
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: edges.filter(({ to }) => to === last).map((edge) => ({ ...edge, kind: "request" as const })),
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-diffusion-models",
  tag: "확산 기초",
  question: "잡음 섞은 쌍에서 뭘 배울까?",
  scenes: [
    scene(
      "학습 쌍",
      "원본에 잡음을 섞어 학습 쌍 하나를 한 번에 만든다",
      "00절 · 학습과 생성",
      "원본 x₀ 한 장",
      [["한 걸음 규칙", "√0.99배, 분산 0.01", "muted"], ["잡음 쌍", "t=700의 xₜ"], ["풀이기", "잡음부터 30걸음"], ["다른 일", "쌍 만들기와 반복"]],
      "학습은 쌍을 **한 번** 만들고 생성은 여러 번 부른다",
      "한 걸음 규칙은 이전 상태를 √0.99배로 줄이고 분산 0.01의 잡음을 더한다. 학습에서는 t=700인 xₜ를 한 번에 만들어 쌍 하나로 쓰고, 생성에서는 잡음에서 출발해 풀이기 30 step을 차례로 실행한다.",
      ["한 걸음 규칙", "잡음 쌍", "풀이기"],
      "roles",
    ),
    scene(
      "누적 곱",
      "남는 몫을 곱하면 임의의 잡음 수준을 한 번에 만든다",
      "01절 · β₁=0.1, β₂=0.2",
      "원본 분산 1",
      [["첫 걸음", "신호 분산 ×0.9"], ["둘째 걸음", "신호 분산 ×0.8"], ["누적 곱", "ᾱ₂=0.72"], ["잡음 몫", "1−0.72=0.28"]],
      "누적 곱 **ᾱ₂=0.72**에서 원본에 곱할 계수 √0.72를 구한다",
      "첫 걸음과 둘째 걸음에서 신호 분산은 각각 0.9배, 0.8배가 된다. 누적 곱은 0.9×0.8=0.72이고 잡음 몫은 1−0.72=0.28이다. 중간 상태를 만들지 않고 x₂를 구할 때는 원본에 √0.72, 표준 잡음에 √0.28을 곱해 더한다.",
      ["첫 걸음", "둘째 걸음", "누적 곱", "잡음 몫"],
    ),
    scene(
      "예측 대상",
      "같은 잡음 낀 그림에서 맞힐 양을 고른다",
      "02절 · ε, x₀, v",
      "xₜ 하나",
      [["예측 대상", "ε·x₀·v 중 하나"], ["변환식", "ε̂에서 x̂₀로"], ["오차 증폭", "σₜ/αₜ배", "warn"], ["입출력 모양", "B×4×64×64"]],
      "받는 모양과 내는 모양을 **같게** 정한다",
      "예측 대상은 ε, x₀, v 가운데 하나다. ε̂에서 x̂₀로 가는 변환식에서 αₜ는 √ᾱₜ이고 σₜ는 √(1−ᾱₜ)이다. αₜ가 작으면 σₜ/αₜ만큼 오차 증폭이 일어난다. 여기서는 B×4×64×64를 입출력 모양의 예로 든다.",
      ["예측 대상", "변환식", "오차 증폭", "입출력 모양"],
    ),
    scene(
      "손실 유도",
      "잡음 예측 손실은 증거 하한을 재가중한 결과다",
      "03절 · L_T+ΣL_{t−1}+L₀",
      "x₀ 하나",
      [["로그 가능도", "직접 못 구함", "warn"], ["증거 하한", "−ELBO는 세 항"], ["평균 맞히기", "KL∝차이 제곱"], ["L_simple", "w_t를 1로"]],
      "w_t를 전부 **1**로 둔 재가중치가 L_simple이다",
      "로그 가능도를 직접 최적화하기 어려워 증거 하한의 부호를 바꾼 손실을 쓴다. 손실은 L_T, L_{t−1}들의 합, L₀로 나뉜다. 같은 분산의 가우시안 사이 KL은 평균 차이의 제곱에 비례한다. 평균 맞히기를 잡음 예측으로 바꾸고 시각별 가중치를 1로 두면 L_simple이 된다.",
      ["로그 가능도", "증거 하한", "평균 맞히기", "L_simple"],
    ),
    scene(
      "점수",
      "잡음의 부호를 뒤집고 표준편차로 나누면 점수를 얻는다",
      "04절 · σₜ=0.5, ε=2",
      "xₜ 하나",
      [["조건부 점수", "ε=2이면 −4"], ["중심 방향", "벗어난 쪽의 반대"], ["평균 점수", "조건부 점수 평균", "warn"], ["다음 글", "연속 시간으로"]],
      "σₜ=0.5, ε=2의 점수는 **−4**이고 중심을 향한다",
      "가우시안 로그 밀도를 미분하면 점수는 −ε/σₜ이다. σₜ=0.5, ε=2이면 −4이고 방향은 중심 쪽이다. xₜ만 알 때는 가능한 원본별 조건부 점수를 사후 확률로 가중한 평균 점수를 쓴다. 다음 글에서는 이를 연속 시간으로 옮긴다.",
      ["조건부 점수", "중심 방향", "평균 점수", "다음 글"],
    ),
  ],
};
