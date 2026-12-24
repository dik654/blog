import type { Article } from "../types";

// ── Foundations (후반): 딥러닝 개요, 오토인코더 ──
export const dlFoundation2Articles: Article[] = [
  {
    slug: "autoencoder",
    title: "Autoencoder 기초: Input · Latent · Reconstruction",
    subcategory: "ai-foundations",
    sections: [
      { id: "overview", title: "네 숫자의 복원 경로" },
      { id: "bottleneck", title: "좁은 통로" },
      { id: "reconstruction", title: "복원 오차" },
      { id: "evaluation", title: "복원과 표현" },
    ],
    component: () => import("@/pages/articles/ai/autoencoder"),
  },
  {
    slug: "linear-autoencoder-pca",
    title: "Linear Autoencoder와 PCA: 같아지는 정확한 조건",
    subcategory: "ai-foundations",
    sections: [
      { id: "overview", title: "두 점과 한 직선" },
      { id: "rank-k", title: "두 행렬을 하나로" },
      { id: "theorem", title: "PCA와 만나는 지점" },
      { id: "boundary", title: "정리의 경계" },
    ],
    component: () => import("@/pages/articles/ai/linear-autoencoder-pca"),
  },
  {
    slug: "denoising-masked-autoencoders",
    title: "Denoising과 Masked Autoencoder: 무엇을 숨기고 복원할까",
    subcategory: "ai-foundations",
    sections: [
      { id: "overview", title: "입력과 정답을 다르게" },
      { id: "denoising", title: "손상본에서 원본으로" },
      { id: "masking", title: "보이는 조각만 계산" },
      { id: "choice", title: "무엇을 바꿀까" },
    ],
    component: () =>
      import("@/pages/articles/ai/denoising-masked-autoencoders"),
  },
  {
    slug: "reconstruction-anomaly-detection",
    title: "Reconstruction Anomaly Detection: Score · Threshold · Drift",
    subcategory: "ai-foundations",
    sections: [
      { id: "overview", title: "점수에서 경보까지" },
      { id: "threshold", title: "검증하고 정하기" },
      { id: "failure", title: "겹침부터 확인" },
      { id: "release", title: "배포하고 되돌리기" },
    ],
    component: () =>
      import("@/pages/articles/ai/reconstruction-anomaly-detection"),
  },
  {
    slug: "vision-language-model-architecture",
    title: "VLM 구조: Image Patch에서 LLM Token까지",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "이미지에서 LLM 입력까지" },
      { id: "trace", title: "한 요청의 배열 모양" },
      { id: "projector", title: "Projector와 의미 정렬" },
      { id: "connectors", title: "세 가지 연결 방식" },
      { id: "boundary", title: "생성과 검색의 경계" },
      {
        id: "sources",
        title: "근거 문서",
        subsections: [
          { id: "paper-llava", title: "LLaVA" },
          { id: "paper-flamingo", title: "Flamingo" },
          { id: "paper-blip2", title: "BLIP-2" },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/vision-language-model-architecture"),
  },
  {
    slug: "multimodal-retrieval-and-visual-grounding",
    title: "Multimodal Retrieval과 Visual Grounding",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "검색 뒤에 위치 찾기" },
      { id: "similarity", title: "Cosine similarity 계산" },
      { id: "document-retrieval", title: "문서를 표현하는 두 경로" },
      { id: "grounding", title: "Box·point·mask" },
      { id: "vision-loop", title: "찾고 확대해 다시 읽기" },
      {
        id: "sources",
        title: "근거 문서",
        subsections: [
          { id: "paper-clip", title: "CLIP" },
          { id: "paper-colpali", title: "ColPali" },
          { id: "paper-kosmos2", title: "Kosmos-2" },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/multimodal-retrieval-and-visual-grounding"),
  },
];

// ── Computer Vision ──
export const dlVisionArticles: Article[] = [
  {
    slug: "cnn",
    title: "CNN 기초: Image Grid에서 Shared Kernel까지",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "Image Tensor와 Local Window" },
      { id: "local-operator", title: "Cross-correlation 한 칸" },
      { id: "shared-kernel", title: "Weight Sharing" },
      { id: "output-geometry", title: "Stride·Padding·Dilation Shape" },
    ],
    component: () => import("@/pages/articles/ai/cnn"),
  },
  {
    slug: "cnn-translation-equivariance",
    title: "CNN Translation Equivariance: 이동 관계와 반례",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "Equivariance와 Invariance" },
      { id: "equivariance", title: "Shared Operator 증명" },
      { id: "counterexamples", title: "Stride·Boundary 반례" },
      { id: "release", title: "Shift Test" },
    ],
    component: () => import("@/pages/articles/ai/cnn-translation-equivariance"),
  },
  {
    slug: "cnn-receptive-fields",
    title: "CNN Receptive Field: 연결 범위·실제 영향·Dilation",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "Theoretical·Effective 범위" },
      { id: "theoretical", title: "Layer별 범위 누적" },
      { id: "effective", title: "Gradient·Perturbation 측정" },
      { id: "dilation", title: "Dilation과 Gridding" },
    ],
    component: () => import("@/pages/articles/ai/cnn-receptive-fields"),
  },
  {
    slug: "depthwise-separable-convolution",
    title: "Depthwise Separable Convolution: 공간 필터와 채널 혼합",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "Depthwise·Pointwise 분리" },
      { id: "cost", title: "MAC 비율 계산" },
      { id: "runtime", title: "실제 Device 경계" },
      { id: "paper-mobilenet", title: "MobileNet 근거" },
    ],
    component: () =>
      import("@/pages/articles/ai/depthwise-separable-convolution"),
  },
  {
    slug: "vision-task-spatial-contracts",
    title: "Vision Task Spatial Contracts: Class·Box·Mask·Image",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "Prediction Unit" },
      { id: "output-shapes", title: "Task별 Output Shape" },
      { id: "preservation", title: "Spatial Evidence 보존" },
      { id: "release", title: "Task별 Release Metric" },
    ],
    component: () =>
      import("@/pages/articles/ai/vision-task-spatial-contracts"),
  },
  {
    slug: "sam3-promptable-concept-segmentation",
    title: "SAM 3는 이름으로 개념을 받아 모든 인스턴스를 분할합니다",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "프롬프트의 단위가 자리에서 이름으로 바뀝니다" },
      {
        id: "pcs-task",
        title: "없는 개념을 없다고 답하는 것도 과제입니다",
        subsections: [{ id: "cg-f1", title: "위치 점수와 존재 점수를 곱해서 채점합니다" }],
      },
      {
        id: "detector",
        title: "프롬프트가 이미지 표현 자체를 바꿉니다",
        subsections: [{ id: "exemplar-prompt", title: "예시 상자는 개념을 좁히는 신호입니다" }],
      },
      { id: "presence-head", title: "있는지 묻는 일과 어디냐고 묻는 일을 나눕니다" },
      { id: "video-tracker", title: "영상에서는 매 프레임의 검출과 기존 궤적을 잇습니다" },
      {
        id: "data-engine",
        title: "사람만으로는 이 규모의 라벨을 만들 수 없습니다",
        subsections: [{ id: "paper-sam3", title: "논문이 보인 것과 보이지 않은 것" }],
      },
    ],
    component: () => import("@/pages/articles/ai/sam3-promptable-concept-segmentation"),
  },
  {
  "slug": "scene-3d-big-picture",
  "title": "큰 그림: 사진이 3D 장면이 되기까지",
  "subcategory": "ai-vision",
  "sections": [
    {
      "id": "overview",
      "title": "1. 폰으로 방을 한 바퀴 찍으면 무슨 일이 일어나나"
    },
    {
      "id": "lost-depth",
      "title": "2. 사진에서 사라진 것은 하나, 카메라에서 점까지의 거리입니다"
    },
    {
      "id": "four-moves",
      "title": "3. 네 번의 일: 카메라 자리 찾기, 장면 채우기, 저장하기, 다시 그리기"
    },
    {
      "id": "six-forms",
      "title": "4. 3D 모델이라는 말은 여섯 종류의 저장 방식을 가리킵니다"
    },
    {
      "id": "four-generations",
      "title": "5. 네 세대: 기하로 푼다, 함수로 학습한다, 조각으로 학습한다, 한 번에 예측한다"
    },
    {
      "id": "invent-vs-record",
      "title": "6. 찍지 않은 곳은 비워 두거나 지어냅니다"
    },
    {
      "id": "chapter-map",
      "title": "7. 이 장의 지도: 어느 글이 어느 칸을 맡나"
    },
    {
      "id": "sources",
      "title": "8. 확인한 것과 확인하지 못한 것"
    },
    {
      "id": "prediction-questions",
      "title": "9. 조건을 바꾸면 결과를 예측해 보세요"
    }
  ],
    component: () => import("@/pages/articles/ai/scene-3d-big-picture")
  },
  {
  "slug": "camera-geometry-triangulation",
  "title": "카메라가 버린 것과 되찾는 법: 투영·시차·삼각측량",
  "subcategory": "ai-vision",
  "sections": [
    {
      "id": "overview",
      "title": "1. 사진 한 장으로 책상 폭을 재 달라는 요청은 왜 답할 수 없을까요"
    },
    {
      "id": "pinhole",
      "title": "2. 바늘구멍 카메라에서 투영은 Z로 나누는 한 줄입니다"
    },
    {
      "id": "same-ray",
      "title": "3. 같은 광선 위의 점은 모두 같은 픽셀입니다"
    },
    {
      "id": "intrinsics",
      "title": "4. 사진 한 장을 설명하는 숫자는 내부 값 K와 포즈 여섯 개입니다"
    },
    {
      "id": "parallax",
      "title": "5. 카메라를 옆으로 옮기면 가까운 것이 더 많이 움직입니다"
    },
    {
      "id": "error",
      "title": "6. 깊이 오차는 거리의 제곱으로 커지고 카메라 간격이 넓을수록 줄어듭니다"
    },
    {
      "id": "epipolar",
      "title": "7. 대응점은 아무 데나 있지 않고 한 직선 위에만 있습니다"
    },
    {
      "id": "scale",
      "title": "8. 사진만으로는 장면의 크기를 알 수 없습니다"
    },
    {
      "id": "rotation",
      "title": "9. 회전은 숫자 아홉 개 또는 네 개로 적습니다"
    },
    {
      "id": "sources",
      "title": "10. 확인한 것과 확인하지 못한 것"
    },
    {
      "id": "prediction-questions",
      "title": "11. 조건을 바꾸면 결과를 예측해 보세요"
    }
  ],
    component: () => import("@/pages/articles/ai/camera-geometry-triangulation")
  },
  {
  "slug": "nerf-volume-rendering",
  "title": "NeRF: 장면을 함수로 저장하고 광선으로 읽는다",
  "subcategory": "ai-vision",
  "sections": [
    {
      "id": "overview",
      "title": "1. 유리잔과 수염은 삼각형으로 옮기면 사진 같지 않습니다"
    },
    {
      "id": "question",
      "title": "2. 질문을 바꿉니다: 이 점에서 이 방향으로 보면 무슨 색이 나오나"
    },
    {
      "id": "one-ray",
      "title": "3. 광선 하나의 색은 표본 네 개로 손으로 계산할 수 있습니다"
    },
    {
      "id": "depth-read",
      "title": "4. 같은 가중치로 깊이도 읽어 냅니다"
    },
    {
      "id": "training",
      "title": "5. 한 장면을 학습시키는 것이 곧 복원입니다"
    },
    {
      "id": "encoding",
      "title": "6. 좌표를 그대로 넣으면 뭉개지므로 사인과 코사인으로 펼쳐 넣습니다"
    },
    {
      "id": "hierarchical",
      "title": "7. 빈 곳에 표본을 낭비하지 않도록 두 번 묻습니다"
    },
    {
      "id": "numbers",
      "title": "8. 논문이 보고한 숫자: 하루 학습, 한 장 약 30초, 5MB"
    },
    {
      "id": "failures",
      "title": "9. 실패는 느림과 장면 하나에 묶임과 떠다니는 조각으로 나타납니다"
    },
    {
      "id": "legacy",
      "title": "10. 무엇이 남았나: 합성식과 렌더해서 비교한다는 학습 방식"
    },
    {
      "id": "sources",
      "title": "11. 확인한 것과 확인하지 못한 것"
    },
    {
      "id": "prediction-questions",
      "title": "12. 조건을 바꾸면 결과를 예측해 보세요"
    }
  ],
    component: () => import("@/pages/articles/ai/nerf-volume-rendering")
  },
  {
    slug: "gaussian-splatting",
    title: "3D 가우시안 스플래팅: 조각을 던져 붙여 실시간으로",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "1. NeRF만큼 예쁘고 삼각형만큼 빠른 방법은 없을까요" },
      { id: "piece", title: "2. 조각 하나가 가진 59개 숫자" },
      { id: "shape", title: "3. 모양은 크기 3개와 회전 4개로, 색은 계수 48개로 적습니다" },
      { id: "project", title: "4. 3D 타원체를 화면에 던지면 타원이 됩니다" },
      { id: "composite", title: "5. 겹친 조각은 앞에서 뒤로 반투명하게 쌓습니다" },
      { id: "tiles", title: "6. 타일로 나누고 정렬은 한 번만 합니다" },
      { id: "density", title: "7. 조각이 모자란 곳은 위치 경사가 알려 줍니다" },
      { id: "numbers", title: "8. 41분, 134 FPS, 734MB를 읽는 법" },
      { id: "limits", title: "9. 어디서 깨지나: 덜 본 곳, 튀는 조각, 흐릿한 기하" },
      { id: "license", title: "10. 원 구현은 비상업이라 코드는 싣지 않습니다" },
      { id: "sources", title: "11. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "12. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/gaussian-splatting"),
  },
  {
    slug: "feedforward-3d-reconstruction",
    title: "최적화 없이 한 번에: 점 지도, 깊이, 가우시안을 바로 낸다",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "1. 사진 세 장만 찍은 방은 고전 파이프라인이 시작도 못 합니다" },
      { id: "pointmap", title: "2. 출력 형식을 바꿉니다: 픽셀마다 3D 좌표 세 개" },
      { id: "pairs", title: "3. 두 장짜리 망을 여러 장에 쓰면 쌍을 맞추는 비용이 듭니다" },
      { id: "alternating", title: "4. 전부 한 번에: 프레임 안 어텐션과 전체 어텐션을 번갈아 쌓습니다" },
      { id: "refine", title: "5. 0.2초의 결과에 고전 조정을 얹으면 85에서 93이 됩니다" },
      { id: "scaling", title: "6. 장수가 늘면 비용이 가파르게 늡니다: LLM의 문맥 길이와 같은 모양" },
      { id: "variants", title: "7. 기준 사진을 없애고, 미터 단위를 얻고, 구조를 더 덜어냅니다" },
      { id: "mono-depth", title: "8. 사진 한 장의 깊이: 상대 깊이와 미터 깊이는 다릅니다" },
      { id: "gaussians", title: "9. 가우시안을 바로 냅니다: 픽셀 하나에 가우시안 하나" },
      { id: "limits", title: "10. 어디서 깨지나: 본 것만 있고, 추정은 측정이 아닙니다" },
      { id: "practice", title: "11. 실무에서는 순전파로 초깃값, 최적화로 마무리하는 조합이 됩니다" },
      { id: "sources", title: "12. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "13. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/feedforward-3d-reconstruction"),
  },
  {
    slug: "vla-embodiment-gap",
    title: "VLA Embodiment Gap: 의미에서 물리 행동까지",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "Semantic에서 physical action까지" },
      { id: "action-interface", title: "Action representation contract" },
      { id: "embodiment-alignment", title: "Cross-embodiment adaptation" },
      { id: "system-boundary", title: "Monolithic과 hierarchical boundary" },
      { id: "pixel-to-3d", title: "Pixel-to-3D interface" },
      { id: "closed-loop-release", title: "Closed-loop release gate" },
    ],
    component: () => import("@/pages/articles/ai/vla-embodiment-gap"),
  },
  {
    slug: "robot-action-representations",
    title: "로봇 action representation: 이산·연속 표현과 chunk 비교",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "Continuous·discrete 사이의 선택" },
      { id: "continuous-vs-discrete", title: "Continuous vs discrete action space" },
      { id: "pose-and-text-actions", title: "6-DoF pose와 coordinate-as-text" },
      { id: "action-chunking", title: "Action chunking과 temporal ensembling" },
      { id: "diffusion-and-flow-heads", title: "Diffusion·flow action head" },
      { id: "comparison-and-boundary", title: "표현 방법 비교와 경계" },
    ],
    component: () => import("@/pages/articles/ai/robot-action-representations"),
  },
  {
    slug: "imitation-learning-and-policy-generalization",
    title: "Imitation learning: demonstration data·behavior cloning·generalization·sim-to-real",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "Demonstration에서 generalization까지" },
      { id: "imitation-and-behavior-cloning", title: "Imitation learning과 behavior cloning" },
      { id: "embodied-data-scaling", title: "Embodied data scaling" },
      { id: "policy-generalization-taxonomy", title: "Policy generalization taxonomy" },
      { id: "sim-to-real-and-domain-randomization", title: "Sim-to-real과 domain randomization" },
      { id: "comparison-and-boundary", title: "네 개념의 비교와 경계" },
    ],
    component: () => import("@/pages/articles/ai/imitation-learning-and-policy-generalization"),
  },
  {
    slug: "vision-language-navigation",
    title: "Vision-Language Navigation: waypoint·SLAM·trajectory memory·two-level alignment",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "VLN을 구성하는 네 층" },
      { id: "vln-taxonomy", title: "VLN·VLN-CE·waypoint prediction" },
      { id: "slam-controller-and-selective-reasoning", title: "SLAM controller와 selective reasoning" },
      { id: "trajectory-and-spatial-temporal-memory", title: "Trajectory와 spatial-temporal memory" },
      { id: "two-level-alignment", title: "Two-level alignment" },
      { id: "comparison-and-boundary", title: "네 층의 비교와 경계" },
    ],
    component: () => import("@/pages/articles/ai/vision-language-navigation"),
  },
  {
    slug: "resnet",
    title: "ResNet: 잔차 연결이 깊은 네트워크를 학습시키는 법",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "Optimization degradation" },
      { id: "skip-connection", title: "Identity path·Jacobian·shape" },
      {
        id: "architecture",
        title: "BasicBlock·Bottleneck·pre-activation",
      },
      { id: "impact", title: "해석·backbone·한계" },
    ],
    component: () => import("@/pages/articles/ai/resnet"),
  },
];
