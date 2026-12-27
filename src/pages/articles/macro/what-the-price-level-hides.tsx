import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PAY_GOODS, COUNT_TURNS, TEST_REASON, PRICE_OUT } from "./what-the-price-level-hides/viz/sectionHeads.shorts";
import ExchangeBalanceViz from "./what-the-price-level-hides/viz/ExchangeBalanceViz";
import FourKnobsViz from "./what-the-price-level-hides/viz/FourKnobsViz";
import PriceDoubledPathsViz from "./what-the-price-level-hides/viz/PriceDoubledPathsViz";
import ResidualVelocityViz from "./what-the-price-level-hides/viz/ResidualVelocityViz";

/**
 * 물가가 두 배가 된 원인을 식으로 알 수 있을까?
 *
 * 경제학 1권 4장의 셋째 글. 원자료는 Fisher 『The Purchasing Power of Money』
 * 개정판이고 16~21쪽의 숫자와 문장을 쪽 이미지로 대조했다. 이 글의 축은
 * 교환방정식이 항등식이라는 것 — 무엇이 균형을 맞추는지는 말하지만 무엇이
 * 무엇을 움직이는지는 말하지 않는다는 점이다. 저자 자신이 그 경계를 적어
 * 두었다.
 */
export default function WhatThePriceLevelHidesArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          돈 500만 달러로 1억 달러어치를 살 수 있을까?
        </h2>
        <ExchangeBalanceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            한 해에 빵 2억 개가 개당 0.1달러, 석탄 1,000만 톤이 톤당 5달러, 옷감 3,000만 야드가 야드당 1달러에 팔렸다고 하자. 합치면 1억 달러어치다. 그해 이 나라에 있던 돈은 500만 달러뿐이다. 그 돈이 한 해에 스무 번씩 손을 바꾸면 오간 돈도 1억 달러가 된다.
          </p>

          <p className="leading-7">
            돈의 양과 그 돈이 손을 바꾼 횟수, 오간 물건의 양과 가격을 보자. 이 네 가지는 서로 연결돼 있어 <strong>셋이 정해지면 나머지 하나를 구할 수 있다.</strong>
          </p>

          <p className="leading-7">
            <strong>물가가 올랐다면 네 가지 중 무엇이 달라졌을까?</strong> 앞에서 총량을 사람 수로 나눴다. 여러 해를 견주려면 먼저 물건값이 변한 몫도 걷어 내야 한다.
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            다섯 단계로 짚어 보자. 돈과 물건 양쪽에서 센 거래액은 왜 같을까? 돈은 왜 보유액만 세면 모자랄까? 네 수를 한 식에 넣어 보고 그 식에서 <em>알 수 없는 것</em>과 더 물어야 할 것을 구별한다.
          </p>

          <p className="leading-7">
            <em>물가가 올랐다는 사실만으로 원인을 좁힐 수는 없다.</em>
          </p>
        </div>
      </section>

      <section id="two-sides" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 설탕값 70센트를 양쪽에서 세어 보면
        </h2>
        <ShortExplainer spec={PAY_GOODS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            설탕 10파운드를 파운드당 7센트에 샀다. 낸 돈은 70센트다. 받은 설탕 10파운드에 단가를 곱해도 70센트다. <strong>같은 거래를 두 쪽에서 적었으니</strong> 두 금액은 처음부터 같다.
          </p>

          <p className="leading-7">
            한 해 거래를 전부 이렇게 적어 더해 보자. 거래마다 두 금액이 같았으니 합계도 같다. 한 나라에서 한 해 동안 낸 돈과 사들인 물건의 거래액이 같다는 이 등식을 피셔(Fisher)는 교환방정식이라고 불렀다.
          </p>

          <p className="leading-7">
            따로 관측해서 알아낸 법칙일까? 같은 거래를 두 방식으로 더해서 얻은 등식이므로 <strong>정의에 따라 언제나 성립한다.</strong> 늘 맞는 식으로 무엇을 알 수 있는지는 마지막 두 절에서 따져 본다.
          </p>
        </div>

        <CitationBlock
          source="Irving Fisher, 『The Purchasing Power of Money』, New York: Macmillan, 개정판(1926년 인쇄), 16~18쪽"
          citeKey={1}
          href="https://archive.org/details/purchasingpower00fish"
        >
          개정판 16쪽의 예는 설탕이다. “Suppose, for instance, that a person buys 10 pounds of sugar at 7 cents per pound.” 같은 쪽에서 교환방정식을 “It is obtained simply by adding together the equations of exchange for all individual transactions”라고 정의했다. 17쪽에서는 “in the grand total of all exchanges for a year, the total money paid is equal in value to the total value of the goods bought”라고 썼다. 500만 달러에 스무 번을 곱하는 계산과 빵·석탄·옷감의 거래는 17~18쪽에 있다. Internet Archive 공개본을 내려받아 2장을 읽고 해당 쪽 이미지를 직접 열어 수치와 문장을 대조했다. 이 사본은 1911년 초판을 저자가 고친 개정판이다. 쪽수는 개정판 기준이다.
        </CitationBlock>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>이제 같은 거래를 돈과 물건 양쪽에서 어떻게 셀지 보자.</em>
          </p>
        </div>
      </section>

      <section id="velocity" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 같은 돈이 한 해에 몇 번 쓰였을까?
        </h2>
        <ShortExplainer spec={COUNT_TURNS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            물건은 종류별로 단가와 수량을 곱해 더하면 된다. 돈은 어떨까? 가진 돈은 500만 달러인데 한 해에 1억 달러어치가 오갔다. <strong>같은 돈이 여러 번 쓰였기 때문이다.</strong>
          </p>

          <p className="leading-7">
            그래서 돈을 셀 때는 두 수가 필요하다. 얼마나 갖고 있는지와 한 해에 그 돈이 평균 몇 번 손을 바꾸는지다. 둘을 곱하면 한 해에 실제로 낸 금액이 나온다. 500만 달러가 스무 번씩 쓰이면 1억 달러다.
          </p>

          <p className="leading-7">
            돈이 손을 바꾸는 횟수는 사람마다 다르다. 피셔는 한 해에 자기가 쓴 금액을 평소 지니고 다니는 돈으로 나누면 자기 횟수를 구할 수 있다고 했다. 나라 전체의 횟수도 이런 수를 평균한 값에 가깝다. <strong>돈의 양과 돈을 쓰는 횟수는 서로 다른 것을 재므로 따로 움직일 수 있다.</strong>
          </p>
        </div>

        <TermBreakdown
          title="돈으로 거래액을 구할 때 필요한 두 수"
          description="두 수가 나타내는 내용이 달라 한쪽이 변해도 다른 쪽은 그대로일 수 있다."
          items={[
            {
              term: "가진 돈",
              description:
                "한 시점에 센 돈의 양이다. 사진 한 장을 찍듯 한순간의 금액을 잰다.",
              example:
                "이 나라에는 500만 달러가 있다. 한 해 내내 이 금액이 그대로일 수 있다.",
              boundary:
                "가진 돈이 쌓여만 있을 수도 있으니 이것만으로 한 해에 얼마가 오갔는지 알 수 없다.",
            },
            {
              term: "손을 바꾼 횟수",
              description:
                "같은 돈이 한 해에 평균 몇 번 쓰였는지 나타낸다. 기간을 정해야 뜻이 생긴다.",
              example:
                "스무 번씩 쓰이면 500만 달러로 1억 달러어치를 거래할 수 있다.",
              boundary:
                "사람들이 돈을 쥐고 쓰지 않으면 이 횟수가 줄어든다. 돈의 양은 같아도 오간 금액은 작아진다.",
            },
          ]}
        />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>돈과 물건 쪽에서 각각 거래액을 구했다. 네 수를 식 하나로 연결해 보자.</em>
          </p>
        </div>
      </section>

      <section id="four-knobs" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 세 수로 나머지 하나를 구한다
        </h2>
        <FourKnobsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            왼쪽에는 돈의 양과 손을 바꾼 횟수를 곱해 적는다. 오른쪽에는 물건의 단가와 수량을 곱한 값을 종류별로 더해 적는다.
          </p>
        </div>

        <ExplainedFormula
          question="네 수는 어떻게 연결될까?"
          idea={
            <>
              한 해에 낸 돈과 사들인 물건의 거래액은 같다.{" "}
              <strong>물가와 물량을 한 수씩으로 나타내면 네 수 중 셋을 알 때 나머지도 정해진다.</strong>
            </>
          }
          formula={String.raw`M V \;=\; \sum_i p_i\,q_i`}
          annotatedFormula={String.raw`\underbrace{M}_{\text{가진 돈}}\;\underbrace{V}_{\text{손 바뀐 횟수}} \;=\; \sum_i \underbrace{p_i}_{\text{그 물건의 값}}\;\underbrace{q_i}_{\text{오간 수량}}`}
          mobileFormula={String.raw`\begin{gathered}MV=\sum_i p_i\,q_i\end{gathered}`}
          operations={[
            {
              expression: String.raw`M V`,
              annotation: [
                "둘을 곱하면 실제로 낸 돈이 나온다",
                "돈의 양만 세면 한 해 거래액을 구할 수 없다",
              ],
            },
            {
              expression: String.raw`\sum_i p_i\,q_i`,
              annotation: [
                "물건마다 단가와 수량을 곱해 더한다",
                "빵과 석탄, 옷감이 각각 한 항이다",
              ],
            },
            {
              expression: String.raw`P \,T \;=\; \sum_i p_i\,q_i`,
              annotation: [
                "오른쪽을 물가 수준 하나와 물량 하나로 줄여 적은 식",
                "어떤 가격을 어떻게 평균할지부터 정해야 한다",
              ],
            },
          ]}
          terms={[
            {
              symbol: "M",
              name: "가진 돈",
              description: "한 시점에 센 돈의 양이다.",
            },
            {
              symbol: "V",
              name: "손을 바꾼 횟수",
              description:
                "같은 돈이 한 해에 평균 몇 번 쓰였는지 나타낸다. 기간을 정해야 뜻이 생긴다.",
            },
            {
              symbol: String.raw`p_i,\; q_i`,
              name: "각 물건의 가격과 오간 수량",
              description:
                "종류마다 다르다. 빵은 0.1달러에 2억 개, 석탄은 5달러에 1,000만 톤처럼 읽는다.",
            },
          ]}
          interpretation="네 수가 서로 어떤 제약을 주는지 보여 준다. 어느 수가 먼저 변해 다른 수를 움직였는지는 이 식만으로 알 수 없다."
          assumptions={[
            "먼저 한 해라는 기간을 정해야 한다. V와 q는 기간이 있어야 뜻이 생긴다. M은 한 시점에도 잴 수 있다.",
            "오른쪽을 물가 하나와 물량 하나로 나타내려면 어떤 품목에 얼마의 비중을 두고 평균할지 정해야 한다. 그 선택에 따라 결과가 바뀐다.",
            "여기서는 수표와 예금을 빼고 현금만 센다. 피셔는 뒤에서 이를 따로 더해 같은 형태로 식을 넓혔다.",
          ]}
        />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            그림의 두 번째 장면부터 보자. 돈의 양과 물량은 같은데 돈이 두 배 자주 쓰이면 물가도 두 배다. 돈의 양과 쓰인 횟수가 같은데 물량만 두 배가 되면 물가는 절반이다. 넷째 장면에서는 돈의 양이 두 배가 돼도 횟수가 절반으로 줄고 물량이 같아 <strong>물가는 전혀 달라지지 않는다.</strong>
          </p>

          <p className="leading-7">
            <em>이제 네 수를 계산할 수 있다. 그 식으로 원인도 알 수 있을까?</em>
          </p>
        </div>
      </section>

      <section id="not-a-cause" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 물가가 두 배가 되는 세 가지 경우
        </h2>
        <PriceDoubledPathsViz />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            물가가 두 배가 됐다. 돈의 양이 두 배가 됐을까? 손을 바꾼 횟수가 두 배거나 오간 물량이 절반이어도 같은 결과가 나온다. 세 가지 변화가 섞여 있을 수도 있다. <strong>물가만 관찰해서는 어느 경우인지 가릴 수 없다.</strong>
          </p>

          <p className="leading-7">
            거꾸로 돈의 양이 두 배가 돼도 물가는 그대로일 수 있다. 손을 바꾼 횟수가 절반이 되거나 물량이 두 배가 되는 경우다. 돈을 늘리면 물가가 오른다는 결론은 이 식에서 바로 나오지 않는다.
          </p>

          <p className="leading-7">
            피셔(Fisher)도 돈의 양을 두 배로 늘린다고 늘 가격이 두 배가 되는 것은 아니라고 했다. <strong>돈의 양은 물가를 정하는 세 가지 중 하나이며 세 가지가 모두 똑같이 중요하다</strong>고 적은 이유다.
          </p>
        </div>

        <CitationBlock
          source="Fisher, 같은 책 개정판 19~21쪽"
          citeKey={2}
          href="https://archive.org/details/purchasingpower00fish"
        >
          피셔는 세 경우를 숫자와 함께 제시했다. 돈이 두 배 자주 쓰이면 빵·석탄·옷감은 0.20·10.00·2.00달러가 된다. 물량이 두 배가 되면 0.05·2.50·0.50달러다(20쪽). 21쪽에는 이렇게 적었다. “To double the quantity of money, therefore, is not always to double prices. We must distinctly recognize that the quantity of money is only one of three factors, all equally important in determining the price level.” 16쪽에서는 단계별 결론이 “true solely on the particular hypothesis assumed”라고 조건을 달았다. 21쪽의 문장은 쪽 이미지를 직접 열어 대조했다.
        </CitationBlock>

        <AlgorithmBlock
          title="물가가 오를 때 어떤 수가 변했는지 확인하는 순서"
          input={[
            "두 시점의 물가 수준",
            "두 시점의 돈의 양",
            "두 시점에 거래된 물량",
          ]}
          steps={[
            {
              code: "물가가 몇 배가 됐는지 구한다",
              note: "먼저 어떤 물건의 가격을 평균했는지 확인한다. 물건 구성이 다르면 같은 해에도 배수가 달라진다.",
            },
            {
              code: "돈의 양과 거래한 물량이 각각 몇 배가 됐는지 구한다",
              note: "둘 다 재기 어렵다. 특히 거래한 물건의 종류가 바뀌면 같은 기준으로 물량을 재기 어렵다.",
            },
            {
              code: "횟수 배수 = 물가 배수 × 물량 배수 ÷ 돈의 양 배수",
              note: "횟수를 직접 세지 않고 나머지 세 수로 거꾸로 계산한다. 식에서 얻은 값이라 독립된 관찰로 쓸 수 없다.",
            },
          ]}
          output="네 수의 변화 배수. 이 가운데 횟수는 나머지 세 수에서 역산한 값"
        />

        <ResidualVelocityViz />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            넷 중 셋을 재고 하나를 거꾸로 계산하면 등식은 반드시 맞는다. 이 일치가 원인을 설명해 주지는 않는다. <strong>정의상 언제나 맞는 식 하나로는 어떤 원인도 반증할 수 없다.</strong>
          </p>

          <p className="leading-7">
            <em>그렇다면 이 식은 언제 쓸모가 있을까?</em>
          </p>
        </div>
      </section>

      <section id="what-to-ask" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          5. 물가가 올랐을 때 더 물어야 할 것
        </h2>
        <ShortExplainer spec={TEST_REASON} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            식에 네 가지를 빠짐없이 적었으니 물가가 올랐을 때 <strong>무엇을 더 물어야 할지</strong> 알 수 있다. 돈이 늘었을까? 같은 돈이 더 자주 쓰였을까? 물량이 줄었을까? 셋 중 어느 변화도 없다면 물가가 올랐다는 주장은 식과 맞지 않는다.
          </p>

          <p className="leading-7">
            두 해의 총량을 비교하려면 가격이 달라진 몫을 걷어 내야 한다. 식의 오른쪽을 가격과 물량으로 나누는 일이다. 그래서 <Link to="/economics/macro/why-per-head-stalls">총량을 사람 수로 나누기</Link> 전에 물가로 한 번 더 나눈다. 두 나눗셈을 섞으면 같은 자료를 다르게 읽게 된다.
          </p>

          <p className="leading-7">
            물가로 나눌 때도 앞서 본 평균의 문제가 남는다. 물가 수준 하나를 만들려면 어떤 물건에 얼마의 비중을 둘지 정해야 한다. 이 선택이 결과를 바꾼다. 여기서도 <Link to="/economics/labor/measuring-the-spread">한 숫자로 줄일 때 잃는 정보</Link>가 있다.
          </p>
        </div>

        <ProgressiveDetail
          title="돈을 많이 찍으면 물가가 오른다는 말은 틀렸을까?"
          preview="이 식만으로는 그 말이 맞는지 틀리는지 결론 내릴 수 없다."
        >
          <p className="leading-7">
            식은 네 수가 함께 움직일 수 있는 범위를 보여 준다. 돈이 크게 늘었을 때 물가도 크게 올랐는지 알려면 별도의 관측이 필요하다. 관측이 쌓이면 돈과 물가 사이에 규칙적인 관계가 있다고 주장할 수 있다. 그 근거는 관측한 자료다.
          </p>
          <p className="leading-7">
            그 주장을 하려면 같은 기간 돈이 쓰인 횟수와 거래한 물량도 함께 살펴야 한다. 두 수를 빠뜨리면 등식에 맞는 다른 경우들을 배제할 수 없다.
          </p>
        </ProgressiveDetail>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>물가가 올랐다는 말은 네 수 중 하나의 변화만 알려 준다. 다른 수가 어떻게 움직였는지는 자료로 확인해야 한다.</em>
          </p>
        </div>
      </section>

      <section id="handoff" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          다음에는 실업률을 구할 때 누구를 셀까?
        </h2>
        <ShortExplainer spec={PRICE_OUT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            합계를 읽는 규칙 두 가지를 봤다. 무엇으로 나누느냐에 따라 같은 사실이 반대로 읽힐 수 있다. 가격 변화의 몫을 걷어 내야 두 해를 견줄 수도 있다. 둘 다 합계를 만드는 과정을 봐야 알 수 있다.
          </p>

          <p className="leading-7">
            실업률은 누구를 세고 누구를 빼는지에 따라 달라진다. 국제 기준 문서는 실업자를 세는 조건을 세 가지로 정한다. 하나만 바꾸어도 같은 나라의 숫자가 바뀔 수 있다.
          </p>

          <h3 className="mt-10 mb-4 text-lg font-bold">
            읽고 나서 맞춰 볼 질문
          </h3>

          <p className="leading-7">
            1. 어떤 나라에서 돈의 양이 두 배가 됐는데 물가는 그대로였다. 식에 맞는 두 가지 설명은 무엇일까? <strong>(4절 참고)</strong>
          </p>

          <p className="leading-7">
            2. 사람들이 불안해서 돈을 쥐고 쓰지 않는다. 네 수 중 어느 것이 변할까? 돈의 양과 물량이 같다면 물가는 어떻게 될까? <strong>(2절 참고)</strong>
          </p>

          <p className="leading-7">
            3. 돈이 쓰인 횟수를 직접 세지 않고 나머지 세 수로 역산했다면 식이 맞았다는 사실이 왜 아무것도 증명하지 못할까? <strong>(4절 참고)</strong>
          </p>
        </div>

        <ContentBoundary article="what-the-price-level-hides" />
      </section>
    </div>
  );
}
