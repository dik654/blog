import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import ModelChoiceViz from "./viz/ModelChoiceViz";
import MaseViz from "./viz/MaseViz";

export default function Applications() {
  return (
    <section id="applications" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">같은 시점에서 예측한 결과를 비교해 모델을 고른다</h2>
      <ModelChoiceViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
            Random split이나 train fitted value로는 미래 성능을 판단할 수 없다. Forecast origin을 앞으로 이동시키며 매번 그 이전 데이터로
            preprocessing과 model을 다시 fit한 뒤 실제 운영 horizon을 예측한다. 한 번의 holdout은 우연히 쉬운 계절이나 구조 변화에 걸릴 수 있으므로 여러
            origin과 여러 series에서 error 분포를 본다.
          </p>
        <p><a href="https://otexts.com/fpp3/tscv.html" target="_blank" rel="noreferrer">Forecasting: Principles and Practice의 time-series cross-validation</a>과 <a href="https://doi.org/10.1016/S0169-2070(00)00065-0" target="_blank" rel="noreferrer">Tashman의 out-of-sample evaluation 연구</a>는 rolling origin, coefficient recalibration과 여러 test period를 구분한다. Production에서 매일 refit한다면 backtest도 매일 refit하고, 고정 model을 한 달 쓰면 그 조건을 그대로 평가해야 한다.</p>
      </div>
      <div id="paper-forecast-evaluation" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">논문 읽기 · Out-of-sample forecast evaluation</p>
        <p className="mt-2 text-sm font-semibold">Out-of-sample Tests of Forecasting Accuracy</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Tashman은 forecast origin·lead time·estimation window와 recalibration 주기를 분리해 실제 예측 순서를 재현하는 평가 설계를
          정리했다. 운영 때의 refit·horizon 조건을 backtest에 그대로 명시해야 accuracy estimate를 해석할 수 있다는 근거가 된다. 다만 특정 rolling scheme
          하나가 모든 series에 최선이라는 주장까지 담고 있지는 않다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://doi.org/10.1016/S0169-2070(00)00065-0" target="_blank" rel="noreferrer">원 논문의 origin·window·recalibration 구분 보기</a>
      </div>
      <MaseViz />
      <ExplainedFormula
        question="단위와 크기가 다른 여러 series의 MAE를 naive forecast와 어떻게 비교할까?"
        idea={<>MASE는 test absolute error를 train 구간에서 m step 전 값을 그대로 쓴 seasonal-naive 예측의 평균 absolute error로 나눈다(m=1이면 한 step 전 값을 쓰는 naive). 원 단위를 제거하면서 단순 기준선 대비 난도를 함께 반영한다.</>}
        formula={String.raw`\operatorname{MASE}=\frac{\frac1N\sum_{i=1}^{N}|y_i-\hat y_i|}{\frac1{T-m}\sum_{t=m+1}^{T}|y_t-y_{t-m}|}`}
        annotatedFormula={String.raw`\operatorname{MASE}=\frac{\underbrace{\frac1N\sum_{i=1}^{N}|y_i-\hat y_i|}_{\text{test MAE}}}{\underbrace{\frac1{T-m}\sum_{t=m+1}^{T}|y_t-y_{t-m}|}_{\text{train seasonal-naive 오차}}}`} mobileFormula={String.raw`\begin{gathered}\operatorname{MASE}\\[8pt]=\frac{\underbrace{\frac1N\sum_{i=1}^{N}|y_i-\hat y_i|}_{\text{test MAE}}}{\underbrace{\frac1{T-m}\sum_{t=m+1}^{T}|y_t-y_{t-m}|}_{\text{train seasonal-naive 오차}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\frac1N\sum_{i=1}^{N}|y_i-\hat y_i|`, annotation: ["test 구간 N개 예측의 평균 absolute error","원 단위가 남아 있는 MAE"] },
          { expression: String.raw`\frac1{T-m}\sum_{t=m+1}^{T}|y_t-y_{t-m}|`, annotation: ["m step 전 값을 그대로 쓴 seasonal-naive의","train 구간 평균 오차로 나눠 단위를 지움","결과가 1 미만이면 naive보다 오차가 작음"] },
        ]}
        terms={[
          { symbol: "N", name: "test forecasts", description: "모든 평가 origin·horizon에서 집계한 예측 error 수다." },
          { symbol: "T", name: "training length", description: "분모를 계산하는 해당 fold의 train 관측 수다." },
          { symbol: "m", name: "seasonal period", description: "Hourly weekly seasonality라면 보통 168이며 non-seasonal naive는 1을 쓴다." },
        ]}
        assumptions={["분모는 test가 아니라 각 fold의 train 구간으로만 계산한다.", "상수 series처럼 naive error가 0인 경우의 예외 처리를 미리 정한다."]}
        interpretation="MASE가 1보다 작으면 선택한 seasonal-naive scale보다 평균 absolute error가 작다. 다만 이는 같은 fold·aggregation 계약에서의 해석이므로, horizon별 failure와 tail risk를 감추지 않도록 MAE·RMSE·coverage도 함께 본다."
      />
      <div id="paper-mase" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">논문 읽기 · Scale-free forecast error</p>
        <p className="mt-2 text-sm font-semibold">Another Look at Measures of Forecast Accuracy</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          자료마다 단위가 다르거나 값이 0일 때, 또 학습에 쓰지 않은 구간에서 예측을 비교할 때 백분율 오차에 어떤 문제가 생길까? Hyndman과 Koehler는 이런 문제를 짚고 평균 절대 오차를 학습 구간의 단순 예측 오차로 나눈 MASE를 제안했다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          같은 시계열에서 계절 주기와 학습 구간을 맞춰야 한다. 분모가 0이면 MASE를 구할 수 없다. 예측 거리에 따른 위험과 한쪽으로 치우치는 정도, 예측 구간이 실제 값을 기대한 비율로 담는지는 따로 확인한다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://doi.org/10.1016/j.ijforecast.2006.03.001" target="_blank" rel="noreferrer">원 논문의 metric 비교와 MASE 정의 보기</a>
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>표본 수 외에 어떤 조건에서 LSTM이 적합할까?</h3>
        <p>
          관측값이 하나씩 들어올 때마다 상태를 갱신하려면 LSTM이 유용하다. 여러 시계열에 공통으로 나타나는 비선형 변화도 학습할 수 있다. 다만 긴 구간을 병렬로 학습하기 어렵고 상태를 오래 보존하면 대상이 바뀌는 시점과 자료 분포의 변화에 주의해야 한다.
        </p>
        <p>
          “10만 건 이하면 LSTM”처럼 관측값 개수만으로 고를 수는 없다. 시계열이 몇 개인지, 얼마나 자주 값이 들어오는지, 몇 시점 뒤를 예측할지 살핀다. 실제 예측할 때 어떤 입력과 이전 상태를 쓸 수 있는지도 확인한다.
        </p>
        <p>
          여러 장기 예측 시험에서 단순한 선형 모델인 DLinear가 당시의 트랜스포머 계열을 앞섰다. PatchTST는 연속 시점을 묶고 채널별로 독립적으로 처리해 좋은 결과를 얻었다.
        </p>
        <p>
          평가 절차를 바꾸거나 모델에 어떤 가정을 담느냐에 따라 순위가 달라질 수 있다. 어느 구조가 늘 우월하다고 단정할 수 없다. 셀프 어텐션의 계산은 <Link to="/cs/ai/attention-theory">어텐션 이론</Link>에서 이어서 본다.
        </p>
        <p>결론적으로 LSTM의 채택 근거는 이름이나 parameter 수가 아니라, naive·seasonal naive·<Link to="/cs/ai/arima">ARIMA</Link>·단순 learned baseline을 같은 origin과 latency·memory budget에서 일관되게 이기는지에 있다. 평균 점수가 좋아도 구조 변화 구간이나 중요한 horizon에서 실패한다면 운영 모델로는 부족하다.</p>
        <p>
          배포 전에는 같은 시점에서 시작한 두 예측의 오차를 한 쌍으로 비교한다. 쌍을 유지해 다시 뽑는 부트스트랩을 쓰거나 시계열별 오차 분포를 살핀다. MASE와 MAE, 예측 구간이 실제 값을 담은 비율을 기록하고 지연 시간의 95백분위수(p95)와 최대 메모리 사용량도 잰다.
        </p>
        <p>
          중요한 예측 거리와 사건별 구간에서 필수 기준을 통과한 모델을 일부 요청에만 먼저 적용한다. 오차나 구간 포함률, 상태 초기화 위반이 허용 범위를 벗어나면 이전 모델과 그 모델에 맞는 변환 설정으로 함께 되돌린다.
        </p>
      </div>
      <div id="paper-dlinear" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">논문 읽기 · 단순 learned baseline</p>
        <p className="mt-2 text-sm font-semibold">Are Transformers Effective for Time Series Forecasting?</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Zeng 등의 DLinear는 입력을 추세와 나머지로 나눈 뒤 각각에 단순한 선형 변환을 적용한다. 같은 장기 예측 시험에서 이 모델과 복잡한 모델을 겨뤄 보니 평가 절차가 결과에 큰 영향을 미쳤다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          논문에서 사용한 자료, 과거를 읽는 길이, 예측 거리와 정규화 조건까지가 근거의 범위다. 모든 시계열과 운영 환경에서 선형 모델이 LSTM이나 트랜스포머보다 낫다는 결론은 내릴 수 없다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://arxiv.org/abs/2205.13504" target="_blank" rel="noreferrer">원 논문의 DLinear 구조와 비교 조건 보기</a>
      </div>
      <div id="paper-patchtst" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">논문 읽기 · Patch-based Transformer</p>
        <p className="mt-2 text-sm font-semibold">A Time Series is Worth 64 Words</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Nie 등이 제안한 PatchTST는 연속한 여러 시점을 패치 토큰 하나로 묶고 인코더가 각 채널을 독립적으로 처리하게 한다. 긴 과거를 입력할 때 토큰 수와 각 토큰이 나타내는 내용이 함께 달라진다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          논문이 보고한 장기 예측 결과는 해당 다변량 자료와 패치 구성, 정규화 및 학습 조건에서 나왔다. 채널 간 상호작용이 언제나 불필요하다거나 실시간 지연도 줄어든다고 볼 수 없다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://arxiv.org/abs/2211.14730" target="_blank" rel="noreferrer">원 논문의 patching·channel independence·실험 보기</a>
      </div>
    </section>
  );
}
