import type { Article } from "../types";

// ── A. 데이터 준비 & 피처 엔지니어링 ──
const dataArticles: Article[] = [
  {
    slug: "eda-workflow",
    title: "EDA 워크플로우: 데이터 가정에서 검증 가설까지",
    subcategory: "ai-practical-data",
    sections: [
      { id: "overview", title: "EDA의 질문과 산출물" },
      { id: "distribution", title: "분포와 데이터 생성 과정" },
      { id: "correlation", title: "상관관계의 해석 범위" },
      { id: "missing", title: "결측 메커니즘과 처리" },
      { id: "hypothesis", title: "재현 가능한 가설과 다음 실험" },
    ],
    component: () => import("@/pages/articles/ai/eda-workflow"),
  },
  {
    slug: "feature-engineering",
    title: "피처 엔지니어링: 업무 가정을 모델 입력으로",
    subcategory: "ai-practical-data",
    sections: [
      { id: "overview", title: "예측 시점과 피처 계약" },
      { id: "numeric", title: "Fold-local 수치형 변환" },
      { id: "categorical", title: "Cross-fitted 범주형 인코딩" },
      { id: "interaction", title: "조건에 따라 달라지는 관계" },
      { id: "aggregation", title: "Point-in-time aggregation" },
      { id: "selection", title: "Ablation과 serving parity" },
    ],
    component: () => import("@/pages/articles/ai/feature-engineering"),
  },
  {
    slug: "data-augmentation",
    title: "Data Augmentation 기초: 허용 변화와 Target Map",
    subcategory: "ai-practical-data",
    sections: [
      { id: "overview", title: "허용 변화부터 시작하기" },
      { id: "target-map", title: "Input과 target을 함께 바꾸기" },
      { id: "objective", title: "Augmented empirical risk" },
      { id: "boundary", title: "Label counterexample gate" },
    ],
    component: () => import("@/pages/articles/ai/data-augmentation"),
  },
  {
    slug: "image-augmentation-transforms",
    title: "Image Augmentation: 좌표 · 색 · Normalization",
    subcategory: "ai-practical-data",
    sections: [
      { id: "overview", title: "Geometry와 photometry 분리" },
      { id: "visibility", title: "Annotation과 visibility" },
      { id: "photometric", title: "Photometric label boundary" },
      { id: "normalization", title: "고정 input 좌표" },
    ],
    component: () =>
      import("@/pages/articles/ai/image-augmentation-transforms"),
  },
  {
    slug: "mixup-cutmix",
    title: "Mixup · CutMix · Mosaic: Sample과 Target 조합",
    subcategory: "ai-practical-data",
    sections: [
      { id: "overview", title: "여러 sample을 한 pair로" },
      { id: "mixup", title: "Convex input·target" },
      { id: "cutmix", title: "Visible-area target" },
      { id: "mosaic", title: "Annotation composition" },
    ],
    component: () => import("@/pages/articles/ai/mixup-cutmix"),
  },
  {
    slug: "tabular-data-synthesis",
    title: "Tabular Data Synthesis: Row 제약과 Split 경계",
    subcategory: "ai-practical-data",
    sections: [
      { id: "overview", title: "가능한 row란 무엇인가" },
      { id: "constraints", title: "Constraint ledger" },
      { id: "split-local", title: "Train-fold synthesis" },
      { id: "audit", title: "Utility와 privacy" },
    ],
    component: () => import("@/pages/articles/ai/tabular-data-synthesis"),
  },
  {
    slug: "augmentation-evaluation",
    title: "Augmentation Evaluation: Clean · Robust · TTA",
    subcategory: "ai-practical-data",
    sections: [
      { id: "overview", title: "Versioned policy artifact" },
      { id: "clean-robust", title: "Clean과 robustness 분리" },
      { id: "tta", title: "TTA inverse mapping" },
      { id: "release", title: "Paired release gate" },
    ],
    component: () => import("@/pages/articles/ai/augmentation-evaluation"),
  },
  {
    slug: "imbalanced-data",
    title: "불균형 분류 기초: Prevalence에서 Action까지",
    subcategory: "ai-practical-data",
    sections: [
      { id: "overview", title: "Population과 prevalence" },
      { id: "prevalence-baseline", title: "All-negative baseline" },
      { id: "three-layers", title: "Ranking · probability · action" },
    ],
    component: () => import("@/pages/articles/ai/imbalanced-data"),
  },
  {
    slug: "imbalance-resampling",
    title: "불균형 Resampling: Fold에서 SMOTE Geometry까지",
    subcategory: "ai-practical-data",
    sections: [
      { id: "overview", title: "Training exposure만 변경" },
      { id: "fold-local", title: "Split-local sampling" },
      { id: "smote-geometry", title: "Minority 선분 보간" },
      { id: "release-boundary", title: "Geometry·lineage gate" },
    ],
    component: () => import("@/pages/articles/ai/imbalance-resampling"),
  },
  {
    slug: "imbalance-loss-weighting",
    title: "불균형 Loss: Class Weight와 Focal Modulation",
    subcategory: "ai-practical-data",
    sections: [
      { id: "overview", title: "Gradient contribution" },
      { id: "class-weight", title: "고정 class 배점" },
      { id: "focal-modulation", title: "현재 난이도 배점" },
      { id: "noise-boundary", title: "Hard noise audit" },
    ],
    component: () => import("@/pages/articles/ai/imbalance-loss-weighting"),
  },
  {
    slug: "cost-sensitive-thresholding",
    title: "비용 민감 Threshold: Probability에서 Action까지",
    subcategory: "ai-practical-data",
    sections: [
      { id: "overview", title: "Threshold policy" },
      { id: "expected-cost", title: "두 action의 expected cost" },
      { id: "capacity-policy", title: "Capacity·recall constraints" },
      { id: "release-receipt", title: "Policy release receipt" },
    ],
    component: () => import("@/pages/articles/ai/cost-sensitive-thresholding"),
  },
  {
    slug: "imbalanced-classification-evaluation",
    title: "불균형 분류 평가: Confusion · PR · Calibration",
    subcategory: "ai-practical-data",
    sections: [
      { id: "overview", title: "Report의 세 평가 층" },
      { id: "confusion-matrix", title: "Precision · recall" },
      { id: "prevalence-shift", title: "Base-rate 이동" },
      { id: "calibration", title: "Probability reliability" },
      { id: "report", title: "통합 evaluation report" },
    ],
    component: () =>
      import("@/pages/articles/ai/imbalanced-classification-evaluation"),
  },
];

// ── B. 테이블형 모델링 ──
const tabularArticles: Article[] = [
  {
    slug: "gradient-boosting",
    title: "Gradient Boosting 기초: Tree에서 Functional Gradient까지",
    subcategory: "ai-practical-tabular",
    sections: [
      { id: "overview", title: "한 Tree의 함수 형태" },
      { id: "functional-gradient", title: "Negative functional gradient" },
      { id: "shrinkage", title: "Shrinkage와 early stopping" },
      { id: "comparison", title: "공정한 library 비교" },
    ],
    component: () => import("@/pages/articles/ai/gradient-boosting"),
  },
  {
    slug: "xgboost-tree-objective",
    title: "XGBoost Tree Objective: G·H Leaf에서 Histogram Split까지",
    subcategory: "ai-practical-tabular",
    sections: [
      { id: "overview", title: "G·H와 leaf update" },
      { id: "split-gain", title: "Parent·child split gain" },
      { id: "histogram", title: "Histogram approximation" },
      { id: "evidence", title: "Capacity·builder·device 경계" },
    ],
    component: () => import("@/pages/articles/ai/xgboost-tree-objective"),
  },
  {
    slug: "lightgbm-efficient-trees",
    title: "LightGBM: GOSS·EFB·Leaf-wise를 비용 축으로 읽기",
    subcategory: "ai-practical-tabular",
    sections: [
      { id: "overview", title: "GOSS row sampling" },
      { id: "bundling", title: "EFB sparse columns" },
      { id: "leaf-growth", title: "Leaf-wise budget" },
      { id: "evidence", title: "세 failure owner" },
    ],
    component: () => import("@/pages/articles/ai/lightgbm-efficient-trees"),
  },
  {
    slug: "catboost-ordered-learning",
    title: "CatBoost Ordered Learning: Prefix Gradient와 Symmetric Tree",
    subcategory: "ai-practical-tabular",
    sections: [
      { id: "overview", title: "Prediction shift와 prefix" },
      { id: "prefix-gradient", title: "Ordered pseudo-residual" },
      { id: "symmetric-tree", title: "Oblivious tree shape" },
      { id: "evidence", title: "두 leakage 경로" },
    ],
    component: () => import("@/pages/articles/ai/catboost-ordered-learning"),
  },
  {
    slug: "tabular-deep-learning",
    title: "테이블 딥러닝: Row 표현에서 TabNet·FT-Transformer까지",
    subcategory: "ai-practical-tabular",
    sections: [
      { id: "overview", title: "Row·Schema와 강한 GBDT 출발점" },
      { id: "tabnet", title: "TabNet: Mask·Prior·사전학습" },
      { id: "ft-transformer", title: "FT-Transformer: Column별 Token" },
      { id: "when-dl-wins", title: "Representation·비용·오류로 선택" },
    ],
    component: () => import("@/pages/articles/ai/tabular-deep-learning"),
  },
  {
    slug: "time-features",
    title: "시계열 피처: Forecast Origin에서 Lag·Window·주기까지",
    subcategory: "ai-practical-tabular",
    sections: [
      { id: "overview", title: "Entity·Origin·Horizon 계약" },
      { id: "lag", title: "Observation Lag와 Duration Lag" },
      { id: "rolling", title: "Window 양끝·Count·EMA" },
      { id: "cyclic", title: "Unit Circle과 Harmonic" },
      { id: "leakage", title: "Rolling-Origin·Gap·Replay" },
    ],
    component: () => import("@/pages/articles/ai/time-features"),
  },
  {
    slug: "sequence-modeling-tabular",
    title: "이벤트 시퀀스 모델링: Cutoff에서 Token·Summary·Attention까지",
    subcategory: "ai-practical-tabular",
    sections: [
      { id: "overview", title: "Entity·Cutoff·Available History" },
      { id: "encoding", title: "Event Token·Padding·Truncation" },
      { id: "aggregation", title: "Transition과 Summary Collision" },
      { id: "transformer", title: "Visibility·Pooling·Order 검증" },
    ],
    component: () => import("@/pages/articles/ai/sequence-modeling-tabular"),
  },
];

// ── C. 학습 파이프라인 ──
const pipelineArticles: Article[] = [
  {
    slug: "training-pipeline",
    title: "PyTorch 학습 파이프라인: Data Contract에서 Resume까지",
    subcategory: "ai-practical-pipeline",
    sections: [
      { id: "overview", title: "재현 가능한 Run의 네 경계" },
      { id: "dataset", title: "Dataset·Sampler·Collate·Wait" },
      { id: "loop", title: "Phase·Effective Batch·AMP" },
      { id: "checkpoint", title: "State Closure와 Resume Test" },
      { id: "logging", title: "Global Metric과 Provenance" },
    ],
    component: () => import("@/pages/articles/ai/training-pipeline"),
  },
  {
    slug: "transfer-learning-practice",
    title: "Transfer Learning: Fixed Feature에서 Domain Adaptation까지",
    subcategory: "ai-practical-pipeline",
    sections: [
      { id: "overview", title: "Pretrained Handoff와 Adaptation Ladder" },
      { id: "freezing", title: "Parameter·Optimizer·Buffer Freeze" },
      { id: "lr-strategy", title: "Layer별 Relative Update" },
      {
        id: "feature-vs-finetune",
        title: "Fixed·Partial·Full 공정 비교",
      },
      { id: "domain-shift", title: "Shift·Adaptation·Negative Transfer" },
    ],
    component: () => import("@/pages/articles/ai/transfer-learning-practice"),
  },
  {
    slug: "lr-scheduling",
    title: "Learning-rate Schedule 기초: Update Clock과 Resume",
    subcategory: "ai-practical-pipeline",
    sections: [
      { id: "overview", title: "Schedule 전에 clock부터" },
      { id: "update-clock", title: "Effective batch에서 total updates로" },
      { id: "schedule-function", title: "Clock·state에서 LR로" },
      { id: "resume-boundary", title: "Trajectory resume" },
    ],
    component: () => import("@/pages/articles/ai/lr-scheduling"),
  },
  {
    slug: "lr-decay-policies",
    title: "Learning-rate Decay: Clock Policy와 Metric Trigger",
    subcategory: "ai-practical-pipeline",
    sections: [
      { id: "overview", title: "두 policy의 입력" },
      { id: "open-loop", title: "Step·exponential decay" },
      { id: "metric-trigger", title: "Plateau state machine" },
      { id: "selection-boundary", title: "Decay와 stopping 순서" },
    ],
    component: () => import("@/pages/articles/ai/lr-decay-policies"),
  },
  {
    slug: "cosine-restart-scheduling",
    title: "Cosine Annealing: Progress와 Warm Restart",
    subcategory: "ai-practical-pipeline",
    sections: [
      { id: "overview", title: "Cosine cycle의 형태" },
      { id: "cosine-progress", title: "반 주기 보간" },
      { id: "restart-state", title: "Restart state boundary" },
      { id: "comparison-boundary", title: "같은 compute 비교" },
    ],
    component: () => import("@/pages/articles/ai/cosine-restart-scheduling"),
  },
  {
    slug: "one-cycle-scheduling",
    title: "OneCycle: LR Range Test에서 Phase Policy까지",
    subcategory: "ai-practical-pipeline",
    sections: [
      { id: "overview", title: "진단과 실행 분리" },
      { id: "range-test", title: "LR range test" },
      { id: "one-cycle", title: "Rise·decay phase" },
      { id: "release-boundary", title: "Divergence rollback" },
    ],
    component: () => import("@/pages/articles/ai/one-cycle-scheduling"),
  },
  {
    slug: "warmup-scheduling",
    title: "Learning-rate Warmup: Main Schedule과 Update Magnitude",
    subcategory: "ai-practical-pipeline",
    sections: [
      { id: "overview", title: "Warmup의 네 경계" },
      { id: "composition", title: "Global·local clock" },
      { id: "update-magnitude", title: "Relative update" },
      { id: "failure-boundary", title: "Warmup이 못 고치는 것" },
    ],
    component: () => import("@/pages/articles/ai/warmup-scheduling"),
  },
  {
    slug: "regularization-practice",
    title: "Generalization Gap 진단: Regularizer보다 원인을 먼저 찾기",
    subcategory: "ai-practical-pipeline",
    sections: [
      { id: "overview", title: "두 Empirical Risk부터 정의" },
      { id: "gap", title: "Observed Gap 계산" },
      { id: "audit", title: "Leakage·Pipeline·Shift 감사" },
      { id: "ablation", title: "한 축 Paired Ablation" },
    ],
    component: () => import("@/pages/articles/ai/regularization-practice"),
  },
  {
    slug: "dropout-regularization",
    title: "Dropout: Bernoulli Mask에서 Train·Eval 경계까지",
    subcategory: "ai-practical-pipeline",
    sections: [
      { id: "overview", title: "Activation·Mask·Scale" },
      { id: "mask", title: "기댓값과 Noise 분산" },
      { id: "mode", title: "Train·Eval Mode" },
      { id: "boundary", title: "Nonlinearity와 적용 경계" },
    ],
    component: () => import("@/pages/articles/ai/dropout-regularization"),
  },
  {
    slug: "weight-decay",
    title: "Weight Decay: L2·SGD 등가에서 AdamW Group까지",
    subcategory: "ai-practical-pipeline",
    sections: [
      { id: "overview", title: "Weight·Gradient·LR·Decay" },
      { id: "sgd-equivalence", title: "L2와 SGD Shrink" },
      { id: "adamw", title: "Adaptive Update와 분리" },
      { id: "parameter-groups", title: "Decay Group Coverage" },
    ],
    component: () => import("@/pages/articles/ai/weight-decay"),
  },
  {
    slug: "early-stopping",
    title: "Early Stopping: Validation State에서 Best 복원까지",
    subcategory: "ai-practical-pipeline",
    sections: [
      { id: "overview", title: "상태 기계의 다섯 값" },
      { id: "state-machine", title: "Best와 Counter 갱신" },
      { id: "stop-and-restore", title: "Stop과 Best 분리" },
      { id: "artifact", title: "재현 가능한 Artifact" },
    ],
    component: () => import("@/pages/articles/ai/early-stopping"),
  },
  {
    slug: "label-smoothing",
    title: "Label Smoothing: One-hot에서 Soft Target 조합까지",
    subcategory: "ai-practical-pipeline",
    sections: [
      { id: "overview", title: "One-hot·Uniform·ε" },
      { id: "target", title: "Probability Mass 재배분" },
      { id: "loss", title: "Soft-target Cross-entropy" },
      { id: "composition", title: "Mixup과 조합 감사" },
    ],
    component: () => import("@/pages/articles/ai/label-smoothing"),
  },
];

