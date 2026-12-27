import ShortExplainer from "@/components/viz/ShortExplainer";
import { RISKMIX_COMMON, RISKMIX_CRISIS } from "./risk-diversification-and-pricing/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import RiskDecompositionViz from "./risk-diversification-and-pricing/viz/RiskDecompositionViz";
import DiversificationCurveViz from "./risk-diversification-and-pricing/viz/DiversificationCurveViz";
import VarianceStepsViz from "./risk-diversification-and-pricing/viz/VarianceStepsViz";
import TwoAssetMixViz from "./risk-diversification-and-pricing/viz/TwoAssetMixViz";
import CovarianceGridViz from "./risk-diversification-and-pricing/viz/CovarianceGridViz";
import CapmBuildViz from "./risk-diversification-and-pricing/viz/CapmBuildViz";

/**
 * 분산투자로 줄어드는 위험과 요구 수익률을 정하는 위험
 *
 * 2편부터 비워 둔 할인율 r의 나머지 절반(위험의 값)을 채우는 글. 만기 구조는
 * 6편이 이미 닫았다. 규제가 위험을 어떻게 자본으로 환산하는지는 9편이 맡는다.
 */
export default function RiskDiversificationAndPricingArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          여러 종목에 나눠도 남는 위험이 있다
        </h2>
        <RiskDecompositionViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            기존 연재의 앞선 여섯 편에서 미래 현금흐름을 오늘의 가치로 바꿀 때 쓰는 할인율 r을 다뤘다. <Link to="/finance/money/time-value-and-discounting#boundary">2편</Link>에서는 어떤 수익률과 견줄지 물었고 <Link to="/finance/markets/bond-pricing-and-yield-curve#yield-curve">6편</Link>에서는 만기에 따라 달라지는 금리를 살폈다. 이제 여기에 위험을 감수한 대가를 더해 보자.
          </p>

          <p className="leading-7">
            어떤 주식의 수익률이 크게 오르내린다고 해서 r이 반드시 커지지는 않는다. 여러 종목에 나눠 담으면 줄어드는 위험도 있고 여전히 남는 위험도 있다. 뒤에서 볼 자본자산가격결정모형(CAPM)은 남는 위험에만 보상이 붙는다고 본다.
          </p>

          <p className="leading-7">
            한 종목에만 투자하면 그 회사에만 생기는 위험을 고스란히 진다. 다른 투자자가 비용 없이 분산해 없앨 수 있는 위험을 스스로 떠안은 셈이다. 모형에서는 이 선택에 추가 보상을 주지 않는다.
          </p>
        </div>

        <ContentBoundary article="risk-diversification-and-pricing" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <strong>어떤 위험에 보상이 붙는지 계산으로 어떻게 구별할까?</strong>
          </p>

          <p className="leading-7">
            먼저 수익률의 변동을 재고 두 자산을 섞을 때 그 변동이 왜 작아지는지 살핀다. 다음으로 여러 자산에 나눠도 남는 위험을 재서 r을 구한다. 마지막으로 위기에 이 계산이 얼마나 달라질 수 있는지 확인해 보자.
          </p>
        </div>
      </section>

      <section id="measuring-risk" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 수익률이 평균에서 얼마나 흩어졌는지 잰다
        </h2>
        <VarianceStepsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            평균 수익률이 같은 두 자산이라도 하나는 매년 수익률이 비슷하고 다른 하나는 크게 오르내릴 수 있다. 각 수익률과 평균의 차이를 제곱한 뒤 그 값들을 평균 내면 <strong>분산</strong>이 나온다.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            편차를 제곱하면 평균을 웃돈 해와 밑돈 해의 차이가 서로 지워지지 않는다. 편차가 클수록 더 큰 무게도 실린다. 분산의 제곱근을 구하면 수익률과 단위가 같은 표준편차가 나온다.
          </p>

          <p className="leading-7">
            이 계산은 평균보다 더 번 경우와 덜 번 경우를 같은 크기의 위험으로 센다. 손실만 걱정하는 투자자에게는 한계가 있다. 뒤에서 큰 손실이 나는 경우를 따로 보는 이유다.
          </p>
        </div>

        <TermBreakdown
          title="분산과 표준편차, 공분산이 각각 재는 것"
          items={[
            {
              term: "분산",
              description:
                "각 관측값이 평균에서 벗어난 정도를 제곱해 평균 낸 값이다. 단위가 원래 값의 제곱이라 직접 해석하기는 어렵다.",
              example:
                "수익률이 각각 10%, 0%, −10%면 평균은 0이고 분산은 (0.01+0+0.01)/3 ≈ 0.0067이다.",
              boundary:
                "관측값이 충분히 많고 분포가 크게 바뀌지 않아야 의미가 있다. 표본이 적으면 추정값 자체가 크게 흔들린다.",
            },
            {
              term: "표준편차",
              description:
                "분산의 제곱근이며 원래 값과 같은 단위이다. 실무에서 변동성이라고 부르는 것이 대개 이 값이다.",
              example:
                "위 예의 표준편차는 약 8.2%포인트로, 수익률과 같은 단위로 읽힌다.",
              boundary:
                "변동성이 크다는 것은 위아래로 많이 움직인다는 뜻이지 손실이 크다는 뜻이 아니다.",
            },
            {
              term: "공분산",
              description:
                "두 자산이 평균에서 같은 방향으로 벗어나는 경향을 잰 값이다. 한 자산이 자기 자신과 갖는 공분산이 곧 분산이다.",
              example:
                "한쪽이 오를 때 다른 쪽도 오르는 경향이면 양수, 반대로 움직이면 음수다.",
              boundary:
                "크기가 두 자산의 변동성에 함께 좌우되어 해석이 어려우므로, 보통 −1에서 1 사이로 정규화한 상관계수를 쓴다.",
            },
          ]}
        />
      </section>

      <section id="covariance" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 두 자산의 상관이 낮을수록 변동성이 더 줄어든다
        </h2>
        <TwoAssetMixViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            두 자산을 반씩 담으면 기대 수익률은 두 값의 평균이다. 표준편차도 그럴까? 한쪽 수익률이 낮을 때 다른 쪽이 높으면 두 자산을 합친 수익률의 변동 폭은 각 표준편차의 평균보다 작아진다.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            다른 조건이 같을 때 얼마나 줄어들지는 두 자산의 수익률이 함께 움직이는 정도, 즉 상관에 달렸다. 완전히 같은 방향으로 움직이면 줄지 않는다. 상관이 없을 때보다 반대로 움직일 때 더 작아진다. 상관이 −1이고 두 자산의 변동 폭에 맞춰 비중을 정하면 변동성을 없앨 수도 있다.
          </p>

          <p className="leading-7">
            같은 업종의 주식 50개를 담으면 비슷한 소식에 한꺼번에 흔들릴 수 있다. 서로 다르게 움직이는 자산 5개를 담은 쪽이 오히려 변동성이 작을 때도 있다.
          </p>
        </div>

        <ExplainedFormula
          question="두 자산을 섞으면 수익률은 얼마나 흔들릴까?"
          idea="각 자산의 분산에 비중의 제곱을 곱한 뒤 두 자산이 함께 움직이는 몫을 더한다. 두 자산을 모두 양의 비중으로 담으면 공분산이 작을수록 전체 변동성도 낮아진다. 각 표준편차의 가중평균과 비교하면 분산투자로 줄인 위험을 알 수 있다."
          formula={String.raw`\sigma_p^2 = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2 w_1 w_2 \rho_{12}\sigma_1\sigma_2`}
            mobileFormula={String.raw`\begin{aligned}\sigma_p^2&= w_1^2\sigma_1^2+w_2^2\sigma_2^2\\ &\quad+2w_1w_2\rho_{12}\sigma_1\sigma_2\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}\sigma_p^2 & = \underbrace{w_1^2\sigma_1^2 + w_2^2\sigma_2^2}_{\text{개별 분산과 비중 제곱}}\\ &\quad + \underbrace{2 w_1 w_2 \rho_{12}\sigma_1\sigma_2}_{\text{함께 움직이는 부분}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`w_1^2\sigma_1^2`,
              annotation: [
                "비중을 제곱해 곱하므로 비중을 반으로 줄이면 기여가 4분의 1로 줄어든다.",
                "이 제곱이 뒤에서 자산 수를 늘릴 때 개별 변동이 빠르게 사라지는 이유가 된다.",
              ],
            },
            {
              expression: String.raw`\rho_{12}\sigma_1\sigma_2`,
              annotation: [
                "상관계수에 두 표준편차를 곱해 공분산을 만든다.",
                "곱이므로 상관이 0이면 이 항 전체가 사라지고, 음수면 전체 분산을 깎아 낸다.",
              ],
            },
            {
              expression: String.raw`2 w_1 w_2`,
              annotation: [
                "두 자산의 쌍은 1-2와 2-1 두 번 나타나므로 2를 곱해 한 번에 센다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\sigma_p^2`,
              name: "포트폴리오 분산",
              description: "합친 것의 수익률이 흩어지는 정도이다.",
            },
            {
              symbol: String.raw`w_i`,
              name: "각 자산의 비중",
              description: "전체 중 그 자산에 넣은 비율이며 합이 1이다.",
            },
            {
              symbol: String.raw`\sigma_i`,
              name: "각 자산의 표준편차",
              description: "그 자산 하나만 들고 있을 때의 변동성이다.",
            },
            {
              symbol: String.raw`\rho_{12}`,
              name: "두 자산의 상관계수",
              description:
                "−1에서 1 사이의 값으로, 두 자산이 같은 방향으로 움직이는 정도이다.",
            },
          ]}
          assumptions={[
            "분산과 상관이 안정적이라고 둔다. 실제로는 시장이 급락할 때 상관이 함께 올라가는 경향이 관측된다.",
            "공매도 제약이나 거래 비용을 넣지 않았다. 음의 비중이 필요한 조합은 실행하지 못할 수 있다.",
            "수익률의 분포를 평균과 분산만으로 요약할 수 있다고 둔다.",
          ]}
          interpretation="표준편차가 각각 20%인 두 자산을 반씩 담았다. 상관이 1이면 표준편차는 여전히 20%다. 상관이 0이면 약 14.1%, −1이면 0으로 내려간다. 자산 수가 같아도 상관에 따라 결과가 달라진다. 위기에는 과거의 상관이 유지되지 않을 수 있다."
        />

        <div id="many-assets" className="scroll-mt-20">
          <h3 className="mb-4 mt-12 text-xl font-bold">
            종목 수가 늘면 어떤 위험이 남을까?
          </h3>
          <CovarianceGridViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              자산이 N개면 각 자산의 분산을 나타내는 항이 N개, 두 자산의 공분산을 나타내는 항이 N(N−1)개다. 비중이 모두 같으면 개별 분산 항의 합은 평균 분산의 1/N이다. 공분산 항의 합은 자산 수가 늘수록 평균 공분산에 가까워진다.
            </p>

            <p className="leading-7">
              서로 상쇄되는 개별 변동은 종목을 늘릴수록 작아진다. 반면 자산들이 함께 움직이고 평균 공분산이 일정한 양수라면 포트폴리오의 분산은 0까지 내려가지 않는다.
            </p>
          </div>

          <ExplainedFormula
            question="자산을 무한히 늘리면 포트폴리오의 위험은 어디까지 줄어드는가?"
            idea="균등하게 N개로 나누면 각 자산 고유의 변동은 비중 제곱 때문에 N에 반비례해 줄어든다. 반면 쌍의 개수는 N의 제곱에 가깝게 늘어나 비중 제곱과 상쇄되므로, 공분산 쪽 기여는 줄지 않고 평균값으로 남는다."
            formula={String.raw`\sigma_p^2 = \frac{1}{N}\overline{\sigma^2} + \frac{N-1}{N}\overline{\text{cov}} \;\; \xrightarrow{\;N \to \infty\;} \;\; \overline{\text{cov}}`}
            mobileFormula={String.raw`\begin{aligned}\sigma_p^2&=\frac{1}{N}\overline{\sigma^2}\\ &\quad +\frac{N-1}{N}\overline{\text{cov}}\\ &\xrightarrow{N\to\infty}\overline{\text{cov}}\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}\sigma_p^2 & = \underbrace{\frac{1}{N}\overline{\sigma^2}}_{\text{N이 커지면 사라지는 몫}}\\ &\quad + \underbrace{\frac{N-1}{N}\overline{\text{cov}}}_{\text{1에 가까워지며 남는 몫}}\end{aligned}`}
            operations={[
              {
                expression: String.raw`\frac{1}{N}\overline{\sigma^2}`,
                annotation: [
                  "개별 분산 항 N개에 각각 비중 제곱 1/N²을 곱해 더한 결과이다.",
                  "평균 분산이 일정하면 이 몫이 N에 반비례하므로 자산이 늘수록 0에 가까워진다.",
                ],
              },
              {
                expression: String.raw`\frac{N-1}{N}\overline{\text{cov}}`,
                annotation: [
                  "쌍의 개수 N(N−1)에 비중 제곱 1/N²을 곱하면 (N−1)/N만 남는다.",
                  "이 비율은 N이 커질수록 1에 가까워지므로 평균 공분산이 그대로 남는다.",
                ],
              },
            ]}
            terms={[
              {
                symbol: String.raw`\overline{\sigma^2}`,
                name: "개별 분산의 평균",
                description: "담은 자산들이 각자 갖는 변동의 평균이다.",
              },
              {
                symbol: String.raw`\overline{\text{cov}}`,
                name: "쌍 공분산의 평균",
                description:
                  "서로 다른 두 자산이 함께 움직이는 정도의 평균이며, 분산투자로 없앨 수 없는 바닥이다.",
              },
              {
                symbol: String.raw`N`,
                name: "담은 자산의 수",
                description: "균등한 비중으로 나눠 담았다고 가정한다.",
              },
            ]}
            assumptions={[
              "모든 자산에 같은 비중으로 담는다고 둔다. 한 자산에 쏠려 있으면 개별 위험이 그만큼 덜 사라진다.",
              "평균 분산과 평균 공분산이 자산을 더해도 크게 변하지 않는다고 둔다. 성격이 비슷한 자산만 더하면 평균 공분산이 오히려 올라간다.",
              "거래 비용과 최소 투자 단위를 무시한다.",
            ]}
            interpretation="모든 자산의 표준편차가 30%이고 평균 상관이 0.3이라고 가정하자. 같은 비중으로 20개를 담으면 표준편차가 약 17%다. 그 뒤로는 자산 수를 늘려도 조금씩 줄어든다. 평균 공분산이 일정한 양수라면 표준편차는 그 제곱근에 가까워지며 0까지 떨어지지는 않는다."
          />

          <DiversificationCurveViz />
        </div>
      </section>

      <section id="systematic-risk" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 시장과 함께 움직이는 위험에만 왜 보상이 붙을까?
        </h2>
        <ShortExplainer spec={RISKMIX_COMMON} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            개별 회사의 사정에 따라 생기고 여러 종목을 담을수록 줄어드는 위험이 <strong>비체계적 위험</strong>이다. 시장 전체가 함께 움직여 분산한 뒤에도 남는 위험을 <strong>체계적 위험</strong>이라 한다.
          </p>

          <p className="leading-7">
            한 종목을 보유한 투자자가 그 회사의 고유 위험을 크게 지고 있다고 하자. 다른 종목을 더 담으면 그 위험의 상당 부분을 없앨 수 있다. 비용 없이 분산할 수 있다고 보는 모형에서는 한 종목에 집중한 선택에 더 높은 수익률을 보장하지 않는다.
          </p>

          <p className="leading-7">
            시장 전체에 영향을 주는 충격은 종목 수만 늘려서는 피하기 어렵다. CAPM에서는 무위험 수익률을 넘는 기대 초과수익률이 이처럼 <em>남는 위험</em>에 비례한다. 주가가 많이 움직여도 시장과 함께 움직이는 정도가 작으면 기대 수익률이 낮을 수 있다.
          </p>
        </div>

        <CitationBlock
          source="Harry Markowitz · Portfolio Selection (The Journal of Finance 7(1), 1952, 77–91)"
          citeKey={1}
          href="https://onlinelibrary.wiley.com/doi/10.1111/j.1540-6261.1952.tb01525.x"
        >
          마코위츠는 포트폴리오의 기대 수익률과 분산을 함께 보았다. 공분산에 따라 포트폴리오의 변동성이 개별 변동성의 가중평균보다 작아질 수 있음을 정식화했다. 본문 2번의 계산이 여기에 근거한다. 균형에서 기대 수익률이 어떻게 정해지는지는 이후의 별도 연구에서 다뤘다. 두 결과를 같은 출처로 인용할 수 없다. 출판사가 자동 조회를 막아 발행처 목록으로 서지 사항을 확인했다.
        </CitationBlock>
      </section>

      <section id="capm" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 베타로 시장 위험을 재고 할인율 r을 구한다
        </h2>
        <CapmBuildViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            시장 수익률이 1%포인트 달라질 때 이 자산의 수익률이 평균적으로 몇 %포인트 달라질까? 이 기울기를 <strong>베타</strong>라고 한다.
          </p>

          <p className="leading-7">
            베타가 1이면 시장 변화와 같은 폭으로, 2면 두 배의 폭으로 움직이는 경향이 있다. 베타가 0에 가까우면 시장 수익률과 함께 움직이는 정도가 작다. 이때 모형의 요구 수익률은 무위험 수익률에 가깝다.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            2편에서 살핀 할인율 r에 위험을 반영해 보자. 시장의 기대 초과수익률에 이 자산의 베타를 곱한 뒤 무위험 수익률을 더하면 된다.
          </p>
        </div>

        <ExplainedFormula
          question="베타가 주어지면 요구 수익률을 어떻게 구할까?"
          idea="먼저 시장의 기대 수익률에서 무위험 수익률을 빼 시장 위험 프리미엄을 구한다. 그 값에 개별 자산의 베타를 곱하면 이 자산이 부담한 시장 위험에 대한 기대 보상이 나온다. 이를 무위험 수익률에 더한다."
          formula={String.raw`E[r_i] = r_f + \beta_i \left(E[r_m] - r_f\right), \quad \beta_i = \frac{\text{cov}(r_i, r_m)}{\sigma_m^2}`}
            mobileFormula={String.raw`\begin{aligned}E[r_i]&=r_f+\beta_i(E[r_m]-r_f)\\\beta_i&=\frac{\text{cov}(r_i,r_m)}{\sigma_m^2}\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}E[r_i] & = \underbrace{r_f}_{\text{무위험 수익률}}\\ &\quad + \underbrace{\beta_i}_{\text{시장 민감도}} \cdot \underbrace{\left(E[r_m] - r_f\right)}_{\text{시장 위험 프리미엄}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`E[r_m] - r_f`,
              annotation: [
                "시장 전체를 들고 있을 때 무위험 수익률보다 더 받는 몫이며, 위험 한 단위의 가격 역할을 한다.",
                "무위험 수익률을 빼면 시장 위험을 감수해 기대하는 보상만 남는다.",
              ],
            },
            {
              expression: String.raw`\frac{\text{cov}(r_i, r_m)}{\sigma_m^2}`,
              annotation: [
                "이 자산이 시장과 함께 움직이는 정도를 시장 자신의 변동으로 나눠 정규화한다.",
                "나눗셈 덕분에 시장의 베타가 정확히 1이 되어 기준점이 생긴다.",
              ],
            },
            {
              expression: String.raw`\beta_i \left(E[r_m] - r_f\right)`,
              annotation: [
                "시장 위험 프리미엄에 베타를 곱하면 해당 자산의 위험 프리미엄을 구할 수 있다.",
                "개별 자산의 총 변동이 아니라 시장과 겹치는 부분만 들어간다는 점이 핵심이다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`r_f`,
              name: "무위험 수익률",
              description:
                "위험을 지지 않아도 받을 수 있는 수익률이며 보통 국채 금리를 쓴다.",
            },
            {
              symbol: String.raw`\beta_i`,
              name: "베타",
              description:
                "시장이 움직일 때 이 자산이 함께 움직이는 정도로, 피할 수 없는 위험의 양이다.",
            },
            {
              symbol: String.raw`E[r_m]`,
              name: "시장 기대 수익률",
              description:
                "모든 위험 자산을 시가총액 비중으로 담았을 때의 기대 수익률이다.",
            },
          ]}
          assumptions={[
            "모든 투자자가 같은 정보를 보고 평균과 분산만으로 판단한다고 둔다.",
            "모두가 무위험 금리로 빌리고 빌려줄 수 있으며 거래 비용과 세금이 없다고 둔다.",
            "시장 포트폴리오를 관측할 수 있다고 둔다. 실제로는 지수로 대신하며, 그 대체가 결과를 바꿀 수 있다.",
          ]}
          interpretation="무위험 수익률이 3%, 시장의 기대 초과수익률이 5%라면 베타가 1.2인 자산의 요구 수익률은 3 + 1.2×5 = 9%다. 이 모형은 시장과 함께 움직이는 위험에만 보상을 매긴다. 시장이 균형일 때의 관계를 나타내므로 실제 수익률을 예측할 수는 없다. 가정이 까다롭고 관측값과 잘 맞지 않는 구간도 보고돼 실무에서는 이 값에 여러 보정을 더한다."
        />

        <div id="applying-r" className="scroll-mt-20">
          <h3 className="mb-4 mt-12 text-xl font-bold">
            요구 수익률을 할인율로 쓸 때 무엇을 확인할까?
          </h3>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              7편의 배당할인모형에서는 요구 수익률이 분모에 들어간다. 방금 구한 값을 쓰기 전에 현금흐름을 받는 주체와 기간, 물가 반영 방식부터 점검한다.
            </p>
          </div>

          <AlgorithmBlock
            title="평가에 쓸 할인율을 고르는 절차"
            input={[
              "평가 대상의 현금흐름과 그 현금흐름이 누구에게 귀속되는지(주주인지 회사 전체인지)",
              "6편에서 본 수익률 곡선에서 읽은 해당 기간의 무위험 금리",
              "베타 추정치와 그 추정에 쓴 기간·지수",
            ]}
            steps={[
              {
                code: "현금흐름의 귀속을 확인한다. 주주 몫이면 자기자본 비용, 회사 전체면 가중평균을 쓴다.",
                note: "분자가 누구의 몫인지와 분모가 누구의 요구 수익률인지가 어긋나면 평가 전체가 무의미해진다. 7편의 배수 함정과 같은 종류의 실수다.",
              },
              {
                code: "무위험 금리를 현금흐름 기간에 맞춘다. 10년짜리 평가에는 10년 지점의 금리를 쓴다.",
                note: "6편에서 본 것처럼 만기별로 금리가 다르다. 장기 금리가 높은 곡선에서 단기 금리로 장기 현금흐름을 할인하면 할인율이 낮아진다. 곡선이 반대로 기울면 결과도 반대다.",
              },
              {
                code: "명목과 실질을 맞춘다. 명목 현금흐름에는 명목 할인율을 쓴다.",
                note: "2편의 단위 점검이다. 물가 상승분을 현금흐름에는 넣고 할인율에는 빼면 평가액이 부풀려진다.",
              },
              {
                code: "베타 추정의 기간·지수·주기를 기록하고, 값이 바뀌면 결론이 얼마나 달라지는지 함께 본다.",
                note: "베타는 관측값이 아니라 추정값이라 기간을 바꾸면 값이 달라진다. 추정치를 하나만 적으면 그 불확실성이 드러나지 않는다.",
              },
              {
                code: "결과를 구간으로 보고한다. 할인율과 성장률을 함께 흔들어 본 표를 붙인다.",
                note: "7편에서 본 대로 분모가 작은 수라 민감도가 크다. 점 하나로 보고하는 평가는 그 민감도를 숨긴다.",
              },
            ]}
            output="현금흐름의 귀속과 기간, 단위에 맞는 할인율과 그 값이 달라질 때의 평가액 범위"
          />
        </div>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          위기에 상관이 오르면 분산투자의 효과가 줄어든다
        </h2>
        <ShortExplainer spec={RISKMIX_CRISIS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            지금까지는 평균과 분산으로 수익률 분포를 요약할 수 있고 자산 간 상관도 안정적이라고 가정했다. 시장이 평온할 때 그럴듯해 보이던 두 가정이 위기에는 어긋날 수 있다.
          </p>

          <p className="leading-7">
            실제 시장에서는 정규분포로 예상한 것보다 큰 손실이 더 자주 나타날 수 있다. 그런 시기에 자산 간 상관까지 1에 가까워지면 분산투자가 절실할 때 그 효과가 줄어든다.
          </p>

          <p className="leading-7">
            평소 변동을 재는 데는 분산과 상관이 여전히 유용하다. 다만 분포의 꼬리에서 나타나는 큰 손실은 따로 살펴야 한다.
          </p>
        </div>

        <ProgressiveDetail
          title="위기에 상관이 올라가면 무엇이 달라질까?"
          preview="분산투자의 효과가 약해지면 실제 손실이 예상보다 커질 수 있다."
        >
          <p className="leading-7">
            표준편차가 모두 30%이고 평균 상관이 0.3인 자산 20개를 같은 비중으로 담자. 표준편차는 약 17%로 개별 표준편차의 6할에 조금 못 미친다. 평균 상관만 0.8로 올리면 약 27%로 9할에 이른다. 자산을 그대로 두고도 변동성이 1.5배 넘게 커졌다.
          </p>
          <p className="leading-7">
            평소의 상관으로 손실 한도를 계산하면 정작 위기에 손실이 얼마나 커질지 과소평가할 수 있다. 그래서 상관이 급등하는 상황도 가정해 다시 계산한다.
          </p>
          <p className="leading-7">
            개별 투자자의 손실은 주로 본인이 부담한다. 은행의 손실은 예금자와 다른 금융기관에도 번질 수 있다. 규제 당국이 불리한 상황까지 고려해 은행에 자본을 쌓도록 하는 이유다.
          </p>
        </ProgressiveDetail>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            다음 글 <Link to="/finance/risk/capital-requirements-and-systemic-risk">규제가 은행에 자본을 쌓게 하는 이유</Link>에서 은행의 위험을 자본 요구량으로 바꾸는 과정을 살핀다. 3편의 뱅크런과 5편의 미결제 익스포저가 왜 한 사람의 문제로 끝나지 않는지도 알아본다.
          </p>
        </div>
      </section>
    </div>
  );
}
