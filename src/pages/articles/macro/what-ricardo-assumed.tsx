import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ONE_TRADE, BORDER, READ_CLAIM, TRADE_OUT } from "./what-ricardo-assumed/viz/sectionHeads.shorts";
import FourNumbersViz from "./what-ricardo-assumed/viz/FourNumbersViz";
import CapitalMovesViz from "./what-ricardo-assumed/viz/CapitalMovesViz";

/**
 * 리카도는 자본이 국경을 넘기 어렵다고 봤다
 *
 * 경제학 1권 5장의 첫 글이다. 1장의 비교우위 논증이 성립하는 조건과
 * 이 조건을 풀었을 때 저자가 적어 둔 다른 결론을 읽는다.
 * 원자료는 Ricardo(1817) 초판 6장 「On Foreign Trade」(3판 1821년 기준 7장)이며 Project Gutenberg 전사본으로 읽었다.
 * facsimile이 아니라는 점을 인용 블록에 밝힌다.
 */
export default function WhatRicardoAssumedArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          포르투갈은 두 물건을 다 잘 만드는데 왜 교역할까?
        </h2>
        <FourNumbersViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            옷감 한 몫을 만들려면 영국에서는 100명이 한 해 일해야 한다. 포르투갈에서는 90명이면 된다. 포도주 한 몫에는 영국에서 120명, 포르투갈에서 80명이 필요하다. 둘 다 포르투갈에서 사람이 덜 든다. 그런데도 포르투갈은 포도주를 보내고 영국에서 옷감을 사 온다.
          </p>

          <p className="leading-7">
            왜 두 쪽 모두 교환으로 이득을 얻는지는 1장에서 봤다. 이번에는 리카도가 그다음에 쓴 문장을 읽어 보자. 그는 같은 비율의 교환이 <strong>한 나라 안에서는 이어지지 않는다</strong>고 했다. 영국인 100명이 일해 만든 물건을 영국인 80명이 일해 만든 물건과 계속 바꿀 수는 없다는 뜻이다.
          </p>

          <p className="leading-7">
            <strong>나라 사이에서 가능한 교환이 한 나라 안에서 이어지기 어려운 이유는 무엇일까?</strong> 리카도는 그 답을 같은 장에 적었다. 교역의 이득을 설명할 때 그가 둔 전제가 거기 있다.
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            네 단계로 따라가 보자. 국내와 나라 사이 교환의 차이, 그 차이를 만드는 전제, 전제를 바꿨을 때 리카도가 내린 결론, 그가 처음 전제를 택한 근거를 살핀다.
          </p>

          <p className="leading-7">
            <em>이 글에서는 교역으로 이득을 얻는다는 말에 어떤 조건이 붙는지 읽는다.</em>
          </p>
        </div>
      </section>

      <section id="inside-vs-outside" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 국내에서 100명분과 80명분을 계속 바꿀 수 있을까?
        </h2>
        <ShortExplainer spec={ONE_TRADE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            영국은 자국에서 100명이 한 해 일해 만든 옷감을 내주고 포르투갈에서 80명이 한 해 일해 만든 포도주를 받는다. 영국이 손해를 봤을까? 영국이 직접 포도주를 만들려면 120명이 필요했을 테니 이득이다.
          </p>

          <p className="leading-7">
            이번에는 요크셔 사람 100명이 한 해 일한 몫을 런던 사람 80명이 한 해 일한 몫과 계속 바꾼다고 해 보자. 리카도는 그런 교환이 <strong>같은 나라 사람들 사이에서는 성립할 수 없다</strong>고 썼다.
          </p>

          <p className="leading-7">
            한 나라 안에서는 돈과 사람이 수익이 큰 곳으로 옮겨 간다고 봤기 때문이다. 런던에서 더 남는다면 요크셔의 자본이 런던으로 간다. 그 움직임이 수익의 차이를 없애면 100 대 80의 비율도 계속 남을 수 없다.
          </p>
        </div>

        <CitationBlock
          source="David Ricardo, 『On the Principles of Political Economy, and Taxation』 (London: John Murray, 1817) 초판, 6장 「On Foreign Trade」(3판 기준 7장)"
          citeKey={1}
          href="https://www.gutenberg.org/ebooks/33310"
        >
          리카도는 영국의 옷감에 “the labour of 100 men for one year”, 포도주에 “the labour of 120 men”이 든다고 적었다. 포르투갈의 포도주에는 “the labour of eighty men”, 옷감에는 “the labour of ninety men”이 든다. 이어지는 문장에서 국내와 나라 사이를 구분했다. “Such an exchange could not take place between the individuals of the same country. The labour of 100 Englishmen cannot be given for that of 80 Englishmen, but the produce of the labour of 100 Englishmen may be given for the produce of the labour of 80 Portuguese.” Project Gutenberg의 1817년 초판 전사본(eBook 33310)을 내려받아 이 장 전체를 읽었다. 초판은 「On Profits」를 두 번째 V장(V*)으로 매겨 외국무역이 VI장이다. 흔히 인용하는 7장은 3판(1821)의 번호다. 다른 원자료와 달리 <strong>쪽 이미지를 그대로 담은 복제본(facsimile)이 아닌 전사본</strong>이라 쪽 이미지로 대조하지 못했다. 그래서 쪽수 없이 장 번호만 적는다.
        </CitationBlock>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>같은 비율로 교환하는데도 왜 국경을 사이에 두면 결과가 달라질까?</em>
          </p>
        </div>
      </section>

      <section id="the-assumption" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 자본이 국경을 넘기는 어렵다는 전제
        </h2>
        <ShortExplainer spec={BORDER} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            더 많은 이익을 찾아 자본이 옮겨 가는 일은 국내와 국외에서 다르다고 리카도는 썼다. 한 나라에서 다른 나라로 가기는 <strong>어렵고</strong> 같은 나라의 지방 사이에서는 이동이 <strong>활발하다</strong>고 봤다.
          </p>
        </div>

        <TermBreakdown
          title="자본이 옮겨 가기 얼마나 쉬울까?"
          description="수익이 더 큰 곳으로 자본이 얼마나 쉽게 가는지가 두 경우를 가른다."
          items={[
            {
              term: "한 나라 안",
              description:
                "지방 사이에서는 자본 이동이 활발하다. 수익이 큰 곳으로 곧 옮겨 간다.",
              example:
                "런던에서 더 남는다면 요크셔의 자본이 런던으로 간다. 이 움직임이 수익 차이를 없앤다.",
              boundary:
                "수익 차이가 사라지면 100명분과 80명분을 바꾸는 비율도 남지 않는다.",
            },
            {
              term: "나라와 나라 사이",
              description:
                "자본이 국경을 쉽게 넘지 못하므로 수익 차이가 남을 수 있다.",
              example:
                "옷감을 포르투갈에서 더 싸게 만들 수 있어도 영국 자본이 그곳으로 가지 않는다.",
              boundary:
                "자본이 옮겨 가기 어렵다는 것은 이 계산의 전제다. 항상 맞는 법칙은 아니다. 다음 절에서는 이 전제를 풀어 본다.",
            },
          ]}
        />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            이 대목은 <strong>리카도가 같은 장에 직접 적은 전제다.</strong> 뒤에 비판자가 찾아낼 때까지 숨겨 둔 약점이었을까? 그는 처음부터 이 조건으로 국내와 국외의 차이를 설명했다.
          </p>

          <p className="leading-7">
            다른 글에서 쓰는 말로 바꿔 보면 자본이 국경을 넘을 때 <Link to="/economics/firms/why-firms-exist">가격으로 거래를 조정하는 비용</Link>이 커진다고 할 수 있다. 상대를 찾고 조건을 따지고 약속을 지키게 하는 데 더 많은 돈이 든다. 이 비용이 충분히 크면 자본은 움직이지 않고 수익 차이도 남는다.
          </p>

          <p className="leading-7">
            <em>그렇다면 자본이 국경을 쉽게 넘을 수 있을 때는 무엇이 달라질까?</em>
          </p>
        </div>
      </section>

      <section id="if-it-moves" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 자본이 자유롭게 옮겨 간다면
        </h2>
        <CapitalMovesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            리카도는 반대 경우도 직접 따졌다. 자본이 자유롭게 옮겨 갈 수 있다면 어디서 무엇을 만들어야 할까?
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            첫째, 포도주와 옷감 <strong>둘 다 포르투갈에서</strong> 만드는 편이 영국 자본가와 두 나라 소비자에게 이롭다고 썼다. 영국에서 옷감을 만들던 자본과 노동이 포르투갈로 옮겨 가는 경우다.
          </p>

          <p className="leading-7">
            둘째, 그 경우 두 나라를 가르는 차이가 사라진다고 썼다. 자본이 이익을 가장 많이 낼 곳으로 자유롭게 흐르면 이윤율이 같아진다. 물건값의 차이로 남는 것은 각 시장까지 운반하는 데 더 드는 노동뿐이다. 하나는 요크셔에서, 다른 하나는 런던에서 만든 경우와 같아진다.
          </p>
        </div>

        <ExplainedFormula
          question="자본이 움직일 때 생산지를 고르는 기준은 어떻게 달라질까?"
          idea={
            <>
              자본이 머무르면 각 나라 안에서 상대적으로 나은 쪽을 고른다. 자유롭게 움직일 수 있으면{" "}
              <strong>두 물건 모두 노동이 덜 드는 곳에 모인다.</strong> 각 나라 안에서 비율로 비교하던 두 가지를 나라 사이에서 노동량으로 직접 견준다.
            </>
          }
          formula={String.raw`\frac{a_{\text{옷}}^{E}}{a_{\text{술}}^{E}} \;\neq\; \frac{a_{\text{옷}}^{P}}{a_{\text{술}}^{P}}`}
          annotatedFormula={String.raw`\underbrace{\frac{a_{\text{옷}}^{E}}{a_{\text{술}}^{E}}}_{\text{영국 안의 맞바꿈 비율}} \;\neq\; \underbrace{\frac{a_{\text{옷}}^{P}}{a_{\text{술}}^{P}}}_{\text{포르투갈 안의 맞바꿈 비율}}`}
          mobileFormula={String.raw`\begin{gathered}\frac{a_{\text{옷}}^{E}}{a_{\text{술}}^{E}}\neq\frac{a_{\text{옷}}^{P}}{a_{\text{술}}^{P}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\frac{a_{\text{옷}}^{E}}{a_{\text{술}}^{E}} = \frac{100}{120}`,
              annotation: [
                "영국에서 옷감 한 몫은 포도주 약 0.83몫",
                "국내의 비율이라 자본이 머물러도 성립한다",
              ],
            },
            {
              expression: String.raw`\frac{a_{\text{옷}}^{P}}{a_{\text{술}}^{P}} = \frac{90}{80}`,
              annotation: [
                "포르투갈에서 옷감 한 몫은 포도주 약 1.13몫",
                "두 비율이 달라야 이 예에서 교역의 이득이 생긴다",
              ],
            },
            {
              expression: String.raw`a_{\text{옷}}^{P} < a_{\text{옷}}^{E},\quad a_{\text{술}}^{P} < a_{\text{술}}^{E}`,
              annotation: [
                "자본이 움직이면 두 나라의 노동량을 직접 비교한다",
                "두 물건 모두 필요한 노동량이 더 적은 곳으로 모인다",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`a_{\text{옷}}^{E}`,
              name: "영국에서 옷감 한 몫을 만드는 데 필요한 인원",
              description: "네 수 가운데 100이다.",
            },
            {
              symbol: String.raw`a_{\text{술}}^{P}`,
              name: "포르투갈에서 포도주 한 몫을 만드는 데 필요한 인원",
              description: "80이다. 나머지 둘은 120과 90이다.",
            },
          ]}
          interpretation="두 나라의 국내 교환 비율이 서로 달라 교역으로 이득을 본다. 자유롭게 옮겨 갈 수 있는 자본은 노동이 적게 드는 곳으로 모인다. 어떤 기준으로 고를지는 자본이 얼마나 움직일 수 있는지에 달렸다."
          assumptions={[
            "비율을 나타내는 식은 이 글에서 네 수를 정리한 방식이다. 원문에는 이 꼴로 나오지 않는다.",
            "한 몫이 두 나라에서 같은 양이라고 가정한다. 품질까지 다르면 같은 기준으로 비교하기 어렵다.",
            "노동만으로 가치를 재는 예다. 리카도가 다른 장에서 다루는 이 가정 자체에 관한 논의는 여기서 다루지 않는다.",
          ]}
        />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>이제 리카도가 자본은 국경을 넘기 어렵다고 본 이유를 살펴보자.</em>
          </p>
        </div>
      </section>

      <section id="what-he-leaned-on" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 재산을 멀리 두는 불안과 낯선 제도
        </h2>
        <ShortExplainer spec={READ_CLAIM} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            자본이 국경을 잘 넘지 않는다는 가정을 세울 때 리카도는 기술이나 비용표 대신 두 가지 이유를 들었다. 직접 관리하기 어려운 곳에 재산을 두면 불안하다. 태어난 곳과 익숙한 습관을 떠나 낯선 정부와 새 법에 자신을 맡기기도 꺼려진다.
          </p>

          <p className="leading-7">
            그는 이런 마음이 약해지는 모습을 보고 싶지 않다고 덧붙였다. 여기에는 자본 이동을 가로막는 사정에 관한 설명과 함께 <strong>그 사정이 계속되기를 바라는 마음</strong>도 담겨 있다. 관찰된 수치로 입증한 전제와 구별해야 한다.
          </p>
        </div>

        <CitationBlock
          source="Ricardo (1817) 초판, 6장(3판 기준 7장)"
          citeKey={2}
          href="https://www.gutenberg.org/ebooks/33310"
        >
          국내와 국외를 가르는 문장은 “by considering the difficulty with which capital moves from one country to another, to seek a more profitable employment, and the activity with which it invariably passes from one province to another in the same country”다. 반대 경우에는 “It would undoubtedly be advantageous to the capitalists of England, and to the consumers in both countries, that under such circumstances, the wine and the cloth should both be made in Portugal”라고 했다. 그때의 결론은 “if capital freely flowed towards those countries where it could be most profitably employed, there could be no difference in the rate of profit, and no other difference in the real or labour price of commodities, than the additional quantity of labour required to convey them to the various markets”이다. 전제를 뒷받침한 근거로 “the fancied or real insecurity of capital, when not under the immediate control of its owner, together with the natural disinclination which every man has to quit the country of his birth”을 들고 바로 뒤에 “These feelings, which I should be sorry to see weakened”라고 덧붙였다. 모두 같은 장에 있다. Project Gutenberg 전사본으로 읽었다.
        </CitationBlock>

        <AlgorithmBlock
          title="결론에 어떤 조건이 붙었는지 읽는 순서"
          input={[
            "원문에서 찾은 결론 한 줄",
            "결론이 나오기 직전까지의 설명",
            "저자가 반대 경우를 따져 본 대목",
          ]}
          steps={[
            {
              code: "결론이 성립하지 않을 경우를 저자가 적었는지 찾는다",
              note: "그런 대목이 있으면 무엇을 전제했는지 알 수 있다. 이 장에서는 자본이 자유롭게 흐르는 경우가 그 대목이다.",
            },
            {
              code: "저자가 전제를 뒷받침한 근거를 찾는다",
              note: "기술이나 비용처럼 측정한 것인지, 사람의 마음이나 제도처럼 달라질 수 있는 것인지 가린다. 뒤의 경우에는 조건이 유지되는 동안에만 같은 결론을 쓸 수 있다.",
            },
            {
              code: "결론을 조건과 함께 적는다",
              note: "‘A이면 B’라고 적어 A를 본문에 남긴다. A를 떼고 B만 인용하지 않기 위해서다.",
            },
          ]}
          output="조건을 붙인 결론 한 줄과 그 조건에 필요한 근거"
        />

        <ProgressiveDetail
          title="오늘날에도 자본은 국경을 넘기 어려울까?"
          preview="이 글에서는 원문에 쓰인 조건까지 확인한다. 오늘날에도 성립하는지는 판단하지 않는다."
        >
          <p className="leading-7">
            오늘날 자본이 국경을 얼마나 쉽게 넘고 어떤 결론이 맞는지는 자료로 따로 살펴야 한다. 여기서는 그 자료를 읽지 않았으므로 판단을 미룬다. 리카도가 어떤 조건을 적었고 그 근거가 무엇인지까지만 확인했다.
          </p>
          <p className="leading-7">
            다만 원문에서 분명히 알 수 있는 것이 있다. 리카도는 조건이 달라지면 결과도 다르다고 봤고 그 결론까지 썼다. “자유무역은 언제나 양쪽에 이득”이라고만 이 장을 인용하면 <Link to="/economics/macro/why-per-head-stalls">조건을 떼고 결론만 가져오는 셈</Link>이다.
          </p>
        </ProgressiveDetail>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>교역의 이득은 두 나라 안의 교환 비율이 달라서 생긴다. 이 계산에서 그 차이가 남는 까닭은 자본이 국경을 넘기 어렵다고 봤기 때문이다.</em>
          </p>
        </div>
      </section>

      <section id="handoff" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">상품에 이어 자금도 국경을 넘는다면</h2>
        <ShortExplainer spec={TRADE_OUT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            지금까지 본 사례와 뒤에서 다룰 기업과 노동의 사례를 합쳐 아홉 편을 나란히 놓아 보자. 1장에서 가격에 맡겨 둔 거래를 조정하는 비용이 크면 지시가 그 자리를 대신한다. 규모가 커져 더 많은 공정을 거칠 수 있으면 단위 비용을 낮출 수 있다. 판매자가 하나면 가격을 고르고 구매자가 하나면 임금이 노동으로 보탠 몫보다 낮을 수 있다. 이렇게 정해진 몫이 얼마나 벌어졌는지 곡선으로 잰다. 합계도 무엇으로 나누고 누구를 세느냐에 따라 다르게 읽힌다.
          </p>

          <p className="leading-7">
            이 아홉 편은 결론을 쓸 때 조건도 함께 적는다는 공통점이 있다. Coase의 경계 조건, Young의 경고, Card와 Krueger가 남긴 열린 결론, Fisher의 항등식, 리카도의 전제가 그렇다. <strong>결론을 인용하려면 어떤 조건에서 성립하는지까지 읽어야 한다.</strong> 다음 글에서는 실제로 자금이 국경을 넘는 예를 가정하고 빌린 돈과 갚을 돈을 견줘 본다.
          </p>

          <h3 className="mt-10 mb-4 text-lg font-bold">
            읽고 나서 맞춰 볼 질문
          </h3>

          <p className="leading-7">
            1. 요크셔 100명분과 런던 80명분을 바꾸는 일이 왜 계속되지 않을까? 한 문장으로 답해 보자. <strong>(1절 참고)</strong>
          </p>

          <p className="leading-7">
            2. 자본이 자유롭게 움직인다면 옷감을 어디에서 만들까? 그 결론은 누가 적었을까? <strong>(3절 참고)</strong>
          </p>

          <p className="leading-7">
            3. 전제를 뒷받침하는 근거가 기술보다 사람들의 마음과 제도에 있다는 사실은 왜 중요할까? <strong>(4절 참고)</strong>
          </p>
        </div>

        <ContentBoundary article="what-ricardo-assumed" />
      </section>
    </div>
  );
}
