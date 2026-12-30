import ExplainedFormula from "@/components/ui/explained-formula";
import LeakageBoundaryViz from "./viz/LeakageBoundaryViz";
import RollingFoldViz from "./viz/RollingFoldViz";
import PinballLossViz from "./viz/PinballLossViz";

export default function Training() {
  return (
    <section id="training" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">미래 정보가 섞였는지는 각 정보를 알 수 있었던 시점으로 판단한다</h2>
      <LeakageBoundaryViz />
      <RollingFoldViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          시계열 전체로 정규화 기준을 정하면 미래 구간의 값이 학습에 섞인다. 관측 구간을 겹쳐 만든 뒤 무작위로 나눠도 미래의 정답이 학습 자료에 들어갈 수 있다.
        </p>
        <p className="leading-7">
          원래 시간축에 먼저 기준선을 긋는다. 기준 시점을 옮길 때마다 해당 학습 구간만 써서 결측값 처리 방식과 정규화 기준을 정하고 특성을 고른다.
        </p>
        <p className="leading-7">
          검증 첫 시점에서 바로 앞의 L개 관측값을 읽어도 된다. 이 값은 이미 알고 있는 과거다. 아직 관측하지 않은 미래 구간의 통계까지 미리 쓰면 안 된다.
        </p>
      </div>
      <ExplainedFormula
        question="Validation의 크기와 평균을 보지 않고 feature scale을 어떻게 맞출까?"
        idea={<>각 rolling fold에서 train 구간의 평균과 표준편차만 추정하고, 그 고정된 parameter를 validation·test에 그대로 적용한다.</>}
        formula={String.raw`z_t=\frac{x_t-\mu_{\mathrm{tr}}}{\sigma_{\mathrm{tr}}}`}
        annotatedFormula={String.raw`z_t=\frac{x_t-\overbrace{\mu_{\mathrm{tr}}}^{\text{train 구간 평균}}}{\underbrace{\sigma_{\mathrm{tr}}}_{\text{train 구간 표준편차}}}`}
        operations={[
          { expression: String.raw`\frac{x_t-\mu_{\mathrm{tr}}}{\sigma_{\mathrm{tr}}}`, annotation: ["관측값에서 forecast origin 이전 train 구간의","평균을 빼고 그 표준편차로 나눈다.","validation·test에도 이 train 통계를 고정해 쓴다"] },
        ]}
        terms={[
          { symbol: "x_t", name: "raw feature", description: "시간 t에 실제로 관측된 feature 값이다." },
          { symbol: "\\mu_{\\mathrm{tr}}", name: "training mean", description: "현재 fold의 forecast origin 이전 구간으로만 추정한다." },
          { symbol: "\\sigma_{\\mathrm{tr}}", name: "training scale", description: "0에 가까운 variance와 outlier 처리 규칙도 train에서 정한다." },
        ]}
        assumptions={["Production에서 이용 가능한 refit 주기와 history 범위를 validation에서도 동일하게 재현한다.", "Global model은 series별 scaling인지 전체 training panel scaling인지 명시한다."]}
        interpretation="Validation 값이 train 범위를 벗어나 z가 크게 나오는 것은 누출이 아니라 distribution shift의 신호다. 이를 validation 자체 통계로 다시 정규화하면 운영에서 알 수 없는 정보를 쓰게 된다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>손실 함수에 따라 어떤 대표값이나 분포를 예측할지가 달라진다</h3>
        <p>MSE를 최소화한 point forecast가 겨냥하는 것은 조건부 평균이고, MAE라면 조건부 중앙값이다. 수요처럼 비대칭 비용이 있거나 prediction interval이 필요하면 여러 quantile의 pinball loss나 명시적인 likelihood를 사용한다. Horizon별 중요도가 다르면 평균 하나로 뭉개지 말고 weight와 horizon별 error를 함께 공개한다.</p>
      </div>
      <PinballLossViz />
      <ExplainedFormula
        question="서로 다른 horizon과 비대칭 비용을 하나의 학습 objective로 어떻게 표현할까?"
        idea={<>Horizon h마다 업무 중요도 wₕ를 두고, quantile τ보다 실제값이 큰지 작은지에 따라 다른 기울기의 pinball loss를 적용한다.</>}
        formula={String.raw`\begin{aligned}\mathcal L_\tau&=\frac1H\sum_{h=1}^{H}w_h\rho_\tau(y_{t+h}-\hat q_{\tau,t+h})\\\rho_\tau(u)&=u\bigl(\tau-\mathbb 1[u<0]\bigr)\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\mathcal L_\tau&=\frac1H\sum_{h=1}^{H}\underbrace{w_h}_{\text{horizon 중요도}}\rho_\tau(\underbrace{y_{t+h}-\hat q_{\tau,t+h}}_{\text{실제−quantile 예측}})\\\rho_\tau(u)&=\underbrace{u\bigl(\tau-\mathbb 1[u<0]\bigr)}_{\text{과소·과대에 다른 기울기}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\mathcal L_\tau\\[8pt]=\frac1H\sum_{h=1}^{H}\underbrace{w_h}_{\substack{\text{horizon}\\[2pt]\text{중요도}}}\\[8pt]\rho_\tau(\underbrace{y_{t+h}-\hat q_{\tau,t+h}}_{\substack{\text{실제−quantile}\\[2pt]\text{예측}}})\\[8pt]\rho_\tau(u)=\underbrace{u\bigl(\tau-\mathbb 1[u<0]\bigr)}_{\text{과소·과대에 다른 기울기}}\end{gathered}`}
        operations={[
          { expression: String.raw`\frac1H\sum_{h=1}^{H}w_h\rho_\tau(y_{t+h}-\hat q_{\tau,t+h})`, annotation: ["horizon h마다 실제값과 τ-quantile 예측의 차이에","pinball loss를 매기고 업무 중요도 w_h로 가중해","H개 horizon 평균을 낸다."] },
          { expression: String.raw`u\bigl(\tau-\mathbb 1[u<0]\bigr)`, annotation: ["실제가 예측보다 크면(u>0) 기울기 τ, 작으면","기울기 1−τ로 비용을 준다. τ=0.9면 과소 예측을","9배 비싸게 쳐 0.9 quantile(90번째 백분위수)로 끌어올린다"] },
        ]}
        terms={[
          { symbol: "\\tau", name: "quantile level", description: "0.5는 조건부 median, 0.9는 0.9 quantile(90번째 백분위수)를 겨냥한다." },
          { symbol: "w_h", name: "horizon weight", description: "가까운 시점 또는 특정 운영 구간의 중요도를 반영한다." },
          { symbol: "\\rho_\\tau", name: "pinball loss", description: "과소·과대 예측에 서로 다른 선형 비용을 준다." },
        ]}
        assumptions={["Quantile별 output이 교차하지 않는지 별도로 확인한다.", "Loss weight를 바꾸면 평가 목표도 달라지므로 사전에 고정한다."]}
        interpretation="Point RMSE가 좋아도 interval coverage가 맞는다는 뜻은 아니다. 여러 quantile을 예측했다면 empirical coverage와 interval width를 rolling origin별로 함께 측정한다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>기울기의 크기를 제한해도 문제가 생긴 원인은 따로 확인해야 한다</h3>
        <p>
          긴 수열을 학습할 때 기울기의 크기를 제한하면 기울기가 폭증하는 현상을 줄일 수 있다. <code>max_norm=1.0</code>을 모든 자료에 적용하기는 어렵다. 제한 전의 크기와 잘린 비율부터 기록한다.
        </p>
        <p>
          거의 매 단계에서 잘리면 학습률과 초기화 방식, 수열 길이와 손실의 크기 배율을 다시 살핀다. 저장한 모델 중 하나를 고를 때는 미리 정해 둔 검증 시점의 목표 지표를 쓴다. 학습 손실만으로 고르지 않는다.
        </p>
      </div>
    </section>
  );
}
