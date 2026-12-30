import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 6부 24장 ‘GAN’ 흐름. 6부는 순서 없는 부라 부 그림이 장을 계열 칸으로 묶는다: 이 장은 계열 `생성` 칸 C0·R1 {23 generative-basics, 24 gan, 25 diffusion, 26 image-model-adaptation}에 속하므로
 * zoom.origin이 그 칸 가운데(66, 99)이고 경로는 "1권 이론 › 필요할 때 읽는 주제 › GAN"이다.
 * 장면 i ↔ 본문 절: 24.1 gan, 24.2 gan-training-dynamics (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값이다: 24.1은 batch 32의 z∈ℝ²와 real 점수 0.8·fake 점수 0.2, D=0.01일 때 기울기 크기 약 0.99,
 * 24.2는 batch 64의 z 64×128·G(z) 64×3×64×64·D logit 64×1, 같은 크기 mode 8개 중 10,000 샘플의 95%가 2개에 몰린 경우.
 * 주인공 ‘잠재 벡터 z’는 23장 ‘관측값 x’ 분홍 원을 이어받되, 이 장에서는 만드는 쪽(G)이 z를 가짜 표본으로 바꾸고 가려내는 쪽(D)이 점수를 매기는 값이다.
 * 무대 틀: 상자 3개를 한 길로 처음부터 놓는다(잠재 벡터 C0·R0 → GAN C1·R0 → 학습 역학 C1·R1). 장면마다 켜지는 칸은 하나다.
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "GAN"], origin: { x: 66, y: 99 } } as const;

const SLOTS = [
  { id: "latent", label: "잠재 벡터 z", x: C[0], y: R[0] },
  { id: "game", label: "GAN", x: C[1], y: R[0] },
  { id: "dynamics", label: "학습 역학", x: C[1], y: R[1] },
] as const;

const ROLES = ["만들고 가려내기", "번갈아 갱신하기"];

/** index번째 칸을 켠다(0이면 도입). */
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

export const GAN_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-gan",
  tag: "24장 GAN",
  question: "확률을 계산하지 않고도 두 신경망의 겨루기만으로 새 표본을 만들 수 있을까?",
  scenes: [
    {
      label: "잠재 벡터 z",
      title: "확률을 직접 매기지 않고 표본만 만드는 길이 GAN의 출발점이다",
      subtitle: "장의 흐름: 만드는 쪽과 가려내는 쪽에서 학습 역학까지",
      diagram: scene(0, "잠재 벡터"),
      takeaway: "**잠재 벡터 z**를 표본으로 바꾸는 쪽과 표본을 가려내는 쪽이 겨룬다",
      narration: "앞 장의 생성 모델은 관측값에 확률을 매기는 규칙이었다. GAN은 확률 값을 내지 않고 쉽게 뽑은 잠재 벡터 z를 데이터 공간의 표본으로 바꾸는 함수만 둔다. 이 표본이 진짜 같은지는 가려내는 쪽 신경망이 점수로 알려 준다. 먼저 두 신경망이 무엇을 계산하는지 보고, 그다음 둘을 번갈아 갱신할 때 학습이 왜 흔들리는지 따라간다.",
      mentions: ["잠재 벡터", "GAN"],
    },
    {
      label: "GAN",
      title: "판별기가 진짜 표본에는 0.8, 생성 표본에는 0.2를 준다",
      subtitle: "24.1절 · 만드는 쪽과 가려내는 쪽이 겨루기",
      diagram: scene(1, "z∈ℝ², 배치 32", "점수 0.8 대 0.2"),
      takeaway: "**GAN**은 확률 대신 표본과 점수만 주고받는다",
      narration: "만드는 쪽은 배치 32개의 잠재 벡터 z를 받아 표본으로 바꾼다. 이 분포의 확률 밀도는 자동으로 계산되지 않는다. 가려내는 쪽은 진짜 표본에 0.8, 가짜 표본에 0.2를 주어 둘을 쉽게 나눈다. 별도 예에서 판별기가 생성 표본을 진짜라고 보는 점수 D가 0.01일 때, 생성 손실 −log D를 판별 로짓으로 미분한 값의 크기는 약 0.99다. 이 구조로 얻는 것은 빠른 생성이고, 정확한 가능도와 수렴 여부는 아직 알 수 없다.",
      mentions: ["GAN", "0.8"],
    },
    {
      label: "학습 역학",
      title: "배치 64의 두 신경망을 번갈아 갱신해도 손실이 줄었다고 수렴한 것은 아니다",
      subtitle: "24.2절 · 번갈아 갱신하고 실패를 진단하기",
      diagram: scene(2, "배치 64, z 64×128", "mode 8개 중 2개"),
      takeaway: "**학습 역학**에서는 손실 감소와 게임 수렴을 따로 판정한다",
      narration: "한 번의 갱신에서는 먼저 가려내는 쪽만 고치고, 다음에는 그 신경망을 통과해 만드는 쪽만 고친다. 배치 64라면 z는 64×128, 표본은 64×3×64×64, 가려내는 쪽의 출력은 64×1로 흐른다. 상대가 계속 움직이므로 손실이 줄어도 게임이 수렴했다는 뜻은 아니다. 같은 크기의 mode 8개 중 표본 10,000개의 95%가 2개에 몰리면 mode collapse를 의심하고, 품질·범위·움직임을 나누어 본다.",
      mentions: ["학습 역학", "mode"],
    },
  ].map(withBranches("gan")),
};
