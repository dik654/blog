import { Link } from "react-router-dom";

const STEPS = [
  {
    id: "foundation",
    branch: "공통 원리",
    label: "손상과 복원",
    track: "개념",
    detail: "원본에 잡음을 섞어 학습할 쌍을 만든다. 생성할 때는 복원할 방향을 여러 번 예측한다.",
    href: "/cs/ai/diffusion-models",
  },
  {
    id: "continuous",
    branch: "공통 원리",
    label: "연속시간 전송",
    track: "개념",
    detail: "같은 확률 분포의 변화를 무작위 경로와 결정적 경로로 나타내고 수치 오차를 잰다.",
    href: "/cs/ai/diffusion-continuous-time",
  },
  {
    id: "latent",
    branch: "이미지 경로",
    label: "잠재공간 생성",
    track: "실무",
    detail: "픽셀을 압축한 뒤 조건에 맞는 방향을 더한다. 품질과 분포를 덮는 범위, 비용을 따로 살핀다.",
    href: "/cs/ai/latent-diffusion-guidance",
  },
  {
    id: "representation",
    branch: "이미지 경로",
    label: "표현 계약",
    track: "개념",
    detail: "복원용 잠재 표현과 의미 표현이 각각 어떤 정보를 남기고 잃는지 구분한다.",
    href: "/cs/ai/visual-representation-tokenizers",
  },
  {
    id: "transformer",
    branch: "이미지 경로",
    label: "복원기 구조",
    track: "개념",
    detail: "잠재 격자를 토큰으로 바꾸고 시간과 조건을 넣어 격자와 같은 모양으로 복원 방향을 구한다.",
    href: "/cs/ai/diffusion-transformer-architecture",
  },
  {
    id: "stack",
    branch: "이미지 경로",
    label: "전체 조립",
    track: "참고",
    detail: "조건 인코더와 시각 표현, 생성기와 복원기의 상태를 살피고 어디서 문제가 생겼는지 찾는다.",
    href: "/cs/ai/modern-image-model-stack",
  },
  {
    id: "language",
    branch: "언어 경로",
    label: "마스크 복원",
    track: "개념",
    detail: "토큰을 가리고 여러 위치를 함께 복원하는 과정을 살핀다.",
    href: "/cs/ai/diffusion-language-models",
  },
] as const;

type DiffusionStep = (typeof STEPS)[number]["id"];

const QUESTIONS: Record<DiffusionStep, string> = {
  foundation: "학습할 때는 잡음 수준 하나만 보는데 생성할 때는 왜 같은 신경망을 여러 번 호출할까?",
  continuous: "시간마다 같은 분포를 만드는 무작위 경로와 결정적 경로는 어떤 점에서 다를까?",
  latent: "잠재 공간에서 이미지를 생성하면 어느 단계에서 정보가 사라지고 어디서 문제가 생길까?",
  representation: "같은 이미지를 압축해도 복원용 잠재 표현과 의미 표현을 서로 바꿔 쓰기 어려운 이유는 무엇일까?",
  transformer: "확산 트랜스포머(DiT)에 잠재 격자와 시간, 조건을 넣으면 한 번 호출할 때 무엇이 나올까?",
  stack: "이미지 생성 요청이 네 단계를 거칠 때 각 단계의 상태와 버전, 병목과 오류를 어떻게 구분할까?",
  language: "언어 모델에서는 토큰에 연속적인 잡음을 섞지 않고 어떻게 정보를 훼손하고 반복해서 복원할까?",
};