// ── D. 실전 컴퓨터 비전 ──
export const cvArticles: Article[] = [
  {
    slug: "image-classification-pipeline",
    title: "이미지 분류의 데이터 경계: 같은 대상을 함께 나누고 비교 조건 남기기",
    subcategory: "ai-practical-cv",
    sections: [
      { id: "overview", title: "Image Sample과 Deployment Unit" },
      { id: "identity", title: "Identity Group Split" },
      { id: "baseline", title: "Baseline Receipt" },
      { id: "release", title: "Leakage·Reproduction Gate" },
    ],
    component: () =>
      import("@/pages/articles/ai/image-classification-pipeline"),
  },
  {
    slug: "image-backbone-scaling",
    title: "이미지 Backbone의 표현과 비용: 해상도·깊이·폭을 함께 보기",
    subcategory: "ai-practical-cv",
    sections: [
      { id: "overview", title: "같은 이미지, 다른 계산" },
      { id: "resolution-cost", title: "해상도 비용" },
      { id: "compound-scaling", title: "세 축을 함께 키우기" },
      { id: "budget-comparison", title: "실측으로 고르기" },
    ],
    component: () => import("@/pages/articles/ai/image-backbone-scaling"),
  },
  {
    slug: "image-training-stages",
    title: "이미지 학습 단계: 해상도와 임시 label을 한 번에 하나씩 바꾸기",
    subcategory: "ai-practical-cv",
    sections: [
      { id: "overview", title: "한 run, 세 단계" },
      { id: "resolution-stage", title: "해상도 전환" },
      { id: "pseudo-label", title: "임시 label 통과" },
      { id: "release", title: "바뀐 원인 분리" },
    ],
    component: () => import("@/pages/articles/ai/image-training-stages"),
  },
  {
    slug: "image-probability-decisions",
    title: "이미지 확률과 판정: 점수에서 행동까지",
    subcategory: "ai-practical-cv",
    sections: [
      { id: "overview", title: "점수에서 행동까지" },
      { id: "temperature", title: "온도 선택" },
      { id: "aggregation", title: "확률 결합" },
      { id: "action", title: "행동 결정" },
      { id: "evidence-boundary", title: "검증 자료 분리" },
      { id: "self-check", title: "확인 질문" },
    ],
    component: () => import("@/pages/articles/ai/image-probability-decisions"),
  },
  {
    slug: "vision-transformer",
    title: "Vision Transformer: Image에서 Patch Sequence까지",
    subcategory: "ai-practical-cv",
    sections: [
      { id: "overview", title: "전체 경로" },
      { id: "patch-embedding", title: "Patch Sequence" },
      { id: "position-resize", title: "Position Grid" },
      { id: "architecture", title: "세 가지 분기" },
      { id: "boundary", title: "확인한 것" },
      { id: "self-check", title: "확인 질문" },
    ],
    component: () => import("@/pages/articles/ai/vision-transformer"),
  },
  {
    slug: "dinov3-self-supervised-backbone",
    title: "DINOv3: 라벨 없이 패치 관계를 지키는 방법",
    subcategory: "ai-practical-cv",
    sections: [
      { id: "overview", title: "한 이미지가 학습 신호가 되는 경로부터 봅니다" },
      {
        id: "two-objectives",
        title: "정답은 이전 시점의 자기 자신이 만듭니다",
        subsections: [
          { id: "view-objective", title: "이미지 수준 목표는 크롭 쌍의 분포를 맞춥니다" },
          { id: "patch-objective", title: "패치 수준 목표는 가린 자리의 분포를 맞춥니다" },
        ],
      },
      { id: "dense-collapse", title: "오래 학습할수록 패치 사이 구별이 흐려집니다" },
      {
        id: "gram-anchoring",
        title: "값을 베끼지 않고 패치 사이 관계만 붙잡습니다",
        subsections: [{ id: "gram-teacher", title: "기준 teacher는 언제 세우고 언제 갱신합니까" }],
      },
      { id: "post-hoc", title: "해상도와 크기는 학습을 다시 하지 않고 넓힙니다" },
      {
        id: "use-boundary",
        title: "얼린 backbone에 얇은 head만 올려 판단합니다",
        subsections: [{ id: "paper-dinov3", title: "기술 보고서가 보인 것과 보이지 않은 것" }],
      },
    ],
    component: () => import("@/pages/articles/ai/dinov3-self-supervised-backbone"),
  },
  {
    slug: "vision-backbone-selection",
    title: "Vision Backbone 선택: 과제에서 배포까지",
    subcategory: "ai-practical-cv",
    sections: [
      { id: "overview", title: "상품 사진 한 장에서 선택 과정을 시작합니다" },
      {
        id: "objective-axes",
        title: "학습 목표가 남긴 것과 지운 것을 봅니다",
        subsections: [{ id: "text-aligned", title: "텍스트로 질의할 수 있다는 것은 별도 능력입니다" }],
      },
      { id: "task-mapping", title: "과제가 요구하는 능력부터 한 문장으로 적습니다" },
      {
        id: "measure-first",
        title: "고르기 전에 작은 실측을 돌립니다",
        subsections: [{ id: "probe-protocol", title: "비교 가능하려면 무엇을 고정해야 합니까" }],
      },
      { id: "cost-and-switch", title: "교체 비용을 먼저 계산하고 고릅니다" },
      { id: "decision-gate", title: "판단 순서를 고정하면 논쟁이 줄어듭니다" },
    ],
    component: () => import("@/pages/articles/ai/vision-backbone-selection"),
  },
  {
    slug: "multiview-fusion",
    title: "멀티뷰 결합: 관측 묶음부터 누락 평가까지",
    subcategory: "ai-practical-cv",
    sections: [
      { id: "overview", title: "같은 상품의 관측 묶음" },
      { id: "early-fusion", title: "같은 좌표의 센서 결합" },
      { id: "late-fusion", title: "누락을 제외한 표현 결합" },
      { id: "attention-fusion", title: "관측 간 위치 관계와 검사" },
    ],
    component: () => import("@/pages/articles/ai/multiview-fusion"),
  },
  {
    slug: "deepfake-detection",
    title: "딥페이크 평가: 자료 분리와 위험 범위",
    subcategory: "ai-practical-cv",
    sections: [
      { id: "overview", title: "원본에서 평가 주장까지" },
      { id: "source-groups", title: "파생본 누수 막기" },
      { id: "domain-risk", title: "취약 조건 숨기지 않기" },
      { id: "release", title: "검증한 범위만 말하기" },
    ],
    component: () => import("@/pages/articles/ai/deepfake-detection"),
  },
  {
    slug: "deepfake-preprocessing-lineage",
    title: "딥페이크 전처리: 누락과 입력 출처",
    subcategory: "ai-practical-cv",
    sections: [
      { id: "overview", title: "원본 시각에서 입력까지" },
      { id: "detection-track", title: "실패를 단계별로 남기기" },
      { id: "coverage", title: "읽은 비율 계산하기" },
      { id: "lineage", title: "입력을 원본까지 되짚기" },
    ],
    component: () =>
      import("@/pages/articles/ai/deepfake-preprocessing-lineage"),
  },
  {
    slug: "deepfake-frequency-evidence",
    title: "딥페이크 주파수 단서: 손상 뒤에도 남는가",
    subcategory: "ai-practical-cv",
    sections: [
      { id: "overview", title: "입력에서 공동 오류까지" },
      { id: "spectrum", title: "밝기에서 반복 횟수로" },
      { id: "corruption", title: "같은 원본의 손상 비교" },
      { id: "joint-error", title: "같이 틀린 샘플 세기" },
    ],
    component: () => import("@/pages/articles/ai/deepfake-frequency-evidence"),
  },
  {
    slug: "deepfake-video-decisions",
    title: "딥페이크 영상 판정: 프레임 점수에서 증거 부족까지",
    subcategory: "ai-practical-cv",
    sections: [
      { id: "overview", title: "열 개 시각에서 영상 행동까지" },
      { id: "aggregation", title: "같은 점수의 세 집계" },
      { id: "parity", title: "두 후보의 조건 맞추기" },
      { id: "release", title: "점수와 증거량 문턱" },
    ],
    component: () => import("@/pages/articles/ai/deepfake-video-decisions"),
  },
  {
    slug: "deepfake-dataset-governance",
    title: "딥페이크 자료 범위: 출처에서 주장까지",
    subcategory: "ai-practical-cv",
    sections: [
      { id: "overview", title: "파일 수와 근거 수" },
      { id: "provenance", title: "원본까지 되짚기" },
      { id: "coverage", title: "독립 원본 세기" },
      { id: "release", title: "변경 뒤 주장 재계산" },
    ],
    component: () => import("@/pages/articles/ai/deepfake-dataset-governance"),
  },
  {
    slug: "video-understanding",
    title: "비디오 시간 관측: Duration · Sampling Rate · Aliasing",
    subcategory: "ai-practical-cv",
    sections: [
      { id: "overview", title: "영상은 시간축 관측" },
      { id: "duration", title: "Frame Index를 Seconds로" },
      { id: "sampling-rate", title: "Stride 뒤 Effective FPS" },
      { id: "aliasing", title: "빠른 Motion이 겹치는 경계" },
    ],
    component: () => import("@/pages/articles/ai/video-understanding"),
  },
  {
    slug: "video-clip-sampling",
    title: "비디오 클립 샘플링: 관측 범위와 평가 재현",
    subcategory: "ai-practical-cv",
    sections: [
      { id: "overview", title: "12장이 보는 시간" },
      { id: "coverage", title: "Interval union" },
      { id: "algorithm", title: "정렬과 병합" },
      { id: "sampling", title: "학습과 평가" },
      { id: "replay", title: "평가 재현 기록" },
    ],
    component: () => import("@/pages/articles/ai/video-clip-sampling"),
  },
  {
    slug: "video-convolution-architectures",
    title: "비디오 Convolution: 시간 Span에서 SlowFast까지",
    subcategory: "ai-practical-cv",
    sections: [
      { id: "overview", title: "같은 입력, 다른 계산" },
      { id: "receptive-span", title: "Temporal Receptive Span" },
      { id: "i3d", title: "I3D Inflation" },
      { id: "r2plus1d", title: "R(2+1)D Factorization" },
      { id: "slowfast", title: "SlowFast Pathways" },
      { id: "return-map", title: "부모 지도에 반환" },
    ],
    component: () =>
      import("@/pages/articles/ai/video-convolution-architectures"),
  },
  {
    slug: "video-transformers",
    title: "Video Transformer: Tubelet에서 VideoMAE까지",
    subcategory: "ai-practical-cv",
    sections: [
      { id: "overview", title: "같은 16장의 새 경로" },
      { id: "tubelets", title: "Tubelet Geometry" },
      { id: "attention-cost", title: "Space-Time Attention" },
      { id: "masked-pretraining", title: "VideoMAE Tube Mask" },
      { id: "return-map", title: "부모 지도에 반환" },
    ],
    component: () => import("@/pages/articles/ai/video-transformers"),
  },
  {
    slug: "model-adaptation-project-map",
    title: "공개 모델을 내 일에 맞추는 프로젝트 한 바퀴",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 랭크부터 고른 프로젝트가 3주 뒤 자료 형식에서 다시 시작했다" },
      { id: "shortfall", title: "2. 틀린 답 46건을 이유별로 나누면" },
      { id: "fork", title: "3. 결핍마다 갈리는 수단, 사다리가 아니다" },
      { id: "materials", title: "4. 수단이 정하는 것은 자료 한 줄의 모양" },
      { id: "lap", title: "5. 열두 걸음, 걸음마다 남는 파일 하나" },
      { id: "time", title: "6. 달력은 학습이 아니라 평가셋과 자료가 잡아먹는다" },
      { id: "map", title: "7. 이 장의 글 지도" },
      { id: "sources", title: "8. 열어서 확인한 것, 못 한 것" },
      { id: "prediction-questions", title: "9. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/model-adaptation-project-map"),
  },
  {
    slug: "base-model-selection",
    title: "기반 모델 고르기: 이용 조건, 크기, 한국어, 모델 카드",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 학습을 다 마치고 나서야 라이선스를 열었다" },
      { id: "funnel", title: "2. 값싼 확인부터 비싼 확인으로" },
      { id: "license-read", title: "3. 라이선스는 이름 대신 세 행동으로 읽는다" },
      { id: "derivative", title: "4. 내 어댑터가 파생 모델인지는 정의 조항이 정한다" },
      { id: "fit", title: "5. 장비에 올라가는지는 곱셈 하나로 거른다" },
      { id: "korean", title: "6. 한국어는 토큰을 세고, 스무 문항은 눈으로 읽는다" },
      { id: "model-card", title: "7. 모델 카드는 위쪽 메타데이터부터 읽는다" },
      { id: "template", title: "8. 템플릿은 대화 하나를 문자열로 찍어 5분 안에 확인한다" },
      { id: "final-compare", title: "9. 남은 둘은 내 평가셋으로, 차이가 오차보다 큰지 보고 고른다" },
      { id: "sources", title: "10. 직접 열어 확인한 것과 못 한 것(2026-12-25)" },
      { id: "prediction-questions", title: "11. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/base-model-selection"),
  },
  {
    slug: "finetuning-run-guide",
    title: "학습을 돌린다: 메모리 견적, 설정 한 장, 곡선으로 실패 읽기",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 랭크를 4로 줄였는데도 메모리가 넘칠 때" },
      { id: "estimate", title: "2. 네 항목으로 나눠 계산하는 메모리" },
      { id: "order", title: "3. 넘칠 때 먼저 줄일 것" },
      { id: "tools", title: "4. 처음 한 번은 기준 조합으로" },
      { id: "config", title: "5. 설정 한 장에서 정할 일곱 항목" },
      { id: "start-values", title: "6. 출발값마다 출처를 적어 두면" },
      { id: "steps", title: "7. 스텝 수부터 손으로 계산해 보기" },
      { id: "log", title: "8. 로그에서 볼 일곱 항목" },
      { id: "failures", title: "9. 곡선 모양으로 틀린 곳 짚기" },
      { id: "sources", title: "10. 확인한 것, 확인하지 못한 것" },
      { id: "prediction-questions", title: "11. 조건을 바꾸면 어떻게 될까" },
    ],
    component: () => import("@/pages/articles/ai/finetuning-run-guide"),
  },
  {
    slug: "finetune-evaluation-and-acceptance",
    title: "맞춘 모델을 합격시키기: 기준선, 회귀, 망각, 평가 누출",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 3점 올랐다는데 평가셋이 100건이었다" },
      { id: "criteria", title: "2. 합격 기준은 학습 전에 문서 한 장으로" },
      { id: "ladder", title: "3. 미세조정 앞에 세울 기준선 다섯 줄" },
      { id: "interval", title: "4. 평가셋이 몇 건이어야 차이가 보일까" },
      { id: "paired", title: "5. 같은 문항을 두 모델이 푼 짝 비교" },
      { id: "regression", title: "6. 예전에 고친 실패가 다시 틀리지 않는지" },
      { id: "forgetting", title: "7. 내 과제가 아닌 일을 얼마나 잊었는지" },
      { id: "leakage", title: "8. 평가 문항이 학습으로 새는 길" },
      { id: "judge", title: "9. 채점 모델이 교사를 닮았을 때" },
      { id: "serving", title: "10. 서빙할 모양으로 다시 재야 하는 이유" },
      { id: "sources", title: "11. 확인한 것, 확인하지 못한 것" },
      { id: "prediction-questions", title: "12. 조건을 바꾸면 어떻게 될까" },
    ],
    component: () => import("@/pages/articles/ai/finetune-evaluation-and-acceptance"),
  },
  {
    slug: "adapter-export-and-serving",
    title: "내보내기: 병합, 변환, 적재, 되돌리기",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 학습 직후엔 78점이었는데 서버에서는 74.5점이다" },
      { id: "choose", title: "2. 합칠까, 얹어 둘까" },
      { id: "adapter-files", title: "3. 학습이 남긴 폴더를 열어 보면" },
      { id: "merge", title: "4. 병합은 한 줄이지만 순서가 있다" },
      { id: "gguf", title: "5. GGUF로 바꾸고 줄이기" },
      { id: "engines", title: "6. 엔진에 올리고 이름으로 부른다" },
      { id: "verify", title: "7. 올린 다음에 확인할 네 가지" },
      { id: "versions", title: "8. 한 묶음으로 적어 두면 되돌리기가 이름 바꾸기가 된다" },
      { id: "retrain", title: "9. 언제 다시 학습할까" },
      { id: "sources", title: "10. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "11. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/adapter-export-and-serving"),
  },
  {
    slug: "encoder-classifier-finetuning",
    title: "분류는 작은 인코더로: 건수 곡선까지 한 건",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 뉴스 제목 하나에 큰 모델을 부르는 게 맞을까" },
      { id: "data", title: "2. 자료를 열어 보니 시험셋이 학습셋과 달랐다" },
      { id: "baseline", title: "3. 이겨야 할 상대부터 세워 둔다" },
      { id: "encoder", title: "4. 인코더를 고르는 기준은 한국어 토큰이 몇 개로 나오느냐" },
      { id: "run", title: "5. 학습 한 번을 돌리는 파일과 설정" },
      { id: "curve", title: "6. 건수를 바꿔 같은 학습을 네 번 돌린다" },
      { id: "fewshot", title: "7. 범주당 8건뿐일 때는 짝을 지어 가르친다" },
      { id: "judge", title: "8. 점수가 나온 뒤에 틀린 것 쉰 건을 읽는다" },
      { id: "wins", title: "9. 작은 모델이 이기는 때와 지는 때" },
      { id: "sources", title: "10. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "11. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/encoder-classifier-finetuning"),
  },
  {
    slug: "grounded-qa-lora-walkthrough",
    title: "근거를 인용해 답하는 모델을 LoRA로: 자료 1,300건에서 합격까지 한 건",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 조문을 붙여 줬는데도 근거 밖의 말이 섞여 나올 때" },
      { id: "goal", title: "2. 합격 기준은 학습 전에, 기준선은 학습 없이 먼저" },
      { id: "funnel", title: "3. 조문 800조가 학습 1,300건이 되기까지" },
      { id: "line", title: "4. 파일 한 줄을 열어 보면" },
      { id: "precheck", title: "5. 학습 전에 한 줄 읽어 보고 길이 재기" },
      { id: "run", title: "6. 4비트 기반에 LoRA를 얹어 246스텝" },
      { id: "eval", title: "7. 시험 200문항 채점과 판정 연습" },
      { id: "read", title: "8. 틀린 것 읽기, 그리고 자료로 돌아가기" },
      { id: "sources", title: "9. 확인한 것, 확인하지 못한 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과는 어떻게 달라질까" },
    ],
    component: () => import("@/pages/articles/ai/grounded-qa-lora-walkthrough"),
  },
  {
    slug: "field-project-twelve-weeks",
    title: "현장 프로젝트 12주: 첫 방문에서 인수인계까지, 주마다 남기는 것",
    subcategory: "ai-practical-strategy",
    sections: [
      { id: "overview", title: "1. 시범 사업 8~12주를 접근에 쓰고 마지막 주에 시연을 만든 팀" },
      { id: "before", title: "2. 요청서는 대시보드였고, 필요는 결정 하나였다" },
      { id: "access", title: "3. 계정이 안 나오는 동안" },
      { id: "first-data", title: "4. 실데이터를 처음 이은 한 시간" },
      { id: "exceptions", title: "5. 시연은 됐는데 정답 사례 60건에서 22건이 틀렸다" },
      { id: "pilot", title: "6. 믿지 않는 사람 앞에서는 제안만 한다" },
      { id: "permissions", title: "7. 켜기 전에 계정이 쥔 권한부터 읽는다" },
      { id: "scope", title: "8. 범위가 붙을 때, 본사에서 답이 올 때" },
      { id: "handoff", title: "9. 넘기는 날, 규칙을 고치는 사람은 누구인가" },
      { id: "week-table", title: "10. 주차 표: 무엇이 근거이고 무엇이 구성인가" },
      { id: "disagreements", title: "11. 사람마다 다르게 하는 다섯 일" },
      { id: "critique", title: "12. 비판과 값: 컨설팅과 종속과 소진" },
      { id: "sources-check", title: "13. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "14. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/field-project-twelve-weeks"),
  },
  {
    slug: "field-data-discovery-and-access",
    title: "낯선 회사의 데이터를 일주일 안에 읽는 법: 프로파일링 순서, 믿을 열, 접근과 보안",
    subcategory: "ai-practical-strategy",
    sections: [
      { id: "overview", title: "1. 계정은 12영업일 뒤에 나오는데 월요일에 표 두 장이 왔다" },
      { id: "grain", title: "2. 한 행은 무엇인가: 주문 라인인지, 변경 기록인지" },
      { id: "keys", title: "3. 키 후보와 일치율: 한 숫자가 아니라 방향과 이유로 읽는다" },
      { id: "columns", title: "4. 열 분포에서 보는 것: 빈 비율, 서로 다른 값 수, 양 끝" },
      { id: "five", title: "5. 담당자가 아는 다섯 건을 표에서 찾아 맞춰 본다" },
      { id: "trust", title: "6. 어느 열을 믿을 것인가: 누가 그 열을 보고 일하는가" },
      { id: "access", title: "7. 접근을 얻는 일은 기술보다 협상에 가깝다" },
      { id: "least", title: "8. 최소 권한과 읽기 전용: 운영 DB에 직접 붙지 않는다" },
      { id: "mask", title: "9. 개인정보는 눈에 띄는 열보다 자유 글에 숨어 있다" },
      { id: "limits", title: "10. 고객 보안 안에서 일할 때 달라지는 것" },
      { id: "sources-check", title: "11. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "12. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/field-data-discovery-and-access"),
  },
  {
    slug: "tokenizer-adaptation-practice",
    title: "남의 토크나이저를 쓸 때: 세어 보기, 더하기, 새로 만들기",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 한국어 문서 600자를 512토큰 칸에 넣었더니" },
      { id: "count", title: "2. 세어 보기: 용어 200개와 문서 100건이면 충분하다" },
      { id: "read", title: "3. 표에서 읽을 것 셋: 글자당 토큰, 용어 조각, 칸에 드는 비율" },
      { id: "roundtrip", title: "4. 왕복 검사: 인코딩했다가 풀면 원문이 돌아오나" },
      { id: "add", title: "5. 토큰을 더하면 임베딩 표에 빈 줄이 생긴다" },
      { id: "init", title: "6. 빈 줄은 무엇으로 채우고, 누가 학습하나" },
      { id: "not-add", title: "7. 굳이 더하지 않는 편이 나을 때" },
      { id: "build", title: "8. 새로 학습할 때 정할 네 가지" },
      { id: "swap", title: "9. 토크나이저를 바꾸면 모델이 왜 다시 배워야 하나" },
      { id: "versions", title: "10. 도구 판 주의: 0.23에서 쓰던 코드가 1.0에서는 다르다" },
      { id: "sources", title: "11. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "12. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/tokenizer-adaptation-practice"),
  },
  {
    slug: "model-and-data-licensing",
    title: "모델·자료·출력의 이용 조건 읽기",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 모델은 허용형인데 자료에서 걸렸다" },
      { id: "three", title: "2. 확인할 자리 셋과 각각 열 문서" },
      { id: "model-output", title: "3. 같은 질문 셋으로 다섯 라이선스를 읽어 보면" },
      { id: "plan", title: "4. 같은 계획이 라이선스마다 어떻게 다르게 읽히나" },
      { id: "data", title: "5. 자료의 꼬리표는 올린 사람이 적은 값이다" },
      { id: "api-terms", title: "6. 서비스형 API의 약관은 원문을 내려받아 대조했다" },
      { id: "privacy", title: "7. 사람의 정보와 저작권: 읽은 것과 열리지 않은 것" },
      { id: "card", title: "8. 데이터 카드에 더할 칸과 꼬리표 점검 명령" },
      { id: "sources", title: "9. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/model-and-data-licensing"),
  },
  {
    slug: "forward-deployed-engineering-role",
    title: "현장 배치 엔지니어는 무엇을 하는가: 자갈길을 내는 일과 고속도로로 만드는 일",
    subcategory: "ai-practical-strategy",
    sections: [
      { id: "overview", title: "1. 47쪽짜리 요구서가 질문 하나로 줄어든 월요일" },
      { id: "origin", title: "2. 이름은 어디서 왔을까" },
      { id: "duties", title: "3. 공고가 적어 둔 책임을 직무 기술서로 읽기" },
      { id: "neighbors", title: "4. 비슷해 보이는 직무와 갈리는 곳" },
      { id: "pair", title: "5. 혼자 가지 않는다: 엔지니어와 전략가" },
      { id: "road", title: "6. 현장에서 푼 것이 제품이 되는 길" },
      { id: "why-now", title: "7. AI 회사들이 이 직무를 늘리는 이유" },
      { id: "numbers", title: "8. 직무에 붙은 숫자를 읽는 법" },
      { id: "critique", title: "9. 이름만 바꾼 컨설팅인가: 비판과 반례" },
      { id: "sources-check", title: "10. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "11. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/forward-deployed-engineering-role"),
  },
  {
    slug: "forward-deployed-field-cases",
    title: "현장 사례집: 현장 배치 엔지니어가 실제로 마주친 문제와 한 일",
    subcategory: "ai-practical-strategy",
    sections: [
      { id: "overview", title: "1. 첫 파이프라인을 돌리고 한 시간 만에 문의가 쏟아졌다" },
      { id: "requests", title: "2. 요청은 한 줄이었다: 조립 라인 옆의 1년과 아무도 안 쓴 석 달" },
      { id: "access", title: "3. 파일럿 8~12주를 접근 협상에 쓴 날들" },
      { id: "real-data", title: "4. 첫 실데이터가 설계를 깨는 날, 그리고 데이터가 없는 날" },
      { id: "objectors", title: "5. 반대하는 사람에게는 이유가 있었다" },
      { id: "eighty-percent", title: "6. 80% 완료가 가리키는 것" },
      { id: "read-logs", title: "7. 평가 지표는 대화를 읽는 데서 나왔다" },
      { id: "production", title: "8. 시연에 없던 것이 운영에 있었다: 9초와 챗봇의 약속" },
      { id: "product-loop", title: "9. 우회가 제품이 되는 길과 사라지는 길" },
      { id: "bad-ends", title: "10. 끝이 좋지 않았던 프로젝트들" },
      { id: "exit", title: "11. 나갈 때 무엇이 따라 나오는가" },
      { id: "week", title: "12. 한 주는 이렇게 생겼다" },
      { id: "patterns", title: "13. 반복해서 나온 해결과 엇갈린 판단" },
      { id: "sources-check", title: "14. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "15. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/forward-deployed-field-cases"),
  },
  {
    slug: "lora-variants-and-settings",
    title: "LoRA 변형 고르기: 배율, 크기와 방향, 초기화",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 랭크를 8에서 64로 올렸더니 오히려 굼떠졌다면" },
      { id: "scale", title: "2. 배율을 어디에 맞추나: 알파÷랭크와 알파÷√랭크" },
      { id: "lrplus", title: "3. B만 더 빨리 키우자는 LoRA+" },
      { id: "direction", title: "4. 크기와 방향을 따로 배운다: DoRA" },
      { id: "init", title: "5. 시작점을 옮긴다: PiSSA와 초기화 변형" },
      { id: "choose", title: "6. 어느 것부터 만질까" },
      { id: "sources", title: "7. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "8. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/lora-variants-and-settings"),
  },
];

// ── E. 도메인 특화 임베딩 ──
export const embeddingArticles: Article[] = [
  {
    slug: "contrastive-learning",
    title: "Contrastive Learning 기초: Pair Contract와 Projection",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "상품 이미지 세 관계" },
      { id: "pair-contract", title: "Pair 근거와 transformation 반례" },
      { id: "projection", title: "Encoder h와 projection z" },
      { id: "release", title: "관계 형식에 맞는 다음 objective" },
      { id: "return-map", title: "부모 지도에 반환" },
    ],
    component: () => import("@/pages/articles/ai/contrastive-learning"),
  },
  {
    slug: "simclr-infonce",
    title: "SimCLR · NT-Xent: Augmentation Pair에서 In-batch 분류까지",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "원본 3개에서 view 6개" },
      { id: "batch", title: "양방향 anchor와 self mask" },
      { id: "objective", title: "NT-Xent 수치 계산" },
      { id: "temperature", title: "Temperature와 hidden positive" },
      { id: "return-map", title: "부모 지도에 반환" },
    ],
    component: () => import("@/pages/articles/ai/simclr-infonce"),
  },
  {
    slug: "triplet-metric-learning",
    title: "Triplet Metric Learning: 상대 거리와 Mining",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "Anchor에서 두 거리 비교" },
      { id: "geometry", title: "Cosine과 squared distance" },
      { id: "margin", title: "Margin 위반량" },
      { id: "mining", title: "Negative mining funnel" },
      { id: "return-map", title: "부모 지도에 반환" },
    ],
    component: () => import("@/pages/articles/ai/triplet-metric-learning"),
  },
  {
    slug: "supervised-contrastive-learning",
    title: "Supervised Contrastive Learning: Label을 Multi-positive로",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "원본 3개에서 view 6개" },
      { id: "positive-set", title: "Self mask와 P(A₁)" },
      { id: "objective", title: "Positive별 loss 평균" },
      { id: "log-placement", title: "Log 밖과 안" },
      { id: "boundaries", title: "Two-view·label 경계" },
      { id: "return-map", title: "부모 지도에 반환" },
    ],
    component: () =>
      import("@/pages/articles/ai/supervised-contrastive-learning"),
  },
  {
    slug: "contrastive-evaluation",
    title: "대조 학습 평가: 숨은 정답 감사에서 출시 판단까지",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "출시 근거의 전체 흐름" },
      { id: "baseline", title: "상태 소유권과 기준선" },
      { id: "pair-audit", title: "구간별 pair 감사" },
      { id: "downstream", title: "동일 조건 paired 비교" },
      { id: "failure-recovery", title: "평가 실패와 복구" },
      { id: "decision", title: "출시 판단" },
      { id: "return-map", title: "부모 지도에 반환" },
    ],
    component: () => import("@/pages/articles/ai/contrastive-evaluation"),
  },
  {
    slug: "domain-finetuning",
    title: "도메인 적응 지도: 무엇을 어디에서 바꿀까",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "한 요청의 회복 경로" },
      { id: "diagnose", title: "네 상태 위치" },
      { id: "state-boundary", title: "학습 목표와 update 범위" },
      { id: "candidates", title: "후보 생성과 탈락" },
      { id: "failure", title: "근거 없음 상태" },
      { id: "branches", title: "세부 학습 경로" },
      { id: "evidence", title: "근거 범위" },
      { id: "return-map", title: "부모 지도에 반환" },
      { id: "review", title: "확인 질문" },
    ],
    component: () => import("@/pages/articles/ai/domain-finetuning"),
  },
  {
    slug: "continued-pretraining",
    title: "Continued Pretraining: 전문 문서에서 checkpoint까지",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "전체 학습 흐름" },
      { id: "corpus-mixture", title: "Corpus와 token mixture" },
      { id: "comparable-perplexity", title: "Perplexity 비교" },
      { id: "forgetting-release", title: "Checkpoint 선택" },
      { id: "return-map", title: "부모 지도에 반환" },
      { id: "review", title: "확인 질문" },
    ],
    component: () => import("@/pages/articles/ai/continued-pretraining"),
  },
  {
    slug: "domain-task-finetuning",
    title: "Task Fine-tuning: 예시에서 검증된 행동까지",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "전체 행동 학습 흐름" },
      { id: "demonstration", title: "Demonstration 계약" },
      { id: "response-loss", title: "Response-only loss" },
      { id: "update-scope", title: "Parameter 범위" },
      { id: "behavior-release", title: "행동 출시 판정" },
      { id: "return-map", title: "부모 지도에 반환" },
      { id: "self-check", title: "확인 질문" },
    ],
    component: () => import("@/pages/articles/ai/domain-task-finetuning"),
  },
  {
    slug: "domain-data-governance",
    title: "도메인 데이터 경계: 행에서 검증 가능한 주장까지",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "전체 근거 경로" },
      { id: "group-time-split", title: "Group·time split" },
      { id: "rights-lineage", title: "권리·삭제 lineage" },
      { id: "coverage-release", title: "검증 가능한 주장 범위" },
      { id: "return-map", title: "부모 지도에 반환" },
      { id: "self-check", title: "확인 질문" },
    ],
    component: () => import("@/pages/articles/ai/domain-data-governance"),
  },
  {
    slug: "training-data-quality-gates",
    title: "학습 자료 모으기 ③: 라벨, 중복, 누출, 개인정보, 분포",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "1. 평가 94점, 운영 71점은 어디서 갈렸을까" },
      { id: "labels", title: "2. 두 사람이 같은 100건에 따로 라벨을 붙여 본다" },
      { id: "split", title: "3. 나누는 단위는 쌍이 아니라 출처다" },
      { id: "dedup", title: "4. 같은 글을 글자, 조각, 뜻의 세 겹으로 찾는다" },
      { id: "pii", title: "5. 개인정보: 찾고, 표지로 바꾸고, 남은 걸 읽어서 센다" },
      { id: "distribution", title: "6. 학습 파일과 운영 질문을 한 표에 나란히" },
      { id: "funnel", title: "7. 점검은 어떤 차례로 지날까" },
      { id: "data-card", title: "8. 판 번호와 설명 카드" },
      { id: "sources", title: "9. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/training-data-quality-gates"),
  },
  {
    slug: "korean-text-preprocessing",
    title: "한국어 글을 학습 자료로 다듬기",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "1. 눈으로 같은 파일 이름이 같지 않다고 나온다" },
      { id: "nfc", title: "2. 조합형과 완성형: 토큰이 세 배가 될 수 있다" },
      { id: "compat", title: "3. 호환 문자 접기(NFKC)는 편하지만 ㅋㅋㅋ를 바꿔 놓는다" },
      { id: "clean", title: "4. 통일할 것과 남길 것을 한 함수에 적는다" },
      { id: "serving", title: "5. 학습에 건 처리는 서빙에도 똑같이" },
      { id: "lang", title: "6. 언어는 문서가 아니라 문단 단위로 가른다" },
      { id: "table", title: "7. 한국어에서 따로 챙길 여섯 가지" },
      { id: "morph", title: "8. 형태소 분석이 필요한 때와 필요 없는 때" },
      { id: "parsing", title: "9. 문서에서 뽑은 글을 학습 자료로 쓸 때" },
      { id: "sources", title: "10. 직접 돌린 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "11. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/korean-text-preprocessing"),
  },
  {
    slug: "chat-format-and-loss-masking",
    title: "학습 자료 모으기 ④: 파일 한 줄, 채팅 템플릿, 손실이 걸리는 자리",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "1. 학습이 끝났는데 답이 멈추지 않는다" },
      { id: "file-line", title: "2. 파일 한 줄은 이렇게 생겼다" },
      { id: "template", title: "3. 같은 대화가 모델마다 다른 문자열이 된다" },
      { id: "read-back", title: "4. 문자열을 토큰으로, 토큰을 라벨로 풀어 읽는다" },
      { id: "mistakes", title: "5. 실수 여섯 가지: 증상에서 원인으로" },
      { id: "loss", title: "6. 손실은 어느 자리에 걸어야 할까" },
      { id: "multi-turn", title: "7. 여러 차례 대화와 시스템 프롬프트" },
      { id: "checklist", title: "8. 학습을 시작하기 전에 해 볼 점검 다섯" },
      { id: "sources", title: "9. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/chat-format-and-loss-masking"),
  },
  {
    slug: "finetuning-data-sourcing",
    title: "학습 자료 모으기 ①: 어디서 구하고 몇 건이면 되나",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "1. 기록 12만 건, 그중 학습에 쓸 수 있는 건 몇 건일까" },
      { id: "shapes", title: "2. 모으기 전에 파일 한 줄의 모양부터" },
      { id: "funnel", title: "3. 12만 건이 2,200건이 되기까지" },
      { id: "sources", title: "4. 자료는 어디서 오나: 다섯 갈래와 갈래마다 볼 것" },
      { id: "seed", title: "5. 직접 쓰기: 유형 목록 먼저, 시드는 60건" },
      { id: "ledger", title: "6. 어디서 왔는지 적어 두는 장부" },
      { id: "counts", title: "7. 몇 건이면 되나: 보고된 값과 그 조건" },
      { id: "curve", title: "8. 내 과제의 학습 곡선을 직접 그리기" },
      { id: "sources-check", title: "9. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/finetuning-data-sourcing"),
  },
  {
    slug: "synthetic-training-data-recipes",
    title: "학습 자료 모으기 ②: 큰 모델로 만들고 거르는 법",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "1. 질문을 5,000개 만들었는데 400가지뿐이었다" },
      { id: "routes", title: "2. 합성에는 세 갈래가 있고 거르는 법이 갈래마다 다르다" },
      { id: "doc-to-qa", title: "3. 문서 조각에서 문답을 만드는 한 바퀴" },
      { id: "seed-expand", title: "4. 직접 쓴 시드 60건을 늘리는 법" },
      { id: "machine-filter", title: "5. 기계로 먼저 거르면 5,400개가 2,268개로 줄어든다" },
      { id: "sample-review", title: "6. 사람은 전부가 아니라 150건을 읽고 합격률을 잰다" },
      { id: "stack", title: "7. 합성은 실제 자료를 대신하지 않고 위에 쌓는다" },
      { id: "terms", title: "8. 큰 모델의 출력으로 학습해도 되나: 약관을 읽는 법" },
      { id: "record", title: "9. 합성 문답 한 줄마다 남길 것" },
      { id: "sources-check", title: "10. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "11. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/synthetic-training-data-recipes"),
  },
  {
    slug: "response-distillation-practice",
    title: "큰 모델의 답으로 작은 모델 가르치기",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 학생이 교사의 오답까지 따라 해서 정답으로 채점됐다" },
      { id: "kinds", title: "2. 증류에는 갈래가 셋이고, 교사가 API뿐이면 응답 증류가 남는다" },
      { id: "steps", title: "3. 다섯 걸음과 걸음마다 남는 파일" },
      { id: "disagree", title: "4. 교사에게 두 번 묻고, 답이 갈린 입력을 어려운 예로 읽는다" },
      { id: "rationale", title: "5. 정답만이 아니라 근거도 같이 쓰게 하면" },
      { id: "human-eval", title: "6. 채점은 사람이 단 정답으로: 교사 답으로 채점하면 생기는 착시" },
      { id: "terms", title: "7. 교사 답으로 학습해도 되나: 읽을 곳과 남길 기록" },
      { id: "wins", title: "8. 작은 모델이 이기는 조건: 품질보다 호출량과 제약이 정한다" },
      { id: "sources-check", title: "9. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/response-distillation-practice"),
  },
  {
    slug: "sentence-embeddings",
    title: "문장 임베딩: Token State에서 Relation Vector까지",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "문장에서 vector로" },
      { id: "pooling", title: "Mask pooling의 형태" },
      { id: "relation", title: "가까움의 의미를 학습" },
      { id: "similarity", title: "Cosine score의 경계" },
    ],
    component: () => import("@/pages/articles/ai/sentence-embeddings"),
  },
  {
    slug: "bi-encoder-retrieval",
    title: "Bi-encoder Retrieval: 사전 계산에서 Reranking까지",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "두 검색 구조" },
      { id: "offline-index", title: "문서 vector 사전 계산" },
      { id: "candidate", title: "Candidate set의 상한" },
      { id: "reranking", title: "Recall 뒤의 reranking" },
    ],
    component: () => import("@/pages/articles/ai/bi-encoder-retrieval"),
  },
  {
    slug: "embedding-serving-contract",
    title: "Embedding Serving Contract: 입력에서 Index Generation까지",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "Checkpoint보다 큰 artifact" },
      { id: "serialization", title: "Query·passage 직렬화" },
      { id: "truncation", title: "Content token 보존" },
      { id: "index-artifact", title: "Index generation receipt" },
      { id: "qdrant-search-quality", title: "Qdrant 검색 품질 확인" },
      { id: "search-latency", title: "요청 대기와 처리 시간" },
      { id: "index-rollout", title: "색인 교체와 복구" },
    ],
    component: () => import("@/pages/articles/ai/embedding-serving-contract"),
  },
  {
    slug: "image-embedding-pipeline",
    title: "이미지 임베딩은 전처리와 풀링에서 대부분 갈립니다",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "사진 한 장이 벡터가 되기까지 결정이 세 번 있습니다" },
      {
        id: "preprocessing",
        title: "전처리는 정보를 버리는 단계입니다",
        subsections: [{ id: "resize-crop", title: "같은 설정이라도 순서가 다르면 결과가 다릅니다" }],
      },
      {
        id: "pooling",
        title: "출력은 벡터 하나가 아니라 패치 수만큼 나옵니다",
        subsections: [{ id: "dense-vs-global", title: "부분을 찾으려면 벡터를 하나로 줄이면 안 됩니다" }],
      },
      { id: "similarity", title: "거리에는 의미가 아닌 것도 섞여 들어옵니다" },
      { id: "pipeline-contract", title: "네 가지를 묶어야 색인을 다시 만들 시점이 정해집니다" },
      { id: "evaluation", title: "시각적으로 비슷한 것이 정답은 아닙니다" },
    ],
    component: () => import("@/pages/articles/ai/image-embedding-pipeline"),
  },
  {
    slug: "image-text-contrastive-pretraining",
    title: "이미지와 문장을 같은 공간에 맞추는 두 가지 손실",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "캡션을 정답 대신 씁니다" },
      {
        id: "softmax-loss",
        title: "배치 안에서 자기 짝을 골라내게 만듭니다",
        subsections: [{ id: "temperature-scale", title: "온도를 학습시키는 이유" }],
      },
      {
        id: "sigmoid-loss",
        title: "정규화를 없애면 쌍마다 독립이 됩니다",
        subsections: [{ id: "logit-bias", title: "음성 쌍이 N−1배 많다는 사실을 편향이 흡수합니다" }],
      },
      { id: "batch-and-negatives", title: "배치 크기가 곧 음성 쌍의 개수입니다" },
      { id: "zero-shot", title: "범주 이름을 문장으로 바꾸면 분류기가 됩니다" },
      {
        id: "boundary",
        title: "두 손실은 우열이 아니라 다른 제약을 풉니다",
        subsections: [{ id: "paper-clip", title: "원 논문 두 편이 각각 보인 것" }],
      },
    ],
    component: () => import("@/pages/articles/ai/image-text-contrastive-pretraining"),
  },
  {
    slug: "embedding-evaluation",
    title: "Embedding Evaluation: 정답 집합에서 품질–비용 Frontier까지",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "무엇을 정답이라 부를까" },
      { id: "labels", title: "Multi-positive label snapshot" },
      { id: "metrics", title: "Recall과 NDCG" },
      { id: "release", title: "Slice와 품질–비용 gate" },
    ],
    component: () => import("@/pages/articles/ai/embedding-evaluation"),
  },
  {
    slug: "retrieval-embedding-distillation-pipeline",
    title: "견고한 검색 임베딩을 만드는 데이터·증류 파이프라인",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "보편성보다 먼저 정의할 robustness" },
      { id: "data", title: "코퍼스·라벨·누출 경계" },
      { id: "query-generation", title: "쿼리·정답 위치·multi-positive" },
      { id: "hard-negatives", title: "Positive-aware hard negative" },
      { id: "distillation", title: "Scalar teacher score와 KL distillation" },
      { id: "ablation", title: "손실 비교 실험을 읽는 법" },
      { id: "evaluation", title: "전체 점수에서 slice 진단으로" },
    ],
    component: () => import("@/pages/articles/ai/retrieval-embedding-distillation-pipeline"),
  },
];

