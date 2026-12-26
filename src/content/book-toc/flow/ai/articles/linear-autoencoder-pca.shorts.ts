// 장면 1 overview, 장면 2 rank-k, 장면 3 theorem, 장면 4 boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/linear-autoencoder-pca(1권 6부 21장 21.2절). 장 층(chapter:autoencoders)의 "선형·PCA" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "숫자 묶음"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 두 점 (1.0, 0.0)과 (0.8, 0.2)이다.
 * 숫자는 모두 글에 있는 값이다: 평균 (0.9, 0.1), 중심화한 두 점 (0.1, −0.1)·(−0.1, 0.1), 직선 x₂=−x₁, rank-1 복원 오차 0,
 * E=(1,−1)ᵀ·D=(0.5,−0.5)(가정)와 z=0.2, M=ED의 rank 1, 버린 거리² 합 0.02·0.04·0, σ₁=0.2·σ₂=0.
 * 질문 하나: 복원 모델은 언제 PCA와 같아질까?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "오토인코더"], origin: { x: 222, y: 99 } } as const;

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
  id: "flow-linear-pca",
  tag: "선형 복원과 PCA",
  question: "복원 모델은 언제 PCA와 같아질까?",
  scenes: [
    scene(
      "개요",
      "평균을 빼면 두 점이 한 직선 위에 놓인다",
      "1절 · 두 점과 한 직선",
      "두 점",
      [["평균 빼기", "(0.9, 0.1)을 뺌"], ["한 직선", "x₂=−x₁ 위"], ["복원 오차 0", "rank-1로 충분"]],
      "이 예의 두 점은 **한 직선** 위라 오차가 0이다",
      "숫자 묶음의 두 점 (1.0, 0.0)과 (0.8, 0.2)에서 평균 (0.9, 0.1)을 빼면 (0.1, −0.1)과 (−0.1, 0.1)이 된다. 두 점이 모두 x₂=−x₁ 직선 위에 있어 rank-1 복원 오차는 0이다. 그렇다고 모든 오토인코더가 PCA와 같아지는 것은 아니다.",
      ["숫자 묶음", "평균 빼기", "한 직선", "복원 오차 0"],
    ),
    scene(
      "rank-k",
      "두 행렬을 곱하면 rank가 k 이하인 행렬 하나가 된다",
      "2절 · 두 행렬을 하나로",
      "중심화한 두 점",
      [["두 행렬 E·D", "2칸→1칸→2칸"], ["M=ED", "rank가 1 이하"], ["M 하나 고르기", "E·D를 바꿔도 같음"]],
      "중간 좌표 수 **k**가 합성 행렬 rank의 상한이다",
      "중심화한 숫자 묶음은 E를 지나 숫자 하나 z=0.2가 되고 D를 지나 (0.1, −0.1)로 되살아난다. 두 행렬을 먼저 곱한 M=ED는 중간 좌표가 하나뿐이라 rank가 1 이하이다. E를 두 배, D를 절반으로 바꿔도 M은 같아서 최적화는 M 하나를 고르는 문제가 된다.",
      ["숫자 묶음", "두 행렬 E·D", "M=ED", "M 하나 고르기"],
    ),
    scene(
      "정리",
      "SVD에서 큰 방향 k개를 남기면 버리는 양이 가장 적다",
      "3절 · PCA와 만나는 지점",
      "버린 거리²",
      [["직선 각도 돌리기", "0.02·0.04·0"], ["SVD 분해", "σ₁=0.2, σ₂=0"], ["같은 부분공간", "PCA의 방향 k개"]],
      "일치하는 것은 **부분공간**이고 좌표까지는 아니다",
      "숫자 묶음의 직선 각도를 돌리면 버린 거리 제곱의 합이 0.02, 0.04, 0으로 달라지고 x₂=−x₁에서 0이 된다. SVD로 나누면 σ₁=0.2, σ₂=0이라 같은 직선이 나온다. 최적 부분공간은 PCA의 방향 k개가 펼치는 부분공간과 같지만 중간 좌표의 값까지 같지는 않다.",
      ["숫자 묶음", "직선 각도 돌리기", "SVD 분해", "같은 부분공간"],
    ),
    scene(
      "경계",
      "전제가 하나라도 바뀌면 이 정리를 그대로 쓸 수 없다",
      "4절 · ReLU, BCE, 중심화 생략",
      "네 전제",
      [["ReLU 넣기", "선형이 아님", "warn"], ["BCE 쓰기", "제곱 오차가 아님", "warn"], ["중심화 생략", "다른 최적화", "warn"]],
      "**전제 하나**가 바뀌면 같은 최적화 문제가 아니다",
      "중심화, 선형, rank-k, 제곱 오차가 모두 갖춰져야 PCA와 일치한다. 숫자 묶음에 ReLU를 넣거나 BCE를 쓰거나 중심화를 생략하면 최적화 문제가 달라진다. 비선형 모델이 곡면을 표현한다는 사실과 latent가 생성 요인을 찾는다는 주장도 별개이다.",
      ["숫자 묶음", "ReLU 넣기", "BCE 쓰기", "중심화 생략"],
    ),
  ],
};
