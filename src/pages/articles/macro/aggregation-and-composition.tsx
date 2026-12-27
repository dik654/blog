import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SPEND_INCOME, THRIFT_ROUNDS, THRIFT_OUT } from "./aggregation-and-composition/viz/sectionHeads.shorts";
import ThriftParadoxViz from "./aggregation-and-composition/viz/ThriftParadoxViz";
import MultiplierLeakViz from "./aggregation-and-composition/viz/MultiplierLeakViz";
import HiddenDistributionViz from "./aggregation-and-composition/viz/HiddenDistributionViz";

/**
 * 모두가 아끼면 저축도 늘어날까?
 *
 * 경제학 1권 4장의 첫 글. 앞 여덟 편은 전부 한 시장 안의 결정이었고
 * 한 사람의 소득이 자기 결정에 따라 움직이지 않는다는 전제가 깔려 있었다.
 * 여기서 그 전제를 풀고, 모두의 결정을 동시에 합칠 때 무엇이 뒤집히는지를
 * 본다. 통화·금리·물가는 다루지 않고 되먹임의 구조와 총량의 한계만 다룬다.
 */
export default function AggregationAndCompositionArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          빵을 덜 사면 누가 덜 벌까?
        </h2>
        <ThriftParadoxViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 여덟 편에서 한 사람이 덜 사기로 하면 그 시장의 가격이 조금 움직일 수는 있어도 <strong>그 사람의 소득은 그대로였다.</strong>
          </p>

          <p className="leading-7">
            오늘 빵을 한 개 덜 산다고 내 월급이 줄어들지는 않는다. 한 사람의 결정이 자기 소득을 바꿀 만큼 크지 않기 때문이다.
          </p>

          <p className="leading-7">
            모두가 동시에 덜 사면 어떨까? 내가 빵값을 아끼면 빵집 주인은 그만큼 덜 번다. 소득이 줄어든 주인도 다른 곳에서 덜 쓴다.
          </p>
        </div>

        <ContentBoundary article="aggregation-and-composition" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <strong>혼자 할 때 옳은 선택을 다 같이 하면 왜 결과가 달라질까? 합계만 보면 무엇을 놓칠까?</strong>
          </p>

          <p className="leading-7">
            한 사람의 지출이 다른 사람의 소득이라면 모두가 아껴도 저축이 늘지 않을 수 있다. 그 과정을 계산해 보고, 처음 쓴 돈이 여러 사람을 거치며 소득을 얼마나 늘리는지 따져 보자. 마지막에는 소득의 합계만으로 알 수 없는 것들을 살핀다.
          </p>

          <p className="leading-7">
            돈의 양과 이자율이 어떻게 정해지는지는 다루지 않는다. 가격과 이자율을 고정해 두고 지출과 소득이 서로 미치는 영향만 계산한다. 마지막 절에서 두 값이 움직이면 결과가 어떻게 달라질지 짚는다.
          </p>
        </div>
      </section>

      <section id="spending-is-income" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 빵을 산 사람의 지출과 판 사람의 소득
        </h2>
        <ShortExplainer spec={SPEND_INCOME} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 여덟 편에서는 한 시장만 봤다. 그 시장 밖에서 얻는 소득이 어디서 오는지까지 물을 필요가 없었다.
          </p>

          <p className="leading-7">
            모든 시장을 합치면 그 질문을 피할 수 없다. 누군가 쓴 돈을 다른 사람이 받고, 누군가 받은 돈을 다른 사람이 썼다. <strong>같은 거래를 양쪽에서 보면 하나는 지출이고 다른 하나는 소득이다.</strong>
          </p>

          <p className="leading-7">
            정부와 나라 밖 거래를 뺀 경제를 생각하자. 한 해의 생산물을 소비하거나 새로 만드는 데 쓴다면 번 소득에서 소비를 뺀 금액은 새로 만드는 데 쓴 금액, 곧 투자와 같다.
          </p>

          <p className="leading-7">
            한 해 소득이 250이고 소비가 220이면 남는 돈은 30이다. 이 저축 30이 투자 30과 같다.
          </p>

          <p className="leading-7">
            이 모형에서 전체 저축과 투자가 같은 이유는 두 금액을 그렇게 정의했기 때문이다. 개인은 다르다. 내가 남긴 돈과 내가 새로 만드는 데 쓴 돈이 같아야 할 이유는 없다.
          </p>

          <p className="leading-7">
            <strong>한 사람에게 성립하는 관계와 모두를 합쳤을 때 성립하는 관계가 다르다.</strong>
          </p>
        </div>

        <CitationBlock
          source="John Maynard Keynes, The General Theory of Employment, Interest and Money (1936), 프랑스어판 서문"
          citeKey={1}
          href="https://gutenberg.net.au/ebooks03/0300071h/printall.html"
        >
          케인스는 부분에 관해 얻은 결론을 전체에 적용하다 생기는 오류를 짚었다. &ldquo;I argue that important mistakes have been made through extending to the system as a whole conclusions which have been correctly arrived at in respect of a part of it taken in isolation.&rdquo; 그 까닭도 이어서 밝혔다. &ldquo;the demand arising out of the consumption and investment of one individual is the source of the incomes of other individuals, so that incomes in general are not independent, quite the contrary, of the disposition of individuals to spend and invest.&rdquo; 전체 저축과 투자는 같아도 개인의 저축과 투자 사이에는 그런 관계가 없다는 설명도 같은 문단에 있다. 호주 구텐베르크가 공개한 전문에서 이 대목과 다음 절의 인용문들을 직접 대조했다.
        </CitationBlock>
      </section>

      <section id="thrift" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 모두가 아껴도 저축은 왜 30일까?
        </h2>
        <ShortExplainer spec={THRIFT_ROUNDS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞날이 걱정돼 모두가 지출을 줄이기로 했다. 다 합쳐 처음에 10을 덜 쓴다고 하자. 한 사람씩 보면 소득이 그대로일 때 덜 쓴 만큼 더 남으니 이치에 맞는다.
          </p>

          <p className="leading-7">
            소득이 1 늘면 0.8을 더 쓰고 1 줄면 0.8을 덜 쓴다고 하자. 처음 지출이 10 줄면 그만큼 덜 번 사람들이 다음에 8을 덜 쓴다. 다음에는 6.4, 그다음에는 5.12가 줄어든다.
          </p>

          <p className="leading-7">
            이렇게 줄어든 소득을 모두 더하면 50이다. 처음 줄이기로 한 지출은 10이었는데 <strong>소득은 250에서 200으로 내려간다.</strong>
          </p>

          <p className="leading-7">
            이제 소득 200에서 소비 170을 빼면 30이 남는다. <strong>저축액은 아끼기 전과 같다.</strong>
          </p>

          <p className="leading-7">
            앞 절에서 봤듯이 전체 저축은 투자와 같다. 이 계산에서는 투자액을 30에 고정했으니 저축액도 변할 수 없다.
          </p>

          <p className="leading-7">
            저축률은 올랐다. 30을 250으로 나누면 12퍼센트이고 30을 200으로 나누면 15퍼센트다. 소득에서 더 큰 몫을 아꼈어도 남은 금액은 같다.
          </p>

          <p className="leading-7">
            한 사람씩 보면 지출을 줄이려는 판단은 옳았다. 그런데 다 같이 아끼고 나니 소득만 50 줄었다.
          </p>
        </div>

        <ExplainedFormula
          question="다 같이 아껴도 왜 저축이 늘지 않을까?"
          idea="소득에서 소비를 빼면 저축이다. 그런데 소비를 줄이면 소득도 줄어든다. 투자가 고정된 이 예에서는 두 금액이 똑같이 줄어든다. 저축률을 구할 때 분모인 소득은 작아져도 저축액은 투자액과 같다."
          formula={String.raw`Y = cY + a + I \;\Rightarrow\; Y = \frac{a+I}{1-c}, \qquad S = Y - (cY + a) = I`}
          annotatedFormula={String.raw`\underbrace{Y = \frac{a+I}{1-c}}_{\text{소득이 정해지는 자리}}, \qquad \underbrace{S = (1-c)Y - a = I}_{\text{남는 것은 투자와 같다}}`}
          mobileFormula={String.raw`\begin{gathered}Y=cY+a+I\\\Rightarrow Y=\frac{a+I}{1-c}\\S=Y-(cY+a)=I\end{gathered}`}
          operations={[
            {
              expression: String.raw`Y = cY + a + I`,
              annotation: [
                "소득은 소비와 투자를 합한 금액이다. 소비가 다시 소득에 달려 있어서 오른쪽에도 Y가 들어간다.",
                "앞 여덟 편에서는 한 시장만 보느라 그 밖에서 벌어들인 소득은 주어진 대로 뒀다. 지출이 자기 소득을 바꾸는 과정을 따질 필요가 없었다.",
              ],
            },
            {
              expression: String.raw`Y = \frac{a+I}{1-c}`,
              annotation: [
                "양변에서 소득 항을 모아 Y를 구한다. 분모는 늘어난 소득 중 다시 쓰지 않는 몫이다.",
                "a를 10 줄이면 Y는 10을 그 몫으로 나눈 만큼 준다. c가 0.8이면 분모는 0.2라서 50이 줄어든다.",
              ],
            },
            {
              expression: String.raw`S = (1-c)Y - a = I`,
              annotation: [
                "소득에서 소비를 빼 저축을 구하고 앞에서 구한 Y를 대입한다.",
                "식에서 a가 사라진다. 얼마나 아끼기로 하든 저축액은 투자액과 같다. 달라지는 것은 그만큼 남을 때의 소득이다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`c`,
              name: "소득이 1 늘 때 더 쓰는 몫",
              description:
                "여기서는 0.8이다. 0과 1 사이에서 1에 가까울수록 지출 변화가 소득에 더 크게 돌아온다.",
            },
            {
              symbol: String.raw`a`,
              name: "소득과 무관하게 쓰는 금액",
              description:
                "지출을 줄이기로 할 때 바꾸는 금액이다. 예에서는 20에서 10으로 줄였다.",
            },
            {
              symbol: String.raw`I`,
              name: "새로 만드는 데 쓰는 투자액",
              description:
                "소득과 무관하게 30으로 고정했다. 이 가정이 있어야 이 계산에서 저축이 그대로 남는다.",
            },
          ]}
          assumptions={[
            "투자가 소득과 무관하다고 둔다. 실제로 소득이 줄어 투자까지 줄면 결과가 더 나빠진다. 이자율이 내려 투자가 늘면 덜 나빠진다.",
            "가격을 고정했다. 가격이 내려가면 같은 돈으로 더 많이 살 수 있어 감소분을 일부 만회할 수 있다.",
            "누구나 늘어난 소득에서 같은 몫을 쓴다고 가정한다. 사람마다 다르면 누가 아끼는지에 따라 결과가 달라진다. 마지막에 이 경우를 따져 본다.",
          ]}
          interpretation="소득이 1 늘면 0.8을 더 쓴다. 소득과 무관하게 20을 쓰고 투자액은 30이다. 소득은 50을 0.2로 나눈 250이고 저축은 30이다. 모두 합쳐 처음에 10을 덜 쓰기로 하면 소득과 무관하게 쓰는 돈이 10으로 준다. 소득은 40을 0.2로 나눈 200이지만 저축은 여전히 30이다. 혼자만 덜 썼다면 정말로 더 남겼을 텐데 모두가 함께 줄여서 결과가 달라졌다. 이 계산만으로 절약이 나쁘다고 결론 내릴 수 없다. 소득에 관계없이 투자를 30에 고정했기 때문이다. 아낀 돈으로 새로 만드는 데 더 쓴다면 그 30이 늘고 결과도 달라진다."
        />

        <CitationBlock
          source="John Maynard Keynes, The General Theory (1936), 제7장"
          citeKey={2}
          href="https://gutenberg.net.au/ebooks03/0300071h/printall.html"
        >
          케인스는 이 결과를 한 문장으로 적었다. &ldquo;Every such attempt to save more by reducing consumption will so affect incomes that the attempt necessarily defeats itself.&rdquo; 그 앞에 이유가 나온다. &ldquo;although the amount of his own saving is unlikely to have any significant influence on his own income, the reactions of the amount of his consumption on the incomes of others makes it impossible for all individuals simultaneously to save any given sums.&rdquo; 반대 방향도 같은 문단에 있다. 전체가 투자보다 덜 남기려고 해도 소득이 올라 저축이 결국 투자와 같아진다. 여기서 쓴 숫자와 계수는 책의 관계를 풀어 따로 계산했다.
        </CitationBlock>
      </section>

      <section id="multiplier" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 처음 쓴 10이 소득을 50 늘리는 과정
        </h2>
        <MultiplierLeakViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 절에서 처음 줄인 지출 10의 다섯 배인 50만큼 소득이 줄었다. 왜 5배일까? 지출을 늘리는 방향으로도 같은 계산을 할 수 있다.
          </p>

          <p className="leading-7">
            내가 10을 새로 쓰면 다른 사람이 10을 더 벌고 그중 8을 쓴다. 다음 사람은 8을 더 벌고 6.4를 쓴다. 그렇게 지출이 6.4, 5.12, 약 4.1로 이어진다.
          </p>

          <p className="leading-7">
            매번 직전 금액의 0.8배가 되므로 다 더해도 무한히 커지지는 않는다. 합은 10을 0.2로 나눈 50에 가까워진다. <strong>분모는 늘어난 소득에서 다시 쓰지 않는 몫이다.</strong>
          </p>

          <p className="leading-7">
            다시 쓰는 비율이 절반이면 처음 지출의 2배, 0.8이면 5배, 0.9면 10배만큼 소득이 늘어난다. 이 비율이 1에 가까워질수록 배수가 가파르게 커진다.
          </p>

          <p className="leading-7">
            소비한 돈이 모두 국내에서 돌지는 않는다. 외국에서 만든 물건을 사면 그만큼은 나라 밖의 소득이 된다.
          </p>

          <p className="leading-7">
            소비의 20퍼센트를 수입품에 쓰면 국내에서 도는 몫은 0.8에 0.8을 곱한 0.64다. 처음 지출에 견준 소득의 증가 폭은 5배에서 약 2.8배로 줄어든다.
          </p>

          <p className="leading-7">
            <strong>같은 10을 더 써도 소득이 50 늘 수도, 약 28 늘 수도 있다.</strong> 국내에서 다시 쓰지 않는 돈이 어디로 얼마나 가는지 알아야 한다. 합계 하나로는 알 수 없다.
          </p>
        </div>

        <CitationBlock
          source="John Maynard Keynes, The General Theory (1936), 제10장"
          citeKey={3}
          href="https://gutenberg.net.au/ebooks03/0300071h/printall.html"
        >
          케인스는 이 배수를 투자 승수라고 불렀다. &ldquo;we can write ΔY&#8342; = k ΔI&#8342;, where 1 − 1/k is equal to the marginal propensity to consume. Let us call k the investment multiplier.&rdquo; 1에서 1/k를 뺀 값이 다시 쓰는 몫이라면 k는 다시 쓰지 않는 몫의 역수다. 같은 장에서는 나라 밖과 거래하면 늘어난 소비의 일부가 외국의 고용을 늘린다고 했다. 그래서 &ldquo;we must diminish the full figure of the multiplier&rdquo;라고 적고 그 부분을 &ldquo;leakage&rdquo;라고 불렀다. 다시 쓰는 몫이 80퍼센트면 승수는 약 5이고 나라 밖과의 거래가 소비의 20퍼센트면 2나 3까지 낮아진다는 수치도 나온다. 다만 책에서는 2나 3을 말할 때 실업 급여의 영향도 함께 넣었다. 여기서는 수입만 넣어 약 2.8로 다시 계산했다.
        </CitationBlock>

        <TermBreakdown
          title="국내에서 다시 쓰지 않는 돈은 어디로 갈까?"
          description="늘어난 소득 중 국내 소비에 쓰지 않는 돈이 여러 갈래로 나뉜다. 그 몫을 더한 값이 분모다."
          items={[
            {
              term: "저축하는 몫",
              description:
                "받은 소득에서 소비하지 않는 부분이다. 가장 단순한 예에서 이 몫이 분모다.",
              example:
                "0.8을 다시 쓰면 0.2를 남겨 승수가 5배다.",
              boundary:
                "저축한 돈이 사라지는 건 아니다. 투자에 쓰이면 다른 경로로 돌아온다. 앞 절에서는 투자를 고정해 그 경로를 막았다.",
            },
            {
              term: "수입품을 사는 몫",
              description:
                "국내에서 돌던 돈이 외국 사람의 소득이 된다.",
              example:
                "소비의 20퍼센트를 이렇게 쓰면 국내에서 도는 몫이 0.64라서 승수는 약 2.8배로 낮아진다.",
              boundary:
                "외국의 소득이 올라 국내 물건을 더 사 가면 일부가 돌아온다. 세계 전체로 보면 이 돈도 안에서 돈다.",
            },
            {
              term: "세금으로 내는 몫",
              description:
                "세금으로 내는 돈은 그 차례의 소비에서 빠진다. 정부가 그 돈을 다시 쓸지는 별개다.",
              example:
                "걷은 만큼 그대로 쓰면 돈이 빠지지 않았을 때와 같다. 쌓아 두면 그만큼 빠진다.",
              boundary:
                "세율만 알아서는 승수를 구할 수 없다. 걷은 돈을 어디에 쓰는지도 알아야 한다.",
            },
          ]}
        />
      </section>

      <section id="aggregates-hide" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 소득 합계가 100이어도 소비가 다른 이유
        </h2>
        <HiddenDistributionViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 세 절에서는 모두의 소득을 하나로 더했다. 계산은 편하지만 서로 다른 분포에서 같은 합계가 나올 수 있다.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            다섯 사람이 20씩 받는 경우와 60, 20, 10, 5, 5로 나눠 받는 경우를 견줘 보자. 두 경우 모두 합계는 100이고 평균은 20이다.
          </p>

          <p className="leading-7">
            금액순으로 세웠을 때 가운데 사람의 소득은 앞에서는 20, 뒤에서는 10이다. <strong>평균은 같은데 가운데 사람의 소득은 절반이다.</strong>
          </p>

          <p className="leading-7">
            공평한지만 따질 문제가 아니다. 앞에서 계산한 숫자도 달라진다. 소득이 낮을수록 받은 돈에서 더 큰 몫을 쓴다고 가정해 보자.
          </p>

          <p className="leading-7">
            10까지는 다 쓰고 나머지의 절반을 쓴다면 고르게 받은 다섯 사람은 15씩 모두 75를 쓴다. 한쪽에 쏠린 경우에는 35, 15, 10, 5, 5를 더해 70을 쓴다.
          </p>

          <p className="leading-7">
            같은 100에서 쓴 금액이 75와 70으로 다르다. 다음에 들어올 소득을 누가 받느냐에 따라 다시 쓰는 비율이 달라질 수 있고 승수도 달라질 수 있다.
          </p>

          <p className="leading-7">
            <strong>소득을 합칠 때 보이지 않게 된 분포가 다음 소비의 합계를 바꾼다.</strong>
          </p>
        </div>

        <AlgorithmBlock
          title="합계만으로 알 수 있는지 확인하는 순서"
          input={[
            "총액과 평균",
            "총액이 사람마다 어떻게 나뉘었는지",
            "소득 구간마다 다시 쓰는 비율이 어떻게 다른지",
          ]}
          steps={[
            {
              code: "총액과 가운데 사람의 소득을 따로 본다",
              note: "평균이 같아도 가운데 사람의 소득은 절반일 수 있다. 예에서는 20과 10이다.",
            },
            {
              code: "구간별 소비 규칙으로 총소비를 구한다",
              note: "10까지 다 쓰고 그 위로 절반만 쓰면 고른 쪽은 75, 한쪽에 쏠린 쪽은 70이다. 총소득은 같은데 소비가 다르다.",
            },
            {
              code: "다시 쓰는 비율로 승수를 구한다",
              note: "국내에서 다시 쓰는 비율이 달라지면 분모가 바뀌므로 처음 지출이 같아도 결과는 달라진다.",
            },
            {
              code: "소득 변화가 누구에게 생겼는지 살핀다",
              note: "같은 금액이라도 다 쓰는 사람이 받으면 더 많이 돌고 일부를 남기는 사람이 받으면 덜 돈다.",
            },
            {
              code: "총액 하나로 답할 수 있는지 확인한다",
              note: "더하면서 사라진 정보에 답이 달려 있다면 합계만 보고 결론을 내리지 않는다.",
            },
          ]}
          output="총액으로 답할 수 있는 질문과 분포를 더 봐야 하는 질문"
        />

        <ProgressiveDetail
          title="여러 사람의 뜻을 어떻게 합칠까?"
          preview="여러 사람의 뜻을 하나로 모으기 어려운 까닭은 정치를 다룬 글에 나온다."
        >
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              여러 사람의 소득을 더하면 분포를 알 수 없었다. 의견을 모을 때도 비슷한 문제가 생긴다. <Link to="/politics/elections/voting-paradoxes">투표를 다룬 글</Link>에서 그 예를 볼 수 있다.
            </p>

            <p className="leading-7">
              다만 소득은 더하는 방법이 분명한데 합친 다음 일부 정보가 보이지 않는다. 투표에서는 의견을 합치는 방법부터 여럿이다. 어떤 방법을 쓰느냐에 따라 답도 달라진다.
            </p>

            <p className="leading-7">
              앞에서 본 <Link to="/economics/market-failure/public-goods-and-commons#revelation">각자에게 가치를 물어 모으는 문제</Link>는 더할 숫자를 얻기부터 어려웠다. 여기서는 정확한 숫자를 얻고도 합치면서 정보를 잃는다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          가격과 이자율도 움직이면
        </h2>
        <ShortExplainer spec={THRIFT_OUT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞에서는 가격과 이자율을 고정했다. 실제로는 둘 다 변한다.
          </p>

          <p className="leading-7">
            가격이 내리면 같은 돈으로 더 많이 살 수 있어 소득이 줄어든 영향을 일부 상쇄한다. 이자율이 내려 투자가 늘면 투자 30이 고정이라는 가정도 깨진다.
          </p>

          <p className="leading-7">
            반대로 소득이 줄어 새로 만들 이유도 줄면 투자 30이 더 작아질 수 있다. 그러면 앞에서 계산한 것보다 결과가 나빠진다.
          </p>

          <p className="leading-7">
            어느 영향이 얼마나 더 클까? 돈과 이자율, 물가를 함께 살펴야 잴 수 있어 여기서는 판단을 미룬다.
          </p>

          <p className="leading-7">
            이 계산만으로 절약이 나쁘다고 결론 내릴 수는 없다. 아낀 돈을 실제로 투자에 더 쓰면 30이 늘어 결과도 달라진다. 앞에서는 이 경로를 막아 놓고 계산했다.
          </p>

          <p className="leading-7">
            여기까지 아홉 편에 걸쳐 무엇이 부족한지, 가격이 그 사정을 어떻게 전하는지 살폈다. 가격이 놓치는 세 가지를 거쳐 개인의 선택을 모두 더하면 어떤 결론이 뒤집히는지도 봤다.
          </p>

          <p className="leading-7">
            각자 옳은 판단을 해도 모두에게 같은 결과가 나오지는 않는다. 지출과 소득을 통해 한 사람의 결정이 다른 사람에게 돌아가기 때문이다. 다음에는 소득이나 수확을 더한 뒤 사람 수로 나누면 무엇이 보이는지 살펴보자.
          </p>
        </div>
      </section>
    </div>
  );
}
