import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 6부 25장 ‘디퓨전과 이미지 생성 모델’ 흐름. 부 층 `생성` 칸(C0·R1)의 확대다: zoom.origin이 그 상자 가운데(66, 99)이고 경로는 "1권 이론 › 필요할 때 읽는 주제 › 디퓨전과 이미지 생성 모델"이다.
 * 장면 i ↔ 본문 글: 25.1 diffusion-models, 25.2 diffusion-continuous-time, 25.3 latent-diffusion-guidance, 25.4 diffusion-transformer-architecture, 25.5 modern-image-model-stack (맨 앞 장면은 도입, target null). 더 읽기 글은 제외했다.
 * 숫자는 글에 있는 값만 썼다: 25.1은 β₁=0.1·β₂=0.2에서 ᾱ₂=0.72, 25.2는 직선 경로 xₜ=(1−t)x₀+tx₁와 Euler 20 step=20 NFE, 25.3은 512×512 → 64×64 latent(위치 수 262,144 → 4,096)와 εu=2·εc=1.5, 25.4는 64×64 latent를 2×2 patch로 잘라 1024 token(4×4면 256), 25.5는 256→512→1024 해상도 단계.
 * 주인공 ‘잡음 낀 그림’은 잡음이 섞인 그림 한 장(xₜ)을 담은 분홍 원 점이다. 25.1에서 잡음이 섞이고 복원 방향을 묻고, 25.2에서 경로를 따라 움직이고, 25.3에서 작은 latent로 줄고, 25.4에서 token이 되고, 25.5에서 시스템 부품 사이를 지나 그림이 된다.
 * 무대 틀: 상자 6개를 지그재그 한 길로 모두 처음부터 놓는다(잡음 낀 그림 C0·R0 → 손상과 복원 C1·R0 → 연속시간 C1·R1 → 잠재공간 C0·R1 → 복원기 구조 C0·R2 → 전체 조립 C1·R2). 장면은 도입 1 + 글 5 = 6개로 한도 9 안이다.
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "디퓨전과 이미지 생성 모델"], origin: { x: 66, y: 99 } } as const;

const SLOTS = [
  { id: "noisy", label: "잡음 낀 그림", x: C[0], y: R[0] },
  { id: "corrupt", label: "손상과 복원", x: C[1], y: R[0] },
  { id: "continuous", label: "연속시간 전송", x: C[1], y: R[1] },
  { id: "latent", label: "잠재공간 생성", x: C[0], y: R[1] },
  { id: "denoiser", label: "복원기 구조", x: C[0], y: R[2] },
  { id: "stack", label: "전체 조립", x: C[1], y: R[2] },
] as const;

const ROLES = ["잡음 섞기와 복원", "경로와 수치 오차", "작은 격자에서 생성", "격자를 token으로", "부품을 한 줄로"];

