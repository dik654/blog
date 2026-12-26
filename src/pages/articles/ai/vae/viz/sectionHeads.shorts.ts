import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 3개: vae-loss, training, applications.
 * overview·ae-vs-vae·reparam-trick은 절 안의 기존 Viz(VaeTrainingPathViz, LatentContractViz, ReparamPathViz)가 h2 바로 아래에서 절 전체를 보인다.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 가는 형식이다.
 * 값은 모두 본문에 있는 것이다: 복원 BCE와 Gaussian 계수 1/(2s²), μ=0·σ²=1인 축의 KL 기여 0, ELBO와 log p(x)의 차이 KL(q‖true posterior),
 * 두 축의 KL (0.40, 0.30)과 (0.001, 0.002), K=1이면 ELBO.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: SLOTS[i].x,
        y: SLOTS[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      const diagram: ShortDiagram = {
        nodes,
        edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }],
        highlight: nodes.slice(before).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return {
        label,
        title,
        subtitle,
        diagram,
        takeaway,
        narration,
        mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const VAE_LOSS_HEAD_SHORT: ShortExplainerSpec = { id: "vae-head-loss", ...head("두 비용", "복원과 KL을 한 식에 묶으면 무엇이 정해질까?", [
  ["복원 비용", "−log p(x|z)"],
  ["KL 비용", "축마다 더함"],
  ["ELBO", "복원 − KL"],
  ["하한", "log p(x) 이하"],
  ["차이", "KL(q‖참 사후)"],
], [
  [3, "비용", "복원 비용에서 KL 비용을 빼면 ELBO이다", "ELBO 절 · 두 비용", "**복원 비용**은 선택한 likelihood에서 나온다", "복원 비용은 임의로 고른 거리가 아니라 −log p(x|z)이다. Bernoulli에서는 BCE가 되고 분산을 고정한 Gaussian에서는 계수 1/(2s²)가 붙은 MSE가 된다. KL 비용은 축마다 더하며 μ=0이고 σ²=1인 축의 기여는 0이다. 복원 항에서 KL 비용을 뺀 값이 ELBO이다."],
  [4, "하한", "ELBO는 log p(x)의 하한이다", "ELBO 절 · Jensen 부등식", "ELBO는 계산할 수 없는 log p(x)의 **하한**이다", "log p(x)는 z를 적분해야 해서 직접 계산하기 어렵다. 근사 분포 q를 도입해 Jensen 부등식을 적용하면 계산 가능한 하한이 나오고 학습 코드는 보통 그 음수를 최소화한다."],
  [5, "차이", "하한과 log p(x)의 차이는 KL(q‖참 사후)이다", "ELBO 절 · q가 다가가면", "q가 참 사후 분포와 같으면 **차이**가 0이다", "ELBO와 log p(x)의 차이는 KL(q‖참 사후)이다. q가 참 사후 분포에 다가갈수록 하한이 조여지고 같아지면 일치한다. 복원만 높이려다 KL이 더 크게 늘면 ELBO는 도로 내려간다."],
]) };

export const TRAINING_HEAD_SHORT: ShortExplainerSpec = { id: "vae-head-training", ...head("진단", "ELBO가 개선돼도 latent를 쓰는지 어떻게 확인할까?", [
  ["한 번 갱신", "두 비용으로"],
  ["축별 KL", "A 0.40·0.30"],
  ["z 교체", "prior sample로"],
  ["collapse", "KL 거의 0"],
  ["IWAE", "K=1이면 ELBO"],
], [
  [3, "교체", "갱신이 끝나도 축별 KL과 z 교체로 latent 사용을 본다", "학습 절 · checkpoint A와 B", "**한 번 갱신**만으로는 latent를 쓰는지 알 수 없다", "한 번 갱신은 복원 비용과 KL을 더해 인코더와 디코더를 함께 바꾼다. 그래도 ELBO가 개선됐다는 사실만으로 원하는 representation이 생겼다고 판단하지는 못한다. checkpoint A의 축별 KL은 (0.40, 0.30)이고 B는 (0.001, 0.002)이며, B에서 z 교체로 prior sample을 넣어도 복원이 같은지 본다."],
  [4, "collapse", "KL이 0에 가깝고 교체에 둔감하면 collapse를 의심한다", "학습 절 · 확정은 아니다", "**collapse**는 의심일 뿐 작은 rate로 충분한 task도 있다", "KL이 거의 0이고 z를 바꿔도 복원이 같으면 collapse를 먼저 의심한다. 다만 작은 rate만으로 충분한 task나 일부 축만 쓰는 경우가 있어 평균 KL 하나로 확정하지는 않는다."],
  [5, "IWAE", "더 조인 bound는 K개 weight의 평균이다", "학습 절 · K=1이면 ELBO", "**IWAE**는 K=1에서 ELBO와 같다", "IWAE는 같은 인코더에서 latent를 K번 뽑아 importance weight 평균의 log로 bound를 만든다. K=1이면 ELBO이고 K가 커지면 대체로 조여지지만 q가 놓친 영역은 K를 늘려도 복구되지 않는다."],
]) };

export const APPLICATIONS_HEAD_SHORT: ShortExplainerSpec = { id: "vae-head-apps", ...head("변형", "VAE의 변형은 무엇을 바꾸는가?", [
  ["기본 VAE", "연속 posterior"],
  ["β-VAE", "KL에 β를 곱함"],
  ["조건부 VAE", "p(x|c)를 학습"],
  ["VQ-VAE", "discrete code"],
  ["계층형 VAE", "여러 scale"],
  ["잠재 확산", "별도 글에서"],
], [
  [3, "β와 조건", "β-VAE는 KL에 β를 곱하고 조건부 VAE는 조건을 넣는다", "변형 절 · KL 균형과 p(x|c)", "**β-VAE**는 β가 커도 요인 분리를 보장하지 않는다", "기본 VAE는 연속 posterior와 ELBO를 쓴다. β-VAE는 같은 KL에 β를 곱해 rate–distortion 균형을 바꾸지만 β를 크게 했다는 사실만으로 사람이 원하는 요인이 분리되지는 않는다. 조건부 VAE는 label이나 context를 넣어 p(x|c)를 배운다."],
  [4, "코드", "VQ-VAE는 가장 가까운 discrete code를 고른다", "변형 절 · codebook", "**VQ-VAE**는 posterior KL보다 codebook 사용을 점검한다", "VQ-VAE는 Gaussian sample 대신 가장 가까운 discrete code를 고르고 codebook·commitment objective를 따로 쓴다. 그래서 codebook usage와 별도 prior의 품질을 점검해야 한다."],
  [5, "계층", "계층형 VAE는 여러 scale의 latent를 둔다", "변형 절 · 전체와 세부", "**계층형 VAE**는 전체 구조와 세부를 나눠 설명한다", "계층형 VAE는 여러 scale의 latent를 두어 global structure와 local detail을 나눠 설명한다. 변형을 나누는 기준은 prior와 posterior family, decoder likelihood, latent hierarchy를 어떻게 정하느냐이다."],
  [6, "확산", "잠재 확산은 VAE라는 말로 묶지 않는다", "변형 절 · 압축한 latent 위에서", "**잠재 확산**의 압축 부분만 오토인코더이다", "Stable Diffusion 계열은 first-stage autoencoder로 pixel space를 spatial latent로 압축해 diffusion 계산량을 줄인다. 구체적인 regularization과 압축 비율은 model version마다 다시 확인하고, denoising 경로는 Diffusion Models 글에서 이어진다."],
]) };