const FINDINGS: Record<DiffusionStep, string> = {
  foundation: "학습할 때는 임의의 시점 하나를 골라 잡음을 섞은 예시와 정답의 쌍을 만든다. 생성할 때는 잡음에서 출발해 복원 예측을 여러 번 적용한다. 학습 단계 수와 표본 추출 단계 수, 실제 신경망 호출 수는 따로 기록한다.",
  continuous: "스코어가 정확하면 역방향 SDE와 확률 흐름 ODE는 시간마다 같은 분포를 만들 수 있다. 입자가 지나는 경로와 수치 오차는 다르다. 실제 비용은 풀이기의 종류와 신경망 호출 횟수에 따라 달라진다.",
  latent: "인코더가 남긴 정보만 복원할 수 있다. 복원기는 계산을 반복하고 표본 추출기는 호출 순서를 정하며 디코더는 픽셀을 복원한다. 조건에 맞는 방향을 강조해도 품질과 분포를 덮는 범위가 함께 좋아진다는 보장은 없다.",
  representation: "복원 손실은 픽셀을 되살릴 정보를 남기도록 유도한다. 의미를 학습할 때는 과제와 무관한 변화에 흔들리지 않는 표현을 찾는다. 어떤 표현이 적합한지는 학습 목표와 다음 단계에 필요한 정보에 달려 있다.",
  transformer: "DiT는 잠재 격자를 토큰으로 바꿔 풀이기가 한 단계에서 쓸 잡음이나 속도, 원본의 예측값을 돌려준다. 계산 비용을 따질 때는 토큰 수와 호출 횟수를 따로 본다.",
  stack: "이미지를 만들려면 조건 인코더와 시각 표현, 반복 생성기와 디코더가 필요하다. 같은 제품 안에서도 각 구성 요소의 버전과 입출력 텐서의 조건, 관측 지표, 문제가 생겼을 때 되돌릴 범위를 따로 기록한다.",
  language: "언어 확산에서는 원래 토큰의 확률 질량을 MASK 상태로 옮긴다. 여러 위치를 함께 복원할 수 있지만 단계마다 전체 문맥이 바뀌므로 일반적인 인과적 KV 캐시를 그대로 쓸 수 없다.",
};

export function DiffusionLearningLocator({ current }: { current: DiffusionStep }) {
  const currentStep = STEPS.find((step) => step.id === current)!;

  return (
    <aside
      className="not-prose mb-8 border-y border-border py-4 sm:py-5"
      aria-label="확산 모델을 공통 원리에서 이미지와 언어 경로로 나누는 지도"
    >
      <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-5 text-muted-foreground">
        <Link to="/cs/ai" className="hover:text-primary">인공지능</Link>
        <span aria-hidden>›</span>
        <Link to="/cs/ai/score-based-generative-models" className="hover:text-primary">생성 모델 · 점수 방향</Link>
        <span aria-hidden>›</span>
        <strong className="text-foreground" aria-current="page">확산 모델 · {currentStep.label}</strong>
      </nav>

      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-7">
        {STEPS.map((step, index) => (
          <Link
            key={step.id}
            to={step.href}
            aria-current={step.id === current ? "step" : undefined}
            className={`min-w-0 border-t-2 pt-3 ${
              step.id === current
                ? "border-primary text-foreground"
                : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"
            }`}
          >
            <span className="block text-[9px] font-bold text-primary">{step.branch}</span>
            <span className="mt-1 block font-mono text-[9px] font-black text-primary">{String(index + 1).padStart(2, "0")}</span>
            <strong className="mt-1 block break-keep text-sm leading-5">{step.label}</strong>
            <span className="mt-1 block text-[9px] font-bold text-primary">{step.track}</span>
            <span className="mt-1 hidden break-keep text-[11px] leading-5 sm:block">{step.detail}</span>
          </Link>
        ))}
      </div>

      <p className="mt-3 break-keep text-xs leading-5 text-muted-foreground sm:hidden">
        {currentStep.detail}
      </p>

      <div className="mt-4 border-t border-border pt-3">
        <p className="text-[9px] font-bold text-primary">이 글이 답할 질문</p>
        <p className="mt-1 break-keep text-sm font-bold leading-6">{QUESTIONS[current]}</p>
      </div>
    </aside>
  );
}

export function DiffusionLearningMapReturn({ current }: { current: DiffusionStep }) {
  const position = STEPS.findIndex((step) => step.id === current);
  const next = STEPS[position + 1];

  return (
    <aside
      className="not-prose my-8 border-y border-border py-5"
      aria-label="확인한 사실을 확산 모델 학습 지도에 되돌려 놓기"
    >
      <p className="text-[10px] font-bold text-primary">부모 지도에 되돌려 놓기</p>
      <p className="mt-2 max-w-3xl break-keep text-base font-bold leading-7">{FINDINGS[current]}</p>
      <Link
        to={next?.href ?? "/cs/ai/image-video-lora-architecture"}
        className="mt-3 inline-flex min-h-11 items-center border-b border-border text-xs font-semibold hover:border-primary hover:text-primary"
      >
        {next ? `다음 단계 · ${next.label} →` : "다음 주제 · 이미지·비디오 LoRA로 이동 →"}
      </Link>
    </aside>
  );
}
