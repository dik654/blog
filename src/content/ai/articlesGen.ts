import type { Article } from "../types";

export const genArticles: Article[] = [
  {
    slug: "generative-theory",
    title: "생성 모델의 출발점: observation·distribution·평가",
    subcategory: "ai-generative",
    sections: [
      { id: "overview", title: "Observation과 distribution" },
      { id: "tractability", title: "직접 계산할 연산" },
      { id: "evaluation", title: "Likelihood와 평가 경계" },
      { id: "family-map", title: "다음 학습 경로" },
    ],
    component: () => import("@/pages/articles/ai/generative-theory"),
  },
  {
    slug: "autoregressive-generative-models",
    title: "자기회귀 생성 모델: prefix conditional을 곱하는 이유",
    subcategory: "ai-generative",
    sections: [
      { id: "sequence", title: "Token·prefix·conditional" },
      { id: "factorization", title: "Chain-rule factorization" },
      { id: "train-sample", title: "Training과 sampling" },
      { id: "boundary", title: "Ordering·exposure·latency" },
    ],
    component: () =>
      import("@/pages/articles/ai/autoregressive-generative-models"),
  },
  {
    slug: "latent-variable-generative-models",
    title: "잠재변수 생성 모델: 숨은 원인·marginalization·ELBO",
    subcategory: "ai-generative",
    sections: [
      { id: "latent-cause", title: "Latent cause와 네 분포" },
      { id: "marginalization", title: "숨은 원인을 가중해 합하기" },
      { id: "elbo", title: "Approximate posterior와 ELBO" },
      { id: "paper-aevb", title: "AEVB 근거와 경계" },
    ],
    component: () =>
      import("@/pages/articles/ai/latent-variable-generative-models"),
  },
  {
    slug: "normalizing-flows",
    title: "Normalizing flow: 가역 좌표와 density 보정",
    subcategory: "ai-generative",
    sections: [
      { id: "bijection", title: "Base·bijection·Jacobian" },
      { id: "change-of-variables", title: "Volume을 보정하는 이유" },
      { id: "failure-boundary", title: "가역성의 대가" },
      { id: "paper-real-nvp", title: "Real NVP 근거와 경계" },
    ],
    component: () => import("@/pages/articles/ai/normalizing-flows"),
  },
  {
    slug: "adversarial-density-ratios",
    title: "GAN density ratio: discriminator가 비교하는 것",
    subcategory: "ai-generative",
    sections: [
      { id: "two-sources", title: "Real과 generated source" },
      { id: "optimal-ratio", title: "Optimal discriminator ratio" },
      { id: "training-boundary", title: "이론과 실제 training" },
      { id: "paper-gan", title: "Original GAN 근거와 경계" },
    ],
    component: () => import("@/pages/articles/ai/adversarial-density-ratios"),
  },
  {
    slug: "score-based-generative-models",
    title: "Score 기반 생성 모델: local direction에서 diffusion까지",
    subcategory: "ai-generative",
    sections: [
      { id: "score-field", title: "Density와 score field" },
      { id: "gaussian-score", title: "Gaussian score의 minus" },
      { id: "noise-score", title: "Noise predictor와 score" },
      { id: "papers-score", title: "NCSN·DDPM 근거와 경계" },
    ],
    component: () =>
      import("@/pages/articles/ai/score-based-generative-models"),
  },
  {
    slug: "vae",
    title: "VAE: latent variable과 ELBO를 함께 이해하기",
    subcategory: "ai-generative",
    sections: [
      { id: "overview", title: "VAE가 푸는 문제" },
      { id: "ae-vs-vae", title: "Autoencoder와 VAE" },
      { id: "reparam-trick", title: "Encoder·decoder와 reparameterization" },
      { id: "vae-loss", title: "ELBO와 likelihood" },
      { id: "training", title: "학습과 failure mode" },
      { id: "applications", title: "변형 모델과 latent diffusion" },
    ],
    component: () => import("@/pages/articles/ai/vae"),
  },
  {
    slug: "gan",
    title: "GAN의 출발점: generator와 discriminator의 분포 게임",
    subcategory: "ai-generative",
    sections: [
      { id: "distribution", title: "Latent에서 sample distribution으로" },
      { id: "discriminator", title: "Real·fake를 구별하는 함수" },
      { id: "objective", title: "Generator가 받는 학습 신호" },
      { id: "boundary", title: "Density·encoder·수렴의 경계" },
    ],
    component: () => import("@/pages/articles/ai/gan"),
  },
  {
    slug: "gan-training-dynamics",
    title: "GAN training dynamics: 두 optimizer가 만드는 움직이는 game",
    subcategory: "ai-generative",
    sections: [
      { id: "alternating", title: "D step과 G step" },
      { id: "gradient-path", title: "Detach와 gradient path" },
      { id: "game-dynamics", title: "회전·TTUR·local convergence" },
      { id: "mode-collapse", title: "Mode collapse를 진단하는 법" },
    ],
    component: () => import("@/pages/articles/ai/gan-training-dynamics"),
  },
  {
    slug: "gan-wasserstein-critics",
    title: "Wasserstein GAN: Lipschitz critic과 안정화 제약",
    subcategory: "ai-generative",
    sections: [
      { id: "lipschitz", title: "Lipschitz 제약의 형태" },
      { id: "wasserstein-dual", title: "Transport distance를 critic으로 읽기" },
      { id: "gradient-penalty", title: "Sampled input-gradient penalty" },
      { id: "spectral-normalization", title: "Weight operator norm 제약" },
    ],
    component: () => import("@/pages/articles/ai/gan-wasserstein-critics"),
  },
  {
    slug: "gan-conditional-evaluation",
    title: "Conditional GAN 평가: 조건·품질·coverage를 분리하기",
    subcategory: "ai-generative",
    sections: [
      { id: "conditioning", title: "Condition을 양쪽에 주는 이유" },
      { id: "fid", title: "Feature mean·covariance와 FID" },
      { id: "precision-recall", title: "품질과 coverage 분리" },
      { id: "evaluation-protocol", title: "재현 가능한 평가 계약" },
    ],
    component: () => import("@/pages/articles/ai/gan-conditional-evaluation"),
  },
  {
    slug: "diffusion-models",
    title: "Diffusion 기초: noise pair·prediction target·score",
    subcategory: "ai-generative",
    sections: [
      { id: "corruption", title: "Training pair와 sampling loop" },
      { id: "schedule", title: "Gaussian cumulative schedule" },
      { id: "target", title: "Prediction target와 backbone" },
      { id: "loss-derivation", title: "L_simple의 ELBO 유도" },
      { id: "score", title: "Noise–score identity" },
    ],
    component: () => import("@/pages/articles/ai/diffusion-models"),
  },
  {
    slug: "diffusion-continuous-time",
    title: "Continuous diffusion: reverse SDE·flow ODE·solver",
    subcategory: "ai-generative",
    sections: [
      { id: "reverse-sde", title: "Reverse-time SDE" },
      { id: "probability-flow", title: "Probability-flow ODE" },
      { id: "flow-matching", title: "Conditional flow matching" },
      { id: "solver-budget", title: "Solver error와 NFE" },
    ],
    component: () => import("@/pages/articles/ai/diffusion-continuous-time"),
  },
  {
    slug: "latent-diffusion-guidance",
    title: "Latent diffusion: component pipeline·CFG·release gate",
    subcategory: "ai-generative",
    sections: [
      { id: "compression", title: "Latent bottleneck" },
      { id: "pipeline", title: "Component contract" },
      { id: "guidance", title: "Classifier-free guidance" },
      { id: "evaluation", title: "Conditional release gate" },
    ],
    component: () => import("@/pages/articles/ai/latent-diffusion-guidance"),
  },
  {
    slug: "visual-representation-tokenizers",
    title: "Visual representation: reconstruction latent와 semantic feature",
    subcategory: "ai-generative",
    sections: [
      { id: "objective", title: "무엇을 보존하도록 학습했는가" },
      { id: "reconstruction", title: "Reconstruction latent와 복원 상한" },
      { id: "semantic", title: "Semantic representation과 RAE" },
      { id: "world-state", title: "World-state 표현의 추가 조건" },
    ],
    component: () =>
      import("@/pages/articles/ai/visual-representation-tokenizers"),
  },
  {
    slug: "diffusion-transformer-architecture",
    title: "Diffusion Transformer: latent patch·conditioning·stream 구조",
    subcategory: "ai-generative",
    sections: [
      { id: "latent-patches", title: "Latent patch와 token 비용" },
      { id: "conditioned-block", title: "Time modulation과 condition" },
      { id: "multimodal-streams", title: "Single·dual·joint stream" },
      { id: "runtime-boundary", title: "NFE와 runtime 경계" },
    ],
    component: () =>
      import("@/pages/articles/ai/diffusion-transformer-architecture"),
  },
  {
    slug: "modern-image-model-stack",
    title: "현대 이미지 생성 모델: component stack에서 world model 경계까지",
    subcategory: "ai-generative",
    sections: [
      { id: "system-map", title: "전체 component map" },
      { id: "component-contract", title: "Tensor·정보 interface" },
      { id: "training-stack", title: "Data·caption·post-training" },
      { id: "world-model-boundary", title: "시간·행동·state transition" },
    ],
    component: () => import("@/pages/articles/ai/modern-image-model-stack"),
  },
  {
    slug: "diffusion-language-models",
    title: "Diffusion LLM: MASK corruption·반복 복원·block diffusion",
    subcategory: "ai-generative",
    sections: [
      { id: "ar-vs-diffusion", title: "AR과 masked diffusion" },
      { id: "forward-objective", title: "Forward mask와 objective" },
      { id: "reverse-sampling", title: "Parallel unmasking sampler" },
      { id: "runtime-blocks", title: "KV cache와 block diffusion" },
      { id: "world-model-boundary", title: "World model과의 경계" },
    ],
    component: () => import("@/pages/articles/ai/diffusion-language-models"),
  },
  {
    slug: "image-video-lora-architecture",
    title: "Image·Video LoRA: host architecture와 adapter 범위",
    subcategory: "ai-generative",
    sections: [
      { id: "overview", title: "같은 LoRA, 다른 host architecture" },
      { id: "image-scope", title: "Image denoiser의 target 범위" },
      { id: "video-scope", title: "공간·시간·교차모달 target" },
      { id: "training-evaluation", title: "Clip 학습과 평가 계약" },
    ],
    component: () =>
      import("@/pages/articles/ai/image-video-lora-architecture"),
  },
  {
    slug: "image-lora-dataset-and-captions",
    title: "이미지 LoRA의 자료: 고르기, 캡션, 검증 그림",
    subcategory: "ai-generative",
    sections: [
      { id: "overview", title: "1. 컵 사진 20장으로 가르쳤더니 어떤 그림에도 책상이 나왔다" },
      { id: "kinds", title: "2. 몇 장이면 되나: 물건은 3~5장이 출발점이고 화풍은 정해진 값이 없다" },
      { id: "pick", title: "3. 후보 40장을 20장으로 줄이기: 해상도, 중복, 글자, 그리고 배경 쏠림" },
      { id: "captions", title: "4. 캡션에는 바뀔 것을 쓰고 배울 것은 쓰지 않는다" },
      { id: "draft", title: "5. 초벌은 기계가 쓰고 고치는 것은 사람이: 캡션 한 건에 드는 값" },
      { id: "steps", title: "6. 20장이 몇 스텝이 되나: 반복, 배치, 에폭" },
      { id: "grid", title: "7. 검증 격자: 같은 문장과 같은 시드로 시점마다 뽑아 나란히 본다" },
      { id: "terms", title: "8. 이용 조건: 기반 모델, LoRA, 그 출력, 그리고 사진 쪽" },
      { id: "sources-check", title: "9. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/image-lora-dataset-and-captions"),
  },
  {
    slug: "multi-component-finetuning-vram",
    title: "학습 때는 배우지 않는 부품까지 VRAM에 올라갑니다",
    subcategory: "ai-generative",
    sections: [
      { id: "overview", title: "추론과 학습은 올려 두는 집합이 다릅니다" },
      {
        id: "residency-set",
        title: "동결은 배우지 않는다는 뜻이지 없어도 된다는 뜻이 아닙니다",
        subsections: [{ id: "frozen-forward", title: "매 스텝 호출되기 때문에 내릴 수 없습니다" }],
      },
      {
        id: "component-budget",
        title: "부품마다 따로 세고 항목마다 따로 곱합니다",
        subsections: [{ id: "worked-budget", title: "예시 구성으로 합을 내 봅니다" }],
      },
      { id: "adapter-scope", title: "어댑터가 줄이는 항목은 하나뿐입니다" },
      { id: "precompute-offload", title: "바뀌지 않는 계산은 미리 해 두고 부품을 내립니다" },
      { id: "budget-gate", title: "어느 항이 넘치는지부터 가릅니다" },
    ],
    component: () => import("@/pages/articles/ai/multi-component-finetuning-vram"),
  },
  {
    slug: "generative-measurement-controls",
    title: "계측기도 답을 아는 입력으로 먼저 검증해야 합니다",
    subcategory: "ai-generative",
    sections: [
      { id: "overview", title: "두 방법의 점수 차이가 계측기의 흔들림보다 작을 수 있습니다" },
      {
        id: "identity-metric",
        title: "얼굴 심판은 두 단계이고 앞 단계가 조용히 실패합니다",
        subsections: [{ id: "threshold-choice", title: "임계값은 남남 쌍의 분포에서 나옵니다" }],
      },
      { id: "style-coverage", title: "사진으로 학습된 심판은 그림에서 먼저 적용 범위를 재야 합니다" },
      { id: "roundtrip-floor", title: "마스크 밖 변화량에는 모델이 아니라 오토인코더가 만든 바닥이 있습니다" },
      { id: "instrument-controls", title: "계측기마다 답을 아는 입력을 하나씩 같이 돌립니다" },
      { id: "measurement-gate", title: "숫자를 쓰기 전에 네 가지에 답할 수 있어야 합니다" },
    ],
    component: () => import("@/pages/articles/ai/generative-measurement-controls"),
  },
  {
    slug: "masked-edit-verb-routing",
    title: "\"편집\"은 한 동작이 아니라 요구가 서로 다른 여섯 동작입니다",
    subcategory: "ai-generative",
    sections: [
      { id: "overview", title: "\"벨트를 빨갛게\"와 \"벨트를 지워\"는 같은 편집이 아닙니다" },
      { id: "model-disposition", title: "같은 요청에 모델마다 일관된 성향이 있는지는 표로 가립니다" },
      { id: "hand-hint", title: "손으로 그은 선을 모델이 입력으로 받는지부터 확인합니다" },
      { id: "mask-polarity", title: "마스크를 넓히는 방향이 동작마다 반대입니다" },
      { id: "style-scale", title: "같은 동작의 수치는 그림체마다 다른 척도를 가집니다" },
      { id: "routing-gate", title: "모델 이름은 사용자도 에이전트도 고르지 않습니다" },
    ],
    component: () => import("@/pages/articles/ai/masked-edit-verb-routing"),
  },
  {
    slug: "removal-is-not-inpainting",
    title: "지우기는 인페인팅의 한 종류가 아닙니다",
    subcategory: "ai-generative",
    sections: [
      { id: "overview", title: "가방을 지워 달라고 했는데 다른 가방이 생기는 이유" },
      { id: "absence-not-drawable", title: "디노이저에게 마스크를 채우라고 하면 채웁니다" },
      {
        id: "propagation",
        title: "물건을 지어낼 방법이 없다는 것이 곧 능력입니다",
        subsections: [{ id: "strength-cliff", title: "세기 손잡이에 중간이 없는 지점이 있습니다" }],
      },
      { id: "tool-contract", title: "무엇을 그릴지 말하지 않는 것이 작동하는 이유입니다" },
      { id: "two-stage-rejected", title: "싼 모델로 지우고 다시 그리는 조합은 세 게이트로 걸러 봅니다" },
      { id: "remove-gate", title: "모델을 바꾸기 전에 도구의 종류를 먼저 의심합니다" },
    ],
    component: () => import("@/pages/articles/ai/removal-is-not-inpainting"),
  },
  {
    slug: "roi-resolution-identity-budget",
    title: "같은 편집이 얼굴 크기에 따라 성공하고 실패합니다",
    subcategory: "ai-generative",
    sections: [
      { id: "overview", title: "성패를 가르는 단위는 대상 해상도입니다" },
      { id: "token-budget", title: "대상이 잠재 공간에서 몇 칸을 차지하는지가 결과를 정합니다" },
      { id: "denoise-window", title: "노이즈 비율의 쓸 수 있는 구간은 모델마다 재서 정합니다" },
      { id: "roi-crop", title: "잘라 보낼 크기는 모델이 실제로 받는 예산으로 정합니다" },
      { id: "upscale-known-answer", title: "확대 방법은 왜곡과 지각 품질을 따로 재서 고릅니다" },
      { id: "resolution-gate", title: "편집을 걸기 전에 대상이 몇 픽셀인지 먼저 봅니다" },
    ],
    component: () => import("@/pages/articles/ai/roi-resolution-identity-budget"),
  },
  {
    slug: "reference-identity-pose-separation",
    title: "정체성과 포즈를 한 장치에 맡기면 둘 다 반만 됩니다",
    subcategory: "ai-generative",
    sections: [
      { id: "overview", title: "두 신호를 갈라 놓아야 합니다" },
      { id: "reference-coupling", title: "참조 조건에는 인물과 자세가 같이 들어 있습니다" },
      {
        id: "attention-injection",
        title: "정체성을 잠재가 아니라 어텐션으로 넣습니다",
        subsections: [{ id: "schedule-start", title: "직접 재야 하는 것: 세기와 적용 구간" }],
      },
      { id: "skeleton-ambiguity", title: "후면 뷰가 안 나오면 정체성 쪽만 의심하지 않습니다" },
      { id: "three-signals", title: "세 신호가 각각 다른 것을 맡아야 네 각도가 나옵니다" },
      { id: "separation-gate", title: "한 신호가 두 역할을 겸하고 있는지 먼저 확인합니다" },
    ],
    component: () => import("@/pages/articles/ai/reference-identity-pose-separation"),
  },
  {
    slug: "generative-identity-diversity",
    title: "서로 다른 인물을 만들 때 무엇을 바꿔야 하는지 가리는 실험 설계",
    subcategory: "ai-generative",
    sections: [
      { id: "overview", title: "서로 다른 인물 100명을 만들 때 무엇을 바꿔야 하는지 어떻게 가리나" },
      { id: "seed-null", title: "시드만 바꾼 묶음이 서로 다른 인물인지 가리는 법" },
      { id: "blend-regression", title: "두 조건을 섞으면 왜 평균 쪽으로 끌리는지 확인하는 법" },
      { id: "distillation-bottleneck", title: "어휘 탓인지 가중치 탓인지 가르는 실험 설계" },
      { id: "bank-capacity", title: "참조 뱅크가 몇 명을 공급하고 의도와 어떻게 저울질하는가" },
      { id: "diversity-gate", title: "표본이 작으면 같은 질문에 계속 다른 답이 나오는 이유와 쌍 수 계산" },
    ],
    component: () => import("@/pages/articles/ai/generative-identity-diversity"),
  },
  {
    slug: "negative-result-3d-face-control",
    title: "3D 메쉬로 정한 얼굴형이 결과까지 전해졌는지 확인하는 순서",
    subcategory: "ai-generative",
    sections: [
      { id: "overview", title: "3D 메쉬로 정한 얼굴형이 결과까지 전해졌는지 확인하는 순서" },
      { id: "winding-bug", title: "렌더가 밋밋할 때 진폭을 키우기 전에 감김 순서와 법선을 확인하는 법" },
      { id: "shape-survival", title: "입력의 형태 차이가 결과에 얼마나 전달됐는지 전달률로 재는 법" },
      { id: "seed-control", title: "제어 효과가 보일 때 시드 대조군으로 확인하는 법" },
      { id: "broken-not-different", title: "낮은 유사도가 다른 사람인지 망가진 이미지인지 가르는 법" },
      { id: "negative-gate", title: "제어 경로를 평가하고 실패한 경로까지 남기는 점검표" },
    ],
    component: () => import("@/pages/articles/ai/negative-result-3d-face-control"),
  },
  {
    slug: "in-context-lora",
    title: "In-Context LoRA: reference·target을 한 context로 이어붙이기",
    subcategory: "ai-generative",
    sections: [
      { id: "overview", title: "새 아키텍처 대신 self-attention 재사용" },
      { id: "training", title: "Clean reference·noised target 학습" },
      { id: "applications", title: "ID-LoRA — identity guidance와 two-stage 생성" },
    ],
    component: () => import("@/pages/articles/ai/in-context-lora"),
  },
  {
    slug: "world-model-five-meanings",
    title: "월드 모델이라는 말이 가리키는 다섯 가지",
    subcategory: "ai-generative",
    sections: [
      { id: "overview", title: "1. 회의에서 세 사람이 월드 모델을 말하는데 서로 다른 것을 떠올립니다" },
      { id: "common-form", title: "2. 다섯 갈래가 나누는 것은 하나입니다: 본 것과 행동을 받아 아직 안 본 것을 냅니다" },
      { id: "output-place", title: "3. 첫째 축은 출력의 자리입니다: 픽셀, 잠재 벡터, 점수, 3D, 그리고 출력이 아닌 내부 표현" },
      { id: "action-input", title: "4. 둘째 축은 행동이 입력에 있느냐입니다: 영상을 잘 만드는 것과 결과를 아는 것은 다릅니다" },
      { id: "who-fixes", title: "5. 셋째 축은 틀렸을 때 누가 고치느냐입니다: 닫힌 고리와 열린 줄" },
      { id: "five-map", title: "6. 다섯 갈래를 세 축에 놓으면 이렇게 나뉩니다" },
      { id: "frames-vs-3d", title: "7. 프레임으로 만드는 세계와 3D로 저장하는 세계는 기억과 반응이 반대입니다" },
      { id: "three-questions", title: "8. 월드 모델이 됐다는 말을 들으면 이 세 질문을 묻습니다" },
      { id: "sources", title: "9. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/world-model-five-meanings"),
  },
  {
    slug: "model-based-rl-imagination",
    title: "상상 속에서 배운다: 전이 모델에서 Dreamer까지",
    subcategory: "ai-generative",
    sections: [
      { id: "overview", title: "1. 한 판에 몇 분이 걸리고 로봇은 넘어집니다: 실제로 해 보는 것이 비쌉니다" },
      { id: "not-state", title: "2. 화면 한 장은 상태가 아닙니다: 공의 속도는 한 장에 없습니다" },
      { id: "transition", title: "3. 격자에서 3스텝을 상상해 행동을 고르면 +7짜리 길이 보입니다" },
      { id: "explosion", title: "4. 후보가 폭발하면 계획을 그만두고 정책을 배웁니다" },
      { id: "short-imagine", title: "5. 짧게 상상하고 끝은 가치망에 맡깁니다: 5.39를 손으로 구해 봅니다" },
      { id: "compounding", title: "6. 오차는 스텝마다 불어납니다: 한 스텝 0.1이 열 스텝에 2.292가 됩니다" },
      { id: "latent-why", title: "7. 화면에서 굴리면 안 되는 이유는 12,288개 대 수십 개입니다" },
      { id: "three-parts", title: "8. 첫 모델은 압축기, 순환망, 조종기 세 부품으로 나눴고 꿈속의 꼼수가 약점이었습니다" },
      { id: "two-paths", title: "9. 기억 경로를 둘로 나눕니다: 끊기지 않는 줄과 매번 뽑는 줄" },
      { id: "actor-critic", title: "10. Dreamer는 상상 궤적으로 배우와 평가자를 배웁니다: 계획 대신 정책입니다" },
      { id: "tokens-diffusion", title: "11. 순환망을 트랜스포머와 확산으로 바꾸고, 환경에 한 번도 접속하지 않고 배웁니다" },
      { id: "glossary", title: "12. 용어와 다음 글" },
      { id: "sources", title: "13. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "14. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/model-based-rl-imagination"),
  },
  {
    slug: "world-model-latent-planning",
    title: "월드모델 계획: 행동을 미리 비교하고 관측으로 다시 고치기",
    subcategory: "ai-generative",
    sections: [
  {
    "id": "overview",
    "title": "1 · 실행하기 전에 후보를 비교하고 실행 뒤 다시 관측한다"
  },
  {
    "id": "black-box",
    "title": "2 · 현재 관측과 행동을 받아 다음 관측의 표현을 예측한다"
  },
  {
    "id": "case",
    "title": "3 · 두 번 오른쪽으로 가는 후보의 예측 비용은 0이다"
  },
  {
    "id": "picture",
    "title": "4 · 모델의 1.0을 실제 관측 0.8로 교체한다"
  },
  {
    "id": "need",
    "title": "5 · 그럴듯한 다음 화면만으로 좋은 행동을 고를 수는 없다"
  },
  {
    "id": "names",
    "title": "6 · JEPA는 표현을 예측하고 계획기는 행동을 고른다"
  },
  {
    "id": "mechanism",
    "title": "7 · 후보를 고르는 동안 모델 가중치는 고정한다"
  },
  {
    "id": "source",
    "title": "8 · 공식 rollout은 예측 표현을 다음 입력에 붙인다"
  },
  {
    "id": "comparison",
    "title": "9 · 예측 오차 0도 모든 표현이 같다면 쓸모없다"
  },
  {
    "id": "limits",
    "title": "10 · 예측이 정확해도 너무 먼 목표의 순위를 못 매길 수 있다"
  }
],
    component: () => import("@/pages/articles/ai/world-model-latent-planning"),
  },
  {
    slug: "interactive-video-world-models",
    title: "키를 누르면 다음 화면이 나온다: 조작할 수 있는 영상 모델",
    subcategory: "ai-generative",
    sections: [
      { id: "overview", title: "1. 방향키를 누르면 다음 화면이 나오는 모델은 보통의 영상 모델과 무엇이 다릅니까" },
      { id: "video-latent", title: "2. 영상은 시간도 압축하고, 한 번에 보는 길이가 비용을 정합니다" },
      { id: "next-frame", title: "3. 가장 단순한 형태: 지난 프레임과 지난 행동을 받아 다음 한 장을 냅니다" },
      { id: "drift", title: "4. 자기 출력을 먹으면 뭉개지므로 입력에 일부러 잡음을 섞습니다" },
      { id: "latent-action", title: "5. 키 기록이 없는 영상에서는 두 프레임의 차이를 번호 하나로 설명하게 합니다" },
      { id: "forcing", title: "6. 차례로 내는 것과 확산을 섞는 방법은 학습 때 보는 과거로 갈립니다" },
      { id: "game-engine", title: "7. 게임 엔진을 흉내 낸 모델들이 보인 것은 가능성과 기억의 한계입니다" },
      { id: "events", title: "8. 최근 세대는 글로 사건을 넣고, 소리를 함께 내고, 다른 모델이 진행을 돕습니다" },
      { id: "conditions", title: "9. 공개 조건 표: 누가, 언제, 어떤 숫자를, 어떤 상태로 냈습니까" },
      { id: "next", title: "10. 다음 글: 이것을 실시간으로 돌리려면 서버는 무엇을 해야 합니까" },
      { id: "sources", title: "11. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "12. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/interactive-video-world-models"),
  },
];
