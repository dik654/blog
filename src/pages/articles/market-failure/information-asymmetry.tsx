import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { POOL_AVERAGE, INFO_OUT } from "./information-asymmetry/viz/sectionHeads.shorts";
import CollapseFactorViz from "./information-asymmetry/viz/CollapseFactorViz";
import DeductibleCrossViz from "./information-asymmetry/viz/DeductibleCrossViz";
import LemonsViz from "./information-asymmetry/viz/LemonsViz";
import SignalCostViz from "./information-asymmetry/viz/SignalCostViz";
import SignalThresholdViz from "./information-asymmetry/viz/SignalThresholdViz";
import UnravelCrossViz from "./information-asymmetry/viz/UnravelCrossViz";

/**
 * 좋은 중고차가 시장에서 사라지는 이유
 *
 * 경제 시리즈 8편. 앞의 모든 글은 각자가 자기 값을 알고 있다고 두었다.
 * 여기서는 한쪽만 알고 다른 쪽은 모를 때 값이 무엇을 말하게 되는지,
 * 그래서 어느 쪽이 시장에 남는지를 본다. 계약 전 숨은 특성과 계약 후
 * 숨은 행동을 함께 다루고, 가려내는 두 장치의 값을 센다.
 */
export default function InformationAsymmetryArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          차를 팔 사람만 품질을 안다면
        </h2>
        <LemonsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞의 글들에서 살 사람은 자기가 얼마를 낼지 알고 팔 사람은 자기 비용을 알았다. 상대의 숫자를 몰라도 물건 자체는 같은 것으로 봤다.
          </p>

          <p className="leading-7">
            중고차를 사려고 한다. 주인은 몇 년 동안 차를 몰아서 어디가 어떤지 안다. 나는 겉모습만 볼 수 있다.
          </p>

          <p className="leading-7">
            좋은 차와 나쁜 차를 가릴 수 없다면 각 차에 다른 가격을 부르기 어렵다. 그러면 구매자는 얼마나 낼지 정할 때 <strong>그 가격에 나온 차들의 평균 가치</strong>를 본다.
          </p>
        </div>

        <ContentBoundary article="information-asymmetry" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <strong>차의 상태를 한쪽만 안다면 어떤 가격에 어떤 차가 거래될까?</strong>
          </p>

          <p className="leading-7">
            제시한 가격에 따라 어떤 차가 나오고 평균이 어떻게 달라지는지 보자. 좋은 차가 빠지는 걸 막으려면 구별할 방법이 필요하다. 비용을 들여서라도 차이를 보여 줄 이유가 있는지, 계약을 맺은 뒤 행동을 알기 어려우면 무엇이 달라지는지도 따져 보자.
          </p>

          <p className="leading-7">
            좋은 차를 가진 사람도 자기 차가 좋다고 말할 수 있다. 문제는 나쁜 차를 가진 사람도 똑같이 말할 수 있다는 데 있다. 말만 가지고는 차이를 알 수 없으니 한쪽을 탓해도 풀리지 않는다.
          </p>
        </div>
      </section>

      <section id="pooling" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 여섯 대의 차에 같은 가격을 부르면
        </h2>
        <ShortExplainer spec={POOL_AVERAGE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            중고차 여섯 대를 주인들은 각각 2, 4, 6, 8, 10, 12로 평가한다. 구매자는 같은 차를 1.5배로 쳐서 3, 6, 9, 12, 15, 18로 본다고 하자.
          </p>

          <p className="leading-7">
            어느 차든 구매자가 더 높게 평가한다. 여섯 대가 다 거래되면 양쪽이 얻는 이득은 차례로 1, 2, 3, 4, 5, 6이다. 합은 21이다.
          </p>

          <p className="leading-7">
            문제는 구매자가 여섯 대의 상태를 구별할 수 없다는 점이다. 한 대씩 가치를 알 수 없어 가격을 하나만 부른다.
          </p>

          <p className="leading-7">
            그러면 두 가지 일이 함께 생긴다. 시장에 나온 좋은 차와 나쁜 차에는 <strong>같은 가격이 붙는다.</strong> 그 가격보다 자기 차의 가치를 높게 보는 주인은 아예 팔러 나오지 않는다.
          </p>

          <p className="leading-7">
            좋은 차의 주인이 차 상태를 직접 설명하면 어떨까? 나쁜 차의 주인도 그대로 따라 할 수 있어 말만으로는 둘을 가리기 어렵다.
          </p>
        </div>

        <CitationBlock
          source="George A. Akerlof, “The Market for ‘Lemons’: Quality Uncertainty and the Market Mechanism”, The Quarterly Journal of Economics, Vol. 84, No. 3, August 1970, pp. 488–500"
          citeKey={1}
          href="https://doi.org/10.2307/1879431"
        >
          애컬로프는 이 구조를 이렇게 적었다. &ldquo;An asymmetry in available information has developed: for the sellers now have more knowledge about the quality of a car than the buyers. But good cars and bad cars must still sell at the same price &mdash; since it is impossible for a buyer to tell the difference between a good car and a bad car.&rdquo; 그래서 &ldquo;the owner of a good machine must be locked in&rdquo;이라고 썼다. 나쁜 것이 좋은 것을 몰아낸다는 점에서 악화가 양화를 몰아내는 현상과 닮았지만 차이도 있다고 짚었다. &ldquo;In Gresham&rsquo;s law, however, presumably both buyer and seller can tell the difference between good and bad money. So the analogy is instructive, but not complete.&rdquo; 원문 열세 쪽을 내려받아 이 대목과 뒤에서 인용한 문장을 직접 대조했다. 여섯 대의 숫자 예시는 같은 구조를 줄여 새로 계산했다. 구매자가 1.5배로 평가한다는 가정만 논문의 U₂ 효용함수와 같은 비율을 썼다.
        </CitationBlock>
      </section>

      <section id="unravelling" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 가격을 8까지 올리면 네 대가 팔릴까?
        </h2>
        <UnravelCrossViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            구매자가 가격을 하나 부르면 자기 차의 가치가 그 가격 이하라고 보는 사람만 차를 내놓는다. 어떤 차가 시장에 나올지는 부른 가격에 달려 있다.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            2를 부르면 첫째 한 대만 나온다. 구매자가 보는 가치는 3이라 2를 내도 이득이다. 6을 부르면 세 대가 나오고 평균이 6이다. 이때도 손해는 없다.
          </p>

          <p className="leading-7">
            8을 부르면 네 대가 나온다. 구매자에게는 이 네 대가 평균 7.5만큼의 가치가 있다. <strong>8을 내고 평균 7.5를 받는 셈이니 사지 않는다.</strong> 10과 12에서도 같은 일이 생긴다.
          </p>

          <p className="leading-7">
            가격을 올리면 더 좋은 차가 새로 나오지만 먼저 나온 차들도 그대로 남는다. 평균에는 새 차 한 대의 가치가 다른 차들과 섞여 들어간다. 그래서 이 예에서는 가격이 평균보다 더 빨리 오른다.
          </p>

          <p className="leading-7">
            구매자가 감당할 수 있는 가장 높은 가격은 6이다. 세 대만 거래된다. 나오지 않은 세 대의 가치를 구매자는 12, 15, 18로, 판매자는 8, 10, 12로 본다. 모두 거래하면 이득일 차들이다.
          </p>

          <p className="leading-7">
            <strong>사라진 15는 좋은 차 세 대에서 얻을 수 있던 이득이다.</strong> 앞 두 글에서 수량이 얼마나 어긋나는지 살폈다면 이번에는 어느 쪽이 시장에 남는지까지 봐야 한다.
          </p>
        </div>

        <ExplainedFormula
          question="차를 구별할 수 없으면 어디까지 낼까?"
          idea="가격을 부르면 그 가격 이하로 자기 차를 평가하는 사람이 나온다. 나온 차들의 평균 가치를 보고 구매자가 그만큼 낼지 정한다. 이 예에서는 가격을 올려 좋은 차가 한 대씩 늘어도 평균은 더 천천히 오른다. 평균이 부른 가격 이상인 마지막 가격을 찾는다."
          formula={String.raw`P^{*} = \max\{P : k \cdot \mathbb{E}[v \mid v \le P] \ge P\}, \qquad L = \sum_{v > P^{*}} (k v - v)`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{P^{*} = \max\{P : k \cdot \mathbb{E}[v \mid v \le P] \ge P\}}_{\text{값이 멈추는 자리}}\\[5pt]\underbrace{L = \textstyle\sum_{v > P^{*}} (k-1) v}_{\text{안 나온 것들의 사라진 이득}}\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}P^*=\max_{k\,\mathbb{E}[v\mid v\le P]\ge P}P\\[3pt]L=\sum_{v>P^*}(kv-v)\end{gathered}`}
          operations={[
            {
              expression: String.raw`\mathbb{E}[v \mid v \le P]`,
              annotation: [
                "부른 가격 이하로 주인이 평가한 차들만 모아 낸 평균이다. 구매자가 실제로 고를 차는 여기서 나온다.",
                "가격을 높여 차가 더 나와도 그중 한 대만 새로 들어온다. 그래서 이 예의 후보 가격을 따라가면 평균은 가격만큼 빨리 오르지 않는다.",
              ],
            },
            {
              expression: String.raw`k \cdot \mathbb{E}[v \mid v \le P] \ge P`,
              annotation: [
                "구매자는 그중 한 대의 정체를 모른다. 평균을 기준으로 이 가격을 낼지 정한다.",
                "부등식이 성립하는 가장 높은 가격에서 멈춘다. 그보다 자기 차를 높게 평가한 사람은 팔지 않는다.",
              ],
            },
            {
              expression: String.raw`\sum_{v > P^{*}} (k-1) v`,
              annotation: [
                "시장에 나오지 않은 차마다 구매자와 판매자의 평가액 차이를 더한다.",
                "그 차들이 좋아서 생긴 손실이다. 부른 가격이 주인이 생각하는 가치에 못 미쳐 이득을 얻을 거래가 사라졌다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`v`,
              name: "판매자가 자기 차에 매기는 가치",
              description:
                "차의 상태를 나타내는 숫자다. 판매자만 아는 값으로 여기서는 2, 4, 6, 8, 10, 12다.",
            },
            {
              symbol: String.raw`k`,
              name: "구매자가 매기는 가치의 배수",
              description:
                "이 예에서는 판매자 가치의 1.5배다. 배수가 클수록 구매자의 평균 가치가 가격을 따라잡기 쉽다.",
            },
            {
              symbol: String.raw`P^{*}`,
              name: "마지막으로 낼 수 있는 가격",
              description:
                "이 가격보다 자기 차를 높게 평가한 주인은 팔지 않는다. 그래서 이 가격이 거래할 수 있는 범위를 정한다.",
            },
          ]}
          assumptions={[
            "구매자가 차를 전혀 구별할 수 없다고 가정한다. 점검하거나 이력을 보면 어느 정도 구별할 수 있고 이 계산에서 본 효과도 그만큼 약해진다.",
            "판매자는 자기 물건을 정확히 안다고 가정한다. 양쪽 모두 모른다면 정보의 차이보다 양쪽이 함께 지는 위험을 따져야 한다.",
            "구매자가 각 품질의 차가 얼마나 있는지 안다고 가정한다. 분포조차 모르면 평균을 구할 수도 없다.",
          ]}
          interpretation="판매자의 가치가 2, 4, 6, 8, 10, 12이고 구매자는 각각 1.5배로 본다. 가격 2에는 한 대가 나와 평균이 3이다. 6에는 세 대가 나와 평균 6이고 8에는 네 대가 나와 평균 7.5다. 결국 6에 세 대만 거래된다. 나오지 않은 좋은 차들에서 4, 5, 6을 더한 15를 잃는다. 주인이 보는 가치보다 평균에 따른 가격이 낮아서다. 그렇다고 이런 시장에서 언제나 거래가 사라지는 것은 아니다. 논문의 연속형 예에서는 가장 낮은 가치가 0까지 이어져 거래가 사라진다. 여기서는 2에서 끊겨 절반이 남는다."
        />

        <CollapseFactorViz />

        <TermBreakdown
          title="몇 대나 남을지 정하는 두 숫자"
          description="구매자의 평가 배수와 가장 낮은 차의 가치에 따라 한 대만 남기도 하고 여섯 대가 다 거래되기도 한다."
          items={[
            {
              term: "산 쪽이 1.2배로 치면",
              description:
                "구매자가 기대한 평균 가치가 가격을 거의 못 따라가 가장 낮은 한 대만 거래된다.",
              example:
                "4를 부르면 두 대가 나오는데 평균이 3.6이라 벌써 가격에 못 미친다.",
              boundary:
                "배수가 1에 가까워질수록 원래 거래에서 얻을 이득도 작아진다. 몇 대가 빠졌는지와 얼마를 잃었는지를 함께 살펴야 한다.",
            },
            {
              term: "산 쪽이 2배로 치면",
              description: "여섯 대가 다 팔려 거래가 하나도 사라지지 않는다.",
              example:
                "12를 불러도 여섯 대의 판매자 평가액 평균은 7이다. 두 배인 14가 12를 넘는다.",
              boundary:
                "여전히 차를 구별할 수 없지만 모두 거래된다. 정보가 한쪽에 몰렸다는 사실만으로 시장이 얼마나 줄어들지 알 수 없다.",
            },
            {
              term: "가장 나쁜 것의 값이 0이면",
              description: "논문의 연속형 예에서는 어떤 양의 가격에서도 평균 가치가 그보다 낮아 거래가 사라진다.",
              example:
                "P를 부르면 나온 차들의 평균이 P의 절반 근처다. 1.5배를 해도 P에 못 미친다.",
              boundary:
                "가장 낮은 가치가 어디인지가 중요하다. 그 조건이 달라지면 정보가 한쪽에 있어도 거래가 모두 사라지지는 않는다.",
            },
          ]}
        />
      </section>

      <section id="signaling" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 말로 구별하지 못하면 무엇을 보여 줄까?
        </h2>
        <SignalCostViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            나쁜 차의 주인도 좋은 차의 주인과 똑같이 말할 수 있다. 그렇다면 한쪽이 <strong>따라 하기 어려운</strong> 신호를 보낼 수 있을까?
          </p>

          <p className="leading-7">
            일자리를 예로 보자. 한쪽은 12만큼 일하고 다른 쪽은 6만큼 일하는데 겉으로는 구별이 안 된다. 절반씩 섞여 있다면 평균인 9를 받는다.
          </p>

          <p className="leading-7">
            이번에는 자격증을 딸 수 있다고 하자. 여기서는 자격증을 따도 일을 더 잘하게 되지는 않는다고 가정한다. 취득하는 데 비용만 든다.
          </p>

          <p className="leading-7">
            일을 더 많이 하는 사람에게 자격증 한 단위를 따는 비용은 1이다. 일을 덜 하는 사람에게는 4다. 일을 더 잘하는 사람이 자격증도 더 쉽게 따는 예다.
          </p>

          <p className="leading-7">
            두 단위를 갖춰야 12를 준다면 일을 잘하는 사람은 어떻게 할까? 12에서 비용 2를 빼도 10이라 자격증 없이 6을 받는 것보다 낫다.
          </p>

          <p className="leading-7">
            다른 쪽은 12에서 비용 8을 빼면 4다. 자격증 없이 6을 받는 편이 낫다. <strong>같은 두 단위를 요구해도 한쪽만 자격증을 딴다.</strong> 이제 둘을 구별할 수 있다.
          </p>

          <p className="leading-7">
            두 사람에게 남는 몫을 더하면 10에 6을 더한 16이다. 섞여 있을 때는 9씩 받아 18이었다. <strong>줄어든 2는 자격증을 따는 데 쓴 비용이다.</strong>
          </p>

          <p className="leading-7">
            두 사람을 구별할 수 있게 됐지만 해내는 일은 늘지 않았다. 앞 절에서 구별하지 못해 놓친 15와 여기서 구별하려고 쓴 2는 서로 다른 예의 금액이다. 어느 쪽이 클지는 상황마다 다르다.
          </p>
        </div>

        <CitationBlock
          source="Michael Spence, “Job Market Signaling”, The Quarterly Journal of Economics, Vol. 87, No. 3, August 1973, pp. 355–374"
          citeKey={2}
          href="https://doi.org/10.2307/1882010"
        >
          스펜스는 신호가 두 유형을 가를 조건을 &ldquo;A Critical Assumption&rdquo;이라는 소절에서 따로 다뤘다. &ldquo;It is not difficult to see that a signal will not effectively distinguish one applicant from another, unless the costs of signaling are negatively correlated with productive capability. For if this condition fails to hold, given the offered wage schedule, everyone will invest in the signal in exactly the same way.&rdquo; 이 절의 비용 1과 4가 그 조건을 나타낸다. 논문에 나온 수치로는 일을 잘하는 쪽도 손해다. 능력이 1과 2이고 각각 비용이 y와 y/2이면 둘이 갈리는 범위는 1 &lt; y* &lt; 2다. 절반씩 섞이면 값은 1.5인데 일을 잘하는 쪽의 순이익 2 − y*/2는 그보다 늘 작다. 그래서 &ldquo;Thus, everyone would prefer a situation in which there is no signaling&rdquo;이라고 썼다. 이 절에서 그쪽이 1만큼 더 얻은 까닭은 비용 비가 1대 4로 더 크게 벌어진 데 있다. 일반적인 결론은 아니다. 잘하는 쪽의 비용을 다른 쪽의 비용으로 나눈 비율이 덜 하는 사람의 비율보다 작아야 한다.
        </CitationBlock>

        <SignalThresholdViz />

        <AlgorithmBlock
          title="신호를 보내면 두 유형을 구별할 수 있을까?"
          input={[
            "두 유형이 실제로 해내는 양의 차이",
            "신호를 보내는 데 유형마다 드는 비용",
            "못하는 쪽의 비율",
          ]}
          steps={[
            {
              code: "if 표시 비용이 유형과 무관하다: 여기서 멈춘다",
              note: "비용이 같으면 누구나 같은 방식으로 갖춘다. 말로만 주장했을 때처럼 두 쪽을 구별하기 어렵다.",
            },
            {
              code: "s_min = 해내는 양의 차이 ÷ 못하는 쪽의 단위 비용",
              note: "비용이 더 큰 쪽에서 따라 할지 말지 갈리는 기준이다. 이 예에서는 6을 4로 나눠 1.5다. 이보다 많이 요구해야 따라 하지 않는다.",
            },
            {
              code: "if 잘하는 쪽의 순이익 < 섞였을 때의 값: 갈라져도 아무도 낫지 않다",
              note: "잘하는 쪽의 단위 비용을 다른 쪽의 단위 비용으로 나눈 값이 덜 하는 사람의 비율 이상이면 이런 경우가 생긴다. 논문이 쓴 숫자도 그렇다.",
            },
            {
              code: "전체 = 섞였을 때의 합 − 표시에 들어간 값",
              note: "신호가 일하는 능력을 바꾸지 않는다면 신호를 보내는 데 실제로 들어간 비용만큼 합이 줄어든다.",
            },
            {
              code: "앞 절에서 잃은 이득과 여기서 신호에 쓴 비용을 견준다",
              note: "구별하는 편이 나은지는 되찾을 이득과 구별할 비용 중 무엇이 더 큰지에 달렸다. 시장마다 다르다.",
            },
          ]}
          output="이 표시가 유형을 갈라내는지, 갈라낸다면 그 대가가 얼마인지"
        />
      </section>

      <section id="hidden-action" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 계약한 뒤 조심할 이유가 달라지면
        </h2>
        <DeductibleCrossViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            지금까지는 계약 전부터 한쪽만 아는 특성이 있었다. 계약할 때는 같은 정보를 갖고도 나중에 한쪽의 행동이 달라질 수 있다.
          </p>

          <p className="leading-7">
            사고가 나면 100을 잃는다. 조심하면 사고 확률이 0.1이고 조심하지 않으면 0.3이다. 조심하는 데 10이 든다고 하자.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            보험이 없을 때 조심하면 기대 손해 10에 주의 비용 10을 더해 20을 쓴다. 조심하지 않으면 기대 손해가 30이다. <strong>20이 더 작으니 조심한다.</strong>
          </p>

          <p className="leading-7">
            손해를 전부 보상하는 보험에 들면 사고가 나도 본인이 직접 낼 돈은 없다. 이제 본인에게는 조심하는 비용 10만 보인다. <strong>이 예에서는 조심하지 않는 쪽을 고른다.</strong>
          </p>

          <p className="leading-7">
            사고 확률이 0.3으로 올라 전체 비용이 30이 된다. 이 모형에서 결국 보험료도 그만큼 올라 본인이 낸다. 원래 20이면 되던 비용이 30으로 올라 10만큼 손해다.
          </p>

          <p className="leading-7">
            가입자가 거짓말을 해서 생긴 결과일까? 자기에게 돌아오는 비용을 정확히 셌지만 보험이 보상할 손해가 본인 장부에서 빠져 있었다.
          </p>

          <p className="leading-7">
            사고 손해의 일부를 본인이 내면 계산도 달라진다. 자기부담이 60이면 조심할 때 16, 조심하지 않을 때 18이다. 다시 조심하는 편이 낫다.
          </p>

          <p className="leading-7">
            두 비용은 자기부담 50에서 같다. 이보다 작으면 두 선택에 공통으로 내는 보험료를 아무리 깎아도 조심할 이유가 생기지 않는다. 그런데 50 이상을 본인이 내면 <strong>손해의 절반 이상을 보험으로 덜어 내지 못한다.</strong>
          </p>
        </div>

        <ExplainedFormula
          question="자기부담이 얼마면 조심할까?"
          idea="조심해서 아끼는 기대 손해와 조심하는 데 드는 비용을 견준다. 보험이 손해를 일부 갚아 주면 조심해서 아낄 몫도 줄어든다. 이 몫이 주의 비용을 채우려면 자기부담이 적어도 주의 비용을 사고 확률의 차이로 나눈 값만큼은 돼야 한다."
          formula={String.raw`p_{1} d + c \le p_{0} d \iff d \ge \frac{c}{p_{0} - p_{1}}`}
          annotatedFormula={String.raw`\underbrace{p_{1} d + c \le p_{0} d}_{\text{주의하는 편이 나은 조건}} \iff \underbrace{d \ge \frac{c}{p_{0} - p_{1}}}_{\text{본인에게 남겨야 하는 몫}}`}
          mobileFormula={String.raw`\begin{gathered}p_1 d+c\le p_0 d\\\iff d\ge \frac{c}{p_0-p_1}\end{gathered}`}
          operations={[
            {
              expression: String.raw`p_{1} d + c`,
              annotation: [
                "조심할 때의 예상 지출이다. 낮아진 확률에 자기부담을 곱하고 주의 비용을 더한다.",
                "자기부담이 0이면 주의 비용만 남는다. 그래서 전액을 보상받으면 이 예에서는 조심할 이유가 사라진다.",
              ],
            },
            {
              expression: String.raw`p_{0} d`,
              annotation: [
                "조심하지 않을 때의 예상 지출이다.",
                "보험이 갚아 줄 부분은 빠지므로 여기에도 손해 중 본인이 내는 몫만 들어간다.",
              ],
            },
            {
              expression: String.raw`d \ge \frac{c}{p_{0} - p_{1}}`,
              annotation: [
                "두 비용이 같아지는 자기부담이다. 주의 비용을 조심해서 낮출 수 있는 사고 확률의 폭으로 나눈다.",
                "조심할 때 사고 확률이 크게 낮아지면 필요한 자기부담도 작아진다. 거의 변하지 않는 사고라면 기준이 손해 전액보다 높아져 어떤 자기부담으로도 조심할 이유를 되살릴 수 없다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`d`,
              name: "본인에게 남기는 몫",
              description:
                "사고 손해에서 보험이 보상하지 않아 본인이 직접 내는 금액이다.",
            },
            {
              symbol: String.raw`c`,
              name: "주의에 드는 값",
              description:
                "조심하느라 쓰는 시간이나 돈, 감수하는 불편의 가치다. 이 예에서는 10이다.",
            },
            {
              symbol: String.raw`p_{0},\; p_{1}`,
              name: "주의하지 않을 때와 할 때의 사고 확률",
              description: "이 예에서 각각 0.3과 0.1이다. 두 확률의 차이에 따라 필요한 자기부담이 달라진다.",
            },
          ]}
          assumptions={[
            "조심하거나 하지 않거나 둘 중 하나만 고른다. 실제로는 주의의 정도가 연속적이라 자기부담이 커지면 조금씩 더 조심할 수 있다.",
            "보험사는 가입자가 조심했는지 전혀 볼 수 없다고 본다. 볼 수 있다면 그 행동을 계약 조건으로 걸 수 있다. 실제 계약은 그 중간이다.",
            "본인이 위험 자체를 얼마나 피하고 싶은지는 세지 않는다. 이를 넣으면 자기부담을 키울 때의 손해가 더 커진다.",
          ]}
          interpretation="손해는 100, 조심하면 사고 확률은 0.1, 그렇지 않으면 0.3이다. 주의 비용은 10이다. 보험이 없으면 조심할 때 20, 하지 않을 때 30이 들어 조심한다. 전액 보상하면 본인에게 주의 비용 10만 남아 조심하지 않게 되고 전체 비용은 20에서 30으로 는다. 두 비용이 같아지는 자기부담은 10 ÷ 0.2 = 50이다. 60을 부담하면 16과 18이라 조심한다. 손해의 절반 이상을 본인에게 남겨야 하는 만큼 보험이 덜어 줄 위험은 줄어든다. 이 결과로 가입자를 부도덕하다고 볼 수 없다. 자기 비용은 제대로 셌지만 장부에서 사고 손해가 빠졌기 때문이다."
        />

        <CitationBlock
          source="Kenneth J. Arrow, “Uncertainty and the Welfare Economics of Medical Care”, The American Economic Review, Vol. LIII, No. 5, December 1963, §V.C"
          citeKey={3}
          href="https://www.jstor.org/stable/1812044"
        >
          애로는 한 논문에서 계약 전과 뒤의 두 문제를 함께 다뤘다. 계약 뒤의 행동에는 &ldquo;What is desired in the case of insurance is that the event against which insurance is taken be out of the control of the individual. Unfortunately, in real life this separation can never be made perfectly&rdquo;라고 쓰고 부주의하면 불이 날 확률이 달라지는 예를 들었다. 같은 문단에서 대응책도 밝혔다. &ldquo;Coinsurance provisions have been introduced into many major medical policies to meet this contingency as well as the risk aversion of the insurance companies.&rdquo; 계약 전에 위험이 숨겨진 경우에는 위험별로 보험료를 나누지 않으면 &ldquo;insurance plans could arise which charged lower premiums to preferred risks and draw them off, leaving the plan which does not discriminate among risks with only an adverse selection of them&rdquo;이라고 썼다. 세계보건기구가 2004년에 공개한 전재본으로 이 대목들을 직접 대조했다. 줄임표로 중간중간 생략한 발췌본이어서 인용한 문단 밖의 맥락까지 확인하지 못했다. 이 절의 숫자 예시는 논문에서 가져오지 않았다.
        </CitationBlock>

        <ProgressiveDetail
          title="지킬 뜻이 있는 약속을 어떻게 가릴까?"
          preview="어떤 약속에 법의 힘을 붙일지 가리는 요건과 비용을 통해 주의 수준을 바꾸는 판단은 법을 다룬 글에도 나온다."
        >
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              <Link to="/law/private-law/contract-and-enforceable-promise#which-promises">법으로 지킬 약속을 가리는 기준</Link>에서도 비용이 드는 형식을 요구한다. 모든 약속에 법의 힘을 붙이지 않고 요건을 갖춘 약속을 가린다. 그 요건은 약속을 지킬 생각이 없는 쪽에 더 부담스럽다.
            </p>

            <p className="leading-7">
              <Link to="/law/private-law/tort-and-accident-cost#how-much-care">주의 수준을 정하는 판단</Link>에서도 조치를 하나 더 할 때 드는 비용과 줄어드는 기대 손해를 견준다. 여기서 자기부담을 정할 때 쓴 부등식도 같은 비교를 보험에 적용한 것이다.
            </p>

            <p className="leading-7">
              판단하는 시점은 다르다. 법을 다룬 글에서는 사고가 난 뒤 누가 얼마를 물어야 할지 따진다. 여기서는 사고 전에 계약으로 얼마를 본인에게 남길지 정한다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          구별하려고 쓴 비용까지 빼면
        </h2>
        <ShortExplainer spec={INFO_OUT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            중고차 예에서는 구별하지 못해 15를 잃었다. 자격증 예에서는 구별하려고 2를 썼다. 같은 시장에서 판단하려면 되찾을 수 있는 이득과 구별하는 데 드는 비용을 함께 알아야 한다.
          </p>

          <p className="leading-7">
            논문에서 든 보증과 상호, 자격증에도 모두 비용이 든다. 그 비용을 빼고도 남는 게 있을 때만 이득이다.
          </p>

          <p className="leading-7">
            구별한 뒤 모두가 나아진다는 보장도 없다. 앞 절의 논문에서는 일을 잘하는 쪽까지 손해를 봤다.
          </p>

          <p className="leading-7">
            여기서는 구매자가 차를 전혀 구별할 수 없다고 가정했다. 실제로는 점검과 이력을 통해 어느 정도 확인할 수 있다. 또 자격증을 따도 능력이 그대로라고 봤지만 실제 교육은 능력도 바꿀 수 있다.
          </p>

          <p className="leading-7">
            자격증이 사람을 구별하는 일만 하는지, 능력도 키우는지는 자료를 보고 가려야 한다. 여기서는 한쪽 끝을 가정해 계산했고 실제로 그 사이 어디쯤인지까지 재지는 않았다.
          </p>

          <p className="leading-7">
            가격에 넣지 않은 비용, 내지 않은 사람을 가려내기 어려운 경우, 한쪽만 아는 정보까지 세 가지를 살폈다. 다음 장에서는 각자의 결정을 모두 더해 보자. 그렇게 더하면 무엇이 보이고 무엇을 놓칠까?
          </p>
        </div>
      </section>
    </div>
  );
}
