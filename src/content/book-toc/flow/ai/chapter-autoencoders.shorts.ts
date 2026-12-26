import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 6부 21장 ‘오토인코더와 표현 읽기’ 흐름. 부 층 `순차·표현` 칸(C1·R0)의 확대다: zoom.origin이 그 상자 가운데(222, 25)이고 경로는 "1권 이론 › 필요할 때 읽는 주제 › 오토인코더"이다.
 * 장면 i ↔ 본문 글: 21.1 autoencoder, 21.2 linear-autoencoder-pca, 21.3 denoising-masked-autoencoders, 21.4 sparse-autoencoder (맨 앞 장면은 도입, target null). 더 읽기 글은 제외했다.
 * 숫자는 글에 있는 값만 썼다: 21.1은 [1.0, 0.0, 0.8, 0.2] 네 숫자와 두 숫자 통로, 21.2는 두 점 (1.0, 0.0)·(0.8, 0.2)과 rank-1 오차 0, 21.3은 같은 네 숫자에서 셋째 값 숨기기, 21.4는 숫자 없이 소수 feature 방향.
 * 주인공 ‘숫자 묶음’은 네 숫자 [1.0, 0.0, 0.8, 0.2]를 담은 분홍 원 점이다. 이 장에서는 줄어들었다가 복원되고(21.1~21.3), 마지막에는 LLM 내부 activation이 되어 사전으로 읽힌다(21.4).
 * 무대 틀: 상자 5개를 시계 방향 한 길로 모두 처음부터 놓는다(숫자 묶음 C0·R0 → 오토인코더 C1·R0 → 선형·PCA C1·R1 → 손상 복원 C0·R1 → 희소 AE C0·R2). 장면은 도입 1 + 글 4 = 5개로 한도 9 안이다.
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "오토인코더"], origin: { x: 222, y: 25 } } as const;

const SLOTS = [
  { id: "bundle", label: "숫자 묶음", x: C[0], y: R[0] },
  { id: "ae", label: "오토인코더", x: C[1], y: R[0] },
  { id: "pca", label: "선형·PCA", x: C[1], y: R[1] },
  { id: "denoise", label: "손상 복원", x: C[0], y: R[1] },
  { id: "sparse", label: "희소 AE", x: C[0], y: R[2] },
] as const;

const ROLES = ["줄였다 복원", "직선으로 복원", "가려도 복원", "내부를 사전으로"];

/** index번째 칸을 켠다(0이면 도입). activeRole은 켜진 칸의 role과 숫자 묶음의 role을 바꾼다. */
function scene(index: number, bundleRole: string, activeRole?: string) {
  const nodes = SLOTS.map((slot, i): ShortNode => {
    if (i === 0) return { ...slot, role: bundleRole, tone: "base" };
    return { ...slot, role: i === index && activeRole ? activeRole : ROLES[i - 1], tone: i === index ? "accent" : "muted" };
  });
  const edges = SLOTS.slice(1, index + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: last ? [{ ...last, kind: "request" as const }] : [],
    zoom: ZOOM,
    highlight: [SLOTS[index].id],
  };
}