// ── F. 모델 경량화 ──
export const compressionArticles: Article[] = [
  {
    slug: "quantization",
    title: "양자화 기초: Scale · Code · Rounding · Clipping",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "실수와 유한 codebook" },
      { id: "affine-map", title: "Scale·zero-point로 code 만들기" },
      { id: "error-shape", title: "Rounding과 clipping 오차" },
      { id: "format-boundary", title: "Affine INT와 FP8의 경계" },
    ],
    component: () => import("@/pages/articles/ai/quantization"),
  },
  {
    slug: "ptq-calibration",
    title: "PTQ Calibration: Scale Granularity · Coverage · Artifact",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "학습 없이 변환하는 PTQ" },
      { id: "quantization-axes", title: "PTQ·QAT, weight·activation의 축" },
      { id: "scale-granularity", title: "Scale 공유 범위와 metadata" },
      { id: "dynamic-static-outliers", title: "Dynamic·static과 outlier handling" },
      { id: "coverage", title: "Layer·traffic slice 포화" },
      { id: "release", title: "Scale 선택과 artifact release" },
    ],
    component: () => import("@/pages/articles/ai/ptq-calibration"),
  },
  {
    slug: "quantization-formats-and-granularity",
    title: "양자화 숫자 형식과 granularity: 비트 폭과 스케일 단위",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "형식 축과 granularity 축" },
      { id: "integer-formats", title: "INT8·INT4 code 개수" },
      { id: "floating-point-formats", title: "FP8·FP4·NVFP4" },
      { id: "extreme-low-bit", title: "Binary·ternary weight" },
      { id: "zero-point-symmetry", title: "Zero-point와 symmetric·asymmetric" },
      { id: "granularity", title: "Per-tensor부터 block까지" },
    ],
    component: () => import("@/pages/articles/ai/quantization-formats-and-granularity"),
  },
  {
    slug: "block-scaled-fp4-formats",
    title: "값 하나에 4비트: 배율을 나눠 쓰는 부동소수 형식",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "1. 27B 모델이 메모리 24GB에 들어가려면" },
      { id: "why-scale", title: "2. 값은 여덟 개뿐인데 왜 정수가 아니라 부동소수일까" },
      { id: "hand-quantize", title: "3. 네 값 블록을 두 방식의 배율로 양자화해 보기" },
      { id: "bits", title: "4. 값당 4.25비트와 4.5비트, 27B 모델의 바이트" },
      { id: "names", title: "5. 이름 붙이기: 블록, 배율, 표준 형식과 제조사 형식" },
      { id: "block-size", title: "6. 왜 블록을 절반으로 줄이고 배율을 부동소수로 바꿨나" },
      { id: "kv", title: "7. 가중치만이 아니라 KV까지: 칸당 576바이트가 352바이트로" },
      { id: "practice", title: "8. 배포 관행이 바뀌었다: 만든 쪽이 4비트로 학습한다" },
      { id: "hardware", title: "9. 하드웨어와 엔진이 받쳐 줘야 합니다" },
      { id: "limits", title: "10. 어디서 깨지나: 작은 모델, 어려운 과제, 그 아래의 비트" },
      { id: "sources", title: "11. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "12. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/block-scaled-fp4-formats"),
  },
  {
    slug: "sub-4bit-quantization",
    title: "4비트 아래: 2비트·삼진 가중치와 품질 절벽",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "1. 8GB 카드에 270억 개를 넣으려면" },
      { id: "bytes", title: "2. 비트 수별 바이트: 배율이 얹히면 2비트는 2.125비트" },
      { id: "grid", title: "3. 같은 행을 2비트와 삼진 격자에 옮기면" },
      { id: "cliff", title: "4. 3비트와 2비트 사이의 절벽" },
      { id: "native", title: "5. 처음부터 삼진으로 배운 모델" },
      { id: "hardware", title: "6. 바이트가 줄어도 빨라지려면" },
      { id: "small-models", title: "7. 작은 모델은 4비트에서도 이미 잃는다" },
      { id: "limits", title: "8. 어디서 깨지고 어디까지 믿을 수 있나" },
      { id: "sources", title: "9. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/sub-4bit-quantization"),
  },
  {
    slug: "quantization-aware-training",
    title: "Quantization-Aware Training: Fake Quant · STE · Export",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "배포 오차에 적응하는 재학습" },
      { id: "fake-quant", title: "계단형 forward" },
      { id: "ste", title: "Surrogate backward" },
      { id: "release", title: "Converted artifact 검증" },
    ],
    component: () => import("@/pages/articles/ai/quantization-aware-training"),
  },
  {
    slug: "weight-only-quantization",
    title: "Weight-Only Quantization: GPTQ · AWQ · Artifact Boundary",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "Weight-only execution profile" },
      { id: "output-reconstruction", title: "Layer output reconstruction" },
      { id: "gptq-awq", title: "GPTQ와 AWQ의 다른 보정" },
      { id: "artifact-boundary", title: "Method·format·container" },
    ],
    component: () => import("@/pages/articles/ai/weight-only-quantization"),
  },
  {
    slug: "smoothquant-activation-smoothing",
    title: "SmoothQuant: activation 이상치를 weight로 옮겨 W8A8을 만든다",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "1. weight만 8비트로 줄이면 곱셈은 여전히 16비트로 합니다" },
      { id: "black-box", title: "2. 입력과 weight를 8비트로 바꿔도 출력은 같아야 합니다" },
      { id: "small-case", title: "3. 한 채널의 64가 나머지 채널의 눈금을 가져갑니다" },
      { id: "picture", title: "4. 채널을 나눈 만큼 weight 행에 곱하면 결과는 그대로입니다" },
      { id: "why-outer-axis", title: "5. 정수 행렬곱은 합 밖의 두 축에만 간격을 되돌릴 수 있습니다" },
      { id: "names", title: "6. 옮기는 정도를 migration strength α로 정합니다" },
      { id: "trace", title: "7. 입력 채널 3 하나를 보정부터 실행까지 따라갑니다" },
      { id: "source-smooth", title: "8. 실제 코드는 LayerNorm을 나누고 Linear를 곱합니다" },
      { id: "source-calibration", title: "9. 보정 표본 512개로 채널별 최댓값을 모읍니다" },
      { id: "engines", title: "10. 지금의 서빙 엔진은 변환 도구 단계에서 SmoothQuant를 씁니다" },
      { id: "paper-smoothquant", title: "11. 논문의 결과는 OPT·BLOOM·GLM 조건에서 읽습니다" },
      { id: "boundary", title: "12. norm 뒤가 아닌 입력과 분포가 바뀐 입력은 따로 봅니다" },
      { id: "review", title: "13. 같은 작은 행렬로 다음 경계를 예상해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/smoothquant-activation-smoothing"),
  },
  {
    slug: "quantized-model-deployment",
    title: "Quantized Model Deployment: Weight Bytes · VRAM · Kernel",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "Parameter 수에서 GPU admission까지" },
      { id: "weight-budget", title: "Dtype별 weight payload" },
      { id: "resident-ledger", title: "KV·activation·workspace" },
      { id: "runtime-release", title: "Kernel과 end-to-end speedup" },
    ],
    component: () => import("@/pages/articles/ai/quantized-model-deployment"),
  },
  {
    slug: "pruning",
    title: "Pruning Foundations: Mask · Density · Removal Unit",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "Weight와 binary mask" },
      { id: "mask-shape", title: "Density와 sparsity" },
      { id: "removal-unit", title: "Weight · N:M · channel" },
      { id: "handoff", title: "Runtime consumer handoff" },
    ],
    component: () => import("@/pages/articles/ai/pruning"),
  },
  {
    slug: "unstructured-pruning",
    title: "Unstructured Pruning: Importance · Index · Break-even",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "개별 weight 제거" },
      { id: "storage-break-even", title: "Value·index 손익분기" },
      { id: "movement-score", title: "Magnitude와 movement" },
      { id: "paper-movement-pruning", title: "논문 경계" },
    ],
    component: () => import("@/pages/articles/ai/unstructured-pruning"),
  },
  {
    slug: "structured-pruning",
    title: "Structured Pruning: Shape Propagation · N:M",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "Channel·head와 N:M" },
      { id: "shape-propagation", title: "Graph dimension 축소" },
      { id: "nm-pattern", title: "Local pattern 적격성" },
      { id: "paper-structured-sparsity", title: "Runtime 문서 경계" },
    ],
    component: () => import("@/pages/articles/ai/structured-pruning"),
  },
  {
    slug: "one-shot-llm-pruning",
    title: "One-Shot LLM Pruning: Calibration · SparseGPT · Wanda",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "Calibration prompt와 layer input" },
      { id: "calibration", title: "Wanda activation score" },
      { id: "reconstruction", title: "SparseGPT reconstruction" },
      { id: "papers", title: "두 method의 근거 경계" },
    ],
    component: () => import("@/pages/articles/ai/one-shot-llm-pruning"),
  },
  {
    slug: "pruning-recovery-deployment",
    title: "Pruning Recovery & Deployment: Mask · Kernel · Release",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "Fixed-mask recovery" },
      { id: "mask-invariant", title: "Parameter·state invariant" },
      { id: "runtime-receipt", title: "Sparse tactic와 Amdahl" },
      { id: "release", title: "Quality·memory·latency frontier" },
    ],
    component: () => import("@/pages/articles/ai/pruning-recovery-deployment"),
  },
  {
    slug: "knowledge-distillation",
    title: "지식 증류 기초: Soft Target · Feature Alignment",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "Teacher signal interface" },
      { id: "soft-target", title: "Temperature와 class odds" },
      { id: "hard-soft-loss", title: "Hard·soft target 결합" },
      { id: "feature-alignment", title: "Hidden feature bridge" },
      { id: "release-gate", title: "Student-only 검증" },
    ],
    component: () => import("@/pages/articles/ai/knowledge-distillation"),
  },
  {
    slug: "sequence-distillation",
    title: "Sequence Distillation: Teacher Text에서 Student Dataset까지",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "Vocabulary 불일치" },
      { id: "sequence-loss", title: "Retokenize와 loss mask" },
      { id: "provenance", title: "Generation provenance" },
      { id: "coverage-release", title: "Coverage·contamination gate" },
    ],
    component: () => import("@/pages/articles/ai/sequence-distillation"),
  },
  {
    slug: "on-policy-distillation",
    title: "On-Policy Distillation: Student Prefix에서 Teacher Feedback까지",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "Student-visited state" },
      { id: "state-mismatch", title: "Fixed·on-policy mixture" },
      { id: "teacher-feedback", title: "Token-level teacher feedback" },
      { id: "multi-teacher", title: "Specialist policy 통합" },
      { id: "motif-mopd-case", title: "Motif 3 chosen-token MOPD" },
      { id: "release-gate", title: "Rollout·cost·regression gate" },
    ],
    component: () => import("@/pages/articles/ai/on-policy-distillation"),
  },
  {
    slug: "self-distillation",
    title: "Self-Distillation: 세대 계약과 Bias Inheritance",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "Frozen generation boundary" },
      { id: "generation-contract", title: "Teacher·student 세대 계약" },
      { id: "inheritance-audit", title: "Agreement·quality gap" },
      { id: "stop-gate", title: "반복 중단 gate" },
    ],
    component: () => import("@/pages/articles/ai/self-distillation"),
  },
  {
    slug: "compression-pipeline",
    title: "모델 경량화 파이프라인",
    subcategory: "ai-practical-compression",
    sections: [
      { id: "overview", title: "배포 기준과 후보" },
      { id: "budget", title: "메모리 예산" },
      { id: "order", title: "단계 순서" },
      { id: "benchmark", title: "동일 조건 비교" },
    ],
    component: () => import("@/pages/articles/ai/compression-pipeline"),
  },
];

