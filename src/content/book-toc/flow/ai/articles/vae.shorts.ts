// 장면 1 overview, 장면 2 ae-vs-vae, 장면 3 reparam-trick, 장면 4 vae-loss, 장면 5 training, 장면 6 applications
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/vae(1권 6부 23장 23.4절). 장 층(chapter:generative-basics)의 "VAE" 칸(C0·R2)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(6개, 순서 그대로): 위 주석의 목록과 같다. paper-aevb는 overview 안의 인용 블록이라 절이 아니다.
 * 무대 틀: 주인공 "관측값 x"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고, 이 글이 따라가는 값은 x=[1,0]이다.
 * 첫 장면은 장 층의 해당 장면 상태(관측값 x, "VAE" 칸이 켜짐)와 이어진다. 칸의 role "KL 0.40, 0.30"은 5장면의 checkpoint A 값이다.
 * 숫자는 모두 글에 있는 값이다: x=[1,0], μ=[1,−0.5], log σ²=[0,−1.386], σ=[1,0.5], ε=[0.5,−1], z=[1.5,−1], 디코더 π=[0.8,0.3],
 * 복원 약 0.58과 KL 약 0.94와 합 약 1.52, Gaussian 분산 s²=0.1이면 복원 0.65, 배치 32와 잠재 차원 16이면 32×16,
 * 두 축의 KL (0.40, 0.30)과 (0.001, 0.002), K=1이면 ELBO.
 * 질문 하나: 숨은 원인의 분포를 신경망으로 어떻게 학습할까?
 */
const ZOOM = { path: ["1권 이론", "생성 모델의 출발점", "VAE"], origin: { x: 222, y: 247 } } as const;

type Slot = readonly [col: 0 | 1, row: 0 | 1 | 2 | 3];
type Spec = readonly [id: string, label: string, role: string, slot: Slot, tone?: ShortNode["tone"]];
type Edge = readonly [from: string, to: string, opts?: { label?: string; dashed?: boolean; dir?: "none" }];

