import ExplainedFormula from "@/components/ui/explained-formula";
import NumericViz from "./viz/NumericViz";

export default function Numeric() {
  return (
    <section id="numeric" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        수치형 변환은 값의 단위를 모델이 거리를 읽는 방식에 맞춘다
      </h2>
      <div className="not-prose my-8"><NumericViz /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          소득 5,000만 원과 연체 횟수 2회를 그대로 한 vector에 넣으면 숫자 크기가 크게 어긋난다. 거리 기반 모델, regularized linear model, 신경망의 gradient는 이 scale 차이에 영향을 받지만 tree는 보통 threshold의 순서만 쓰기 때문에 그만큼 민감하지 않다. Scaling은 분포를 예쁘게 다듬는 의식이 아니라 model geometry와 optimizer가 좌표를 다루는 방식을 조정하는 선택이다.
        </p>
      </div>

      <ExplainedFormula
        question="Standardization은 숫자를 무엇으로 바꾸며, 왜 validation 평균을 쓰면 안 될까?"
        idea={<>Training fold의 평균을 원점으로 삼고 표준편차를 눈금 한 칸의 크기로 삼는다. Validation 값은 이렇게 이미 정해진 자로 재야 한다. Validation까지 넣어 자를 다시 만들면 평가 대상의 분포를 미리 본 셈이 된다.</>}
        formula={String.raw`z_i=\frac{x_i-\mu_{\mathrm{train}}}{\sigma_{\mathrm{train}}}`}
        annotatedFormula={String.raw`z_i=\underbrace{\frac{x_i-\mu_{\mathrm{train}}}{\sigma_{\mathrm{train}}}}_{\text{training 평균에서 몇 표준편차 떨어졌는가}}`} mobileFormula={String.raw`z_i=\underbrace{\frac{x_i-\mu_{\mathrm{train}}}{\sigma_{\mathrm{train}}}}_{\substack{\text{training 평균에서}\\[2pt]\text{몇 표준편차 떨어졌는가}}}`}
        operations={[
          { expression: String.raw`x_i-\mu_{\mathrm{train}}`, annotation: ["Raw value에서 training fold 평균을 빼 중심을 0으로 옮긴다."] },
          { expression: String.raw`\frac{x_i-\mu_{\mathrm{train}}}{\sigma_{\mathrm{train}}}`, annotation: ["Centered value를 training 표준편차로 나눠 한 칸의 크기를 맞춘다."] },
        ]}
        terms={[
          { symbol: "x_i", name: "raw value", description: "원래 단위를 가진 i번째 관측값이다." },
          { symbol: "μ_train", name: "training mean", description: "지금의 training fold에서만 계산한 중심이다." },
          { symbol: "σ_train", name: "training standard deviation", description: "지금의 training fold의 변동 크기이며, 0이면 상수를 따로 처리하는 규칙이 필요하다." },
          { symbol: "z_i", name: "standardized coordinate", description: "Training 평균에서 표준편차 몇 배만큼 떨어졌는지를 나타내는 무차원 값이다." },
        ]}
        assumptions={["같은 column의 train·validation·serving 값은 같은 물리적·업무 단위를 쓴다.", "Training variance가 0에 가깝지 않고 결측 처리 순서가 고정돼 있다.", "평균과 표준편차가 배포 분포에서도 뜻있는 기준인지 drift로 확인한다."]}
        interpretation="Standardization이 이상값을 없애 주지는 않는다. 극단값 때문에 μ와 σ가 크게 움직인다면 median과 IQR을 쓰는 RobustScaler, clipping, 원인 조사를 따로 후보에 올린다."
      />


      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>Log transform에는 기준 단위가 필요하다</h3>
        <p>
          오른쪽 꼬리가 긴 거래액은 큰 값 사이의 간격을 줄이면 관계가 단순해지기도 한다. 다만 단위가 있는 값에 바로 log를 취한다는 말은 엄밀하지 않다. 가령 원 단위를 1만 원으로 정했다면
          <code> log(1 + amount / 10,000원)</code>처럼 먼저 무차원 비율을 만들고, 0·음수·환불의 의미와 inverse transform을 함께 기록한다. 원래 통화 단위의 MAE와 transformed-space loss는 서로 다른 지표다.
        </p>
        <h3>결측, clipping, binning은 저마다 다른 결정을 담는다</h3>
        <p>
          결측 대치는 관측되지 않은 값을 무엇으로 나타낼지 정하는 일이고, clipping은 측정 오류나 정책상 상한을 다루는 일이다. 비었다는 사실이 업무 과정 자체를 드러낼 수 있다면 대치값과 함께 missing indicator를 둔다.
        </p>
        <p>
          Binning은 연속값을 구간 결정으로 바꾼다. 세율처럼 진짜 경계가 있으면 쓸모 있지만, 임의로 그은 경계는 바로 옆의 가까운 두 값을 전혀 다른 category로 갈라 정보를 잃게 할 수 있다.
        </p>
        <p>
          통계와 경계는 모두 fold 안에서 fit하고 validation의 residual과 slice를 확인한다.
        </p>
      </div>
    </section>
  );
}