// ── G. LLM 응용 ──
const llmAppArticles: Article[] = [
  {
    slug: "rag-pipeline",
    title: "RAG 파이프라인",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "전체 경로" },
      { id: "chunking", title: "검색 단위" },
      { id: "embedding", title: "검색 공간" },
      { id: "retrieval", title: "후보 선택" },
      { id: "generation", title: "문맥 구성" },
      { id: "evaluation", title: "단계별 평가" },
    ],
    component: () => import("@/pages/articles/ai/rag-pipeline"),
  },
  {
    slug: "rag-ingestion-and-chunking",
    title: "RAG 문서 수집과 청킹",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "problem", title: "원문에서 검색 단위까지" },
      { id: "parsing", title: "구조 보존" },
      { id: "chunking", title: "고정 경계" },
      { id: "semantic-chunking", title: "의미 경계" },
      { id: "contextual-retrieval", title: "문맥 보충" },
      { id: "pipeline", title: "증분 반영" },
      {
        id: "sources",
        title: "근거",
        subsections: [
          { id: "paper-anthropic", title: "Anthropic Contextual Retrieval" },
          { id: "paper-langchain", title: "LangChain Text Splitters" },
          { id: "paper-llamaindex", title: "LlamaIndex Node Parser Modules" },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/rag-ingestion-and-chunking"),
  },
  {
    slug: "retrieval-ranking-funnel",
    title: "검색과 재정렬: 후보를 넓게 찾고 근거를 좁히는 과정",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "허용된 검색 범위에서 시작하기" },
      { id: "retrieval", title: "후보 검색·융합·재정렬" },
      { id: "hybrid-depth", title: "후보 깊이와 재정렬 범위" },
      { id: "late-interaction", title: "Token 단위 정교화" },
      { id: "ranking-evaluation", title: "상위 결과 평가" },
      { id: "retrieval-ranking-return", title: "전체 지도에 되돌려 놓기" },
    ],
    component: () => import("@/pages/articles/ai/retrieval-ranking-funnel"),
  },
  {
    slug: "lora-finetuning",
    title: "LoRA·QLoRA: 작은 변화량만 학습하는 원리",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "Frozen base와 trainable adapter" },
      { id: "lora", title: "Rank · target module · update capacity" },
      { id: "qlora", title: "Quantized storage와 compute precision" },
      { id: "return-map", title: "도메인 적응 지도에 되돌려 놓기" },
    ],
    component: () => import("@/pages/articles/ai/lora-finetuning"),
  },
  {
    slug: "lora-training-and-release",
    title: "LoRA 학습·배포: 데이터에서 artifact 승인까지",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "학습과 배포의 상태 경계" },
      { id: "data", title: "Chat template · loss mask · provenance" },
      { id: "practice", title: "Adapter lineage · merge · 재양자화" },
      { id: "checkpoint-resume", title: "중단 뒤 같은 학습 재개" },
      { id: "return-map", title: "도메인 적응 지도에 되돌려 놓기" },
    ],
    component: () => import("@/pages/articles/ai/lora-training-and-release"),
  },
  {
    slug: "multi-agent-implementation",
    title: "멀티에이전트 구현: State · Worker · Join Contract",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "작업 계약과 합류 지점" },
      { id: "architecture", title: "분해 패턴과 join contract" },
      { id: "langgraph", title: "LangGraph 공유 state와 병렬 branch" },
      { id: "crewai", title: "CrewAI Crews와 Flows" },
      { id: "manufacturing", title: "제조 사례: 판단과 제어 분리", subsections: [
        { id: "film-inspection", title: "편광필름 검사와 작업자 판단 수집" },
      ] },
    ],
    component: () => import("@/pages/articles/ai/multi-agent-implementation"),
  },
];

