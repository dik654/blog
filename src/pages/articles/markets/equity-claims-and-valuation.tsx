import ShortExplainer from "@/components/viz/ShortExplainer";
import { SHARE_CAP, SHARE_RATIO, SHARE_RISK } from "./equity-claims-and-valuation/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ClaimLadderViz from "./equity-claims-and-valuation/viz/ClaimLadderViz";
import GordonSensitivityViz from "./equity-claims-and-valuation/viz/GordonSensitivityViz";
import DividendSeriesViz from "./equity-claims-and-valuation/viz/DividendSeriesViz";
import LeverageSplitViz from "./equity-claims-and-valuation/viz/LeverageSplitViz";

/**
 * 보통주 주주는 마지막에 남은 몫을 받는다
 *
 * 6편이 "적혀 있는 현금흐름"을 다뤘으므로, 이 글은 적혀 있지 않은 쪽을 맡는다.
 * 분자와 분모가 동시에 불확실해지는 구조와 그 결과를 다루며, 위험을 어떻게
 * 값으로 매기는지는 다음 글이 소유한다.
 */
export default function EquityClaimsAndValuationArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          같은 회사에 돈을 댄 사람들은 어떤 순서로 받을까?
        </h2>
        <ClaimLadderViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            회사가 번 돈에서 거래처에 줄 돈과 직원 급여, 세금이 나간다. 그 뒤 채권자의 이자와 원금, 우선주의 몫을 지급한다. 앞선 사람들이 모두 받고 나서야 보통주 주주의 몫이 정해진다. 남는 돈이 없으면 아무것도 받지 못한다.
          </p>

          <p className="leading-7">
            <Link to="/finance/markets/bond-pricing-and-yield-curve#cashflow-to-price">채권 글</Link>에서는 받을 날짜와 금액이 정해져 있어 그대로 식에 넣었다. 주식에는 표면금리도 만기도 없다. 계산에 넣을 돈부터 추정해야 한다.
          </p>

          <p className="leading-7">
            받을 돈을 나타내는 분자만 불확실한 게 아니다. 최후순위인 주주의 몫이 회사 실적보다 더 크게 흔들리면 어떤 일이 생길까? 위험이 커진 만큼 더 많은 보상을 요구하면 할인할 때 쓰는 분모도 커진다. 분자와 분모가 동시에 달라져 주식에 값을 매기기 어렵다.
          </p>
        </div>

        <ContentBoundary article="equity-claims-and-valuation" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <strong>받을 금액을 약속받지 못한 주식에 어떻게 값을 매기며 그 값은 왜 채권보다 훨씬 크게 흔들릴까?</strong>
          </p>

          <p className="leading-7">
            주주가 받는 순위와 유한책임을 같이 놓으면 이익과 손실의 모양이 왜 다른지 보인다. 자본구조가 수익을 얼마나 증폭하는지 계산한 뒤 배당을 추정해 할인하고, 가정을 바꿀 때 값이 얼마나 움직이는지 비교해 보자. 실무에서는 다른 회사와 비교해 값을 매기기도 한다.
          </p>

          <p className="leading-7">
            위험을 감수하는 대가로 어느 정도를 요구할까? 분모에 쓰는 r을 정하는 문제는 여기서 풀지 않고 <Link to="/finance/risk/risk-diversification-and-pricing">위험의 값</Link>에서 이어 간다.
          </p>
        </div>
      </section>

      <section id="residual-claim" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 주주 몫은 마지막에 정해지고 손실은 투자액에서 멈춘다
        </h2>
        <ShortExplainer spec={SHARE_CAP} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            마지막으로 받는 주주가 회사 빚까지 전부 떠안아야 할까? 회사가 큰 빚을 남긴 채 무너져도 주주가 개인 재산을 꺼내 그 빚을 갚을 의무는 없다. 투자한 금액까지만 잃는 이 원칙을 <strong>유한책임</strong>이라고 한다.
          </p>

          <p className="leading-7">
            회사 가치가 부채에 못 미치면 주주 몫은 0이다. 그보다 더 줄지는 않는다. 반대로 부채를 넘는 금액은 전부 주주에게 돌아간다. 손실에는 한도가 있고 이익에는 한도가 없는 비대칭이 여기서 생긴다.
          </p>

          <p className="leading-7">
            이 비대칭은 값을 매길 때도 행동을 설명할 때도 중요하다. 회사가
            어려워질수록 주주는 위험한 선택을 선호하게 된다. 잘되면 전부
            자기 몫이고 잘못돼도 이미 0에서 더 잃을 것이 없기 때문이다.
            채권자가 계약서에 여러 제약을 붙이는 이유가 여기에 있다.
          </p>
        </div>

        <TermBreakdown
          title="같은 회사에 걸린 세 청구권의 성격"
          items={[
            {
              term: "채권자의 청구권",
              description:
                "금액과 시점이 적혀 있고 순위가 앞선다. 회사가 아주 잘돼도 약속된 것보다 더 받지는 못한다.",
              example:
                "이자 5%짜리 회사채는 회사 이익이 두 배가 되어도 이자가 5%이다.",
              boundary:
                "위가 막혀 있으므로 상방을 포기한 대신 앞 순위를 얻은 계약이며, 그래서 요구 수익률이 더 낮다.",
            },
            {
              term: "우선주의 청구권",
              description:
                "보통주보다 앞서서 정해진 배당을 받지만 채권자보다는 뒤이다. 둘의 성격을 섞어 둔 중간 계약이다.",
              example:
                "정해진 배당을 먼저 받되 잔여재산 분배에서도 보통주보다 앞선다.",
              boundary:
                "발행 조건에 따라 의결권·전환권·누적 여부가 달라 하나로 묶어 말할 수 없다.",
            },
            {
              term: "보통주의 청구권",
              description:
                "앞 순위가 다 받고 남은 것을 전부 갖는다. 약속된 금액이 없는 대신 상방에 한도가 없다.",
              example:
                "이익이 늘면 배당과 주가 상승으로 그 몫이 그대로 돌아온다.",
              boundary:
                "남지 않으면 0이며, 유한책임 덕분에 0보다 아래로 내려가지는 않는다.",
            },
          ]}
        />
      </section>

      <section id="leverage" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 빚을 내면 주주 수익률이 더 크게 움직이는 이유
        </h2>
        <LeverageSplitViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            자산 100억 원으로 연 8억 원을 버는 회사가 전액을 자기자본으로 조달하면 주주 수익률은 8%다. 이 중 50억을 연 5%에 빌린 경우를 보자. 이자 2.5억을 내고도 5.5억이 남는다. 주주가 넣은 50억을 기준으로 수익률은 11%다. 사업은 그대로인데 주주 수익률은 높아졌다.
          </p>

          <p className="leading-7">
            반대로 자산 수익률이 3%라면 어떨까? 이익 3억에서 이자 2.5억을 빼면 0.5억만 남으므로 주주 수익률은 1%다. 빚이 없었다면 3%를 벌었을 것이다. 빚을 써서 좋을 때 더 벌고 나쁠 때 더 크게 타격을 받는 효과를 <strong>재무레버리지</strong>라고 한다.
          </p>

          <p className="leading-7">
            그래서 자본구조는 주주 수익률의 <em>기대값</em>과 <em>변동폭</em>을
            함께 바꾼다. 앞 절에서 본 유한책임까지 겹치면, 빚이 많을수록
            주주의 몫은 아래가 막힌 채 진폭만 커지는 모양에 가까워진다.
          </p>
        </div>

        <ExplainedFormula
          question="같은 자산 수익률에서 빚의 비중이 주주 수익률을 어떻게 바꾸는가?"
          idea="회사가 번 것에서 채권자에게 약속한 이자를 먼저 떼고 남는 것이 주주 몫이다. 자산이 버는 비율과 빚에 주는 비율의 차이만큼이 남고, 그 차이가 주주가 넣은 돈 대비 몇 배로 얹히는지는 빚과 자기자본의 비율이 정한다."
          formula={String.raw`ROE = ROA + \frac{D}{E}\left(ROA - r_d\right)`}
            mobileFormula={String.raw`\begin{aligned}ROE&=ROA\\&\quad+\frac{D}{E}(ROA-r_d)\end{aligned}`}
          annotatedFormula={String.raw`ROE = \underbrace{ROA}_{\text{사업 자체의 수익률}} + \underbrace{\frac{D}{E}}_{\text{증폭 배수}} \cdot \underbrace{\left(ROA - r_d\right)}_{\text{빌린 돈이 남긴 차이}}`}
          operations={[
            {
              expression: String.raw`ROA - r_d`,
              annotation: [
                "자산이 버는 비율에서 빚에 주기로 한 비율을 뺀 차이이다.",
                "차가 양수면 빌릴수록 주주 몫이 늘고, 음수면 빌릴수록 줄어든다.",
              ],
            },
            {
              expression: String.raw`\frac{D}{E}`,
              annotation: [
                "빚을 자기자본으로 나눠, 그 차이가 주주가 넣은 돈 대비 몇 배로 얹히는지를 구한다.",
                "나눗셈은 절대 금액이 아니라 주주 돈 한 단위당 효과로 정규화한다.",
              ],
            },
            {
              expression: String.raw`\frac{D}{E}\left(ROA - r_d\right)`,
              annotation: [
                "곱은 차이와 배수를 결합해 레버리지가 더하거나 빼는 몫을 만든다.",
                "부호가 그대로 유지되므로 이 항 하나가 증폭의 방향과 크기를 모두 담는다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`ROA`,
              name: "자산 수익률",
              description:
                "자금을 어디서 조달했는지와 무관하게 사업이 벌어들인 돈을 자산으로 나눈 비율이다.",
            },
            {
              symbol: String.raw`ROE`,
              name: "자기자본 수익률",
              description:
                "주주가 넣은 돈 대비 남는 몫의 비율이다. 주주가 실제로 체감하는 수익률이다.",
            },
            {
              symbol: String.raw`r_d`,
              name: "차입 금리",
              description: "빌린 돈에 약속한 이자율이다.",
            },
            {
              symbol: String.raw`D, E`,
              name: "부채와 자기자본",
              description:
                "자금 조달의 두 원천이며 합이 자산이다. 둘의 비율이 증폭 배수를 정한다.",
            },
          ]}
          assumptions={[
            "차입 금리가 부채 비중과 무관하게 고정이라고 둔다. 실제로는 빚이 많아질수록 채권자가 더 높은 금리를 요구한다.",
            "세금과 파산 비용을 넣지 않았다. 둘 다 자본구조의 효과를 바꾼다.",
            "자산 수익률이 자본구조와 독립이라고 둔다. 조달 구조가 투자 결정에 영향을 주면 이 전제가 깨진다.",
          ]}
          interpretation="ROA가 8%, 차입 금리가 5%, 부채와 자기자본이 같으면 ROE는 8 + 1×(8−5) = 11%이다. ROA가 3%로 떨어지면 3 + 1×(3−5) = 1%가 된다. 여기서 읽어야 할 것은 레버리지가 수익률을 만들어 내는 것이 아니라 이미 있는 차이를 확대할 뿐이라는 점이다. 읽으면 안 되는 것은 ROE가 높으니 좋은 회사라는 결론이다. 같은 ROE라도 레버리지로 만든 것이면 변동폭이 훨씬 크고, 그 위험은 이 식에 숫자로 나타나지 않는다."
        />

        <div id="structure-neutrality" className="scroll-mt-20">
          <h3 className="mb-4 mt-12 text-xl font-bold">
            빚만 늘려도 회사 가치가 높아질까?
          </h3>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              레버리지로 ROE가 높아진다면 빚을 늘리기만 해도 회사 가치가 오를까? 기대 수익률이 오를 때 위험도 커진다. 주주가 커진 위험만큼 높은 수익률을 요구하면 두 효과는 서로 상쇄된다.
            </p>

            <p className="leading-7">
              1958년의 한 논문이 이 상쇄를 엄밀하게 보였다. 일정한 조건 아래에서는 회사를 어떤 비율로 조달하든 전체 가치가 같다. 투자자가 스스로 돈을 빌리거나 빌려줄 수
              있으므로 회사가 대신 해 주는 것에 웃돈을 낼 이유가 없다는 논리이다.
            </p>

            <p className="leading-7">
              이 결과가 말해 주는 것은 &ldquo;자본구조가 중요하지 않다&rdquo;는 결론이 아니다. 그러면 현실에서는 어떤 조건이 달라질까? 현실에서 자본구조가 가치를 바꾼다면 그것은 이 논문이 배제한
              것들, 곧 세금과 파산 비용과 정보 비대칭 때문이다. 이 요인들을 따로 살펴야 한다.
            </p>
          </div>

          <CitationBlock
            source="Modigliani · Miller · The Cost of Capital, Corporation Finance and the Theory of Investment (American Economic Review 48(3), 1958)"
            citeKey={1}
            href="https://www.aeaweb.org/aer/top20/48.3.261-297.pdf"
          >
            자본구조와 기업 가치의 관계를 다룬 논문이다. 증권을 사는 쪽이
            스스로 돈을 빌리거나 빌려줄 수 있으므로, 어떤 자본구조의 회사에서
            사든 같은 결과를 만들 수 있고 따라서 기업의 시장가치는 자본구조와
            무관하다는 것이 핵심 명제이다. 다만 이 결과는 세금·파산 비용·정보
            비대칭이 없는 조건 아래에서 성립한다. 현실의 자본구조 선택을 이
            논문으로 정당화하거나 부정할 수 없으며, 이 명제는 오히려 그 조건
            가운데 무엇이 깨졌는지를 묻게 하는 출발점으로 읽어야 한다.
          </CitationBlock>
        </div>
      </section>

      <section id="ddm" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 미리 정해지지 않은 배당을 할인하려면
        </h2>
        <DividendSeriesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            주주가 받을 돈을 시점별로 할인해 더한다는 원리는 같다. 다른 점은 계산이 언제 끝날지 미리 정할 수 없다는 것이다. 회사에는 만기가 없으므로 원칙적으로 배당은 영원히 이어질 수 있다.
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">

          <p className="leading-7">
            배당을 한 해씩 끝없이 더하는 대신 매년 일정한 비율로 증가한다고 가정해 보자. 그러면 할인한 배당이 2편에서 본 등비급수를 이룬다. 이 무한한 합을 짧은 식 하나로 적을 수 있다.
          </p>

          <p className="leading-7">
            닫힌 식은 편하지만 위험하다. 분모가 &ldquo;요구 수익률 빼기 성장률&rdquo;이라는 작은 수라서 두 숫자 중 하나만 조금 바꿔도 결과가 크게 달라지기 때문이다.
            이 민감도가 주식 가치평가를 어렵게 만드는 실질적인 이유이다.
          </p>
        </div>

        <ExplainedFormula
          question="영원히 이어지는 배당의 현재가치를 어떻게 하나의 식으로 닫는가?"
          idea="매년 같은 비율로 늘어나는 배당을 할인하면 각 항의 비율이 일정한 등비수열이 된다. 공비가 1보다 작으면 무한히 더해도 유한한 값에 수렴하므로, 합을 닫힌 형태로 적을 수 있다. 수렴 조건이 곧 이 식의 사용 조건이다."
          formula={String.raw`P_0 = \sum_{t=1}^{\infty} \frac{D_1 (1+g)^{t-1}}{(1+r)^{t}} = \frac{D_1}{r-g} \quad (r > g)`}
            mobileFormula={String.raw`\begin{aligned}P_0&=\sum_{t=1}^{\infty}\frac{D_1(1+g)^{t-1}}{(1+r)^t}\\&=\frac{D_1}{r-g}\quad(r>g)\end{aligned}`}
          annotatedFormula={String.raw`P_0 = \frac{\overbrace{D_1}^{\text{1년 뒤 배당}}}{\underbrace{r-g}_{\text{요구 수익률에서 성장률을 뺀 값}}}`}
          operations={[
            {
              expression: String.raw`\frac{(1+g)^{t-1}}{(1+r)^{t}}`,
              annotation: [
                "배당이 커지는 배율과 할인되는 배율이 함께 작용해 각 항의 크기를 정한다.",
                "두 배율의 비가 일정하므로 항들이 등비수열을 이룬다.",
              ],
            },
            {
              expression: String.raw`\sum_{t=1}^{\infty}`,
              annotation: [
                "회사에 만기가 없으므로 합의 범위가 무한한다.",
                "공비가 1보다 작을 때만 이 합이 유한한 값으로 수렴한다.",
              ],
            },
            {
              expression: String.raw`\frac{D_1}{r-g}`,
              annotation: [
                "나눗셈의 분모가 요구 수익률에서 성장률을 뺀 값이라 두 숫자의 차가 작을수록 결과가 폭발한다.",
                "이 구조 때문에 g를 r에 가깝게 잡는 것만으로 평가액을 얼마든지 키울 수 있다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`P_0`,
              name: "오늘의 주식 가치",
              description: "앞으로 받을 배당 전부의 현재가치이다.",
            },
            {
              symbol: String.raw`D_1`,
              name: "1년 뒤 배당",
              description:
                "다음 기에 받을 것으로 예상되는 주당 배당액이다. 올해 배당이 아니라 다음 기 값이라는 점에 주의한다.",
            },
            {
              symbol: String.raw`r`,
              name: "요구 수익률",
              description:
                "이 위험을 지는 대가로 요구하는 연 수익률이다. 이 값을 정하는 문제는 다음 글이 다룬다.",
            },
            {
              symbol: String.raw`g`,
              name: "배당 성장률",
              description: "배당이 매년 일정하게 늘어난다고 가정한 비율이다.",
            },
          ]}
          assumptions={[
            "배당이 영원히 일정한 비율로 늘어난다고 둔다. 실제 기업의 성장률은 단계마다 달라지므로 강한 가정이다.",
            "요구 수익률이 성장률보다 크다고 둔다. 그렇지 않으면 합이 발산해 식 자체가 성립하지 않는다.",
            "배당을 주주가 실제로 받는 현금으로 본다. 자사주 매입처럼 다른 형태로 돌려주는 경우 정의를 맞춰야 한다.",
          ]}
          interpretation="1년 뒤 배당이 1,000원, 요구 수익률이 8%, 성장률이 3%면 가치는 1,000 ÷ 0.05 = 20,000원이다. 그런데 성장률만 4%로 올리면 25,000원이 되어 25% 오른다. 여기서 읽어야 할 것은 이 식이 '참값을 계산해 준다'가 아니라 '가정을 밝히면 그 가정 아래의 값을 준다'는 점이다. 영구 성장률은 경제 전체의 장기 성장률을 넘을 수 없다는 제약을 함께 걸지 않으면, 이 식은 원하는 답을 만들어 내는 도구가 되기 쉽다."
        />

        <GordonSensitivityViz />
      </section>

      <section id="multiples" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 비슷한 회사의 주가와 이익을 빌려 비교한다
        </h2>
        <ShortExplainer spec={SHARE_RATIO} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            배당 평가식은 가정을 조금만 바꿔도 값이 크게 달라진다. 실무에서는 비슷한 회사가 이익의 몇 배에 거래되는지 보고 그 배수를 가져오기도 한다. 주가를 주당순이익으로 나누는 방법이 대표적이다.
          </p>

          <p className="leading-7">
            비교할 회사를 제대로 평가했다는 가정은 여전히 필요하다. 시장 전체가 비싸면 비교할 회사의 배수도 높아지고, 그 배수를 그대로 쓰면 비싼 값이 옮겨 온다.
          </p>

          <p className="leading-7">
            거꾸로 보면 배수에서 시장이 어떤 가정을 했는지 읽을 수 있다. 어떤 회사가 이익의 30배에 거래된다면 그 가격을 설명할 성장률과 요구 수익률의 조합은 무엇일까?
          </p>
        </div>

        <AlgorithmBlock
          title="이익 배수에 반영된 성장률을 구하는 법"
          input={[
            "관측한 배수 M = 현재 주가 P ÷ 기준 연도 주당순이익 EPS (EPS ≠ 0)",
            "배당성향 q는 이익에서 배당으로 나가는 비율이며 일정하다고 가정한다",
            "가정 후보 범위: 요구 수익률 r의 그럴듯한 구간",
          ]}
          steps={[
            {
              code: "D1 = EPS × 배당성향 × (1+g)   // 배당을 이익에서 끌어낸다",
              note: "기준 연도의 이익을 쓰므로 내년 주당순이익은 EPS × (1+g)다. 이 값에 배당성향 q를 곱하면 내년 배당 D1이 된다. 처음부터 내년 예상 EPS를 썼다면 성장 배율을 또 곱하지 않는다.",
            },
            {
              code: "P/EPS = 배당성향 × (1+g) / (r − g)",
              note: "고든 식의 양변을 기준 연도 EPS로 나눈다. 배당성향을 고정하고 r > g인 구간에서 요구 수익률과 성장률의 조합을 비교한다.",
            },
            {
              code: "M(r − g) = q(1 + g)  →  (M + q)g = Mr − q",
              note: "g가 들어 있는 항을 한쪽에 모은다. M + q ≠ 0이면 요구 수익률 후보마다 g = (Mr − q)/(M + q)로 바로 풀 수 있다. 구한 값이 r > g를 만족하는지 원래 식에 대입해 확인한다.",
            },
            {
              code: "g_next = r − q × (1 + g) / M",
              note: "반복으로 같은 답을 구하는 예도 있다. M ≠ 0일 때만 이 식을 쓸 수 있다. 한 번 반복할 때마다 오차에 −q/M을 곱하므로 |q/M| < 1이면 수렴한다. 그 밖에는 처음부터 해를 넣은 경우 등을 빼면 수렴이 보장되지 않는다.",
            },
            {
              code: "if g > 경제 장기 성장률: 이 배수는 지속 불가능한 가정 위에 있다고 판정한다",
              note: "영구 성장률이 경제 전체보다 높으면 그 회사가 언젠가 경제보다 커진다는 뜻이라 성립하지 않는다. 이 판정이 이 절차의 핵심 쓸모이다.",
            },
          ]}
          output="관측된 배수를 정당화하려면 시장이 어떤 성장률을 가정해야 하는지, 그리고 그 가정이 상식적 범위 안인지에 대한 판정"
        />

        <div id="multiple-traps" className="scroll-mt-20">
          <h3 className="mb-4 mt-12 text-xl font-bold">
            주가와 이익은 누구의 몫이며 어느 시점의 값일까?
          </h3>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              배수는 단순해 보이지만 분자와 분모가 같은 대상을 가리키지 않으면 비교가 무너진다. 주가는 주주 몫만 반영하는데 이익은 채권자 몫을 떼기 전 값일 수 있다. 그러면
              빚이 많은 회사가 자동으로 싸 보인다.
            </p>
          </div>

          <ProgressiveDetail
            title="분자와 분모를 맞춘다는 것은 무슨 뜻인가?"
            preview="주주 몫끼리, 회사 전체끼리 짝을 맞춰야 서로 다른 자본구조의 회사를 비교할 수 있다."
          >
            <p className="leading-7">
              주가는 주주에게 귀속되는 값이므로 짝이 되는 이익도 이자를 다 뺀 뒤의 순이익이어야 한다. 반대로 회사 전체의 가치를 보고 싶다면 분자에 주식 시가총액과 순부채를 더한
              값을 놓고 분모에는 이자를 떼기 전의 영업 성과를 놓아야 한다.
            </p>
            <p className="leading-7">
              둘을 섞으면 자본구조가 다른 회사들의 순위가 뒤집힌다. 빚이 많은 회사는 주주 몫이 작아져 분자가 작아지는데 분모로 이자 차감 전 이익을 쓰면 배수가 낮게 나온다. 싸
              보이는 이유가 사업이 아니라 조달 구조인 셈이다.
            </p>
            <p className="leading-7">
              시점도 맞춰야 한다. 지난 1년 실적으로 계산한 배수와 앞으로 1년 예상으로 계산한 배수는 다른 숫자이다. 성장하는 회사일수록 차이가 크다. 두 기준을 섞어 비교하면
              성장률이 높은 회사가 비싸 보이는 착시가 생긴다.
            </p>
          </ProgressiveDetail>
        </div>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          배당을 추정해도 요구 수익률은 따로 구해야 한다
        </h2>
        <ShortExplainer spec={SHARE_RISK} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            회사가 똑같이 벌어도 주식 수가 바뀌면 한 주에 돌아가는 몫이 달라진다. 새 주식을 발행하면 같은 이익을 더 많은 주식에 나누므로 주당 몫은 작아진다. 한 주의 가치를 따질 때는 앞으로 늘어날 주식까지 세어야 한다.
          </p>

          <p className="leading-7">
            이제 이 글이 미뤄 둔 것으로 돌아간다. 배당도 성장률도 추정했지만
            요구 수익률 r은 &ldquo;위험을 지는 대가&rdquo;라고만 하고 지나쳤다.
            그 대가가 얼마여야 하는지는 아직 아무도 말하지 않았다.
          </p>

          <p className="leading-7">
            여기서 중요한 사실이 하나 있다. 모든 위험에 보상이 붙는 것은 아니라는 점이다. 여러 주식에 나눠 담으면 사라지는 위험이 있고 아무리 나눠도 남는 위험이 있다.
            보상은 남는 쪽에만 붙는다.
          </p>

          <p className="leading-7">
            <Link to="/finance/risk/risk-diversification-and-pricing">위험은 나눌 수 있는 것과 없는 것으로 갈린다</Link>에서 두 위험을 계산으로 구별하고 2편부터 남겨 둔 요구 수익률 r을 구한다.
          </p>
        </div>
      </section>
    </div>
  );
}