/** index번째 칸을 켠다(0이면 도입). activeRole은 켜진 칸의 role과 잡음 낀 그림의 role을 바꾼다. */
function scene(index: number, pictureRole: string, activeRole?: string) {
  const nodes = SLOTS.map((slot, i): ShortNode => {
    if (i === 0) return { ...slot, role: pictureRole, tone: "base" };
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

export const DIFFUSION_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-diffusion",
  tag: "25장 디퓨전",
  question: "잡음을 걷어 어떻게 그릴까?",
  scenes: [
    {
      label: "잡음 낀 그림",
      title: "잡음이 섞인 그림 한 장에서 시작해 걷어 내는 법을 따라간다",
      subtitle: "장의 흐름: 손상과 복원에서 전체 조립까지",
      diagram: scene(0, "잡음 낀 그림"),
      takeaway: "**잡음 낀 그림** 한 장이 장 전체를 지나간다",
      narration: "이 장은 잡음이 섞인 그림 한 장에서 시작한다. 먼저 잡음을 섞고 되돌리는 원리를 보고, 같은 원리를 연속 시간의 경로로 다시 쓴다. 그다음 그림을 작은 격자로 줄여 생성하고, 그 격자를 token으로 읽는 복원기를 거쳐, 부품이 한 줄로 조립된 오늘날의 이미지 모델에 닿는다.",
      mentions: ["잡음 낀 그림"],
    },
    {
      label: "손상과 복원",
      title: "β₁=0.1, β₂=0.2에서 원본 신호의 분산은 ᾱ₂=0.72배가 된다",
      subtitle: "25.1절 · 학습용 잡음 쌍과 반복 복원",
      diagram: scene(1, "원본 + 잡음", "ᾱ₂=0.72"),
      takeaway: "**손상과 복원**은 학습용 잡음 쌍을 만들고 복원 방향을 묻는다",
      narration: "학습에서는 원본에 잡음을 섞은 쌍을 한 번에 만든다. 남은 신호 분산의 비율은 0.9×0.8=0.72이고 잡음 분산은 0.28이다. 따라서 원본에 √0.72를, 표준 잡음에 √0.28을 곱해 더한다. 생성할 때는 이 과정을 거꾸로 돌려 같은 신경망을 여러 번 부른다. 학습의 한 번과 생성의 여러 번은 서로 다른 계산이다.",
      mentions: ["손상과 복원"],
    },
    {
      label: "연속시간 전송",
      title: "같은 복원을 연속 시간의 경로로 다시 쓰고 수치 오차를 센다",
      subtitle: "25.2절 · 무작위 경로와 결정적 경로",
      diagram: scene(2, "경로 위의 점", "Euler 20회 호출"),
      takeaway: "**연속시간 전송**은 잡음에서 그림까지의 이동을 방정식으로 쓴다",
      narration: "잡음을 섞는 과정을 연속 시간으로 쓰면 복원은 무작위가 낀 경로와 무작위 없는 경로 둘로 나뉜다. 직선 경로 xₜ=(1−t)x₀+tx₁에서는 움직이는 속도가 x₁−x₀로 정해진다. 신경망을 몇 번 부르는지는 풀이기에 따라 다르다. 이 예에서 Euler는 20걸음에 20번, Heun은 10걸음에 20번 호출한다.",
      mentions: ["연속시간 전송"],
    },
    {
      label: "잠재공간 생성",
      title: "512×512 그림을 64×64 격자로 줄인 뒤 거기서 생성한다",
      subtitle: "25.3절 · 압축 공간과 조건 방향",
      diagram: scene(3, "64×64 격자", "위치 4,096개"),
      takeaway: "**잠재공간 생성**은 줄인 격자에서 잡음을 걷고 조건 방향을 더한다",
      narration: "그림을 8배 줄이면 위치가 262,144개에서 4,096개로 64배 줄어든다. 복원은 이 작은 격자에서 반복한다. 조건을 넣은 예측 εc=1.5와 넣지 않은 예측 εu=2의 차이를 w배 키워 더하면, w=1에서 1.5, w=3에서 0.5가 되어 조건 방향이 강해진다. 줄이면서 버린 세부는 복원으로 되찾지 못한다.",
      mentions: ["잠재공간 생성"],
    },
    {
      label: "복원기 구조",
      title: "64×64 격자를 2×2로 잘라 1024개 token으로 읽는다",
      subtitle: "25.4절 · Transformer 복원기",
      diagram: scene(4, "64×64 격자", "2×2로 1024개"),
      takeaway: "**복원기 구조**는 격자를 token으로 바꾸고 시간·조건으로 계산을 조절한다",
      narration: "복원기는 잡음 낀 격자와 시간, 조건을 받아 같은 모양의 예측을 낸다. 64×64 격자를 2×2 조각으로 자르면 32×32, 즉 1024개 token이 되고 4×4로 자르면 256개로 줄어든다. 조각이 클수록 attention 비용은 줄지만 한 token이 뭉치는 공간이 넓어진다. 시간 조건은 블록의 계산 규모와 이동을 바꾼다.",
      mentions: ["복원기 구조"],
    },
    {
      label: "전체 조립",
      title: "조건 인코더·압축기·복원기·풀이기를 한 줄로 이어 그림 한 장을 낸다",
      subtitle: "25.5절 · 부품 경계와 학습 단계",
      diagram: scene(5, "복원할 격자", "256→512→1024"),
      takeaway: "**전체 조립**은 부품마다 넘기는 값의 경계를 따로 적는다",
      narration: "사용자가 보기에는 모델 하나지만 실제로는 문장을 읽는 인코더, 그림을 줄이고 되살리는 압축기, 격자를 갱신하는 복원기, 경로를 적분하는 풀이기가 이어진다. 해상도도 256에서 512, 1024로 단계를 올려 학습한다. 그래서 품질이 달라졌을 때 어느 부품 때문인지를 부품별로 나눠 확인해야 한다.",
      mentions: ["전체 조립"],
    },
  ].map(withBranches("diffusion")),
};
