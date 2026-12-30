import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 6부 23장 ‘생성 모델의 출발점’ 흐름. 6부는 순서 없는 부라 부 그림이 장을 계열 칸으로 묶는다: 이 장은 계열 `생성` 칸 C0·R1 {23 generative-basics, 24 gan, 25 diffusion, 26 image-model-adaptation}에 속하므로
 * zoom.origin이 그 칸 가운데(66, 99)이고 경로는 "1권 이론 › 필요할 때 읽는 주제 › 생성 모델의 출발점"이다.
 * 장면 i ↔ 본문 절: 23.1 generative-theory, 23.2 autoregressive-generative-models, 23.3 latent-variable-generative-models, 23.4 vae (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값이다: 23.1은 확률 .8과 .25에서 likelihood .2·평균 NLL ≈ .805, 23.2는 .6과 .5를 곱한 .3,
 * 23.3은 .15와 .20을 더한 .35, 23.4는 batch 32·d=16과 KL (0.40, 0.30) 대 (0.001, 0.002).
 * 주인공 ‘관측값 x’는 앞 장들의 분홍 원 점을 이어받은 것이고, 이 장에서는 확률이 매겨지고 조건마다 쪼개지고 숨은 원인을 거쳐 VAE의 latent가 되는 값이다.
 * 무대 틀: 상자 5개를 시계 방향 한 길로 처음부터 놓는다(관측값 C0·R0 → 생성 모델 지도 C1·R0 → 자기회귀 C1·R1 → 숨은 원인 C0·R1 → VAE C0·R2). 장면마다 켜지는 칸은 하나다.
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "생성 모델의 출발점"], origin: { x: 66, y: 99 } } as const;

const SLOTS = [
  { id: "observation", label: "관측값 x", x: C[0], y: R[0] },
  { id: "theory", label: "생성 모델 지도", x: C[1], y: R[0] },
  { id: "autoregressive", label: "자기회귀", x: C[1], y: R[1] },
  { id: "latent", label: "숨은 원인", x: C[0], y: R[1] },
  { id: "vae", label: "VAE", x: C[0], y: R[2] },
] as const;

const ROLES = ["확률을 매기기", "앞에서 뒤로 곱하기", "숨은 원인을 더하기", "근사로 학습하기"];

/** index번째 칸을 켠다(0이면 도입). */
function scene(index: number, bundleRole: string, activeRole?: string) {
  const nodes = SLOTS.map((slot, i): ShortNode => {
    if (i === 0) return { ...slot, role: bundleRole, tone: "base" };
    if (index === 4 && slot.id === "latent") return { ...slot, role: "표본 z는 32×16", tone: "base" };
    return { ...slot, role: i === index && activeRole ? activeRole : ROLES[i - 1], tone: i === index ? "accent" : "muted" };
  });
  // 앞 칸의 조건부 확률을 곱하는 방법과 숨은 원인별 몫을 더하는 방법을 대조한다.
  const edges = SLOTS.slice(1, index + 1).map((slot, i) =>
    slot.id === "latent"
      ? { from: "autoregressive", to: "latent", dir: "none" as const, label: "다른 방법" }
      : { from: SLOTS[i].id, to: slot.id },
  );
  const last = edges[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: last && last.dir !== "none" ? [{ from: last.from, to: last.to, kind: "request" as const }] : [],
    zoom: ZOOM,
    highlight: [SLOTS[index].id],
  };
}

