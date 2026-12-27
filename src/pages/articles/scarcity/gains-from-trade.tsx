import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TRADE_COSTS, TRADE_FEES, TRADE_PRICES } from "./gains-from-trade/viz/sectionHeads.shorts";
import ComparativeAdvantageViz from "./gains-from-trade/viz/ComparativeAdvantageViz";
import TradeBundleViz from "./gains-from-trade/viz/TradeBundleViz";
import TradeRangeViz from "./gains-from-trade/viz/TradeRangeViz";

/**
 * 두 가지를 다 잘해도 일을 나누는 까닭
 *
 * 경제 시리즈 2편. 1편의 기회비용이 사람마다 다르다는 사실 하나에서 교환의
 * 이득을 끌어낸다. 비율이 정해지는 구간까지가 범위이고, 그 구간 안 어디로
 * 정해지는지는 3편의 몫이다.
 */
export default function GainsFromTradeArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          가온이 두 가지를 다 맡으면 어떨까?
        </h2>
        <ComparativeAdvantageViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 글의 빵집은 케이크 한 개를 구울 때 빵 두 판을 포기했다. 옆 빵집이라면 같은 케이크를 굽느라 포기할 빵이 몇 판일까? 사람마다 포기하는 게 다르면 같은 일을 하는 데 드는 비용도 다르다.
          </p>

          <p className="leading-7">
            가온은 옆집 나루보다 빵도 케이크도 더 많이 굽는다. 두 가지를 다 가온에게 맡기는 편이 나아 보인다. 그런데 가온도 한 가지에만 시간을 쓰고 다른 하나는 나루에게 맡기면 더 많이 얻을 수 있다.
          </p>

          <p className="leading-7">
            첫 그림을 보면 그 까닭이 드러난다. 하루 동안 구운 양과 하나를 굽느라 포기한 양을 따로 세면 두 사람의 순위가 달라진다.
          </p>
        </div>

        <ContentBoundary article="gains-from-trade" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <strong>두 가지를 다 잘하는 가온도 왜 나루와 일을 나누는 편이 나을까?</strong>
          </p>

          <p className="leading-7">
            누가 더 많이 만드는지, 누가 더 적게 포기하는지부터 견주자. 두 사람이 다 이득을 볼 수 있는 교환 비율을 찾으면 이득이 어디서 생기고 어떤 비용 때문에 줄어드는지도 계산할 수 있다.
          </p>

          <p className="leading-7">
            두 사람 모두 받아들일 만한 비율이 어느 범위에 있는지까지 알아본다. 그 안에서 어느 비율로 정해질지는 다음 글의 질문이다.
          </p>
        </div>
      </section>

      <section id="two-advantages" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 하루에 구운 양과 한 개에 든 비용
        </h2>
        <ShortExplainer spec={TRADE_COSTS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            가온은 하루에 빵 8판이나 케이크 4개를 굽는다. 같은 하루 동안 나루는 빵 3판이나 케이크 3개를 굽는다. 어느 쪽을 구워도 가온이 더 많이 만든다.
          </p>

          <p className="leading-7">
            이제 케이크 한 개를 굽느라 포기한 빵으로 비용을 재 보자. 가온은 8판을 4로 나눈 빵 2판을, 나루는 3판을 3으로 나눈 빵 1판을 포기한다.
          </p>

          <p className="leading-7">
            나루가 하루에 굽는 케이크는 더 적어도 하나를 굽느라 포기하는 빵은 가온의 절반이다. 케이크 한 개에 드는 기회비용은 나루 쪽이 더 낮다.
          </p>

          <p className="leading-7">
            빵 한 판은 어떨까? 가온은 케이크 0.5개를 포기하고 나루는 1개를 포기한다. 빵을 더 싸게 만드는 쪽은 가온이다.
          </p>

          <p className="leading-7">
            두 물건만 놓고 보면 한 사람이 둘 다 더 싸게 만들 수는 없다. 케이크 한 개를 빵으로 잰 값과 빵 한 판을 케이크로 잰 값은 서로 역수다. 한쪽 비용이 낮은 사람은 다른 쪽 비용이 높다.
          </p>
        </div>

        <TermBreakdown
          title="어떤 양을 비교할까?"
          description="같은 표에서 하루 생산량을 볼 때와 한 개를 만들 때 포기한 양을 볼 때 결론이 달라진다."
          items={[
            {
              term: "절대우위",
              description:
                "같은 시간에 얼마나 만드는지 견준다. 더 많이 만드는 쪽에 절대우위가 있다.",
              example:
                "빵은 8판 대 3판이고 케이크는 4개 대 3개다. 가온이 둘 다 절대우위를 갖는다.",
              boundary:
                "가온처럼 양쪽 다 앞서는 사람이 있으면 이것만으로는 일을 어떻게 나눌지 알 수 없다.",
            },
            {
              term: "비교우위",
              description:
                "한 개를 만들 때 얼마나 포기하는지 견준다. 기회비용이 낮은 쪽에 비교우위가 있다.",
              example:
                "케이크 한 개를 구울 때 가온은 빵 2판, 나루는 빵 1판을 포기한다. 케이크에 비교우위가 있는 쪽은 나루다.",
              boundary:
                "두 사람의 기회비용이 같으면 비교우위가 갈리지 않는다. 이때는 일을 나눠도 더 얻을 게 없다.",
            },
            {
              term: "두 우위가 어긋나는 이유",
              description:
                "절대우위를 보려면 두 사람의 생산량을 견준다. 비교우위를 보려면 먼저 각자 그 시간에 다른 것을 얼마나 만들 수 있었는지 따진다.",
              example:
                "나루는 케이크를 적게 만들지만 한 개를 굽느라 포기하는 빵도 적다.",
              boundary:
                "두 물건 중 한쪽을 더 싸게 만드는 사람은 그 비용을 재는 기준이 된 다른 물건을 더 비싸게 만든다. 한 사람이 둘 다 비교우위를 가질 수는 없다.",
            },
          ]}
        />

        <CitationBlock
          source="David Ricardo, On the Principles of Political Economy, and Taxation (John Murray, 1817), ch. VI · On Foreign Trade"
          citeKey={1}
          href="https://www.gutenberg.org/ebooks/33310"
        >
          리카도는 두 상품 모두 노동이 덜 드는 쪽에도 교환이 이득일 수 있음을 숫자로 보였다. 잉글랜드는 옷감에 100명, 포도주에 120명이 들고 포르투갈은 포도주에 80명, 옷감에 90명이 든다. 포르투갈이 둘 다 적게 드는데도 &ldquo;This exchange might even take place, notwithstanding that the commodity imported by Portugal could be produced there with less labour than in England&rdquo;라고 썼다. 포도주에 자본을 써서 옷감과 바꾸면 직접 만드는 것보다 더 많은 옷감을 얻을 수 있기 때문이다. 1817년 John Murray 초판 본문을 Project Gutenberg 전자화본으로 대조했다. 초판에서 이 장은 6장이며 흔히 인용하는 7장은 1821년 3판의 번호다. 이 글은 위 예와 그 논증만 쓰며 같은 책의 가치론과 지대론은 다루지 않는다.
        </CitationBlock>
      </section>

      <section id="trade-range" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 케이크 한 개를 빵 몇 판과 바꿀까?
        </h2>
        <TradeRangeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            각자 더 싸게 만드는 것을 알아도 거래 조건이 맞아야 일을 나눌 수 있다. 어느 비율로 바꿔야 두 사람 모두 이득일까?
          </p>

          <p className="leading-7">
            나루는 케이크 한 개를 주고 그 시간에 직접 구울 수 있는 빵보다 더 많이 받아야 한다. 가온은 그 케이크를 직접 구울 때 포기할 빵보다 적게 줘야 한다.
          </p>

          <p className="leading-7">
            나루가 포기할 빵은 1판, 가온이 포기할 빵은 2판이다. 케이크 한 개에 빵을 1판보다 많이, 2판보다 적게 주면 둘 다 이득을 본다. 양 끝에서는 한 사람의 이득이 0이 된다.
          </p>

          <p className="leading-7">
            같은 양을 바꾼다면 그 사이에서 어느 비율을 택해도 두 이득의 합은 같다. 비율에 따라 달라지는 건 각자의 몫이다.
          </p>
        </div>

        <ExplainedFormula
          question="어느 비율로 바꾸면 둘 다 이득을 볼까?"
          idea="둘이 다 이득을 보려면 파는 사람이 직접 만들 때 드는 비용보다 더 받고 사는 사람이 직접 만들 때 드는 비용보다 덜 내야 한다. 각자 자기 비용과 교환 비율의 차이에 거래량을 곱하면 자기 몫이 나온다. 둘의 몫을 더하면 교환 비율이 사라지고 두 비용의 차이에 거래량을 곱한 값이 남는다."
          formula={String.raw`c_{\text{저}} < x < c_{\text{고}}, \qquad G_{\text{고}} = Q\,(c_{\text{고}} - x), \quad G_{\text{저}} = Q\,(x - c_{\text{저}})`}
          annotatedFormula={String.raw`\underbrace{c_{\text{저}} < x < c_{\text{고}}}_{\text{성립 구간}}, \qquad \underbrace{G_{\text{고}} + G_{\text{저}} = Q\,(c_{\text{고}} - c_{\text{저}})}_{\text{비율이 지워진 총이득}}`}
          mobileFormula={String.raw`\begin{gathered}c_{\text{저}}<x<c_{\text{고}}\\G_{\text{고}}=Q(c_{\text{고}}-x)\\G_{\text{저}}=Q(x-c_{\text{저}})\\G_{\text{고}}+G_{\text{저}}=Q(c_{\text{고}}-c_{\text{저}})\end{gathered}`}
          operations={[
            {
              expression: String.raw`c_{\text{저}} < x`,
              annotation: [
                "더 싸게 만드는 사람은 자기 비용보다 더 받아야 팔 이유가 생긴다.",
                "이 조건을 채우지 못하면 파는 쪽은 직접 만들어 쓴다. 사는 쪽에 아무리 좋은 조건이어도 거래가 이뤄지지 않는다.",
              ],
            },
            {
              expression: String.raw`x < c_{\text{고}}`,
              annotation: [
                "직접 만들 때 더 비싸게 드는 사람은 자기 비용보다 적게 내야 살 이유가 생긴다.",
                "두 조건을 함께 만족하는 구간의 폭은 두 기회비용의 차이와 같다.",
              ],
            },
            {
              expression: String.raw`G_{\text{고}} + G_{\text{저}} = Q\,(c_{\text{고}} - c_{\text{저}})`,
              annotation: [
                "둘의 이득을 더하면 한쪽에서 뺀 x를 다른 쪽에서 더해 없앤다.",
                "그 결과 기회비용이 얼마나 다른지, 얼마나 주고받는지가 총이득을 정한다. 비율은 누가 얼마나 가져가는지만 바꾼다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`c_{\text{저}},\; c_{\text{고}}`,
              name: "각자가 직접 만들 때의 값",
              description:
                "재화 한 단위를 직접 만들려고 포기해야 하는 다른 재화의 양이다. 이 값이 낮은 사람에게 비교우위가 있다.",
            },
            {
              symbol: String.raw`x`,
              name: "교환 비율",
              description:
                "어느 재화 한 단위를 넘기고 받는 다른 재화의 양이다. 두 사람의 기회비용 사이에 있어야 둘 다 이득이다.",
            },
            {
              symbol: String.raw`Q`,
              name: "주고받는 양",
              description:
                "한 번에 넘기는 재화의 수량이다. 총이득의 크기를 정하는 두 요소 중 하나다.",
            },
          ]}
          assumptions={[
            "각자의 기회비용은 얼마나 만들든 일정하다고 가정한다. 한 가지를 많이 만들수록 비용이 올라간다면 완전히 특화하기 전에 멈추는 편이 나을 수 있다.",
            "물건을 옮기고 품질을 확인하고 약속을 지키게 하는 비용은 0으로 둔다. 거래비용을 따질 때 이 가정을 푼다.",
            "두 사람은 서로의 비용을 안다고 가정한다. 모르면 구간 안에서 비율을 정할 때 다툼이 생길 수 있고 거기에도 비용이 든다.",
          ]}
          interpretation="케이크 한 개에 나루가 포기할 빵은 1판, 가온이 포기할 빵은 2판이다. 케이크 두 개를 바꾼다고 하자. 한 개에 1.5판이면 가온과 나루 모두 2 × 0.5 = 1판씩 얻는다. 0.8판이면 나루의 이득이 −0.4판이라 나루가 거부한다. 2.4판이면 가온의 이득이 −0.8판이라 가온이 거부한다. 둘 다 직접 만드는 편이 나은 조건은 거절한다. 세 경우 모두 거래한다고 가정했을 때 이득의 합은 2 × (2 − 1) = 2판이다. 비율은 그 2판을 나눌 몫만 정한다. 두 기회비용이 같으면 구간의 폭이 0이므로 교환해서 얻을 게 없다."
        />

      </section>

      <section id="where-gain-comes-from" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 더 얻은 두 판은 어디서 나왔을까?
        </h2>
        <TradeBundleViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            두 사람이 얻은 이득을 빵으로 합치면 2판이다. 이미 구운 빵과 케이크를 주고받을 때는 물건이 더 생기지 않는다. 그렇다면 어느 순간에 이득이 생겼을까?
          </p>

          <p className="leading-7">
            교환을 내다보고 빵과 케이크를 굽는 일부터 나눴을 때다. 각자가 더 싸게 만드는 데 시간을 쓰면 같은 시간에 더 많이 만들 수 있다.
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">

          <p className="leading-7">
            가온이 케이크 2개를 직접 구우면 빵 4판을 포기한다. 손에 남는 건 빵 4판과 케이크 2개다. 빵만 8판 구워 그중 3판을 나루에게 주면 빵 5판과 케이크 2개가 생긴다. 케이크 수는 같은데 빵이 한 판 늘었다.
          </p>

          <p className="leading-7">
            나루가 빵 3판을 직접 구우면 케이크는 0개다. 케이크만 3개 구워 2개를 가온에게 주면 빵 3판을 받고도 케이크 1개가 남는다. 나루에게는 그 한 개가 빵 한 판어치다.
          </p>

          <p className="leading-7">
            각자가 하루에 만들 수 있는 조합의 경계선은 그대로다. 두 사람 모두 교환을 거쳐 혼자서는 만들 수 없던 조합을 소비한다.
          </p>
        </div>

        <AlgorithmBlock
          title="누가 무엇을 맡을지 정하는 절차"
          input={[
            "각자가 각 재화를 만드는 데 드는 시간이나 만들 수 있는 양",
            "운반과 품질 확인, 약속 이행에 드는 비용",
          ]}
          steps={[
            {
              code: "각 사람 · 각 재화에 대해 기회비용을 구한다",
              note: "먼저 각자가 그 시간에 만들 수 있었던 다른 재화의 양을 구한다.",
            },
            {
              code: "재화마다 기회비용이 낮은 사람에게 배정한다",
              note: "한 개를 만들면서 덜 포기하는 사람이 맡는다. 한 사람이 두 재화 모두에서 기회비용이 더 낮을 수는 없다.",
            },
            {
              code: "if 두 사람의 기회비용이 같다: return 각자 만든다",
              note: "구간의 폭이 0이면 일을 나눠도 이득이 없다.",
            },
            {
              code: "if 단위당 거래비용 ≥ 기회비용의 차이: return 각자 만든다",
              note: "일을 알맞게 나눠도 양쪽이 모두 이득을 볼 비율이 사라진다.",
            },
            {
              code: "두 기회비용 사이에서 비율 x를 고른다",
              note: "구간 안에서는 어디를 골라도 총이득은 같고 각자 가져갈 몫만 달라진다. 여기서는 특정 비율을 고르는 방법까지 다루지 않는다.",
            },
          ]}
          output="각자가 맡을 재화와 교환이 성립하는 비율의 구간"
        />

        <ProgressiveDetail
          title="한 가지에만 몰두하기 전에 멈추는 경우"
          preview="더 만들수록 기회비용이 커진다면 일부만 나눠 만드는 편이 나을 수 있다."
        >
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              이 계산에서는 얼마나 만들든 기회비용이 일정했다. 그래서 가온은 온종일 빵만, 나루는 케이크만 굽는 완전한 특화가 답이었다.
            </p>

            <p className="leading-7">
              앞 글의 경계선이 바깥으로 휜 경우를 떠올려 보자. 빵을 많이 구울수록 한 판을 더 구울 때 포기할 케이크가 늘어난다.
            </p>

            <p className="leading-7">
              이때 가온이 빵을 더 구우면 빵 한 판의 기회비용이 오르다가 나루의 비용과 만난다. 그 자리에서 멈추는 편이 낫다. 앞 글에서 한 단위씩 따지던 방법을 여기에도 쓴다.
            </p>

            <p className="leading-7">
              이런 경우 두 나라에서 같은 산업을 유지하면서 각 산업의 비중만 달리하는 모습도 설명할 수 있다. 일을 나눠 얻는 이득은 남지만 크기는 작아진다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="transaction-cost" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 물건을 옮기고 약속을 지키는 비용
        </h2>
        <ShortExplainer spec={TRADE_FEES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            지금까지는 주고받는 데 돈도 시간도 들지 않는다고 가정했다. 이제 교환에 드는 비용까지 세면 두 사람이 모두 받아들일 수 있는 비율의 범위가 좁아진다.
          </p>

          <p className="leading-7">
            물건을 나르는 데도, 거래 상대를 찾는 데도 비용이 든다. 물건이 약속대로인지 확인하고 상대가 약속을 어길 때 이행을 강제할 방법을 마련하는 비용도 있다. 이를 모두 합쳐 거래비용이라고 한다.
          </p>

          <p className="leading-7">
            가온이 케이크 한 개당 빵 0.5판어치의 거래비용을 낸다고 하자. 가온이 나루에게 줄 수 있는 빵의 상한은 2판에서 1.5판으로 내려간다. 구간은 1판과 1.5판 사이로 폭이 절반이 된다. 두 개를 바꿀 때 총이득도 2판에서 1판으로 줄어든다.
          </p>

          <p className="leading-7">
            이 비용이 두 기회비용의 차이인 1판과 같으면 구간의 폭이 0이 된다. 1판을 넘으면 비교우위에 맞게 일을 나눠도 둘 다 이득을 보는 교환은 불가능하다.
          </p>

          <p className="leading-7">
            교환할 여지를 넓히려면 기회비용의 차이를 키우거나 거래비용을 줄이면 된다. 도로와 저울, 계약 이행을 강제하는 장치는 거래비용을 줄이는 데 쓰인다.
          </p>
        </div>

        <ProgressiveDetail
          title="약속을 지키게 하는 데 비용이 드는 까닭"
          preview="운반비를 줄여도 약속을 지키게 하는 비용이 남는다. 이 비용 때문에 거래할 여지가 더 좁아질 수 있다."
        >
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              배와 컨테이너가 발달하고 통신 기술이 나아지면서 먼 곳까지 물건을 옮기는 비용은 크게 줄었다.
            </p>

            <p className="leading-7">
              약속을 지키게 하는 비용은 쉽게 줄지 않는다. 사기 전에 물건을 확인하기 어렵고, 먼저 물건을 보냈다가 대금을 떼일 수도 있다. 돈을 받아 낼 방법도 상대가 어디에 있느냐에 따라 달라진다.
            </p>

            <p className="leading-7">
              그래서 약속에 구속력을 주는 <Link to="/law/private-law/contract-and-enforceable-promise">계약</Link>과 그 이행을 강제할 힘이 어디에 모이는지가 경제에서도 중요하다. 그런 힘이 없는 곳에서 어떻게 협력이 생기는지는 <Link to="/politics/governance/international-anarchy">국제질서</Link>에서 다룬다.
            </p>

            <p className="leading-7">
              여기서는 거래비용을 한 숫자로 묶었다. 세부 항목마다 얼마가 들고 어떻게 낮출 수 있는지까지 다루지는 않는다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1판과 2판 사이에서 어디로 정해질까?
        </h2>
        <ShortExplainer spec={TRADE_PRICES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            가온과 나루는 기회비용이 달라 각자 더 싸게 만드는 것을 맡았다. 이렇게 일을 나눈 덕에 둘 다 더 얻었다. 두 비용 사이에서만 둘 다 이득을 보고 거래비용이 커질수록 그 구간은 좁아진다.
          </p>

          <p className="leading-7">
            거래비용이 없을 때도 빵 1판과 2판 사이에서 어디로 정해질지는 아직 모른다. 두 사람이라면 서로의 비용을 알고 마주 앉아 흥정할 수 있다. 시장에서 마주칠 사람이 수천 명이라면 어떨까?
          </p>

          <p className="leading-7">
            수천 명은 서로의 기회비용을 모른다. 첫 글 끝에 남겨 둔 질문이 좀 더 뚜렷해진다. 남의 사정을 모르는데도 어떻게 교환 비율이 하나로 정해질까?
          </p>

          <p className="leading-7">
            그 숫자가 가격이다. 다음 글에서는 앞의 두 글에서 살핀 각자의 기회비용이 어떻게 하나의 가격을 정하는 데 쓰이는지 알아본다.
          </p>

          <p className="leading-7">
            두 사람 모두 나아진다는 결론은 각자가 자기 비용을 알고 스스로 거래를 받아들인 경우에만 해당한다. 누가 더 많이 가져가는지, 한 가지 일에 특화한 뒤 그 일이 사라지면 어떻게 되는지는 여기서 다루지 않는다.
          </p>
        </div>
      </section>
    </div>
  );
}
