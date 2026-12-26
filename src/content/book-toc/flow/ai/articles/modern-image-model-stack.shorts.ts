// 장면 1 system-map, 장면 2 component-contract, 장면 3 training-stack, 장면 4 world-model-boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/modern-image-model-stack(1권 6부 25장 25.5절). 장 층(chapter:diffusion)의 "전체 조립" 칸(C1·R2)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다. 25.4 diffusion-transformer-architecture가 넘긴 복원기와 25.3의 격자 압축기를 이어받는다.
 * 무대 틀: 주인공 "잡음 낀 그림"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고, 절마다 그 절의 상자가 같은 길(C1·R0, C1·R1, C0·R1, C0·R2)에 놓인다.
 * 첫 장면은 장 층의 해당 장면 상태("전체 조립" 칸이 켜지고 "256→512→1024")와 같은 구체물에서 시작한다.
 * 숫자는 글에 있는 값만 쓴다: 256→512→1024 해상도 단계 뒤 SFT·선호 최적화·RL, dz/dt=v_θ(z_t,t,c)와 x̂=D(z₀), 1-step과 32-step rollout 오차.
 * 질문 하나: 한 장의 그림은 어떤 부품을 지나 나오고 좋아졌다는 말은 어느 부품의 일인가?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "디퓨전과 이미지 생성 모델"], origin: { x: 222, y: 173 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 잡음 낀 그림(req)에서 시작해 s1→s2→s3→s4로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = [{ id: "req", label: "잡음 낀 그림", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "request" as const }],
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-image-stack",
  tag: "전체 조립",
  question: "좋아진 것은 어느 부품일까?",
  scenes: [
    scene(
      "부품 나누기",
      "요청 하나가 네 부품으로 나뉘어 처리된다",
      "1절 · 모델 하나가 아니라 시스템이다",
      "요청 하나",
      [["조건 인코더", "prompt → c", "muted"], ["격자 압축기", "image ↔ z", "muted"], ["복원기", "잡음 낀 z 갱신"], ["디코더", "z₀ → 그림"]],
      "prompt 하나가 들어가 그림 하나가 나와도 속에서는 **부품**마다 따로 일한다",
      "사용자는 prompt 하나를 넣고 그림 하나를 받아 모델 하나가 전부 처리한다고 느끼기 쉽다. 실제로는 조건 인코더가 요청을 읽고, 격자 압축기가 그림을 줄이고, 복원기가 잡음 낀 z를 갱신하고, 디코더가 그림으로 되살린다. 글자 이해나 피부 detail이 좋아진 원인을 한 부품에 몰아주면 잘못된 평가로 이어진다.",
      ["조건 인코더", "격자 압축기", "복원기", "디코더"],
    ),
    scene(
      "넘기는 값",
      "부품마다 넘기는 값의 계약이 따로 있다",
      "2절 · 부품 사이의 경계",
      "조건 c 받음",
      [["조건 c", "문자열 → token", "muted"], ["복원기", "(zₜ, t, c) → v̂", "muted"], ["풀이기", "z₁ → z₀ 적분"], ["디코더", "마지막 z₀만"]],
      "dz/dt = v_θ(z_t, t, c)를 **풀이기**가 적분하고 x̂ = D(z₀)가 마지막 z₀를 그림으로 바꾼다",
      "prompt 문자열은 먼저 condition token인 조건 c가 되고, 복원기는 zₜ와 시간 t와 c를 받아 이동 방향을 예측한다. 풀이기는 그 예측으로 z₁의 잡음에서 z₀까지 움직이고, 디코더는 반복이 끝난 z₀만 pixel로 복원한다. 부품은 따로 교체할 수 있지만 완전히 독립적이지는 않아서 압축기를 바꾸면 latent의 scale과 channel이 달라진다.",
      ["조건 c", "복원기", "풀이기", "디코더"],
    ),
    scene(
      "학습 단계",
      "데이터와 학습 단계도 출력 분포를 만든다",
      "3절 · 구조는 그릇이다",
      "분포를 배움",
      [["학습 데이터", "caption 포함", "muted"], ["사전학습", "넓은 분포", "muted"], ["해상도 단계", "256→512→1024"], ["후속 학습", "SFT·선호·RL"]],
      "같은 구조라도 **학습 단계**가 다르면 출력 분포가 달라진다",
      "같은 DiT block을 써도 학습 데이터와 caption이 다르면 prompt와 시각 특징의 연결이 달라진다. 해상도는 256에서 512, 1024로 올라가며 detail을 더 학습하고, 그 뒤 SFT와 선호 최적화와 RL이 자주 나오는 artifact와 기본 미감을 바꾼다. Krea 2의 선택은 한 연구팀의 자기보고이며 다른 데이터 규모에 그대로 옮겨지는 법칙은 아니다.",
      ["학습 데이터", "사전학습", "해상도 단계", "후속 학습"],
    ),
    scene(
      "월드 모델",
      "월드 모델은 시간·행동·검증 고리가 더 필요하다",
      "4절 · 그림 한 장과의 경계",
      "최종 그림",
      [["그림 한 장", "c → x", "muted"], ["다음 상태", "(sₜ, aₜ) → sₜ₊₁", "muted"], ["rollout", "1·32 step 오차"], ["닫힌 고리", "관측으로 다시 계획"]],
      "한 장의 사실감은 다음 장면의 일관성을 **보장하지** 않는다",
      "그림 생성은 조건에 맞는 x를 한 번 만들고 끝난다. 월드 모델은 상태 sₜ와 행동 aₜ에서 다음 상태 sₜ₊₁의 분포를 예측하고, 그 예측이 다음 입력이 되므로 1-step 오차와 32-step rollout 오차를 나눠 본다. 예측 지표가 좋아도 실제 controller가 성공하는지는 관측으로 닫힌 고리에서 따로 확인한다.",
      ["그림 한 장", "다음 상태", "rollout", "닫힌 고리"],
    ),
  ],
};
