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
      { id: "projector", title: "투영층과 의미 정렬" },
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
      { id: "similarity", title: "코사인 유사도 계산" },
      { id: "document-retrieval", title: "문서를 표현하는 두 경로" },
      { id: "grounding", title: "상자와 점, 마스크" },
      { id: "vision-loop", title: "찾고 확대해 다시 읽기" },
      {
        id: "retrieval-evidence",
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
      { id: "overview", title: "이미지 텐서와 국소 영역" },
      { id: "local-operator", title: "교차상관으로 한 칸 계산하기" },
      { id: "shared-kernel", title: "가중치 공유" },
      { id: "output-geometry", title: "이동 간격과 패딩, 팽창률에 따른 출력 크기" },
    ],
    component: () => import("@/pages/articles/ai/cnn"),
  },
  {
    slug: "cnn-translation-equivariance",
    title: "CNN Translation Equivariance: 이동 관계와 반례",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "이동 등변성과 불변성" },
      { id: "equivariance", title: "같은 커널을 쓸 때의 등변성 증명" },
      { id: "counterexamples", title: "이동 간격과 경계에서 생기는 반례" },
      { id: "release", title: "위치 이동 실험" },
    ],
    component: () => import("@/pages/articles/ai/cnn-translation-equivariance"),
  },
  {
    slug: "cnn-receptive-fields",
    title: "CNN Receptive Field: 연결 범위·실제 영향·Dilation",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "이론상 범위와 실제 영향 범위" },
      { id: "theoretical", title: "층별 수용 영역 계산" },
      { id: "effective", title: "기울기와 입력 변화로 영향 측정하기" },
      { id: "dilation", title: "팽창률과 격자 현상" },
    ],
    component: () => import("@/pages/articles/ai/cnn-receptive-fields"),
  },
  {
    slug: "depthwise-separable-convolution",
    title: "Depthwise Separable Convolution: 공간 필터와 채널 혼합",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "채널별 합성곱과 점별 합성곱" },
      { id: "cost", title: "MAC 비율 계산" },
      { id: "runtime", title: "장치에서 측정한 지연 시간" },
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
      { id: "overview", title: "과제별 예측 단위" },
      { id: "output-shapes", title: "과제별 출력 형태" },
      { id: "preservation", title: "공간 정보 보존" },
      { id: "release", title: "과제별 출시 지표" },
    ],
    component: () =>
      import("@/pages/articles/ai/vision-task-spatial-contracts"),
  },
  {
    slug: "sam3-promptable-concept-segmentation",
    title: "SAM 3는 이름으로 개념을 받아 모든 인스턴스를 분할한다",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "자리에서 이름으로 바뀐 프롬프트의 단위" },
      {
        id: "pcs-task",
        title: "없는 개념을 없다고 답하는 것도 과제",
        subsections: [{ id: "cg-f1", title: "위치 점수와 존재 점수를 곱하는 채점" }],
      },
      {
        id: "detector",
        title: "프롬프트가 바꾸는 이미지 표현",
        subsections: [{ id: "exemplar-prompt", title: "개념을 좁히는 신호, 예시 상자" }],
      },
      { id: "presence-head", title: "있는지 묻는 일과 어디냐고 묻는 일 나누기" },
      { id: "video-tracker", title: "영상에서 매 프레임의 검출과 기존 궤적 잇기" },
      {
        id: "data-engine",
        title: "사람만으로는 만들 수 없는 규모의 라벨",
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
      "title": "1. 폰으로 방을 한 바퀴 찍으면 무슨 일이 일어날까"
    },
    {
      "id": "lost-depth",
      "title": "2. 사진에서 사라진 것은 하나, 카메라에서 점까지의 거리"
    },
    {
      "id": "four-moves",
      "title": "3. 네 번의 일: 카메라 자리 찾기, 장면 채우기, 저장하기, 다시 그리기"
    },
    {
      "id": "six-forms",
      "title": "4. 3D 모델이라는 말이 가리키는 여섯 가지 저장 방식"
    },
    {
      "id": "four-generations",
      "title": "5. 네 세대: 기하로 푼다, 함수로 학습한다, 조각으로 학습한다, 한 번에 예측한다"
    },
    {
      "id": "invent-vs-record",
      "title": "6. 찍지 않은 곳은 비워 두거나 지어낸다"
    },
    {
      "id": "chapter-map",
      "title": "7. 이 장의 지도: 어느 글이 어느 칸을 맡을까"
    },
    {
      "id": "sources",
      "title": "8. 확인한 것과 확인하지 못한 것"
    },
    {
      "id": "prediction-questions",
      "title": "9. 조건을 바꾸면 결과는 어떻게 될까"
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
      "title": "1. 사진 한 장으로 책상 폭을 재 달라는 요청에 왜 답할 수 없을까"
    },
    {
      "id": "pinhole",
      "title": "2. 바늘구멍 카메라의 투영은 Z로 나누는 한 줄이다"
    },
    {
      "id": "same-ray",
      "title": "3. 같은 광선 위의 점은 모두 같은 픽셀에 찍힌다"
    },
    {
      "id": "intrinsics",
      "title": "4. 사진 한 장을 설명하는 숫자, 내부 값 K와 포즈 여섯 개"
    },
    {
      "id": "parallax",
      "title": "5. 카메라를 옆으로 옮기면 가까운 것이 더 많이 움직인다"
    },
    {
      "id": "error",
      "title": "6. 깊이 오차는 거리의 제곱으로 커지고 카메라 간격이 넓을수록 줄어든다"
    },
    {
      "id": "epipolar",
      "title": "7. 대응점은 아무 데나 있지 않고 한 직선 위에만 있다"
    },
    {
      "id": "scale",
      "title": "8. 사진만으로는 장면의 크기를 알 수 없다"
    },
    {
      "id": "rotation",
      "title": "9. 회전을 숫자 아홉 개 또는 네 개로 적는 두 길"
    },
    {
      "id": "sources",
      "title": "10. 확인한 것과 확인하지 못한 것"
    },
    {
      "id": "prediction-questions",
      "title": "11. 조건을 바꾸면 결과를 예측해 보자"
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
      "title": "1. 유리잔과 수염은 삼각형으로 옮기면 사진 같지 않다"
    },
    {
      "id": "question",
      "title": "2. 질문을 바꾼다: 이 점에서 이 방향으로 보면 무슨 색이 나오나"
    },
    {
      "id": "one-ray",
      "title": "3. 광선 하나의 색은 표본 네 개로 손으로 계산할 수 있다"
    },
    {
      "id": "depth-read",
      "title": "4. 같은 가중치로 깊이도 읽어 낸다"
    },
    {
      "id": "training",
      "title": "5. 한 장면을 학습시키는 것이 곧 복원이다"
    },
    {
      "id": "encoding",
      "title": "6. 좌표를 그대로 넣으면 뭉개지므로 사인과 코사인으로 펼쳐 넣는다"
    },
    {
      "id": "hierarchical",
      "title": "7. 빈 곳에 표본을 낭비하지 않도록 두 번 묻는다"
    },
    {
      "id": "numbers",
      "title": "8. 논문이 보고한 숫자: 하루 학습, 한 장 약 30초, 5MB"
    },
    {
      "id": "failures",
      "title": "9. 실패는 느림과 장면 하나에 묶임과 떠다니는 조각으로 나타난다"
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
      "title": "12. 조건을 바꾸면 결과를 예측해 보자"
    }
  ],
    component: () => import("@/pages/articles/ai/nerf-volume-rendering")
  },
  {
    slug: "gaussian-splatting",
    title: "3D 가우시안 스플래팅: 조각을 던져 붙여 실시간으로",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "1. NeRF만큼 예쁘고 삼각형만큼 빠른 방법은 없을까" },
      { id: "piece", title: "2. 조각 하나가 가진 59개 숫자" },
      { id: "shape", title: "3. 모양은 크기 3개와 회전 4개, 색은 계수 48개로 적는다" },
      { id: "project", title: "4. 3D 타원체를 화면에 던지면 타원이 된다" },
      { id: "composite", title: "5. 겹친 조각은 앞에서 뒤로 반투명하게 쌓는다" },
      { id: "tiles", title: "6. 타일로 나누고 정렬은 한 번만 한다" },
      { id: "density", title: "7. 조각이 모자란 곳은 위치 경사가 알려 준다" },
      { id: "numbers", title: "8. 41분, 134 FPS, 734MB를 읽는 법" },
      { id: "limits", title: "9. 어디서 깨질까: 덜 본 곳, 튀는 조각, 흐릿한 기하" },
      { id: "license", title: "10. 원 구현은 비상업이라 코드를 싣지 않았다" },
      { id: "sources", title: "11. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "12. 조건을 바꾸면 결과를 예측해 보자" },
    ],
    component: () => import("@/pages/articles/ai/gaussian-splatting"),
  },
  {
    slug: "feedforward-3d-reconstruction",
    title: "최적화 없이 한 번에: 점 지도, 깊이, 가우시안을 바로 낸다",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "1. 사진 세 장만 찍은 방은 고전 파이프라인이 시작도 못 한다" },
      { id: "pointmap", title: "2. 출력 형식을 바꾼다: 픽셀마다 3D 좌표 세 개" },
      { id: "pairs", title: "3. 두 장짜리 망을 여러 장에 쓰면 쌍을 맞추는 비용이 든다" },
      { id: "alternating", title: "4. 전부 한 번에: 프레임 안 어텐션과 전체 어텐션을 번갈아 쌓는다" },
      { id: "refine", title: "5. 0.2초의 결과에 고전 조정을 얹으면 85에서 93이 된다" },
      { id: "scaling", title: "6. 장수가 늘면 비용이 가파르게 는다: LLM의 문맥 길이와 같은 모양" },
      { id: "variants", title: "7. 기준 사진을 없애고, 미터 단위를 얻고, 구조를 더 덜어낸다" },
      { id: "mono-depth", title: "8. 사진 한 장의 깊이: 상대 깊이와 미터 깊이는 다르다" },
      { id: "gaussians", title: "9. 가우시안을 바로 낸다: 픽셀 하나에 가우시안 하나" },
      { id: "limits", title: "10. 어디서 깨지나: 본 것만 있고, 추정은 측정이 아니다" },
      { id: "practice", title: "11. 실무에서는 순전파로 초깃값, 최적화로 마무리하는 조합이 된다" },
      { id: "sources", title: "12. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "13. 조건을 바꾸면 결과를 예측해 보자" },
    ],
    component: () => import("@/pages/articles/ai/feedforward-3d-reconstruction"),
  },
  {
    slug: "vla-embodiment-gap",
    title: "VLA Embodiment Gap: 의미에서 물리 행동까지",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "의미 파악에서 실제 행동까지" },
      { id: "action-interface", title: "행동 표현의 형식과 단위" },
      { id: "embodiment-alignment", title: "서로 다른 로봇에 적응하기" },
      { id: "system-boundary", title: "통합형과 계층형 제어" },
      { id: "pixel-to-3d", title: "픽셀에서 3차원 좌표로" },
      { id: "closed-loop-release", title: "폐루프 실행과 출시 기준" },
    ],
    component: () => import("@/pages/articles/ai/vla-embodiment-gap"),
  },
  {
    slug: "robot-action-representations",
    title: "로봇 action representation: 이산·연속 표현과 chunk 비교",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "연속값과 토큰" },
      { id: "continuous-vs-discrete", title: "연속 행동과 이산 행동" },
      { id: "pose-and-text-actions", title: "6자유도 자세와 좌표의 문자열 표현" },
      { id: "action-chunking", title: "행동 묶음과 시간 앙상블" },
      { id: "diffusion-and-flow-heads", title: "확산과 플로 방식의 행동 예측" },
      { id: "comparison-and-boundary", title: "표현 방법 비교와 경계" },
    ],
    component: () => import("@/pages/articles/ai/robot-action-representations"),
  },
  {
    slug: "imitation-learning-and-policy-generalization",
    title: "Imitation learning: 시연·복제·일반화·sim-to-real",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "시연 자료에서 새로운 상황으로" },
      { id: "imitation-and-behavior-cloning", title: "모방 학습과 행동 복제" },
      { id: "embodied-data-scaling", title: "로봇의 행동 자료를 늘리는 방법" },
      { id: "policy-generalization-taxonomy", title: "행동 정책의 일반화 유형" },
      { id: "sim-to-real-and-domain-randomization", title: "모의 환경에서 실제 환경으로" },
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
      { id: "vln-taxonomy", title: "VLN과 VLN-CE의 경유점 예측" },
      { id: "slam-controller-and-selective-reasoning", title: "SLAM 제어와 선택적 추론" },
      { id: "trajectory-and-spatial-temporal-memory", title: "이동 궤적과 시공간 기억" },
      { id: "two-level-alignment", title: "계획과 제어를 맞추는 두 단계" },
      { id: "comparison-and-boundary", title: "네 층의 비교와 경계" },
    ],
    component: () => import("@/pages/articles/ai/vision-language-navigation"),
  },
  {
    slug: "resnet",
    title: "ResNet: 잔차 연결이 깊은 네트워크를 학습시키는 법",
    subcategory: "ai-vision",
    sections: [
      { id: "overview", title: "깊이에 따른 최적화 문제" },
      { id: "skip-connection", title: "항등 경로와 야코비안, 텐서 크기" },
      {
        id: "architecture",
        title: "BasicBlock과 Bottleneck, 사전 활성화",
      },
      { id: "impact", title: "잔차 연결의 해석과 기반 모델 선택" },
    ],
    component: () => import("@/pages/articles/ai/resnet"),
  },
];
