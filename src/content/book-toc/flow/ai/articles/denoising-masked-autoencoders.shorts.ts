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

/** 숫자 묶음(req)에서 시작해 s1→s2→s3→s4로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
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
  const nodes: ShortNode[] = [{ id: "req", label: "숫자 묶음", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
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
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "payload" as const }],
      zoom: ZOOM,
      highlight: [last],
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
      "숫자 묶음 [1.0, 0.0, 0.8, 0.2]에서 셋째 값을 숨긴 손상본 x̃는 [1.0, 0.0, □, 0.2]이고 encoder는 이것만 본다. 복원 결과와 비교하는 정답 x는 값이 모두 남은 원본이다. 그래서 손상본을 그대로 복사하는 길이 막힌다.",
      ["숫자 묶음", "손상본 x̃", "정답 x"],
    ),
    scene(
      "손상",
      "손상본을 넣고 원본과 비교해 오차를 잰다",
      "2절 · 손상본에서 원본으로",
      "원본 x",
      [["손상 규칙 q", "원본에서 손상본"], ["손상본 x̃", "encoder 입력"], ["원본과 비교", "오차는 x와 잼"]],
      "손상은 **규칙**으로 정하고 정답은 원본으로 고정한다",
      "숫자 묶음 x에서 손상 규칙 q가 손상본 x̃를 뽑는다. 예시는 pixel dropout 20%나 Gaussian σ=0.1이다. encoder는 x̃만 보고 decoder 출력은 원본 x와 비교하므로 손상 자체를 복사하면 오차가 줄지 않는다.",
      ["숫자 묶음", "손상 규칙 q", "손상본 x̃", "원본과 비교"],
    ),
    scene(
      "마스킹",
      "보이는 조각만 encoder에 보내고 숨긴 조각에서만 오차를 잰다",
      "3절 · 보이는 조각만 계산",
      "이미지",
      [["16조각", "N=16 (가정)"], ["보이는 4조각", "encoder 입력"], ["숨긴 12조각", "오차만 계산"]],
      "**보이는 조각**만 계산하면 encoder 일이 줄어든다",
      "숫자 묶음을 이미지 조각으로 나눈 16조각 가운데 12조각을 숨긴다(가정). 무거운 encoder에는 보이는 4조각만 보내고, 오차는 숨긴 12조각 위치에서만 평균한다. 보이던 4조각은 오차에 들어가지 않는다.",
      ["숫자 묶음", "16조각", "보이는 4조각", "숨긴 12조각"],
    ),
    scene(
      "선택",
      "입력, 계산 범위, 활성 수, 코드 중 무엇을 바꿀지 고른다",
      "4절 · 무엇을 바꿀까",
      "복원 학습",
      [["Denoising", "입력 손상"], ["Masked AE", "가림·계산 범위"], ["희소 AE", "활성 수 제한"], ["VAE", "사후분포·사전"]],
      "바꿀 곳이 다르면 **쓰는 방법**도 다르다",
      "숫자 묶음의 복원 학습에서 Denoising은 입력 손상만 바꾸고 정답은 그대로 둔다. Masked AE는 가려진 구역과 encoder 계산 범위를 함께 바꾼다. 희소 AE는 잠재 활성 수를 제한하고, VAE는 정해진 코드 대신 사후분포와 사전분포를 도입한다.",
      ["숫자 묶음", "Denoising", "Masked AE", "희소 AE", "VAE"],
    ),
  ],
};