// ── H. 대회 전략 & 실험 관리 ──
const strategyArticles: Article[] = [
  {
    slug: "competition-workflow",
    title: "평가 계약: 예측 한 행과 점수의 역할 고정하기",
    subcategory: "ai-practical-strategy",
    sections: [
  {
    "id": "overview",
    "title": "1. 무엇을 언제 맞힌다는 것인지 먼저 정합니다"
  },
  {
    "id": "black-box",
    "title": "2. 한 행의 입력과 미래 결과를 연결합니다"
  },
  {
    "id": "small-case",
    "title": "3. 10시에 예측하고 다음 날 10시까지 관찰합니다"
  },
  {
    "id": "inside-contract",
    "title": "4. 방문 식별자와 시간 경계와 결과를 함께 보관합니다"
  },
  {
    "id": "why-complete",
    "title": "5. 아직 사건을 못 봤다는 것과 사건이 없었다는 것은 다릅니다"
  },
  {
    "id": "evaluation-terms",
    "title": "6. 예측 행과 입력 경계와 관찰 길이에 이름을 붙입니다"
  },
  {
    "id": "target",
    "title": "7. 열린 시작점과 닫힌 끝점에 사건을 넣어 봅니다"
  },
  {
    "id": "source-availability",
    "title": "8. 공식 누수 정의를 늦게 도착한 입력에 적용합니다"
  },
  {
    "id": "metric",
    "title": "9. 점수의 평균 단위를 행의 의미와 맞춥니다"
  },
  {
    "id": "roles",
    "title": "10. 점수를 본 뒤 바꿀 수 있는 결정을 미리 나눕니다"
  },
  {
    "id": "boundary",
    "title": "11. 같은 시각의 도착과 지연된 정답까지 규칙에 남깁니다"
  },
  {
    "id": "prediction-questions",
    "title": "12. 같은 시험을 재현할 수 있나요"
  }
],
    component: () => import("@/pages/articles/ai/competition-workflow"),
  },
  {
    slug: "model-selection-bias",
    title: "Model-selection bias: noisy score의 최대값을 고를 때",
    subcategory: "ai-practical-strategy",
    sections: [
  {
    "id": "overview",
    "title": "1. 가장 높은 점수에는 실력과 우연이 함께 들어갑니다"
  },
  {
    "id": "black-box",
    "title": "2. 평가하고 고르고 별도 자료에서 다시 확인합니다"
  },
  {
    "id": "small-case",
    "title": "3. 평균이 0.70인 세 후보가 서로 다른 점수를 받습니다"
  },
  {
    "id": "inside-selection",
    "title": "4. 후보별 평균과 이번의 흔들림을 나눕니다"
  },
  {
    "id": "why-fresh",
    "title": "5. 같은 점수를 다시 읽어도 새 검증이 되지 않습니다"
  },
  {
    "id": "selection-terms",
    "title": "6. 평균과 잡음과 최고값에 이름을 붙입니다"
  },
  {
    "id": "maximum",
    "title": "7. 평균이 0인 흔들림도 최고값을 남기면 달라집니다"
  },
  {
    "id": "paper-model-selection-bias",
    "title": "8. 논문이 지적한 선택 기준의 흔들림을 사례에 적용합니다"
  },
  {
    "id": "boundary",
    "title": "9. 후보 수만으로 편향의 크기를 정할 수 없습니다"
  },
  {
    "id": "prediction-questions",
    "title": "10. 최고값과 평균을 구분할 수 있나요"
  }
],
    component: () => import("@/pages/articles/ai/model-selection-bias"),
  },
  {
    slug: "prediction-time-feature-availability",
    title: "Prediction-time feature: 실제로 도착한 정보만 쓰기",
    subcategory: "ai-practical-strategy",
    sections: [
      { id: "overview", title: "사건 시각과 도착 시각" },
      { id: "lineage", title: "입력에서 원본까지" },
      { id: "fixture", title: "가장 늦은 도착 판정" },
      { id: "boundary", title: "이 판정이 막지 못하는 누수" },
      { id: "feature-availability-return", title: "평가 계약에 되돌려 놓기" },
    ],
    component: () =>
      import("@/pages/articles/ai/prediction-time-feature-availability"),
  },
  {
    slug: "competition-baseline",
    title: "Competition baseline: 첫 end-to-end artifact 만들기",
    subcategory: "ai-practical-strategy",
    sections: [
  {
    "id": "overview",
    "title": "1. 다섯 행의 예측이 빠짐없이 같은 실행에서 나와야 합니다"
  },
  {
    "id": "black-box",
    "title": "2. 입력과 분할과 예측과 제출을 하나로 연결합니다"
  },
  {
    "id": "small-case",
    "title": "3. 예측은 다섯 개지만 3번 행이 빠졌습니다"
  },
  {
    "id": "inside-baseline",
    "title": "4. 행 이름과 학습에 쓴 행을 함께 보관합니다"
  },
  {
    "id": "why-coverage",
    "title": "5. 총개수 검사와 누수 검사는 다른 오류를 찾습니다"
  },
  {
    "id": "baseline-terms",
    "title": "6. 행별 예측과 실행 기록에 이름을 붙입니다"
  },
  {
    "id": "coverage",
    "title": "7. 분할을 고쳐 모든 행의 횟수를 1로 만듭니다"
  },
  {
    "id": "baseline-source",
    "title": "8. 공식 API의 한 번씩 평가하는 조건에 대응합니다"
  },
  {
    "id": "boundary",
    "title": "9. 제출 순서와 환경까지 같은 실행에 연결합니다"
  },
  {
    "id": "prediction-questions",
    "title": "10. 예측 개수와 올바른 평가를 구분할 수 있나요"
  }
],
    component: () => import("@/pages/articles/ai/competition-baseline"),
  },
  {
    slug: "paired-experiment-design",
    title: "Paired experiment: 한 가설을 같은 fold에서 비교하기",
    subcategory: "ai-practical-strategy",
    sections: [
  {
    "id": "overview",
    "title": "1. 변경 하나가 좋아졌는지 같은 조건에서 비교합니다"
  },
  {
    "id": "black-box",
    "title": "2. 오류의 가설을 하나 정하고 짝지어 검사합니다"
  },
  {
    "id": "small-case",
    "title": "3. 다섯 차이의 평균은 0.0034입니다"
  },
  {
    "id": "inside-pair",
    "title": "4. 점수 두 개가 같은 평가 행을 가리켜야 합니다"
  },
  {
    "id": "why-one-change",
    "title": "5. 모델과 표현을 같이 바꾸면 원인을 나누기 어렵습니다"
  },
  {
    "id": "experiment-terms",
    "title": "6. 같은 자료의 차이를 paired difference라고 부릅니다"
  },
  {
    "id": "paired-delta",
    "title": "7. 평균 개선과 느려진 비용을 함께 판정합니다"
  },
  {
    "id": "paired-source",
    "title": "8. 공식 예제의 차이 계산에 같은 다섯 값을 넣습니다"
  },
  {
    "id": "boundary",
    "title": "9. 차이를 짝지어도 교란과 선택 편향이 모두 사라지지는 않습니다"
  },
  {
    "id": "prediction-questions",
    "title": "10. 짝과 평균과 채택을 구분할 수 있나요"
  }
],
    component: () => import("@/pages/articles/ai/paired-experiment-design"),
  },
  {
    slug: "competition-submission-control",
    title: "Submission control: feedback budget과 최종 manifest",
    subcategory: "ai-practical-strategy",
    sections: [
  {
    "id": "overview",
    "title": "1. 파일을 보낸 횟수와 선택에 쓴 피드백을 나눠 기록합니다"
  },
  {
    "id": "black-box",
    "title": "2. 전송과 관측과 후속 선택을 차례로 잇습니다"
  },
  {
    "id": "small-case",
    "title": "3. 네 번 보내고 두 번 선택을 바꿉니다"
  },
  {
    "id": "inside-submission",
    "title": "4. 파일 내용과 외부 결과와 결정 이유를 연결합니다"
  },
  {
    "id": "why-log",
    "title": "5. 형식 수정이라는 이름만으로 무변경이라 세지 않습니다"
  },
  {
    "id": "submission-terms",
    "title": "6. 전송과 관측과 동결에 이름을 붙입니다"
  },
  {
    "id": "feedback",
    "title": "7. 0과 1을 더하되 모든 정보 사용량이라고 해석하지 않습니다"
  },
  {
    "id": "paper-submission-control",
    "title": "8. Ladder는 평가자가 공개하는 숫자를 제한합니다"
  },
  {
    "id": "manifest",
    "title": "9. 최종 B에서 실행과 입력과 파일을 거슬러 갑니다"
  },
  {
    "id": "boundary",
    "title": "10. 동결과 기록은 좋은 일반화를 보장하지 않습니다"
  },
  {
    "id": "prediction-questions",
    "title": "11. 동결한 내용과 실제 파일이 같은가요"
  }
],
    component: () =>
      import("@/pages/articles/ai/competition-submission-control"),
  },
  {
    slug: "cross-validation",
    title: "교차검증: 배포 질문을 먼저 정하는 법",
    subcategory: "ai-practical-strategy",
    sections: [
  {
    "id": "overview",
    "title": "1. 새 대상을 잘 맞히는지부터 물어야 합니다"
  },
  {
    "id": "black-box",
    "title": "2. 사용할 장면을 정하고 작은 예행연습을 만듭니다"
  },
  {
    "id": "small-case",
    "title": "3. 기록 4개와 사람 2명은 다른 평균을 만듭니다"
  },
  {
    "id": "inside-evaluation",
    "title": "4. 학습 대상과 평가 대상과 평균의 단위를 연결합니다"
  },
  {
    "id": "why-unit",
    "title": "5. 좋아 보이는 평균을 나중에 고르면 질문이 바뀝니다"
  },
  {
    "id": "validation-terms",
    "title": "6. 예행연습의 대상과 목표에 이름을 붙입니다"
  },
  {
    "id": "risk",
    "title": "7. C와 D를 평균내는 계산을 학습 절차의 식으로 씁니다"
  },
  {
    "id": "paper-cv-foundation",
    "title": "8. 공식 문서의 보지 못한 그룹 조건을 적용합니다"
  },
  {
    "id": "split-family",
    "title": "9. 다음 달과 새 병원은 다른 예행연습이 필요합니다"
  },
  {
    "id": "boundary",
    "title": "10. 과거에 맞춘 질문도 새 환경에서는 다시 확인합니다"
  },
  {
    "id": "prediction-questions",
    "title": "11. 평균을 바꾸면 어떤 질문이 바뀌나요"
  }
],
    component: () => import("@/pages/articles/ai/cross-validation"),
  },
  {
    slug: "fold-local-validation",
    title: "Fold-local validation: 전처리가 시험을 보지 못하게 하기",
    subcategory: "ai-practical-strategy",
    sections: [
  {
    "id": "overview",
    "title": "1. 평균을 미리 구하는 일도 학습에 포함됩니다"
  },
  {
    "id": "black-box",
    "title": "2. 배울 값과 적용할 값을 먼저 나눕니다"
  },
  {
    "id": "small-case",
    "title": "3. 2와 4에서 배운 평균을 8과 10에 적용합니다"
  },
  {
    "id": "inside-state",
    "title": "4. 행 배정과 저장한 계산 상태를 연결합니다"
  },
  {
    "id": "why-fit",
    "title": "5. 정답 없이도 평가 분포를 미리 읽을 수 있습니다"
  },
  {
    "id": "fold-terms",
    "title": "6. 상태를 배우는 fit과 적용하는 transform을 나눕니다"
  },
  {
    "id": "pipeline",
    "title": "7. 평균 3과 크기 1을 고정한 계산을 추적합니다"
  },
  {
    "id": "paper-fold-local",
    "title": "8. 공식 예제의 학습과 적용 호출을 구분합니다"
  },
  {
    "id": "manifest",
    "title": "9. 예측마다 실제 행 배정과 저장 상태를 연결합니다"
  },
  {
    "id": "boundary",
    "title": "10. 선택 뒤 전체 학습 자료를 다시 쓰는 단계는 구별합니다"
  },
  {
    "id": "prediction-questions",
    "title": "11. 어떤 자료에서 배운 상태인가요"
  }
],
    component: () => import("@/pages/articles/ai/fold-local-validation"),
  },
  {
    slug: "oof-risk-estimation",
    title: "OOF prediction: 교차검증 점수가 뜻하는 것",
    subcategory: "ai-practical-strategy",
    sections: [
  {
    "id": "overview",
    "title": "1. 배우지 않은 행의 답을 모아 평가합니다"
  },
  {
    "id": "black-box",
    "title": "2. 한 묶음을 빼고 예측한 뒤 자리를 바꿉니다"
  },
  {
    "id": "small-case",
    "title": "3. 20행과 80행의 실패를 합칩니다"
  },
  {
    "id": "inside-oof",
    "title": "4. 예측마다 어느 행과 어느 학습 모델인지 남깁니다"
  },
  {
    "id": "why-weight",
    "title": "5. 묶음 평균을 같은 무게로 세면 작은 묶음이 커집니다"
  },
  {
    "id": "oof-terms",
    "title": "6. 자신을 배우지 않은 답에 이름을 붙입니다"
  },
  {
    "id": "pooling",
    "title": "7. 손실 합 4와 32를 원래 분모 100으로 나눕니다"
  },
  {
    "id": "paper-cv-estimand",
    "title": "8. 논문의 행별 평균 식에 같은 손실을 넣습니다"
  },
  {
    "id": "estimand",
    "title": "9. 전체 자료로 다시 배운 모델 하나와는 구별합니다"
  },
  {
    "id": "boundary",
    "title": "10. 순위 지표에는 행 평균식을 그대로 쓰지 않습니다"
  },
  {
    "id": "prediction-questions",
    "title": "11. 어느 평균과 어느 모델의 점수인가요"
  }
],
    component: () => import("@/pages/articles/ai/oof-risk-estimation"),
  },
  {
    slug: "grouped-validation",
    title: "Group split: 같은 원인의 표본을 함께 묶기",
    subcategory: "ai-practical-strategy",
    sections: [
  {
    "id": "overview",
    "title": "1. 한 사람의 기록을 처음 보는 사람처럼 평가하지 않습니다"
  },
  {
    "id": "black-box",
    "title": "2. 같은 대상의 기록을 함께 옮깁니다"
  },
  {
    "id": "small-case",
    "title": "3. C의 세 기록은 모두 평가 쪽에 둡니다"
  },
  {
    "id": "inside-groups",
    "title": "4. 행 번호와 원래 대상의 번호를 별도로 보존합니다"
  },
  {
    "id": "why-groups",
    "title": "5. 비슷한 기록을 기억한 성과가 섞이는 것을 막습니다"
  },
  {
    "id": "group-terms",
    "title": "6. 기록을 묶는 키와 평가 단위에 이름을 붙입니다"
  },
  {
    "id": "disjoint",
    "title": "7. 집합의 교집합으로 C가 섞였는지 확인합니다"
  },
  {
    "id": "evidence",
    "title": "8. 평가 행 4개를 독립된 사람 4명처럼 세지 않습니다"
  },
  {
    "id": "paper-group-split",
    "title": "9. 공식 API는 그룹을 한 번씩 평가에 넣습니다"
  },
  {
    "id": "boundary",
    "title": "10. 같은 병원이라는 더 큰 공유 원인이 남을 수 있습니다"
  },
  {
    "id": "prediction-questions",
    "title": "11. 행 수와 대상 수를 구별할 수 있나요"
  }
],
    component: () => import("@/pages/articles/ai/grouped-validation"),
  },
  {
    slug: "walk-forward-validation",
    title: "Walk-forward validation: 미래 정보를 차단하는 시간 분할",
    subcategory: "ai-practical-strategy",
    sections: [
  {
    "id": "overview",
    "title": "1. 과거에 생긴 사건도 아직 알 수 없을 수 있습니다"
  },
  {
    "id": "black-box",
    "title": "2. 시계를 고정하고 도착한 기록만 학습합니다"
  },
  {
    "id": "small-case",
    "title": "3. 10월 25일 사건의 정답은 12월 1일에 도착합니다"
  },
  {
    "id": "inside-time",
    "title": "4. 사건과 입력과 정답의 시각을 나누어 기록합니다"
  },
  {
    "id": "why-arrival",
    "title": "5. 정답이 일찍 들어오면 미래의 답안을 본 셈입니다"
  },
  {
    "id": "time-terms",
    "title": "6. 발생과 가용성과 예측 시작점에 이름을 붙입니다"
  },
  {
    "id": "labels",
    "title": "7. 30일과 7일을 더하고 엄격한 이전 조건을 적용합니다"
  },
  {
    "id": "paper-walk-forward",
    "title": "8. 공식 gap 인자는 달력의 날짜를 세지 않습니다"
  },
  {
    "id": "gap-purge",
    "title": "9. 거리와 정보 구간의 겹침은 다른 검사입니다"
  },
  {
    "id": "boundary",
    "title": "10. 실제 재학습 범위와 정답 확정 정책을 재현합니다"
  },
  {
    "id": "prediction-questions",
    "title": "11. 그 시점에 정말 알 수 있었나요"
  }
],
    component: () => import("@/pages/articles/ai/walk-forward-validation"),
  },
  {
    slug: "validation-feedback-audit",
    title: "검증 피드백 감사: CV와 leaderboard가 어긋날 때",
    subcategory: "ai-practical-strategy",
    sections: [
  {
    "id": "overview",
    "title": "1. 점수가 낮아진 것과 후보 순서가 바뀐 것은 다릅니다"
  },
  {
    "id": "black-box",
    "title": "2. 같은 후보를 맞추고 차이의 원인을 검사합니다"
  },
  {
    "id": "small-case",
    "title": "3. 다섯 후보 중 두 쌍의 순서만 바뀝니다"
  },
  {
    "id": "inside-comparison",
    "title": "4. 값의 비교와 방향의 비교를 따로 보관합니다"
  },
  {
    "id": "why-parity",
    "title": "5. 행이 어긋난 점수를 분포 변화로 설명하지 않습니다"
  },
  {
    "id": "feedback-terms",
    "title": "6. 점수 차이와 순위 일치와 적응을 나눕니다"
  },
  {
    "id": "agreement",
    "title": "7. 10쌍에서 동점을 제외하고 8개의 방향 일치를 셉니다"
  },
  {
    "id": "paper-validation-feedback",
    "title": "8. 원문의 점수 공개 규칙에 같은 후보를 넣습니다"
  },
  {
    "id": "adaptation",
    "title": "9. 오류 수정도 어떤 피드백 뒤에 했는지 남깁니다"
  },
  {
    "id": "boundary",
    "title": "10. 좋은 일치율도 마지막 순서를 보장하지 않습니다"
  },
  {
    "id": "prediction-questions",
    "title": "11. 동점과 적응을 숨기지 않았나요"
  }
],
    component: () => import("@/pages/articles/ai/validation-feedback-audit"),
  },
  {
    slug: "hyperparameter-tuning",
    title: "하이퍼파라미터 튜닝: Trial에서 Outer Evaluation까지",
    subcategory: "ai-practical-strategy",
    sections: [
  {
    "id": "overview",
    "title": "1. 같은 시험을 거친 설정을 고르고 새 시험으로 확인합니다"
  },
  {
    "id": "black-box",
    "title": "2. 조건을 정하고 시험하고 고른 뒤 별도로 평가합니다"
  },
  {
    "id": "small-case",
    "title": "3. 세 설정 중 B를 고르지만 보고할 숫자는 따로 있습니다"
  },
  {
    "id": "inside-study",
    "title": "4. 설정과 실행과 선택 결과를 다른 기록으로 남깁니다"
  },
  {
    "id": "why-contract",
    "title": "5. 더 오래 학습한 효과가 설정의 효과와 섞이지 않게 합니다"
  },
  {
    "id": "tuning-terms",
    "title": "6. 설정 묶음과 실행과 선택용 평가에 이름을 붙입니다"
  },
  {
    "id": "selection-contract",
    "title": "7. 후보별 10을 누적해 30을 확인한 뒤 B를 고릅니다"
  },
  {
    "id": "trial-budget",
    "title": "8. 좋은 영역을 놓칠 확률에서 탐색 횟수를 계산합니다"
  },
  {
    "id": "paper-random-search",
    "title": "9. 논문이 고르는 것도 실제로 시험한 후보 중 하나입니다"
  },
  {
    "id": "outer-evaluation",
    "title": "10. 마지막 평가를 본 뒤 바꾸면 새 선택 과정이 됩니다"
  },
  {
    "id": "boundary",
    "title": "11. 비교 계약이 맞아도 작은 시험의 불확실성은 남습니다"
  },
  {
    "id": "prediction-questions",
    "title": "12. 선택과 보고와 총비용을 구분할 수 있나요"
  }
],
    component: () => import("@/pages/articles/ai/hyperparameter-tuning"),
  },
  {
    slug: "adaptive-hyperparameter-search",
    title: "적응형 하이퍼파라미터 탐색: History에서 다음 Trial까지",
    subcategory: "ai-practical-strategy",
    sections: [
  {
    "id": "overview",
    "title": "1. 앞서 해 본 결과로 다음 시도를 고릅니다"
  },
  {
    "id": "black-box",
    "title": "2. 이력을 읽고 후보를 골라 실제 결과를 되돌립니다"
  },
  {
    "id": "small-case",
    "title": "3. 손실 네 개를 나눈 뒤 두 후보를 비교합니다"
  },
  {
    "id": "inside-history",
    "title": "4. 설정과 점수와 점수가 생긴 상태를 함께 남깁니다"
  },
  {
    "id": "why-state",
    "title": "5. 실패한 실행에 가짜 나쁜 점수를 붙이지 않습니다"
  },
  {
    "id": "search-terms",
    "title": "6. 관측 이력과 근사 모델과 다음 실행 가치에 이름을 붙입니다"
  },
  {
    "id": "proposal-loop",
    "title": "7. 네 완료 관측을 읽은 시점의 제안을 추적합니다"
  },
  {
    "id": "tpe",
    "title": "8. 좋은 관측에서의 밀도를 나머지 밀도로 나눕니다"
  },
  {
    "id": "paper-tpe",
    "title": "9. 원문의 개선 기대값 식에 비율 6과 2를 넣습니다"
  },
  {
    "id": "paper-optuna",
    "title": "10. 공식 구현의 초기 관측과 제약 처리까지 확인합니다"
  },
  {
    "id": "parallel-boundary",
    "title": "11. 제안의 제약과 실제 실행 가능성을 따로 검사합니다"
  },
  {
    "id": "prediction-questions",
    "title": "12. 제안 값과 실제 성능을 구분할 수 있나요"
  }
],
    component: () =>
      import("@/pages/articles/ai/adaptive-hyperparameter-search"),
  },
  {
    slug: "search-space-design",
    title: "Search Space 설계: Type · Scale · Condition · Constraint",
    subcategory: "ai-practical-strategy",
    sections: [
  {
    "id": "overview",
    "title": "1. 같은 범위에서도 무엇을 자주 뽑을지는 달라집니다"
  },
  {
    "id": "black-box",
    "title": "2. 값의 모양과 뽑는 비중을 정하고 필요한 항목만 붙입니다"
  },
  {
    "id": "small-case",
    "title": "3. 같은 중간 위치가 0.001과 0.050005로 갈립니다"
  },
  {
    "id": "inside-space",
    "title": "4. 한 숫자에도 형태·범위·비중·조건을 붙입니다"
  },
  {
    "id": "why-scale",
    "title": "5. 아무 조합이나 늘리면 같은 예산으로 보는 곳이 바뀝니다"
  },
  {
    "id": "space-terms",
    "title": "6. 값의 형태와 좌표와 존재 조건에 이름을 붙입니다"
  },
  {
    "id": "scale",
    "title": "7. 로그 좌표의 절반을 원래 크기로 돌립니다"
  },
  {
    "id": "conditional-space",
    "title": "8. 활성 분기와 예상 메모리를 모두 통과해야 합니다"
  },
  {
    "id": "paper-optuna-space",
    "title": "9. 공식 예제의 범위와 로그 옵션을 구분해 읽습니다"
  },
  {
    "id": "versioning",
    "title": "10. 실제 코드의 분기는 필요한 항목만 생성합니다"
  },
  {
    "id": "boundary",
    "title": "11. 사전 검사와 실제 실행의 차이도 결과입니다"
  },
  {
    "id": "prediction-questions",
    "title": "12. 좌표와 추첨법과 실행 가능성을 구별했나요"
  }
],
    component: () => import("@/pages/articles/ai/search-space-design"),
  },
  {
    slug: "multi-fidelity-pruning",
    title: "Multi-fidelity Pruning: 후보 수와 자원 깊이 교환",
    subcategory: "ai-practical-strategy",
    sections: [
  {
    "id": "overview",
    "title": "1. 모든 후보를 끝까지 돌리기 전에 일부에 자원을 더 줍니다"
  },
  {
    "id": "black-box",
    "title": "2. 같은 진척에서 비교하고 일부만 더 학습합니다"
  },
  {
    "id": "small-case",
    "title": "3. 아홉 후보를 1·3·9단위에서 비교합니다"
  },
  {
    "id": "inside-rungs",
    "title": "4. 각 관측에 후보와 진척과 상태를 붙입니다"
  },
  {
    "id": "why-coordinate",
    "title": "5. 같은 epoch라는 이름만으로 비교 기준이 같지는 않습니다"
  },
  {
    "id": "pruning-terms",
    "title": "6. 평가 깊이와 비교 지점과 중단 정책에 이름을 붙입니다"
  },
  {
    "id": "successive-halving",
    "title": "7. 후보 수는 3으로 나누고 목표 깊이는 3배 합니다"
  },
  {
    "id": "resource-accounting",
    "title": "8. 누적 목표 9와 새로 쓰는 6을 구분합니다"
  },
  {
    "id": "paper-hyperband",
    "title": "9. 원문의 안쪽 반복에 같은 후보 수와 자원을 넣습니다"
  },
  {
    "id": "false-prune-audit",
    "title": "10. 멈춘 표본 20개 중 4개를 놓쳤다면 분모는 20입니다"
  },
  {
    "id": "boundary",
    "title": "11. 늦게 좋아지는 후보와 재개 상태를 따로 검사합니다"
  },
  {
    "id": "prediction-questions",
    "title": "12. 줄인 후보와 절약한 자원과 놓친 후보를 구별했나요"
  }
],
    component: () => import("@/pages/articles/ai/multi-fidelity-pruning"),
  },
  {
    slug: "multi-objective-hpo",
    title: "Multi-objective HPO: Constraint에서 Pareto 선택까지",
    subcategory: "ai-practical-strategy",
    sections: [
  {
    "id": "overview",
    "title": "1. 정확도와 속도와 메모리 사이에서 선택 이유를 남깁니다"
  },
  {
    "id": "black-box",
    "title": "2. 필수 한도를 검사한 뒤 서로 나은 점이 있는 후보를 남깁니다"
  },
  {
    "id": "small-case",
    "title": "3. 메모리로 D를 빼고 A와 C 사이의 선택을 남깁니다"
  },
  {
    "id": "inside-objectives",
    "title": "4. 목표값과 허용 여부와 선호를 다른 칸에 둡니다"
  },
  {
    "id": "why-separate",
    "title": "5. 0.18과 15와 3을 더하면 단위 선택이 결과를 바꿉니다"
  },
  {
    "id": "pareto-terms",
    "title": "6. 목표와 지배와 남은 경계에 이름을 붙입니다"
  },
  {
    "id": "dominance",
    "title": "7. A와 B의 각 축을 비교해 모두 통과하는지 봅니다"
  },
  {
    "id": "paper-multiobjective-optuna",
    "title": "8. 공식 문서도 모든 축과 적어도 한 축을 함께 검사합니다"
  },
  {
    "id": "uncertainty",
    "title": "9. 반복 10회 중 6회인 관계는 관측 0.6으로 보고합니다"
  },
  {
    "id": "tolerance-boundary",
    "title": "10. 허용폭을 넣은 비교는 순환할 수도 있습니다"
  },
  {
    "id": "selection-receipt",
    "title": "11. 남은 A와 C 중 선택한 이유를 따로 적습니다"
  },
  {
    "id": "prediction-questions",
    "title": "12. 모든 면의 우열과 실제 선택을 나누어 보았나요"
  }
],
    component: () => import("@/pages/articles/ai/multi-objective-hpo"),
  },
  {
    slug: "ensemble-methods",
    title: "앙상블: Out-of-Fold Evidence와 Error Diversity",
    subcategory: "ai-practical-strategy",
    sections: [
      { id: "overview", title: "Model 수보다 error diversity" },
      { id: "averaging", title: "Mean · weighted · rank average" },
      { id: "stacking", title: "Leakage-safe OOF stacking" },
      { id: "blending", title: "Holdout blending과 data trade-off" },
      { id: "practice", title: "Marginal gain과 serving cost" },
    ],
    component: () => import("@/pages/articles/ai/ensemble-methods"),
  },
  {
    slug: "evaluation-metrics",
    title: "평가 계약: 행동 비용과 집계 단위",
    subcategory: "ai-practical-strategy",
    sections: [
      { id: "overview", title: "Prediction과 action 구분" },
      { id: "action-cost", title: "Outcome별 decision cost" },
      { id: "reducer", title: "Observation → unit → slice" },
      { id: "map", title: "출력 형태별 평가 질문" },
    ],
    component: () => import("@/pages/articles/ai/evaluation-metrics"),
  },
  {
    slug: "regression-metrics",
    title: "회귀 평가: 잔차 비용과 예측 구간",
    subcategory: "ai-practical-strategy",
    sections: [
      { id: "overview", title: "실제값 · 예측값 · 잔차" },
      { id: "residual-penalty", title: "절댓값 비용과 제곱 비용" },
      { id: "bayes-act", title: "평균과 중앙값" },
      { id: "interval", title: "포함률과 예측 구간 폭" },
    ],
    component: () => import("@/pages/articles/ai/regression-metrics"),
  },
  {
    slug: "classification-metrics",
    title: "분류 평가: Ranking · Probability · Threshold",
    subcategory: "ai-practical-strategy",
    sections: [
      { id: "overview", title: "세 evaluation layers" },
      { id: "proper-score", title: "정직한 probability score" },
      { id: "threshold", title: "Cost-aware action" },
      { id: "report", title: "세 층의 release report" },
    ],
    component: () => import("@/pages/articles/ai/classification-metrics"),
  },
  {
    slug: "ranking-metrics",
    title: "검색·추천 평가: 한 목록에서 사용자 집단까지",
    subcategory: "ai-practical-strategy",
    sections: [
      { id: "overview", title: "검색 한 번의 평가 단위" },
      { id: "judgment-boundary", title: "미판정 문서의 경계" },
      { id: "ndcg", title: "관련도와 위치의 목록 점수" },
      { id: "query-population", title: "질의 집단과 요청 집단" },
    ],
    component: () => import("@/pages/articles/ai/ranking-metrics"),
  },
  {
    slug: "metric-selection-protocol",
    title: "출시 선택 규칙: 학습 손실에서 최종 승인까지",
    subcategory: "ai-practical-strategy",
    sections: [
      { id: "overview", title: "후보가 출시 승인을 받는 순서" },
      { id: "information-boundary", title: "자료별 결정 경계" },
      { id: "guardrails", title: "출시 기준과 통과 후보" },
      { id: "receipt", title: "선택 절차와 최종 승인" },
    ],
    component: () => import("@/pages/articles/ai/metric-selection-protocol"),
  },
  {
    slug: "experiment-tracking",
    title: "실험 Provenance: Spec에서 Artifact까지",
    subcategory: "ai-practical-strategy",
    sections: [
  {
    "id": "overview",
    "title": "1. 점수에서 실제 입력과 실행까지 돌아갈 수 있어야 합니다"
  },
  {
    "id": "black-box",
    "title": "2. 조건과 실행과 결과를 화살표로 연결합니다"
  },
  {
    "id": "small-case",
    "title": "3. 실패 A1과 성공 A2를 덮어쓰지 않습니다"
  },
  {
    "id": "inside-provenance",
    "title": "4. 실험 조건과 실제 실행은 서로 다른 대상을 가리킵니다"
  },
  {
    "id": "why-identity",
    "title": "5. 같은 이름과 크기와 평균도 같은 내용을 보장하지 않습니다"
  },
  {
    "id": "tracking-terms",
    "title": "6. 조건과 실행과 결과물에 이름을 붙입니다"
  },
  {
    "id": "spec-attempt",
    "title": "7. 같은 실행 좌표가 반복돼도 ID는 새로 만듭니다"
  },
  {
    "id": "artifact-reference",
    "title": "8. 9바이트의 내용이 바뀌었는지 직접 확인합니다"
  },
  {
    "id": "paper-mlflow-lifecycle",
    "title": "9. 공식 run_id 항목을 실제 실행에 대응시킵니다"
  },
  {
    "id": "provenance-receipt",
    "title": "10. 실패 기록도 다음 선택의 근거입니다"
  },
  {
    "id": "boundary",
    "title": "11. 기록이 있어도 파일과 실행 환경이 사라지면 재생할 수 없습니다"
  },
  {
    "id": "prediction-questions",
    "title": "12. 결과에서 입력까지 실제로 돌아갈 수 있나요"
  }
],
    component: () => import("@/pages/articles/ai/experiment-tracking"),
  },
  {
    slug: "learning-curve-tracking",
    title: "Learning Curve 추적: Step을 비교 가능한 좌표로",
    subcategory: "ai-practical-strategy",
    sections: [
  {
    "id": "overview",
    "title": "1. 곡선의 높이를 보기 전에 가로축이 무엇인지 확인합니다"
  },
  {
    "id": "black-box",
    "title": "2. 값에 진행 좌표를 붙이고 가까운 관측을 대응시킵니다"
  },
  {
    "id": "small-case",
    "title": "3. 100만토큰까지 필요한 갱신은 1000회와 250회입니다"
  },
  {
    "id": "inside-observation",
    "title": "4. 점 하나에도 진행과 평가와 실행 정체를 붙입니다"
  },
  {
    "id": "why-axes",
    "title": "5. 같은 갱신 번호와 같은 진행률도 같은 자원량은 아닙니다"
  },
  {
    "id": "curve-terms",
    "title": "6. 값과 갱신 수와 처리량을 구별해 부릅니다"
  },
  {
    "id": "progress-coordinate",
    "title": "7. 모델 진척과 소비량과 시간의 세 좌표를 남깁니다"
  },
  {
    "id": "comparison-boundary",
    "title": "8. 가장 가까운 점을 골라도 허용폭 검사는 남습니다"
  },
  {
    "id": "standard-wandb-tracking",
    "title": "9. 실제 API는 사용할 가로축의 이름을 받습니다"
  },
  {
    "id": "logging-receipt",
    "title": "10. 가로축 설정과 실제 평가의 근거를 함께 보관합니다"
  },
  {
    "id": "boundary",
    "title": "11. 과거 상태에서 다시 시작한 실행은 새 경로로 남깁니다"
  },
  {
    "id": "prediction-questions",
    "title": "12. 곡선의 같은 위치가 같은 의미인지 확인했나요"
  }
],
    component: () => import("@/pages/articles/ai/learning-curve-tracking"),
  },
  {
    slug: "model-artifact-registry",
    title: "모델 레지스트리: 실행 기록에서 실제 배포까지",
    subcategory: "ai-practical-strategy",
    sections: [
      { id: "overview", title: "v21의 전체 전달 경로" },
      { id: "store-integrity", title: "기록과 파일의 공동 무결성" },
      { id: "alias-promotion", title: "움직이는 별명과 고정 승인 기록" },
      { id: "deployment-parity", title: "승인과 실제 endpoint 대조" },
      { id: "failure-paths", title: "경계별 실패와 복구 위치" },
    ],
    component: () => import("@/pages/articles/ai/model-artifact-registry"),
  },
  {
    slug: "reproducible-ml-execution",
    title: "ML 재현 실행: 승인한 모델을 빈 환경에서 다시 검증하는 법",
    subcategory: "ai-practical-strategy",
    sections: [
      { id: "overview", title: "v21 재현의 전체 흐름" },
      { id: "equivalence-level", title: "대상별 동등성 계약" },
      { id: "seed-tree", title: "병렬 난수의 계보" },
      { id: "clean-room", title: "실행 전 차단과 최초 차이" },
    ],
    component: () => import("@/pages/articles/ai/reproducible-ml-execution"),
  },
];