export const AUTOENCODERS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-autoencoders",
  tag: "21장 오토인코더",
  question: "입력을 줄였다가 되살리는 모델은 무엇을 배우고, 그 표현을 어떻게 읽을까?",
  scenes: [
    {
      label: "숫자 묶음",
      title: "숫자 묶음을 좁은 통로로 줄였다 되살리며 표현을 배운다",
      subtitle: "장의 흐름: 오토인코더에서 희소 오토인코더까지",
      diagram: scene(0, "입력"),
      takeaway: "**숫자 묶음**을 줄였다 되살리는 데서 표현이 나온다",
      narration: "이 장은 입력을 줄였다가 되살리는 오토인코더 하나로 시작한다. 같은 모델을 선형으로 제한하면 PCA와 만나고, 입력을 일부러 손상하면 가려진 부분을 복원하는 법을 배운다. 마지막으로 거대한 언어 모델 내부의 값을 같은 구조로 읽는다.",
      mentions: ["숫자 묶음", "오토인코더"],
    },
    {
      label: "오토인코더",
      title: "네 숫자를 두 숫자로 줄였다가 입력과 같은 네 숫자로 되살린다",
      subtitle: "21.1절 · 좁은 통로와 복원 오차",
      diagram: scene(1, "[1.0, 0.0, 0.8, 0.2]", "4개를 2개로"),
      takeaway: "**오토인코더**는 입력 자체를 정답으로 삼아 좁은 통로를 지나게 한다",
      narration: "정답 표시가 없으니 복원할 자료 [1.0, 0.0, 0.8, 0.2] 자체가 비교 대상이다. 앞의 계산이 네 숫자를 두 숫자로 줄이고, 뒤의 계산이 두 숫자만 보고 네 숫자를 되살린다. 복원이 입력과 얼마나 다른지가 학습의 신호가 된다. 중간의 좁은 통로 때문에 입력을 그대로 복사하지 못한다.",
      mentions: ["오토인코더"],
    },
    {
      label: "선형·PCA",
      title: "두 점 (1.0, 0.0)과 (0.8, 0.2)는 직선 하나로 오차 없이 복원된다",
      subtitle: "21.2절 · 선형으로 제한하면 PCA와 같은 부분공간",
      diagram: scene(2, "점 둘", "두 점과 한 직선"),
      takeaway: "**선형·PCA**는 선형 오토인코더의 최적 통로가 주성분 부분공간이라는 정리다",
      narration: "앞 글의 네 숫자를 두 점 (1.0, 0.0)과 (0.8, 0.2)로 묶으면 두 점이 한 직선 위에 놓여 복원 오차가 0이다. 자료의 평균을 빼고, 계산을 선형으로 제한하고, 통로의 차원을 정하고, 제곱 오차를 쓰면 최적 부분공간이 PCA의 주성분 부분공간과 일치한다. 이 가운데 하나라도 바꾸면 정리를 그대로 쓸 수 없다.",
      mentions: ["선형·PCA"],
    },
    {
      label: "손상 복원",
      title: "셋째 값을 숨긴 입력을 넣고 값이 다 남은 원본과 비교한다",
      subtitle: "21.3절 · 입력과 정답을 일부러 다르게 두기",
      diagram: scene(3, "셋째 값 숨김", "가려도 복원"),
      takeaway: "**손상 복원**은 가려진 입력에서 원본을 되살리게 한다",
      narration: "원본 [1.0, 0.0, 0.8, 0.2]에서 셋째 값을 숨긴다. 인코더는 숨긴 입력만 보지만 복원 결과는 값이 모두 남은 원본과 비교한다. 입력과 정답이 어긋나니 손상본을 그대로 복사하는 길이 막힌다. 그림을 조각으로 나눠 보이는 조각만 계산하는 마스크 방식도 같은 생각이고, 무엇을 바꿀지 고르는 것이 이 글의 마지막 질문이다.",
      mentions: ["손상 복원"],
    },
    {
      label: "희소 AE",
      title: "언어 모델 내부 값을 소수의 특징 방향으로 복원해 읽는다",
      subtitle: "21.4절 · 학습된 모델 안을 사전으로 읽기",
      diagram: scene(4, "내부 activation", "소수 방향의 합"),
      takeaway: "**희소 AE**는 내부 값을 켜진 몇 개의 특징 방향으로 설명한다",
      narration: "희소 오토인코더(SAE)는 이미 학습된 언어 모델을 고정한 채 내부 activation을 모아, 더 큰 사전의 소수 특징 방향으로 복원한다. 이 특징은 모델에 원래 등록된 개념 이름이 아니라 특정 자료와 위치에서 학습된 좌표다. 모델이 실제 계산에 쓰는지는 개입으로 확인해야 하고, 복원이 잘 되어도 모델의 완전한 설명서는 아니다.",
      mentions: ["희소 AE"],
    },
  ].map(withBranches("autoencoders")),
};
