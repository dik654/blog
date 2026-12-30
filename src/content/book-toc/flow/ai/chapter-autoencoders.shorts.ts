import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 6부 21장 ‘오토인코더와 표현 읽기’ 흐름. 부 층 `순차·표현` 칸(C1·R0)의 확대다: zoom.origin이 그 상자 가운데(222, 25)이고 경로는 "1권 이론 › 필요할 때 읽는 주제 › 오토인코더"이다.
 * 장면 i ↔ 본문 글: 21.1 autoencoder, 21.2 linear-autoencoder-pca, 21.3 denoising-masked-autoencoders, 21.4 sparse-autoencoder (맨 앞 장면은 도입, target null). 더 읽기 글은 제외했다.
 * 숫자는 글에 있는 값만 썼다: 21.1은 [1.0, 0.0, 0.8, 0.2] 네 숫자와 두 숫자 통로, 21.2는 두 점 (1.0, 0.0)·(0.8, 0.2)과 rank-1 오차 0, 21.3은 같은 네 숫자에서 셋째 값 숨기기, 21.4는 숫자 없이 소수 feature 방향.
 * 21.1~21.3은 네 숫자를 묶거나 일부를 가린 예이고, 21.4에는 모델 안에서 꺼낸 벡터를 따로 쓴다.
 * withBranches가 글 네 칸을 오른쪽 열에 정렬한다. 손상 복원과 희소 AE가 받는 입력은 그 왼쪽에 둔다.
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
function scene(index: number, bundleRole: string, activeRole?: string, example?: readonly [string, string]) {
  const nodes = SLOTS.map((slot, i): ShortNode => {
    if (i === 0) return { ...slot, role: bundleRole, tone: "base" };
    if (index === 2 && slot.id === "ae") return { ...slot, role: "두 칸을 한 칸으로", tone: "base" };
    return { ...slot, role: i === index && activeRole ? activeRole : ROLES[i - 1], tone: i === index ? "accent" : "muted" };
  });
  // 손상 복원과 희소 표현은 앞 글의 결과를 받지 않는다. 각자 받은 입력을 같은 줄에 그린다.
  const edges = index ? [{ from: "bundle", to: "ae" }] : [];
  if (index === 2) edges.push({ from: "ae", to: "pca" });
  if (example) {
    nodes.push({ id: "newInput", label: example[0], role: example[1], x: C[0], y: R[index - 1], tone: "base" });
    edges.push({ from: "newInput", to: SLOTS[index].id });
  }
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
      title: "입력을 되살릴 때 모델이 어떤 정보를 남기는지 살펴본다",
      subtitle: "장의 흐름: 오토인코더에서 희소 오토인코더까지",
      diagram: scene(0, "입력"),
      takeaway: "**숫자 묶음**을 줄였다 되살리는 데서 표현이 나온다",
      narration: "숫자 묶음을 좁은 통로에 넣었다가 되살리는 오토인코더로 시작한다. 선형으로 제한한 모델에서는 어떤 직선을 골라 복원하는지 본다. 입력에서 일부를 숨기면 보이는 값으로 빈자리를 채우는 법을 배운다. 마지막 예에서는 언어 모델 안의 값을 넓은 사전에서 고른 몇 가지 특징으로 나타낸다.",
      mentions: ["숫자 묶음", "오토인코더"],
    },
    {
      label: "오토인코더",
      title: "네 자리를 두 자리로 줄였다가 펼치면 각 값이 0.1씩 달라진다",
      subtitle: "21.1절 · 좁은 통로와 복원 오차",
      diagram: scene(1, "[1.0, 0.0, 0.8, 0.2]", "제곱 오차 0.01"),
      takeaway: "**오토인코더**가 원래 자리 수를 되살려도 복원 오차가 남을 수 있다",
      narration: "원본 [1.0, 0.0, 0.8, 0.2]에서 첫째와 셋째, 둘째와 넷째를 각각 평균해 [0.9, 0.1]만 남긴다고 하자. 이 값을 두 번 이어 붙이면 [0.9, 0.1, 0.9, 0.1]이 된다. 네 자리의 제곱 오차를 평균하면 0.01이다. 실제 오토인코더는 복원 오차가 작아지도록 두 계산을 함께 배운다.",
      mentions: ["오토인코더"],
    },
    {
      label: "선형·PCA",
      title: "두 점 (1.0, 0.0)과 (0.8, 0.2)는 직선 하나로 오차 없이 복원된다",
      subtitle: "21.2절 · 선형으로 제한하면 PCA와 같은 부분공간",
      diagram: scene(2, "두 점으로 묶음", "복원 오차 0"),
      takeaway: "**선형·PCA** 예에서는 같은 네 숫자를 두 점으로 보고 직선 하나에 놓는다",
      narration: "이번에는 네 숫자를 두 점 (1.0, 0.0)과 (0.8, 0.2)로 묶는다. 각 점에서 평균 (0.9, 0.1)을 빼면 둘 다 같은 직선 위에 놓인다. 한 좌표만 남겨도 각 점을 정확히 되살릴 수 있다. 평균을 빼고 선형으로 계산하며 통로의 차원을 고정해 제곱 오차를 최소화하면 PCA와 같은 주성분 부분공간을 얻는다. 좌표의 값까지 같을 필요는 없다.",
      mentions: ["선형·PCA"],
    },
    {
      label: "손상 복원",
      title: "셋째 값을 숨긴 입력을 넣고 값이 다 남은 원본과 비교한다",
      subtitle: "21.3절 · 입력과 정답을 일부러 다르게 두기",
      diagram: scene(3, "원래 네 숫자", "원본과 비교", ["손상된 입력", "셋째 값 숨김"]),
      takeaway: "**손상 복원**은 가려진 입력에서 원본을 되살리게 한다",
      narration: "원본 [1.0, 0.0, 0.8, 0.2]에서 셋째 값 0.8을 숨긴다. 인코더는 손상된 입력을 받는다. 정답에는 여전히 0.8이 있다. 손상 복원에서는 입력을 그대로 베껴서는 이 자리를 맞힐 수 없다. 이미지의 일부를 가리는 예에서는 보이는 조각만 인코더에 보낸다.",
      mentions: ["손상 복원"],
    },
    {
      label: "희소 AE",
      title: "언어 모델 내부 값을 소수의 특징 방향으로 복원해 읽는다",
      subtitle: "21.4절 · 학습된 모델 안을 사전으로 읽기",
      diagram: scene(4, "앞의 복원 예", "몇 방향의 합", ["모델 내부 값", "한 토큰의 벡터"]),
      takeaway: "**희소 AE**가 고른 특징이 실제로 어떤 역할을 하는지는 따로 확인한다",
      narration: "이번에는 학습을 마친 언어 모델의 가중치를 고정한 채 모델 내부 값을 읽는다. 희소 AE는 한 토큰에서 얻은 벡터를 넓은 사전 속 몇 방향의 합으로 복원한다. 복원이 잘돼도 각 방향에 붙인 이름이 맞는지는 알 수 없다. 그 방향의 값을 바꿨을 때 출력이 예상대로 달라지는지 살펴본다.",
      mentions: ["희소 AE"],
    },
  ].map(withBranches("autoencoders")),
};
