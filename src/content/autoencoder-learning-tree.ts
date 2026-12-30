export type AutoencoderLearningTrack = "concept" | "practice";

export type AutoencoderLearningNodeId =
  | "autoencoder"
  | "linear-pca"
  | "denoising-masked"
  | "sparse-autoencoder"
  | "anomaly-decision";

export interface AutoencoderLearningNode {
  id: AutoencoderLearningNodeId;
  href: string;
  shortTitle: string;
  track: AutoencoderLearningTrack;
  parentHref: string;
  parentLabel: string;
  question: string;
  closure: string;
  conceptAnchors?: readonly { href: string; label: string }[];
}

export const AUTOENCODER_LEARNING_NODES: readonly AutoencoderLearningNode[] = [
  {
    id: "autoencoder",
    href: "/cs/ai/autoencoder#overview",
    shortTitle: "Autoencoder 전체 지도",
    track: "concept",
    parentHref: "/cs/ai/deep-learning-overview",
    parentLabel: "딥러닝 전체 지도",
    question:
      "입력 자체를 정답으로 삼아 복원할 때, 무엇을 제한해야 입력을 그대로 복사하지 않고 중간 표현을 배울까?",
    closure:
      "입력을 더 좁은 중간 표현으로 바꾸고 그 값만으로 입력을 복원하게 한다. 복원 점수와 중간 표현의 유용성은 따로 확인한다.",
  },
  {
    id: "linear-pca",
    href: "/cs/ai/linear-autoencoder-pca#overview",
    shortTitle: "Linear AE와 PCA",
    track: "concept",
    parentHref: "/cs/ai/autoencoder#bottleneck",
    parentLabel: "Autoencoder · 정보 경로 제한",
    question:
      "어떤 조건을 모두 만족해야 선형 오토인코더의 최적 복원 부분공간이 PCA의 주성분 부분공간과 같아질까?",
    closure:
      "중심화한 자료에 선형 인코더와 디코더를 쓰고 rank-k 제한과 제곱 오차를 적용한다. 이때 최적 복원 부분공간은 PCA의 주성분 부분공간과 일치한다.",
  },
  {
    id: "denoising-masked",
    href: "/cs/ai/denoising-masked-autoencoders#overview",
    shortTitle: "Denoising과 Masking",
    track: "concept",
    parentHref: "/cs/ai/autoencoder#overview",
    parentLabel: "Autoencoder · input과 target",
    question:
      "입력 일부를 손상하거나 가리면 인코더가 보는 값과 손실을 계산할 때 비교하는 값은 어떻게 달라질까?",
    closure:
      "인코더에는 손상된 입력이나 가리지 않은 부분만 준다. 입력을 그대로 복사하지 못하도록 복원 결과를 깨끗한 원본이나 가려 둔 부분과 비교해 손실을 계산한다.",
  },
  {
    id: "sparse-autoencoder",
    href: "/cs/ai/sparse-autoencoder#overview",
    shortTitle: "Sparse AE와 해석",
    track: "concept",
    parentHref: "/cs/ai/autoencoder#bottleneck",
    parentLabel: "Autoencoder · 표현을 제한하는 방법",
    question:
      "LLM의 활성값 하나를 더 큰 사전에서 고른 몇 개의 방향으로 다시 표현하면 무엇을 설명할 수 있고, 무엇은 아직 증명할 수 없을까?",
    closure:
      "SAE는 모델의 특정 층에서 훅으로 수집한 활성값을 희소 사전으로 복원해 검증할 좌표를 만든다. 각 특성의 이름과 안정성, 인과적 역할을 확인하려면 별도 근거가 필요하다.",
  },
  {
    id: "anomaly-decision",
    href: "/cs/ai/reconstruction-anomaly-detection#overview",
    shortTitle: "복원 오차로 경보 만들기",
    track: "practice",
    parentHref: "/cs/ai/autoencoder#reconstruction",
    parentLabel: "Autoencoder · reconstruction score",
    question:
      "표본 하나의 복원 오차로 경보를 울리려면 임계값과 검증 자료, 분포 변화, 이전 버전으로 되돌리는 절차를 어떻게 관리해야 할까?",
    closure:
      "복원 오차는 점수이므로 별도 검증 자료로 임계값을 정한다. 배포 뒤에는 오경보와 분포 변화를 살피며 필요할 때 이전 판정 버전으로 되돌릴 수 있어야 한다.",
    conceptAnchors: [
      {
        href: "/cs/ai/autoencoder#reconstruction",
        label: "Reconstruction objective",
      },
      {
        href: "/cs/ai/autoencoder#evaluation",
        label: "Identity failure와 평가 분리",
      },
    ],
  },
] as const;

export function getAutoencoderLearningNode(id: AutoencoderLearningNodeId) {
  const node = AUTOENCODER_LEARNING_NODES.find((candidate) => candidate.id === id);
  if (!node) throw new Error(`Autoencoder learning node를 찾을 수 없습니다: ${id}`);
  return node;
}

export function getAutoencoderTrackNodes(track: AutoencoderLearningTrack) {
  return AUTOENCODER_LEARNING_NODES.filter((node) => node.track === track);
}
