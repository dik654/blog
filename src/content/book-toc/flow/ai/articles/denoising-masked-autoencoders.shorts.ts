// 장면 1 overview, 장면 2 denoising, 장면 3 masking, 장면 4 choice
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/denoising-masked-autoencoders(1권 6부 21장 21.3절). 장 층(chapter:autoencoders)의 "손상 복원" 칸(C0·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "숫자 묶음"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 [1.0, 0.0, 0.8, 0.2]에서 셋째 값을 숨긴 것이다.
 * 숫자는 모두 글에 있는 값이다: 손상본 [1.0, 0.0, □, 0.2], 손상 예시 pixel dropout 20%·Gaussian σ=0.1,
 * 설명용 가정 N=16·숨긴 12·보이는 4(MAE 이미지 recipe의 75%/25%는 글에 따로 있다).
 * 질문 하나: 입력과 정답을 일부러 다르게 하면 복사를 어떻게 막을까?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "오토인코더"], origin: { x: 222, y: 173 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 계산 순서는 기본 화살표로 잇고, 같은 입력을 나눠 쓰거나 두 결과를 합칠 때는 연결을 명시한다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  links?: readonly (readonly [string, string])[] | "alternatives",
) {
  const nodes: ShortNode[] = [{ id: "req", label: "숫자 묶음", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  if (links === "alternatives") {
    // 네 방법이 서로의 출력에 의존하지 않도록 복원 학습에서 직접 갈라진다.
    nodes[0] = { ...nodes[0], y: R[1] };
    nodes[3] = { ...nodes[3], y: R[0] };
  }
  const edges = links === "alternatives"
    ? nodes.slice(1).map(({ id }) => ({ from: "req", to: id }))
    : links
    ? links.map(([from, to]) => ({ from, to }))
    : steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  const active = links === "alternatives" ? nodes.slice(1).map(({ id }) => id) : [last];
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: edges.filter((edge) => active.includes(edge.to)).map((edge) => ({ ...edge, kind: "payload" as const })),
      zoom: ZOOM,
      highlight: active,
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-denoising-masked",
  tag: "손상 복원",
  question: "손상은 복사를 어떻게 막을까?",
  scenes: [
    scene(
      "개요",
      "셋째 값을 숨겨도 정답에는 0.8이 남아 있다",
      "1절 · 입력과 정답을 다르게",
      "네 숫자",
      [["손상본 x̃", "셋째 값 숨김"], ["정답 x", "0.8까지 남음"]],
      "입력과 정답이 다르면 **복사**로는 풀 수 없다",
      "원본 숫자 묶음 [1.0, 0.0, 0.8, 0.2]을 두 벌 준비한다. 한 벌에서는 셋째 값 0.8을 가린다. 인코더가 볼 손상본 x̃는 [1.0, 0.0, □, 0.2]이다. 다른 한 벌은 복원 결과와 비교할 정답 x로 남겨 둔다.",
      ["숫자 묶음", "손상본 x̃", "정답 x"],
      [["req", "s1"], ["req", "s2"]],
    ),
    scene(
      "손상",
      "손상본을 넣고 원본과 비교해 오차를 잰다",
      "2절 · 손상본에서 원본으로",
      "원본 x",
      [["손상 규칙 q", "원본에서 손상본"], ["손상본 x̃", "인코더 입력"], ["원본과 비교", "복원 오차 계산"]],
      "손상은 **규칙**으로 정하고 정답은 원본으로 고정한다",
      "원본 숫자 묶음 x에 손상 규칙 q를 적용한다. 픽셀을 20% 확률로 지우거나 표준편차가 0.1인 가우스 잡음을 더하는 예가 있다. 손상본 x̃를 인코더에 넣고 디코더의 출력을 원본과 비교한다.",
      ["숫자 묶음", "손상 규칙 q", "손상본 x̃", "원본과 비교"],
      [["req", "s1"], ["s1", "s2"], ["s2", "s3"], ["req", "s3"]],
    ),
    scene(
      "마스킹",
      "보이는 네 조각을 넣고 숨긴 열두 조각에서 복원 오차를 잰다",
      "3절 · 보이는 조각만 계산",
      "이미지",
      [["16조각", "N=16 (가정)"], ["보이는 4조각", "인코더 입력"], ["숨긴 12조각", "오차 계산 위치"]],
      "**보이는 4조각**은 인코더의 입력이고 **숨긴 12조각**은 오차를 재는 위치다",
      "이번에는 숫자 묶음 대신 이미지를 16조각으로 나눈다고 하자. 그중 75%를 가린다. 보이는 4조각만 인코더에 넣고 숨긴 12조각의 자리에서만 복원 오차를 구해 평균한다. 이 가림 비율은 이미지 예의 가정이다.",
      ["숫자 묶음", "16조각", "보이는 4조각", "숨긴 12조각"],
      [["req", "s1"], ["s1", "s2"], ["s1", "s3"]],
    ),
    scene(
      "선택",
      "같은 복원 문제에서 네 방법이 무엇을 바꾸는지 비교한다",
      "4절 · 무엇을 바꿀까",
      "복원 학습",
      [["Denoising", "입력 손상"], ["Masked AE", "가림·계산 범위"], ["희소 AE", "활성 수 제한"], ["VAE", "사후분포·사전"]],
      "**복원 학습**에 쓰는 입력과 계산 범위, 잠재값의 조건을 각각 비교한다",
      "숫자 묶음을 복원하는 네 가지 방법을 비교한다. Denoising은 입력을 손상시키고 정답은 깨끗한 원본으로 둔다. Masked AE는 가린 구역과 인코더가 계산할 범위를 함께 정한다. 희소 AE는 한 번에 켜질 특징을 제한한다. VAE는 중간값을 나타내는 데 근사 사후분포와 사전분포를 쓴다.",
      ["숫자 묶음", "Denoising", "Masked AE", "희소 AE", "VAE"],
      "alternatives",
    ),
  ],
};
