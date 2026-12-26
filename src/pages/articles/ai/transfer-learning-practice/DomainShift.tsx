import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import DomainShiftViz from "./viz/DomainShiftViz";
import { TL_SHIFT } from "./viz/sectionHeads.shorts";
import NegativeTransferGuardrailViz from "./viz/NegativeTransferGuardrailViz";

export default function DomainShift() {
  return (
    <section
      id="domain-shift"
      className="mb-16 scroll-mt-20"
      data-teach-level="3"
    >
      <h2 className="mb-6 text-2xl font-bold">
        Domain shift, 어떤 확률 관계가 달라졌느냐에 따라 다른 대응
      </h2>
      <div className="not-prose my-8">
        <ShortExplainer spec={TL_SHIFT} />
      </div>
      <div className="not-prose my-8">
        <DomainShiftViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Source와 target의 embedding plot이 떨어져 있다는 사실만으로는 adaptation 방법을 고를 수 없다. Sensor·style 같은 input 빈도 <code>P(x)</code>가 달라진 covariate shift, class 비율 <code>P(y)</code>가 달라진 label shift, 같은 input의 정답 관계 <code>P(y|x)</code>가 달라진 concept shift는 필요한 data도 보정 방법도 서로 다르다.
        </p>
      </div>
      <ExplainedFormula
        question="Source와 target의 joint distribution 차이를 어떤 세 질문으로 분해할까?"
        idea={
          <>
            P(x,y)=P(y|x)P(x)로 읽으면 input 빈도와 label rule을 떼어 볼 수 있고, Bayes rule을 함께 보면 label prior의 변화도 별도 가정으로 다룰 수 있다.
          </>
        }
        formula={String.raw`\begin{aligned}
          &\text{covariate shift}\\[-2pt]
          &P_s(x)\ne P_t(x),\\[-2pt]
          &P_s(y\mid x)=P_t(y\mid x),\\[4pt]
          &\text{label shift}\\[-2pt]
          &P_s(y)\ne P_t(y),\\[-2pt]
          &P_s(x\mid y)=P_t(x\mid y),\\[4pt]
          &\text{concept shift}\\[-2pt]
          &P_s(y\mid x)\ne P_t(y\mid x).
        \end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
          &\text{covariate shift}\\[-2pt]
          &\underbrace{P_s(x)\ne P_t(x),}_{\text{input 빈도만 다름}}\\[-2pt]
          &\underbrace{P_s(y\mid x)=P_t(y\mid x),}_{\text{label rule은 그대로}}\\[4pt]
          &\text{label shift}\\[-2pt]
          &\underbrace{P_s(y)\ne P_t(y),}_{\text{class 비율만 다름}}\\[-2pt]
          &\underbrace{P_s(x\mid y)=P_t(x\mid y),}_{\text{class별 input은 그대로}}\\[4pt]
          &\text{concept shift}\\[-2pt]
          &\underbrace{P_s(y\mid x)\ne P_t(y\mid x).}_{\text{같은 x에 다른 답}}
        \end{aligned}`}
        operations={[
          {
            expression: String.raw`P_s(x)\ne P_t(x),`,
            annotation: [
              "sensor·style·language 같은 input 빈도가",
              "source와 target에서 다르다.",
              "P(x,y)=P(y|x)P(x)의 P(x) 쪽 변화다",
            ],
          },
          {
            expression: String.raw`P_s(y\mid x)=P_t(y\mid x),`,
            annotation: [
              "같은 input이면 답이 같다는 가정이다.",
              "이게 성립해야 input 쪽 보정(reweighting·",
              "representation alignment)이 안전하다",
            ],
          },
          {
            expression: String.raw`P_s(x\mid y)=P_t(x\mid y),`,
            annotation: [
              "class 비율 P(y)는 바뀌어도 class 안에서",
              "input이 생기는 방식은 같다는 강한 가정이다.",
              "label shift 보정(prior 재추정)은 여기에 기댄다",
            ],
          },
          {
            expression: String.raw`P_s(y\mid x)\ne P_t(y\mid x).`,
            annotation: [
              "같은 x에 target이 다른 y를 붙인다.",
              "input만 가깝게 맞추는 alignment로는 못 고치고",
              "오히려 다른 class를 섞을 수 있다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "P_s,P_t",
            name: "source·target distribution",
            description:
              "Pretraining/학습 환경과 실제 deployment 환경의 확률 분포다.",
          },
          {
            symbol: "P(x)",
            name: "input marginal",
            description:
              "Label은 보지 않은 sensor·style·language·device input의 빈도다.",
          },
          {
            symbol: "P(y)",
            name: "label prior",
            description: "각 class나 outcome이 나타나는 비율이다.",
          },
          {
            symbol: "P(y|x)",
            name: "label mechanism",
            description:
              "같은 input x에서 target y가 정해지는 조건부 관계다.",
          },
        ]}
        assumptions={[
          "세 shift 정의는 진단을 위한 이상화이고, 현실에서는 여러 변화가 한꺼번에 일어날 수 있다.",
          "Label shift 보정에는 class-conditional input P(x|y)가 안정적이라는 강한 가정이 필요하다.",
          "Target label이 전혀 없으면 concept shift를 직접 검증하기 어렵다.",
        ]}
        interpretation="Input만 가깝게 만드는 representation alignment는 P(y|x)가 다른 concept shift를 풀지 못하고, 오히려 서로 다른 class를 섞을 수 있다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>가장 단순한 target validation이 먼저</h3>
        <p>
          시간·지역·device처럼 실제 deployment의 축으로 holdout을 만들어 fixed·partial·full baseline을 비교하고, preprocessing과 normalization mismatch부터 고친다.
        </p>
        <p>
          그러고도 성능이 모자라는데 unlabeled target data가 있다면 domain-adaptive나 task-adaptive continued pretraining을 시험해 볼 수 있다. General-domain capability를 지켜야 한다면 source regression set도 함께 평가한다.
        </p>
        <div
          id="paper-dapt"
          className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
        >
          <p className="text-xs font-bold text-primary">
            논문 읽기 · Don’t Stop Pretraining
          </p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Gururangan 등은 DAPT와 TAPT를 네 domain·여덟 classification task에서 비교했다. DAPT는 RoBERTa를 biomedical, computer science, news, reviews의 unlabeled corpus에서 이어서 pretraining하는 방식이고, TAPT는 task corpus를 쓴다.
          </p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            이 결과가 말해 주는 것은 continued pretraining이 조건에 따라 효과를 낸다는 데까지다. 모든 modality와 domain에서 gain이 보장되지는 않는다.
          </p>
          <a
            className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
            href="https://aclanthology.org/2020.acl-main.740/"
            target="_blank"
            rel="noreferrer"
          >
            DAPT·TAPT의 data와 실험 범위 보기
          </a>
        </div>
        <h3>Representation alignment에도 필요한 label 보존 가정</h3>
        <p>
          DANN은 source task label은 맞히면서 source와 target domain은 구분하기 어려운 representation을 학습한다. 그런데 domain을 지우는 feature가 target label에도 필요한 정보라면 negative transfer가 생길 수 있다.
        </p>
        <p>
          Pseudo-label self-training도 confidence와 class coverage, error amplification을 추적하고, labeled target holdout에서 adaptation 전후를 비교한다.
        </p>
      </div>
      <div className="not-prose my-8">
        <NegativeTransferGuardrailViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Negative transfer는 “adaptation을 했는데 기대만큼 오르지 않았다”는 막연한 말이 아니라, 기준선보다 중요한 평가축이 나빠진 경우를 가리킨다. 가령 target accuracy가 0.82에서 0.84로 올라도 source regression accuracy가 0.90에서 0.75로 떨어지고 운영 guardrail이 0.88이라면 배포 후보로 받을 수 없다.
        </p>
        <p>
          그래서 target slice와 source regression, calibration의 rollback threshold는 adaptation 전에 정해 둔다. 평균 하나에 손실이 가려지지 않게 하려는 것이다.
        </p>
        <div
          id="paper-dann"
          className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
        >
          <p className="text-xs font-bold text-primary">
            논문 읽기 · Domain-Adversarial Training
          </p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            DANN은 labeled source와 unlabeled target을 함께 써서 gradient reversal로 feature를 학습한다. 이 feature는 source task에는 discriminative하면서 domain classifier에는 indistinguishable해야 한다.
          </p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            다만 논문이 검증한 조건은 sentiment, image classification, person re-identification이다. 그 조건을 넘어 class-conditional alignment까지 보장된다고 읽어서는 안 된다.
          </p>
          <a
            className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
            href="https://www.jmlr.org/papers/v17/15-239.html"
            target="_blank"
            rel="noreferrer"
          >
            Gradient reversal objective와 benchmark 범위 보기
          </a>
        </div>
      </div>
    </section>
  );
}
