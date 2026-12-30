import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FreezingViz from "./viz/FreezingViz";
import { TL_FREEZE } from "./viz/sectionHeads.shorts";
import BufferDriftViz from "./viz/BufferDriftViz";
import ResumeParityViz from "./viz/ResumeParityViz";

export default function Freezing() {
  return (
    <section id="freezing" className="mb-16 scroll-mt-20" data-teach-level="2">
      <h2 className="mb-6 text-2xl font-bold">
        “Backbone을 고정했다”는 말, 세 가지 state가 다 멈췄는지의 문제
      </h2>
      <div className="not-prose my-8">
        <ShortExplainer spec={TL_FREEZE} />
      </div>
      <div className="not-prose my-8">
        <FreezingViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          첫째, <code>requires_grad=False</code>로 parameter gradient를 만들지 않는다. 둘째, frozen parameter가 optimizer param group에 들어 있지 않은지 확인한다.
        </p>
        <p>
          셋째, BatchNorm running mean·variance처럼 gradient가 아닌 module buffer를 train mode에서 바뀌게 둘지 정한다. 이 셋을 구분하지 않으면 weight는 그대로인데 prediction이 달라지는 “부분 고정”이 생긴다.
        </p>
      </div>
      <ExplainedFormula
        question="Layer별로 parameter update를 허용하거나 막는 규칙을 어떻게 표시할까?"
        idea={
          <>
            Layer ℓ의 trainable mask mℓ을 0 또는 1로 둔다. 0이면 gradient가 있어도 update는 0이고, 1이면 해당 param group의 learning rate로 움직인다.
          </>
        }
        formula={String.raw`\begin{aligned}\theta_{\ell}^{(t+1)}&=\theta_{\ell}^{(t)}-m_{\ell}\eta_{\ell}g_{\ell}^{(t)},\\m_{\ell}&\in\{0,1\}.\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\theta_{\ell}^{(t+1)}&=\theta_{\ell}^{(t)}-\underbrace{m_{\ell}}_{\text{frozen이면 0}}\underbrace{\eta_{\ell}g_{\ell}^{(t)}}_{\text{group lr × update 방향}},\\m_{\ell}&\in\{0,1\}.\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\theta_{\ell}^{(t+1)}=\theta_{\ell}^{(t)}\\[8pt]{}-\underbrace{m_{\ell}}_{\text{frozen이면 0}}\underbrace{\eta_{\ell}g_{\ell}^{(t)}}_{\substack{\text{group lr ×}\\[2pt]\text{update 방향}}},\\[9pt]m_{\ell}\in\{0,1\}.\end{gathered}`}
        operations={[
          {
            expression: String.raw`m_{\ell}\eta_{\ell}g_{\ell}^{(t)}`,
            annotation: [
              "layer ℓ의 param group lr η와 optimizer가",
              "보정한 방향 g를 곱한 한 step 이동량에",
              "mask를 곱한다. frozen layer는 m=0이라 0",
            ],
          },
          {
            expression: String.raw`\theta_{\ell}^{(t)}-m_{\ell}\eta_{\ell}g_{\ell}^{(t)},`,
            annotation: [
              "m=1인 layer만 현재 weight에서 이동량을 빼",
              "갱신된다. m=0이면 gradient가 흘러도",
              "weight decay까지 포함해 θ가 그대로다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "θ_ℓ",
            name: "layer parameters",
            description:
              "Backbone block이나 새 head가 가진 학습 weight다.",
          },
          {
            symbol: "m_ℓ",
            name: "trainable mask",
            description: "Frozen layer는 0, update를 허용한 layer는 1이다.",
          },
          {
            symbol: "η_ℓ",
            name: "group learning rate",
            description: "Layer group별 optimizer step 크기다.",
          },
          {
            symbol: "g_ℓ",
            name: "optimizer direction",
            description:
              "SGD gradient, 또는 optimizer state가 보정한 update direction이다.",
          },
        ]}
        assumptions={[
          "Optimizer param groups는 mℓ=1인 parameter와 정확히 일치한다.",
          "Weight decay 같은 optimizer update도 frozen parameter에는 적용되지 않는다.",
          "Unfreeze할 때 optimizer state를 새로 만들지 이어 쓸지 stage contract에 기록한다.",
        ]}
        interpretation="Freezing은 gradient를 작게 만드는 regularization이 아니라, 해당 parameter의 update 경로를 닫는 구조적 선택이다."
      />
      <ExplainedFormula
        question="Weight가 frozen이어도 BatchNorm의 output이 달라질 수 있는 이유는 무엇일까?"
        idea={
          <>
            Train mode의 BatchNorm은 현재 batch mean을 running mean에 섞는다. Affine weight γ·β의 gradient를 꺼도 running buffer μrun은 parameter가 아니어서 계속 바뀔 수 있다.
          </>
        }
        formula={String.raw`\mu_{\mathrm{run}}^{(t+1)}=(1-\alpha)\mu_{\mathrm{run}}^{(t)}+\alpha\mu_{\mathrm{batch}}^{(t)}`}
        annotatedFormula={String.raw`\mu_{\mathrm{run}}^{(t+1)}=\underbrace{(1-\alpha)\mu_{\mathrm{run}}^{(t)}}_{\text{이전 buffer 90\%}}+\underbrace{\alpha\mu_{\mathrm{batch}}^{(t)}}_{\text{이번 batch 평균 10\%}}`} mobileFormula={String.raw`\begin{gathered}\mu_{\mathrm{run}}^{(t+1)}=\underbrace{(1-\alpha)\mu_{\mathrm{run}}^{(t)}}_{\text{이전 buffer 90\%}}\\[8pt]{}+\underbrace{\alpha\mu_{\mathrm{batch}}^{(t)}}_{\text{이번 batch 평균 10\%}}\end{gathered}`}
        operations={[
          {
            expression: String.raw`(1-\alpha)\mu_{\mathrm{run}}^{(t)}`,
            annotation: [
              "train mode의 BatchNorm이 evaluation용",
              "running mean buffer를 (1−α)만큼 남긴다.",
              "α=0.1이면 이전 값의 90%",
            ],
          },
          {
            expression: String.raw`\alpha\mu_{\mathrm{batch}}^{(t)}`,
            annotation: [
              "현재 micro-batch 평균을 α만큼 섞는다.",
              "buffer 0에서 batch mean 10, 20을 보면",
              "0.9×0+0.1×10=1, 0.9×1+0.1×20=2.9로 움직인다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "μ_run",
            name: "running mean buffer",
            description:
              "Evaluation 때 normalization에 쓰는 이동 평균이고, 일반 parameter gradient와는 별개다.",
          },
          {
            symbol: "μ_batch",
            name: "current batch mean",
            description:
              "Train mode에서 현재 micro-batch activation으로 계산한 평균이다.",
          },
          {
            symbol: "α",
            name: "BatchNorm update weight",
            description:
              "현재 batch statistic을 running state에 반영하는 비율이다.",
          },
        ]}
        assumptions={[
          "해당 module이 BatchNorm 계열이고 train mode에서 running statistics를 추적한다고 둔다.",
          "Framework의 momentum 표기 방향을 확인한다.",
          "Micro-batch가 작으면 batch statistic의 noise가 커질 수 있다.",
        ]}
        interpretation="Fixed feature extractor를 원한다면 parameter flag만으로는 모자라고, backbone의 module mode와 buffer 전후 checksum까지 검사한다."
      />
      <div className="not-prose my-8">
        <BufferDriftViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Running mean을 0에서 시작하고 α=0.1로 두 batch mean 10과 20을 관측하면, 첫 값은 0.9×0+0.1×10=1이고 둘째 값은 0.9×1+0.1×20=2.9다. Weight checksum이 같다는 것만으로 “완전히 frozen”이라고 판정하면 이 buffer 변화를 놓친다. 그래서 parameter·buffer·prediction checksum을 함께 비교한다.
        </p>
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>Gradual unfreezing은 검증할 후보일 뿐 보편 규칙은 아니다</h3>
        <p>
          Head-only에서 upper block, full model 순으로 여는 방식은 늘어난 자유도가 어디서 이득을 만드는지 추적하기 좋다. 대신 stage마다 optimizer membership과 state initialization, LR와 warmup이 바뀌므로 stage별 기록을 따로 남긴다.
        </p>
        <p>
          Modern architecture에 target data까지 충분하다면, 처음부터 안정적으로 full fine-tuning을 하는 편이 오히려 단순할 수도 있다.
        </p>
      </div>
      <div className="not-prose my-8">
        <ResumeParityViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Resume test는 unfreeze 경계 직전에 checkpoint를 저장하면서 시작한다. 연속 실행과 새 process에서 복원한 실행에 같은 다음 batch를 넣고 LR trace·optimizer membership·buffer와 다음 parameter를 비교한다. 이 parity가 없으면 stage의 gain인지 복원 오류인지 가릴 수 없다.
        </p>
      </div>
    </section>
  );
}
