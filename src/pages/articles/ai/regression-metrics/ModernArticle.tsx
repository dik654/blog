import ShortExplainer from "@/components/viz/ShortExplainer";
import { RG_INTERVAL } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import {
  RegressionMetricLocator,
  RegressionMetricReturn,
} from "../shared/MetricDecisionPathLocator";
import RegressionMetricDecisionViz from "./RegressionMetricDecisionViz";
import ResidualCostViz from "./ResidualCostViz";
import CostCurveViz from "./CostCurveViz";

export default function RegressionMetricsArticle() {
  return (
    <div className="space-y-16">
      <RegressionMetricLocator />

      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">오차를 비용으로 바꾸면 좋은 예측도 바뀐다</h2>
        <RegressionMetricDecisionViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            배송 지연 네 건이 <code>[0, 0, 0, 100]</code>분이라고 하자. 세 건은 제시간에 도착했고 한 건만 100분 늦었다는 설명용 사례다. 이 글의 수치는 모두 계산을 잇기 위해 가정한 것이며 실제 서비스의 측정값이 아니다.
          </p>
          <p>
            예측값을 0분으로 두면 세 건은 정확히 맞히고 마지막 한 건에서 100분을 틀린다. 25분으로 두면 네 건을 모두 조금씩 틀리는 대신 가장 큰 오차가 75분으로 줄어든다. MAE는 앞의 예측을, RMSE는 뒤의 예측을 더 낫다고 보는데, 같은 잔차에 서로 다른 비용을 붙이기 때문이다.
          </p>
        </div>
        <ContentBoundary article="regression-metrics" />
        <TermBreakdown
          title="수치 예측 하나를 평가하는 네 요소"
          items={[
            {
              term: "실제값 y",
              description: "관측된 결과와 그 단위다.",
              example: "배송 지연 100분",
              boundary: "검열이 있거나 정답이 늦게 확정된다면 관측값의 뜻부터 다시 정한다.",
            },
            {
              term: "예측값 ŷ",
              description: "모델이 같은 단위로 내놓은 수 하나다.",
              example: "예상 지연 25분",
              boundary: "로그값을 예측했다면 원래 단위로 되돌리는 규칙도 평가 계약에 넣는다.",
            },
            {
              term: "잔차 r",
              description: "실제값에서 예측값을 뺀, 방향이 있는 오차다.",
              example: "100−25=+75분",
              boundary: "절댓값과 제곱은 잔차 자체가 아니라 잔차에 붙인 비용이다.",
            },
            {
              term: "예측 구간 [L,U]",
              description: "결과 하나가 들어올 것이라고 내놓은 아래·위 경계다.",
              example: "지연 [0분, 30분]",
              boundary: "모수의 신뢰구간과 개별 결과의 예측 구간은 구분한다.",
            },
          ]}
        />
      </section>

      <section id="residual-penalty" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">MAE는 크기를 더하고 RMSE는 먼저 제곱한다</h2>
        <ResidualCostViz />
        <ExplainedFormula
          question="예측값을 0분에서 25분으로 바꾸면 두 지표는 어떻게 달라질까?"
          idea={
            <p>
              배송마다 잔차부터 만든다. MAE는 절댓값을 평균하고, RMSE는 제곱값을 평균한 다음 제곱근을 취한다. 그래서 100분짜리 오차 하나가 MAE 합에는 100만큼 들어가지만 제곱 오차 합에는 10,000만큼 들어간다.
            </p>
          }
          formula={String.raw`r_i=y_i-\hat y_i,\quad \mathrm{MAE}=\frac1n\sum_i|r_i|,\quad \mathrm{RMSE}=\sqrt{\frac1n\sum_i r_i^2}`}
          annotatedFormula={String.raw`\begin{aligned}r_i&=\underbrace{y_i-\hat y_i}_{\text{방향 있는 오차}}\\a_i&=\underbrace{|r_i|}_{\text{오차 크기에 선형인 비용}}\\q_i&=\underbrace{r_i^2}_{\text{큰 오차를 더 키운 비용}}\\\mathrm{MAE}&=\underbrace{\frac1n\sum_i a_i}_{\text{절댓값 비용의 평균}}\\\mathrm{RMSE}&=\underbrace{\sqrt{\frac1n\sum_i q_i}}_{\text{원래 단위로 돌아온 제곱 비용}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}r_i=\underbrace{y_i-\hat y_i}_{\text{방향 있는 오차}}\\[9pt]a_i=\underbrace{|r_i|}_{\text{오차 크기에 선형인 비용}}\\[9pt]q_i=\underbrace{r_i^2}_{\text{큰 오차를 더 키운 비용}}\\[9pt]\mathrm{MAE}=\underbrace{\frac1n\sum_i a_i}_{\text{절댓값 비용의 평균}}\\[9pt]\mathrm{RMSE}=\underbrace{\sqrt{\frac1n\sum_i q_i}}_{\substack{\text{원래 단위로 돌아온}\\[2pt]\text{제곱 비용}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`y_i-\hat y_i`,
              annotation: ["실제값에서 예측값을 빼", "오차의 방향과 크기를 보존"],
            },
            {
              expression: String.raw`|r_i|`,
              annotation: ["부호만 없애", "오차 크기에 비례하는 비용을 계산"],
            },
            {
              expression: String.raw`r_i^2`,
              annotation: ["오차를 제곱해", "멀리 틀린 한 건의 비중을 확대"],
            },
            {
              expression: String.raw`\sqrt{n^{-1}\sum_i q_i}`,
              annotation: ["제곱 비용의 평균에 제곱근을 취해", "분 단위로 결과를 복원"],
            },
          ]}
          terms={[
            {
              symbol: String.raw`r_i`,
              name: "잔차",
              description: "i번째 실제값과 예측값의, 방향이 있는 차이다.",
            },
            {
              symbol: String.raw`a_i`,
              name: "절댓값 비용",
              description: "오차가 1분 늘 때마다 똑같은 크기로 늘어난다.",
            },
            {
              symbol: String.raw`q_i`,
              name: "제곱 비용",
              description: "오차가 클수록 더 빠르게 늘어난다.",
            },
            {
              symbol: "n",
              name: "평가 단위 수",
              description: "여기서는 가중치가 같은 배송 네 건이다.",
            },
          ]}
          assumptions={[
            "네 배송을 서로 비교할 수 있는 같은 평가 단위로 본다.",
            "모든 후보는 분이라는 같은 목표 단위를 쓴다.",
            "표본 가중치가 있으면 분모와 각 비용에 같은 가중 규칙을 적용한다.",
          ]}
          interpretation="예측 0분의 잔차는 [0,0,0,100]이라 MAE=25, RMSE=50이다. 예측 25분의 잔차는 [-25,-25,-25,75]이고 MAE=37.5, MSE=1875, RMSE≈43.30이다. MAE는 0분을, RMSE는 25분을 고른다."
        />
      </section>

      <section id="bayes-act" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">절댓값 비용은 중앙값, 제곱 비용은 평균</h2>
        <CostCurveViz />
        <ExplainedFormula
          question="같은 네 값에서 최적 예측이 0분과 25분으로 갈리는 까닭은 무엇일까?"
          idea={
            <p>
              절댓값 비용은 예측값 왼쪽과 오른쪽에 놓인 값의 개수가 균형을 이루는 중앙값에서 가장 작아진다. 제곱 비용은 방향 있는 잔차의 합이 0이 되는 평균에서 가장 작아진다.
            </p>
          }
          formula={String.raw`\hat a_{\rm MAE}\in\operatorname{Median}(y_1,\ldots,y_n),\quad \hat a_{\rm MSE}=\bar y=\frac1n\sum_i y_i`}
          annotatedFormula={String.raw`\begin{aligned}\hat a_{\rm MAE}&\in\underbrace{\operatorname{Median}(0,0,0,100)}_{0\text{분}}\\\hat a_{\rm MSE}&=\underbrace{\frac{0+0+0+100}{4}}_{25\text{분}}\\\sum_i(y_i-\hat a_{\rm MSE})&=\underbrace{-25-25-25+75}_{0}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\hat a_{\rm MAE}\\[8pt]\in\underbrace{\operatorname{Median}(0,0,0,100)}_{0\text{분}}\\[9pt]\hat a_{\rm MSE}=\underbrace{\frac{0+0+0+100}{4}}_{25\text{분}}\\[9pt]\sum_i(y_i-\hat a_{\rm MSE})\\[8pt]=\underbrace{-25-25-25+75}_{0}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\operatorname{Median}(0,0,0,100)`,
              annotation: ["정렬한 가운데 두 값이 모두 0이므로", "표본 중앙값 0을 선택"],
            },
            {
              expression: String.raw`(0+0+0+100)/4`,
              annotation: ["네 결과를 더해 네 건으로 나눠", "표본 평균 25를 계산"],
            },
            {
              expression: String.raw`\sum_i(y_i-25)=0`,
              annotation: ["25에서 양쪽 잔차를 더해", "제곱 비용의 기울기가 0임을 확인"],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\hat a_{\rm MAE}`,
              name: "절댓값 비용의 최적점",
              description: "표본에서 절댓값 비용의 합을 가장 작게 만드는 것은 중앙값이다.",
            },
            {
              symbol: String.raw`\hat a_{\rm MSE}`,
              name: "제곱 비용의 최적점",
              description: "표본에서 제곱 비용의 합을 가장 작게 만드는 것은 평균이다.",
            },
            {
              symbol: String.raw`\bar y`,
              name: "표본 평균",
              description: "실제값을 모두 더해 평가 단위 수로 나눈 값이다.",
            },
          ]}
          assumptions={[
            "지금 계산은 관측값 네 개에 대한 표본 최적점이다.",
            "모집단에서는 입력이 주어졌을 때의 조건부 중앙값과 조건부 평균으로 일반화한다.",
            "지표를 고를 때는 드문 큰 지연을 따라가는 비용과 평소의 오차 비용 가운데 무엇이 중요한지에 맞춘다.",
          ]}
          interpretation="정상 배송 세 건을 그대로 맞히는 것이 중요하다면 MAE가 고른 0분이 유리하다. 큰 지연 한 건의 오차를 더 세게 줄여야 한다면 제곱 비용이 고른 25분이 낫다. 어느 쪽이 옳은지는 지표가 정하지 않고 실제 업무 비용이 정한다."
        />
      </section>

      <section id="interval" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">예측 구간: 포함률을 먼저, 폭은 그다음</h2><ShortExplainer spec={RG_INTERVAL} />
        <ExplainedFormula
          question="[0,30]과 [0,100] 가운데 어느 예측 구간이 더 좋을까?"
          idea={
            <p>
              실제값이 구간에 든 비율과 구간의 폭을 따로 계산한다. 필요한 포함률을 넘는지부터 확인하고, 넘은 후보끼리 더 좁은 쪽을 고른다. 포함률만 높이려 들면 모든 값을 덮는, 쓸모없이 넓은 구간도 만들 수 있기 때문이다.
            </p>
          }
          formula={String.raw`\widehat{\mathrm{Cov}}=\frac1n\sum_i\mathbf1[L_i\le y_i\le U_i],\quad \widehat W=\frac1n\sum_i(U_i-L_i)`}
          annotatedFormula={String.raw`\begin{aligned}h_i&=\underbrace{\mathbf1[L_i\le y_i\le U_i]}_{\text{실제값이 구간 안이면 1}}\\\widehat{\mathrm{Cov}}&=\underbrace{\frac1n\sum_i h_i}_{\text{포함한 평가 단위의 비율}}\\w_i&=\underbrace{U_i-L_i}_{\text{한 구간의 폭}}\\\widehat W&=\underbrace{\frac1n\sum_i w_i}_{\text{평균 구간 폭}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`\mathbf1[L_i\le y_i\le U_i]`,
              annotation: ["실제값을 두 경계와 비교해", "포함 여부를 0 또는 1로 기록"],
            },
            {
              expression: String.raw`n^{-1}\sum_i h_i`,
              annotation: ["포함 표시를 더해 평가 단위 수로 나눠", "경험적 포함률을 계산"],
            },
            {
              expression: String.raw`U_i-L_i`,
              annotation: ["위 경계에서 아래 경계를 빼", "같은 목표 단위의 폭을 계산"],
            },
          ]}
          terms={[
            {
              symbol: String.raw`L_i,U_i`,
              name: "구간 경계",
              description: "i번째 예측 구간의 아래·위 값이다.",
            },
            {
              symbol: String.raw`h_i`,
              name: "포함 표시",
              description: "실제값이 구간 안에 있으면 1, 아니면 0이다.",
            },
            {
              symbol: String.raw`\widehat{\mathrm{Cov}}`,
              name: "경험적 포함률",
              description: "실제값을 담은 평가 단위의 비율이다.",
            },
            {
              symbol: String.raw`\widehat W`,
              name: "평균 폭",
              description: "같은 목표 단위로 계산한 구간 폭의 평균이다.",
            },
          ]}
          assumptions={[
            "모든 배송에 같은 구간을 적용한 설명용 계산이다.",
            "목표 포함률은 결과를 보기 전에 정한다.",
            "전체만 보지 않고 지역·시간대·배송 유형별 포함률도 따로 확인한다.",
          ]}
          interpretation="[0,30]은 0분인 세 건만 담아 3/4=75%이고 폭은 30분이다. [0,100]은 4/4=100%에 폭 100분이다. 목표가 90%라면 이 네 건에서는 넓은 후보만 통과하는데, 표본이 네 건뿐이라 포함률이 25% 단위로 움직인다. 이 결과만 보고 실제 90% 보장을 확정할 수는 없다."
        />

        <div className="not-prose mt-8 grid gap-5 lg:grid-cols-2">
          <CitationBlock
            type="code"
            citeKey={1}
            source="scikit-learn 1.9.1 — Metrics and scoring"
            href="https://scikit-learn.org/1.9/modules/model_evaluation.html"
          >
            <p className="text-sm leading-6">
              공식 문서는 평균·중앙값·분위수가 서로 다른 예측 대상을 나타낸다고 보고, 목표에 맞는 점수 함수를 써야 한다고 구분한다. MAE, MSE, RMSE와 분위수 손실의 정의는 2026년 10월 26일에 다시 확인했다.
            </p>
          </CitationBlock>
          <div id="paper-regression-quantiles" className="scroll-mt-24">
            <CitationBlock
              type="paper"
              citeKey={2}
              source="Koenker & Bassett — Regression Quantiles"
              href="https://doi.org/10.2307/1913643"
            >
              <p className="text-sm leading-6">
                이 논문은 비대칭 절댓값 손실로 조건부 분위수를 추정하는 회귀를 정식화한다. 임의의 분위수 두 개를 골랐다고 해서 분포가 바뀐 뒤에도 목표 포함률이 저절로 보장된다는 뜻은 아니다.
              </p>
            </CitationBlock>
          </div>
        </div>
      </section>

      <RegressionMetricReturn />
    </div>
  );
}