export const practicalArticles: Article[] = [
  ...dataArticles,
  ...tabularArticles,
  ...pipelineArticles,
  ...cvArticles,
  ...embeddingArticles,
  ...compressionArticles,
  ...llmAppArticles,
  ...strategyArticles,
  {
    slug: "query-transformation-and-adaptive-retrieval",
    title: "질의 변환과 적응형 검색: 첫 검색이 부족할 때",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "problem", title: "첫 검색이 부족한 이유" },
      { id: "multi-query", title: "실패에 맞는 질문 변환" },
      { id: "hyde", title: "HyDE의 가상 문서" },
      { id: "step-back", title: "상위 원리를 먼저 묻기" },
      { id: "adaptive-loop", title: "재검색과 종료 기록" },
      { id: "self-rag-crag", title: "검색 판단의 소유자" },
      {
        id: "sources",
        title: "근거 문서",
        subsections: [
          { id: "paper-hyde", title: "HyDE" },
          { id: "paper-selfrag", title: "Self-RAG" },
          { id: "paper-crag", title: "CRAG" },
          { id: "paper-stepback", title: "Step-Back Prompting" },
          { id: "paper-least-to-most", title: "Least-to-Most Prompting" },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/query-transformation-and-adaptive-retrieval"),
  },
  {
    slug: "vector-search-and-ann-indexes",
    title: "벡터 검색: 전수 비교에서 IVF·PQ까지",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "q-17 검색의 전체 흐름" },
      { id: "problem", title: "입력과 출력" },
      { id: "dense-retrieval-embedding-space", title: "같은 임베딩 좌표" },
      { id: "exact-vs-approximate-nn", title: "전수 비교와 근사 검색" },
      {
        id: "vector-database-and-index",
        title: "저장 시스템과 색인",
        subsections: [
          { id: "ivf", title: "IVF: 가까운 구역만 탐색" },
          { id: "pq", title: "PQ: 짧은 코드로 압축" },
        ],
      },
      { id: "embedding-normalization-and-metric", title: "정규화와 거리 기준" },
      {
        id: "evidence",
        title: "공식 구현과 원 논문",
        subsections: [
          { id: "paper-pq", title: "PQ 원 논문" },
          { id: "source-faiss-indexes", title: "FAISS v1.15.1 소스" },
        ],
      },
      { id: "failure-boundary", title: "실패 경계" },
      { id: "prediction-questions", title: "검색 경로 다시 보기" },
    ],
    component: () => import("@/pages/articles/ai/vector-search-and-ann-indexes"),
  },
  {
    slug: "lexical-retrieval-bm25-inverted-index",
    title: "Lexical retrieval: posting list에서 BM25 순위까지",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "한 검색어의 전체 경로" },
      { id: "analyzer-output", title: "Analyzer 출력과 TF·DF" },
      { id: "tf-idf", title: "TF-IDF 계산" },
      { id: "inverted-index-posting-list", title: "Posting list와 후보 집합" },
      { id: "bm25-saturation-and-length-norm", title: "BM25 점수 계산" },
      { id: "lucene-source", title: "Lucene 10.5.2 소스" },
      { id: "failure-boundary", title: "Lexical 검색의 실패 경계" },
      {
        id: "evidence",
        title: "공식 구현과 원 논문",
        subsections: [
          { id: "source-lucene-bm25", title: "Lucene 10.5.2" },
          { id: "paper-bm25", title: "BM25 survey" },
        ],
      },
      { id: "prediction-questions", title: "같은 검색 다시 예측하기" },
    ],
    component: () => import("@/pages/articles/ai/lexical-retrieval-bm25-inverted-index"),
  },
  {
    slug: "knowledge-graph-construction",
    title: "Knowledge Graph 구축: 원문에서 검증된 관계까지",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "problem", title: "원문에서 검증 가능한 그래프로" },
      {
        id: "extraction",
        title: "Mention과 relation 후보 추출",
        subsections: [
          { id: "relation-extraction-task", title: "Relation extraction 과 triple" },
          { id: "schema-guided-extraction", title: "Schema-guided extraction 과 Open IE" },
        ],
      },
      {
        id: "property-graph",
        title: "Property graph와 provenance",
        subsections: [{ id: "rdf-ontology", title: "RDF 1.2와 ontology의 경계" }],
      },
      { id: "dedup", title: "Blocking부터 fusion까지" },
      { id: "validation", title: "공개 전 검증" },
      { id: "pipeline", title: "Graph construction pipeline 여섯 단계" },
      { id: "graph-traversal", title: "다음 GraphRAG 검색으로" },
      { id: "review", title: "흐름 확인" },
      {
        id: "evidence",
        title: "정의와 방법의 근거",
        subsections: [
          { id: "source-neo4j-property-graph", title: "Neo4j property graph 정의" },
          { id: "source-kg-construction-survey", title: "Knowledge Graph Construction survey" },
          { id: "paper-openie-banko2007", title: "Open IE(TextRunner) 논문" },
          { id: "paper-edc-schema-canonicalization", title: "EDC schema·canonicalization 논문" },
          { id: "source-rdf-12", title: "W3C RDF 1.2" },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/knowledge-graph-construction"),
  },
  {
    slug: "graphrag-community-and-multihop-search",
    title: "GraphRAG: Community Report · Local/Global/DRIFT · Multi-Hop 경계",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "problem", title: "그래프 다음의 검색 인덱스" },
      { id: "index", title: "질문 전에 준비하는 네 상태" },
      { id: "community", title: "Community와 report" },
      { id: "search-modes", title: "Local·global·DRIFT" },
      { id: "local-search", title: "Local mixed context" },
      { id: "global-and-drift", title: "Global map-reduce와 DRIFT" },
      { id: "multihop", title: "Multi-hop과 traversal 경계" },
      {
        id: "evidence",
        title: "논문과 v3.3.0 구현 근거",
        subsections: [{ id: "paper-graphrag", title: "GraphRAG 논문(arXiv 2404.16130)" }],
      },
    ],
    component: () => import("@/pages/articles/ai/graphrag-community-and-multihop-search"),
  },
  {
    slug: "source-tables-to-objects-entity-resolution",
    title: "표 세 장을 객체로 올린다: 키 맞추기, 개체 해소, 품질 관문",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 품번이 세 가지로 적혀 있어서 표를 합칠 수 없다" },
      { id: "sources", title: "2. 표를 올리기 전에 원천마다 적어 둘 여덟 가지" },
      { id: "pipeline", title: "3. 표 세 장이 객체가 되기까지, 먼저 그림으로" },
      { id: "normalize", title: "4. 정규화부터: 결정적 규칙으로 풀리는 만큼 먼저 푼다" },
      { id: "blocking", title: "5. 차단: 모든 쌍을 비교할 수는 없다" },
      { id: "fellegi-sunter", title: "6. 확률 모형을 손으로: 무게를 더해 확률로" },
      { id: "cluster", title: "7. 군집과 정본: 묶은 결과를 대응표에 남기기" },
      { id: "threshold", title: "8. 문턱은 비용으로 정한다: 잘못 합칠 때와 못 합칠 때" },
      { id: "llm", title: "9. LLM은 애매한 구간에만" },
      { id: "gate", title: "10. 품질 관문: 검사가 실패한 행을 돌려준다" },
      { id: "incremental", title: "11. 증분 갱신과 지연: 이 화면의 데이터는 언제 것인가" },
      { id: "wrong", title: "12. 원천이 틀렸을 때 고치는 네 가지 길" },
      { id: "sources-check", title: "13. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "14. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/source-tables-to-objects-entity-resolution"),
  },
  {
    slug: "ontology-identifiers-time-history",
    title: "키가 흔들리면 전부 흔들린다: 식별자, 시간 두 축, 이력을 두는 자리",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 재적재했더니 영업이 고친 약속일이 다른 주문에 붙어 있다" },
      { id: "primary-key", title: "2. 키 하나에 편집과 링크와 기록이 매달린다" },
      { id: "surrogate", title: "3. 자연 키로 갈까, 대리 키를 발급할까" },
      { id: "crosswalk", title: "4. 출처별 키 대응표 한 장" },
      { id: "units", title: "5. 단위와 빈 값의 뜻을 이름에 박는다" },
      { id: "two-axes", title: "6. 시간 두 축: 현실에서 참이던 때와 우리가 안 때" },
      { id: "history", title: "7. 이력을 두는 세 방법과 버전 객체의 함정" },
      { id: "derived", title: "8. 오늘 날짜에 기대는 값은 미리 계산하면 자정에 틀린다" },
      { id: "key-change", title: "9. 번호 체계가 바뀌는 날" },
      { id: "sources-check", title: "10. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "11. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/ontology-identifiers-time-history"),
  },
  {
    slug: "late-order-ontology-walkthrough",
    title: "납기 지연 주문 하나로 따라가는 온톨로지: 결정에서 화면까지",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 아침마다 40분, 주문 목록과 발주 목록을 맞추는 일" },
      { id: "decision", title: "2. 결정 한 문장과, 그 결정이 던지는 질문 다섯" },
      { id: "model", title: "3. 개체 여섯과 관계 여덟" },
      { id: "sources", title: "4. 원천 표 세 장, 그리고 맞지 않는 키 셋" },
      { id: "hand", title: "5. 손으로 따라가 보기: 15일 지연, 140,000원" },
      { id: "actions", title: "6. 행위 둘: 읽는 데서 쓰는 데로" },
      { id: "notations", title: "7. 같은 모델을 세 가지로 적으면: 돌려 본 결과" },
      { id: "change", title: "8. 스키마를 한 번 바꾸면 무엇이 깨질까" },
      { id: "left-out", title: "9. 이 예제가 일부러 뺀 것, 그리고 다음에 읽을 글" },
      { id: "sources-check", title: "10. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "11. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/late-order-ontology-walkthrough"),
  },
  {
    slug: "ontology-four-traditions",
    title: "\"온톨로지\"라는 말이 가리키는 네 가지: 트리플, 속성 그래프, 업무 객체, 지표 정의",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 회의에서 네 사람이 온톨로지라고 했는데 서로 다른 물건이었다" },
      { id: "four-writings", title: "2. 주문 라인 SO-1042/2를 네 가지로 적으면" },
      { id: "triples", title: "3. 트리플: 합치기는 쉽고 충돌은 조용하다" },
      { id: "property-graph", title: "4. 속성 그래프: 선에 수량을 적고 선을 따라간다" },
      { id: "ops-object", title: "5. 같은 수정 한 번을 네 방식으로: 약속 납기를 1월 30일로" },
      { id: "metric-layer", title: "6. 지표 정의: 숫자 하나의 뜻을 한 곳에 둔다" },
      { id: "compare", title: "7. 네 가지를 나란히 놓으면, 그리고 한 회사에서 함께 쓰는 모습" },
      { id: "lock-in", title: "8. 종속과 낡음: 쓰는 쪽에서 나온 경고" },
      { id: "sources-check", title: "9. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/ontology-four-traditions"),
  },
  {
    slug: "ontology-design-from-decisions",
    title: "온톨로지는 개체가 아니라 결정에서 시작한다: 역량 질문에서 개체·관계까지",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 명사를 다 적었더니 열네 개가 나왔다" },
      { id: "decision", title: "2. 결정 한 문장과 지금의 40분" },
      { id: "questions", title: "3. 질문 다섯: 답의 모양이 정해진 질문" },
      { id: "entities", title: "4. 질문의 답에서 개체를 뽑는다" },
      { id: "shapes", title: "5. 사건·상태·역할은 개체일까, 속성일까" },
      { id: "links", title: "6. 관계: 기수, 양쪽 이름, 속성이 붙을 때" },
      { id: "naming", title: "7. 상속은 아끼고 이름은 업무 말로" },
      { id: "drill", title: "8. 만들지 않은 사람과 에이전트에게 같은 질문을 시켜 본다" },
      { id: "sources-check", title: "9. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/ontology-design-from-decisions"),
  },
  {
    slug: "ontology-actions-writeback-permissions",
    title: "읽기만 하는 모델은 결정을 바꾸지 못한다: 행위, 원 시스템 반영, 권한",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 지난 분기에 누가 대체 지시를 했더라" },
      { id: "parts", title: "2. 행위의 부품: 입력, 제출 기준, 변경, 부작용, 로그" },
      { id: "unit", title: "3. 업무 동작 하나가 행위 하나" },
      { id: "routes", title: "4. 원 시스템으로 돌아가는 세 갈래 길" },
      { id: "order", title: "5. 먼저 부르고 나중에 바꾼다: 순서와 남는 구멍" },
      { id: "merge", title: "6. 편집한 값과 원천 값이 부딪칠 때" },
      { id: "permissions", title: "7. 권한은 두 층이고 읽기와 쓰기는 따로다" },
      { id: "approval", title: "8. 제안하고, 승인하고, 실행한다" },
      { id: "reconcile", title: "9. 대사 작업과 되돌리기" },
      { id: "sources-check", title: "10. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "11. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/ontology-actions-writeback-permissions"),
  },
  {
    slug: "ontology-as-agent-tools",
    title: "에이전트에게 표 대신 객체와 행위를 준다: 도구 노출, 권한 상속, 질의가 틀리는 모습",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 취소된 주문이 지연 목록에 올라왔다" },
      { id: "sql-fails", title: "2. 자유 SQL이 틀리는 다섯 모습" },
      { id: "tools", title: "3. 객체 조회, 링크 따라가기, 행위 제안: 도구 셋으로 Q3을 풀어 본다" },
      { id: "naming", title: "4. 이름과 설명이 곧 프롬프트다" },
      { id: "permissions", title: "5. 에이전트 권한은 사용자 권한의 부분집합, 쓰기는 행위로만" },
      { id: "propose", title: "6. 제안은 에이전트가, 승인은 사람이" },
      { id: "mcp", title: "7. 바깥 에이전트에게 MCP로 내놓을 때 정할 것" },
      { id: "numbers", title: "8. 구조를 주면 정확도가 오르나: 공개된 숫자와 그 거리" },
      { id: "eval", title: "9. 평가 묶음으로 닫는다: 맞게 푸는 것과 거절하는 것" },
      { id: "sources-check", title: "10. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "11. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/ontology-as-agent-tools"),
  },
  {
    slug: "owl-inference-shacl-validation-sparql",
    title: "OWL은 추론하고 SHACL은 검사한다: 같은 규칙을 두 표준에 적으면 생기는 일",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. \"약속 납기는 꼭 있어야 한다\"고 적었는데 빈 값이 통과했다" },
      { id: "triples", title: "2. 트리플의 단위는 표의 행이 아니라 칸 하나다" },
      { id: "domain", title: "3. domain과 range는 제약이 아니라 결론을 만든다" },
      { id: "open-world", title: "4. 모르는 것과 틀린 것은 다르다: 열린 세계와 이름 합치기" },
      { id: "fit", title: "5. 그럼 OWL은 무엇에 쓰나: 계층과 추이, 그리고 프로파일" },
      { id: "shacl", title: "6. SHACL 모양 하나는 한 종류의 개체를 훑는다" },
      { id: "sparql", title: "7. SPARQL은 읽고, 점검하고, 규칙도 적용한다" },
      { id: "quantity", title: "8. 관계에 수량을 붙이는 방법: 노드로 올리기와 재정의" },
      { id: "order", title: "9. 추론하고 검증하는 순서, 그리고 규칙을 둘 곳 판정 표" },
      { id: "vocab", title: "10. 남이 만든 어휘를 가져올 때, 그리고 표준 문서의 상태" },
      { id: "sources-check", title: "11. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "12. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/owl-inference-shacl-validation-sparql"),
  },
  {
    slug: "ontology-schema-evolution-and-failures",
    title: "속성 하나를 더했을 뿐인데: 스키마 변경이 깨뜨리는 것과 흔한 실패 열두 가지",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "overview", title: "1. 열 이름도 값도 그대로인데 대체 발주의 답이 뒤집혔다" },
      { id: "kinds", title: "2. 변경에는 세 종류가 있다: 더하기, 바꾸기, 뜻 바꾸기" },
      { id: "notations", title: "3. 같은 변경이 저장소마다 다르게 깨진다" },
      { id: "tools", title: "4. 도구가 잡는 것과 못 잡는 것" },
      { id: "regress", title: "5. 역량 질문을 회귀 시험으로: 기대 답을 먼저 고친다" },
      { id: "backfill", title: "6. 더하기에도 순서가 있다: 채우고, 검사하고, 질의를 켠다" },
      { id: "extend", title: "7. 고치지 말고 확장하고, 지울 때는 두 쪽을 함께 둔다" },
      { id: "twelve", title: "8. 흔한 실패 열두 가지: 징후와 고치는 법" },
      { id: "critique", title: "9. 온톨로지는 곧 낡는다는 비판에는 어떻게 답하나" },
      { id: "sources-check", title: "10. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "11. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/ontology-schema-evolution-and-failures"),
  },
  {
    slug: "embedding-model-fine-tuning",
    title: "Embedding fine-tuning: 정답 쌍이 검색 순위가 되는 과정",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "problem", title: "정답 쌍에서 검색 순위까지" },
      { id: "objective", title: "점수 행렬과 InfoNCE 계산" },
      {
        id: "architecture",
        title: "입력 역할과 encoder 구조",
        subsections: [{ id: "instruction-tuned", title: "역할 접두어와 배포 계약" }],
      },
      {
        id: "compression",
        title: "Matryoshka 차원 학습과 저장량",
        subsections: [{ id: "quantization", title: "차원 축소 뒤 int8 표현" }],
      },
      {
        id: "domain-adaptation",
        title: "Pair 정의와 도메인 경계",
        subsections: [
          { id: "negative-mining", title: "오답 후보와 정답 누락" },
          { id: "evaluation-split", title: "원본과 시점으로 나누는 평가" },
          { id: "over-specialization", title: "도메인 이득과 일반 검색 하락" },
        ],
      },
      {
        id: "evidence",
        title: "논문과 공식 구현 근거",
        subsections: [
          { id: "paper-dpr", title: "DPR 논문" },
          { id: "paper-e5", title: "E5 논문" },
          { id: "paper-matryoshka", title: "Matryoshka Representation Learning 논문" },
          { id: "paper-symmetric-search", title: "Symmetric·asymmetric semantic search 문서" },
          { id: "paper-losses", title: "Sentence Transformers loss 문서" },
          { id: "paper-quantization", title: "Embedding quantization 공식 블로그" },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/embedding-model-fine-tuning"),
  },
  {
    slug: "embedding-finetuning-walkthrough",
    title: "검색 임베딩 맞추기: 합성 질의와 어려운 음성 예로 한 건",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "1. 질의 로그가 한 줄도 없는데 검색 모델을 맞춰야 한다면" },
      { id: "base-eval", title: "2. 점수를 재는 자를 먼저 만든다" },
      { id: "synth", title: "3. 문단에서 질문을 거꾸로 만든다" },
      { id: "split", title: "4. 합성 질문은 사람 질문으로 재지 않는다" },
      { id: "easy", title: "5. 쉬운 음성 예는 왜 가르치지 못하나" },
      { id: "mine", title: "6. 어려운 음성 예를 캐고 정답 같은 것을 거른다" },
      { id: "train", title: "7. 학습을 돌리는 파일과 시간 견적" },
      { id: "judge", title: "8. 213개 질의로 읽을 수 있는 차이" },
      { id: "index", title: "9. 모델을 바꾸면 색인을 통째로 새로 만든다" },
      { id: "sources", title: "10. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "11. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/embedding-finetuning-walkthrough"),
  },
  {
    slug: "reranker-finetuning",
    title: "리랭커 맞추기: 후보에서 캔 음성 예와 재정렬 평가",
    subcategory: "ai-practical-embedding",
    sections: [
      { id: "overview", title: "1. 정답이 12위에 있는데 사용자는 첫 화면만 본다" },
      { id: "data", title: "2. 질의, 문단, 라벨 세 칸" },
      { id: "negatives", title: "3. 음성 예는 어디서 캐야 하나" },
      { id: "loss", title: "4. 쌍마다 맞다 아니다를 가르칠까, 줄을 세울까" },
      { id: "judge", title: "5. 같은 후보에서 재정렬 전후를 잰다" },
      { id: "latency", title: "6. 후보를 몇 개까지 읽힐까" },
      { id: "sources", title: "7. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "8. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/reranker-finetuning"),
  },
  {
    slug: "document-parsing-and-table-extraction",
    title: "문서 구조 파싱: layout·reading order·OCR·표 추출과 linearization",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "problem", title: "구조가 있는 문서는 왜 pure text만으로 부족한가" },
      { id: "layout-and-order", title: "Layout parsing, reading order, PDF/HTML parsing, DOM tree" },
      { id: "ocr", title: "OCR과 layout-aware OCR" },
      { id: "table-structure", title: "Table extraction, structure recognition, rowspan/colspan, multi-level header" },
      { id: "table-normalization", title: "Table normalization과 linearization" },
      { id: "metadata-and-chunking", title: "Table metadata, document provenance, structure-preserving chunking" },
      {
        id: "sources",
        title: "근거 문서",
        subsections: [
          { id: "paper-unstructured-partition", title: "Unstructured Partitioning" },
          { id: "paper-pdfplumber", title: "pdfplumber" },
          { id: "paper-pymupdf", title: "PyMuPDF" },
          { id: "paper-pubtables1m", title: "PubTables-1M" },
          { id: "paper-tableformer", title: "TableFormer" },
          { id: "paper-unstructured-chunking", title: "Unstructured Chunking" },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/document-parsing-and-table-extraction"),
  },
  {
    slug: "rag-context-assembly-and-evaluation",
    title: "RAG 문맥 조립과 평가: 근거가 답이 되는 경로",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "problem", title: "근거가 있어도 답이 틀릴 수 있는 이유" },
      { id: "context-assembly", title: "근거 선택과 문맥 조립" },
      { id: "metrics", title: "문맥 지표와 답변 지표" },
      { id: "failure-attribution", title: "첫 실패 단계 찾기" },
      { id: "ablation-oracle", title: "Ablation과 oracle 비교" },
      {
        id: "sources",
        title: "근거 문서",
        subsections: [
          { id: "paper-ragas", title: "RAGAS" },
          { id: "paper-ragas-precision", title: "Ragas Context Precision" },
          { id: "paper-ragas-recall", title: "Ragas Context Recall" },
          { id: "paper-lost-middle", title: "Lost in the Middle" },
          { id: "paper-rag-original", title: "RAG (Lewis et al.)" },
          { id: "paper-crux", title: "CRUX" },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/rag-context-assembly-and-evaluation"),
  },
  {
    slug: "fine-tuning-tradeoffs-forgetting-and-merging",
    title: "Fine-tuning은 목적별 데이터 분포에 따라 forgetting 위험이 갈린다",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "goal-taxonomy", title: "다섯 가지 fine-tuning 목적 축" },
      { id: "data-tradeoff", title: "데이터 분포와 size–quality tradeoff" },
      { id: "forgetting", title: "Catastrophic forgetting과 capability regression" },
      { id: "mitigation", title: "Forgetting evaluation·replay·regularization" },
      { id: "merging", title: "Model merging·weight interpolation·task arithmetic" },
      { id: "checkpoint-ablation", title: "Checkpoint selection과 ablation" },
    ],
    component: () => import("@/pages/articles/ai/fine-tuning-tradeoffs-forgetting-and-merging"),
  },
  {
    slug: "continual-learning-foundations",
    title: "모델은 배포 후에도 학습 방식과 갱신 주기에 따라 낡는다",
    subcategory: "ai-practical-llm",
    sections: [
      { id: "learning-modes", title: "Online·offline·incremental·continual 학습 방식" },
      { id: "stability-plasticity", title: "Stability–plasticity dilemma" },
      { id: "strategies", title: "Replay·regularization·parameter isolation" },
      { id: "adaptation", title: "Test-time·online adaptation" },
      { id: "cadence-freshness", title: "Update cadence와 knowledge freshness" },
    ],
    component: () => import("@/pages/articles/ai/continual-learning-foundations"),
  },
];