function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  specs: readonly Spec[],
  edges: readonly Edge[],
  highlight: readonly string[],
  pulse: readonly [from: string, to: string],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = [{ id: "req", label: "관측값 x", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  specs.forEach(([id, l, role, [col, row], tone]) => {
    nodes.push({ id, label: l, role, x: C[col], y: R[row], tone: tone ?? "base" });
  });
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges: edges.map(([from, to, o]) => ({ from, to, ...(o?.label ? { label: o.label } : {}), ...(o?.dashed ? { dashed: true } : {}), ...(o?.dir ? { dir: o.dir } : {}) })),
      pulses: edges.some(([from, to, opts]) => from === pulse[0] && to === pulse[1] && opts?.dir !== "none")
        ? [{ from: pulse[0], to: pulse[1], kind: "payload" as const }]
        : [],
      zoom: ZOOM,
      highlight,
    },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-vae",
  tag: "VAE 한 판",
  question: "숨은 원인을 어떻게 학습할까?",
  scenes: [
    scene(
      "개요",
      "인코더가 분포를 내고 디코더가 복원 확률을 낸다",
      "1절 · 한 번의 학습",
      "x=[1,0]",
      [
        ["s1", "인코더", "μ·log σ²", [1, 0]],
        ["s2", "표본 z", "[1.5, −1]", [1, 1]],
        ["s3", "디코더", "π=[0.8, 0.3]", [0, 1], "accent"],
      ],
      [["req", "s1"], ["s1", "s2"], ["s2", "s3"]],
      ["s3"],
      ["s2", "s3"],
      "**한 점이 아니라 분포**에서 뽑아 복원한다",
      "관측값 x=[1,0]을 인코더에 넣으면 평균 μ=[1,−0.5]와 log σ²=[0,−1.386]이 나온다. 여기서 뽑은 표본 z=[1.5,−1]을 디코더에 넣으면 복원 확률 π=[0.8,0.3]이 된다. 학습은 복원 오차와 KL을 더한 값을 줄이는 쪽으로 인코더와 디코더를 함께 갱신한다.",
      ["관측값 x", "인코더", "표본 z", "디코더"],
    ),
    scene(
      "AE와 차이",
      "오토인코더는 점 하나를, VAE는 분포 하나를 낸다",
      "2절 · latent code에 묻는 질문",
      "x=[1,0]",
      [
        ["s1", "AE의 점", "z=f(x)", [1, 0], "muted"],
        ["s2", "VAE의 분포", "N(μ, σ²)", [0, 1]],
        ["s3", "prior", "N(0, I)", [1, 1], "accent"],
      ],
      [["req", "s1"], ["req", "s2"], ["s2", "s3", { label: "KL" }]],
      ["s3"],
      ["s2", "s3"],
      "분포를 내야 **prior와 비교**할 수 있다",
      "AE의 점은 같은 관측값 x에 늘 같은 z=f(x)라서 점 사이의 빈 자리를 어떻게 복원할지 정해지지 않는다. VAE의 분포는 관측값마다 평균과 분산으로 정해지고 prior와의 KL로 멀어지는 것을 막는다. 그래도 빈틈이 없다거나 각 축이 해석 가능하다는 보장은 없다.",
      ["관측값 x", "AE의 점", "VAE의 분포", "prior"],
    ),
    scene(
      "난수 분리",
      "난수를 입력으로 빼면 z에서 μ와 σ로 길이 열린다",
      "3절 · reparameterization",
      "x=[1,0]",
      [
        ["s1", "μ와 σ", "σ=[1, 0.5]", [1, 0]],
        ["s2", "표본 z", "μ+σ⊙ε", [1, 1], "accent"],
        ["s3", "난수 ε", "[0.5, −1]", [0, 1], "accent"],
      ],
      [["req", "s1"], ["s1", "s2"], ["s3", "s2"]],
      ["s2", "s3"],
      ["s3", "s2"],
      "**난수 ε**는 밖에서 받고 z는 계산으로 만든다",
      "μ와 σ에 상관없이 먼저 뽑은 난수 ε=[0.5,−1]을 입력처럼 두면 표본 z는 μ+σ⊙ε로 계산되어 [1.5,−1]이 된다. 그래서 z에서 μ와 σ로 기울기가 흐르지만 뽑는 일이 남아 있으니 Monte Carlo 잡음은 사라지지 않는다. 배치 32와 잠재 차원 16이면 μ, ε, z는 모두 32×16이다.",
      ["μ와 σ", "표본 z", "난수 ε"],
    ),
    scene(
      "ELBO",
      "복원 약 0.58과 KL 약 0.94를 더해 loss 약 1.52를 만든다",
      "4절 · 두 비용을 한 식에",
      "x=[1,0]",
      [
        ["s1", "복원 비용", "약 0.58", [1, 0]],
        ["s2", "KL 비용", "약 0.94", [0, 1]],
        ["s3", "학습 손실", "약 1.52", [1, 1], "accent"],
      ],
      [["req", "s1"], ["req", "s2"], ["s1", "s3"], ["s2", "s3"]],
      ["s3"],
      ["s2", "s3"],
      "복원 항은 **설정**에 따라 KL과의 비중이 달라진다",
      "근사 사후 분포와 기준 분포 N(0, I) 사이의 KL 비용을 구한다. 표본 하나의 복원 비용 약 0.58에 KL 비용 약 0.94를 더한 학습 손실 약 1.52는 −ELBO의 추정값이다. 가우시안 분산을 0.1로 고정하면 상수항을 뺀 복원 비용은 0.13 ÷ (2 × 0.1) = 0.65다.",
      ["복원 비용", "KL 비용", "학습 손실"],
    ),
    scene(
      "진단",
      "KL이 거의 0이고 z를 바꿔도 같으면 collapse를 의심한다",
      "5절 · 수렴해도 latent를 쓰는지 확인",
      "x=[1,0]",
      [
        ["s1", "A의 KL", "0.40, 0.30", [1, 0]],
        ["s2", "B의 KL", "0.001, 0.002", [1, 1]],
        ["s3", "z 교체", "prior sample", [0, 1]],
        ["s4", "collapse", "먼저 의심", [0, 2], "warn"],
        ["s5", "IWAE", "K=1이면 ELBO", [1, 2], "accent"],
      ],
      [["req", "s1"], ["req", "s2"], ["s2", "s3"], ["s3", "s4"], ["s4", "s5", { dashed: true, dir: "none" }]],
      ["s4", "s5"],
      ["s3", "s4"],
      "평균 KL 하나로 확정하지 말고 **축별 값과 교체**를 본다",
      "A의 KL은 두 축이 (0.40, 0.30)이고 B의 KL은 (0.001, 0.002)이다. B에서 z 교체, 곧 z를 prior sample로 바꿔도 복원이 거의 같다면 collapse를 먼저 의심한다. 작은 rate면 충분한 task도 있으므로 이것만으로 확정하지는 않는다. 별도로 IWAE는 중요도 가중치 K개의 평균에 로그를 취한 뒤 그 기댓값을 하한으로 쓴다. K=1이면 ELBO와 같다.",
      ["A의 KL", "B의 KL", "z 교체", "collapse", "IWAE"],
    ),
    scene(
      "변형",
      "KL의 비중, 조건, 코드북, 잠재 변수의 계층을 바꾸는 방법을 비교한다",
      "6절 · β-VAE에서 VQ-VAE까지",
      "x=[1,0]",
      [
        ["s1", "β-VAE", "KL에 β를 곱함", [1, 0]],
        ["s2", "조건부 VAE", "label을 넣음", [1, 1]],
        ["s3", "VQ-VAE", "discrete code", [0, 1]],
        ["s4", "계층형 VAE", "여러 scale", [0, 2], "accent"],
      ],
      [["req", "s1", { dir: "none" }], ["s1", "s2", { dir: "none" }], ["req", "s3", { dir: "none" }], ["s3", "s4", { dir: "none" }]],
      ["s3", "s4"],
      ["s3", "s4"],
      "공통점은 **잠재 변수와 변분 목적**이고 바뀌는 곳이 다르다",
      "β-VAE는 KL에 β를 곱해 균형을 바꾸지만 β가 크다고 요인이 분리되지는 않는다. 조건부 VAE는 label이나 context를 넣어 p(x|c)를 배우고 VQ-VAE는 연속 분포 대신 discrete code를 고르며 계층형 VAE는 여러 scale의 latent를 둔다. 변형마다 점검할 실패 신호가 다르다.",
      ["β-VAE", "조건부 VAE", "VQ-VAE", "계층형 VAE"],
    ),
  ],
};