export const GENERATIVE_BASICS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-gen-basics",
  tag: "23장 생성",
  question: "확률은 어떻게 매길까?",
  scenes: [
    {
      label: "관측값 x",
      title: "관측값 하나가 아니라 가능한 관측값 전체에 확률을 두는 것이 출발점이다",
      subtitle: "장의 흐름: 생성 모델 지도에서 VAE까지",
      diagram: scene(0, "관측값"),
      takeaway: "**관측값 x**에 확률을 매기는 규칙이 생성 모델이다",
      narration: "이 장의 관측값은 이미지 하나나 토큰 열 하나다. 생성 모델은 학습한 샘플을 베끼는 함수가 아니라 가능한 관측값마다 확률을 두는 규칙이다. 먼저 생성 모델 지도가 어떤 계산을 직접 할 수 있느냐로 갈래를 나눈다. 자기회귀 모델은 확률을 앞에서 뒤로 곱하고, 숨은 원인 모델은 보이지 않는 원인을 더하며, VAE가 그 근사를 신경망으로 학습한다.",
      mentions: ["관측값", "VAE"],
    },
    {
      label: "생성 모델 지도",
      title: "두 조건에서 독립적으로 관측한 값의 확률 .8과 .25를 곱하면 .2다",
      subtitle: "23.1절 · 계산할 수 있는 연산으로 갈래를 나누기",
      diagram: scene(1, "관측값 x", "NLL ≈ .805"),
      takeaway: "**생성 모델 지도**는 필요한 연산을 직접 계산할 수 있는지로 갈래를 가른다",
      narration: "생성 모델은 먼저 무엇이 나올 수 있는지를 정의한다. 서로 다른 조건에서 독립적으로 얻은 두 관측값에 모델이 각각 .8과 .25의 확률을 줬다고 하자. 곱한 likelihood는 .2이고, 로그를 취해 부호를 뒤집고 둘로 나눈 평균 NLL은 약 .805다. 이 점수는 분포의 한 축일 뿐이라 이미지가 자연스러운지까지 알려 주지 않는다. 확률을 직접 계산할 수 있느냐에 따라 자기회귀, 숨은 원인, 흐름, GAN·score로 갈래가 나뉜다.",
      mentions: ["생성 모델 지도", ".805"],
    },
    {
      label: "자기회귀",
      title: "열 (1, 0)이 나올 확률은 .6에 .5를 곱한 .3이다",
      subtitle: "23.2절 · 조건부 확률을 이어 붙이기",
      diagram: scene(2, "열 (1, 0)", "p = .6 × .5 = .3"),
      takeaway: "**자기회귀 모델**은 조건부 확률을 곱해 열 전체의 확률을 만든다",
      narration: "열을 왼쪽부터 한 칸씩 만들면 한 칸의 확률은 앞 칸들이 주어졌을 때의 조건부 확률이다. 첫 값이 1일 확률이 .6이고 그다음 값이 0일 확률이 .5이면 열 (1, 0)의 확률은 .3이다. 두 사건이 같은 경로에서 모두 일어나야 하므로 더하지 않고 곱한다. 학습할 때는 정답 앞부분이 이미 있어 모든 위치를 함께 계산하지만, 생성할 때는 앞 결과를 기다려야 해서 길이만큼 순서대로 뽑는다.",
      mentions: ["자기회귀", ".3"],
    },
    {
      label: "숨은 원인",
      title: "숨은 원인 둘의 몫 .15와 .20을 더하면 관측값의 확률은 .35이다",
      subtitle: "23.3절 · 보이지 않는 원인을 모두 더해 확률 만들기",
      diagram: scene(3, "관측값 x", "p(x) = .35"),
      takeaway: "**숨은 원인 모델**은 가능한 원인마다 가중해 더한다",
      narration: "관측값을 만든 원인 z를 보지 못했으므로 가능한 설명을 모두 가중해 더해야 한다. 원인 0의 확률이 .75이고 거기서 이 관측값이 나올 확률이 .2이면 몫은 .15다. 원인 1은 .25와 .8이어서 .20이다. 둘을 더한 .35가 관측값의 확률이다. 원인이 많아지면 이 합을 구하기 어려워지므로, 계산 가능한 분포로 사후 분포를 대신하고 ELBO라는 하한을 올리는 쪽으로 학습한다.",
      mentions: ["숨은 원인", ".35"],
    },
    {
      label: "VAE",
      title: "배치 32와 차원 16의 텐서로 숨은 원인을 학습하고 KL이 0에 붙지 않는지 본다",
      subtitle: "23.4절 · 인코더·디코더로 ELBO를 학습하기",
      diagram: scene(4, "관측값 32개", "KL 0.40, 0.30"),
      takeaway: "**VAE**는 신경망 인코더로 사후 분포를 근사하고 ELBO를 학습한다",
      narration: "VAE에서 인코더는 사후 분포를 근사하고 디코더는 숨은 원인에서 관측값을 만든다. 관측값 32개를 한 번에 넣고 잠재 차원을 16으로 정한다. 32×16은 평균과 로그 분산, 잡음, 잠재 표본의 크기다. 표본을 뽑는 무작위성은 입력 잡음으로 옮겨 기울기가 지나가게 한다. 다른 예에서 두 차원의 KL이 (0.40, 0.30)인 모델과 (0.001, 0.002)인 모델을 비교한다. 둘째 모델에서 잠재 표본을 사전 분포에서 뽑은 값으로 바꿔도 검증 자료의 복원 결과가 거의 같다면 잠재 변수를 쓰지 않는 현상인 posterior collapse를 의심할 수 있다.",
      mentions: ["VAE", "KL"],
    },
  ].map(withBranches("generative-basics")),
};
