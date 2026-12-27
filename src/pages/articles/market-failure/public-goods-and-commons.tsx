import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LAMP_ADD, LAMP_DECIDE } from "./public-goods-and-commons/viz/sectionHeads.shorts";
import VerticalSumViz from "./public-goods-and-commons/viz/VerticalSumViz";
import CommonsEntryViz from "./public-goods-and-commons/viz/CommonsEntryViz";
import ReportVsTruthViz from "./public-goods-and-commons/viz/ReportVsTruthViz";
import CatchVsBoatCostViz from "./public-goods-and-commons/viz/CatchVsBoatCostViz";
import EntryFeeStopViz from "./public-goods-and-commons/viz/EntryFeeStopViz";
import SinglePriceViz from "./public-goods-and-commons/viz/SinglePriceViz";
import FourCellsQuantityViz from "./public-goods-and-commons/viz/FourCellsQuantityViz";

/**
 * 가로등은 모자라고 호수에 배는 넘치는 이유
 *
 * 경제 시리즈 7편. 6편은 피해를 입는 쪽을 특정할 수 있었고 그래서 값을
 * 얹거나 권리를 정해 협상시킬 수 있었다. 여기서는 관련된 사람이 전부이거나
 * 누구인지 알 수 없어 두 길이 모두 막히는 경우를 다룬다. 배제성과 경합성의
 * 정의는 정치 쪽 글이 정본이므로 다시 세우지 않고, 이 글은 수량과 값에만
 * 집중한다.
 */
export default function PublicGoodsAndCommonsArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          가로등을 세우면 누가 돈을 낼까?
        </h2>
        <VerticalSumViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 글에서는 매연을 마신 이웃이 누구인지 알았다. 그 사람에게 권리를 주고 협상에 맡길 수도 있었고 피해를 재어 가격에 넣을 수도 있었다.
          </p>

          <p className="leading-7">
            가로등은 어떨까? 불을 켜면 그 길을 지나는 사람은 누구나 밝은 길을 걷는다. 돈을 내지 않은 사람만 어둠 속에 남겨 두기는 어렵다.
          </p>

          <p className="leading-7">
            혜택을 받는 쪽이 한 사람에서 길을 지나는 모두로 늘었다. 누구인지 일일이 알아내 한 사람씩 협상하기도 어렵다.
          </p>
        </div>

        <ContentBoundary article="public-goods-and-commons" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <strong>돈을 내지 않은 사람을 빼놓기 어렵다면 몇 개를 만드는 게 좋을까? 시장에 맡긴 수량은 그만큼 나올까?</strong>
          </p>

          <p className="leading-7">
            가로등처럼 여러 사람이 함께 써도 남의 몫이 줄지 않을 때는 이득을 어떻게 더할까? 각자 얼마를 얻는지 물어보면 그대로 답할까? 호수처럼 더 쓸수록 남의 몫이 줄어드는 경우도 살펴보자. 두 경우에 요금을 걷으면 무엇을 풀 수 있는지도 다르다.
          </p>

          <p className="leading-7">
            돈을 안 낸 사람을 빼놓을 수 있는지, 더 쓰면 다른 사람의 몫이 주는지에 따라 네 가지로 나누는 법은 정치 글에서 다뤘다. 여기서는 각 경우에 수량이 얼마나 빗나가는지 센다.
          </p>
        </div>
      </section>

      <section id="vertical-sum" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 같은 불빛을 세 사람이 누리면
        </h2>
        <ShortExplainer spec={LAMP_ADD} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 네 글에서는 살 사람을 최대 금액 순서로 세웠다. 가격이 7이면 7 이상을 낼 사람이 몇 명인지 세면 됐다. 균형에서는 그 수만큼 팔렸다.
          </p>

          <p className="leading-7">
            빵 하나를 한 사람이 먹으면 다음 사람은 다른 빵을 사야 한다. 사람 수를 세면 필요한 빵의 수도 알 수 있었던 이유다.
          </p>

          <p className="leading-7">
            가로등 하나의 불빛은 가와 나와 다가 함께 본다. 가가 길을 밝게 본다고 나에게 돌아갈 빛이 줄지는 않는다. 같은 가로등 한 개에서 나오는 이득은 <strong>세 사람이 얻는 이득의 합</strong>이다.
          </p>

          <p className="leading-7">
            가로등을 한 개씩 더 세울 때 가는 차례로 6, 5, 4, 3을 더 얻는다고 하자. 나는 4, 3, 2, 1을, 다는 2, 2, 1, 1을 얻는다. 같은 가로등을 기준으로 세로로 더하면 12, 10, 7, 5가 된다.
          </p>

          <p className="leading-7">
            한 개에 9가 든다. 첫째는 12에서 9를 빼면 3이 남고 둘째는 10에서 9를 빼면 겨우 1이 남는다. 셋째는 7밖에 남기지 못하는데 9가 든다. <strong>둘째까지 세울 때 이득이 가장 크다.</strong>
          </p>

          <p className="leading-7">
            각자 혼자서 설치비를 전부 내야 한다면 어떨까? 첫 가로등에서 가장 많이 얻는 가도 6을 얻으려고 9를 내야 한다. 나와 다는 더 적게 얻는다. <strong>아무도 혼자서는 한 개도 세우지 않는다.</strong>
          </p>

          <p className="leading-7">
            앞 글에서는 남이 입은 피해가 장부에서 빠져 한 개를 더 만들었다. 이번에는 남이 얻은 이득이 빠져 덜 만든다. 이 예에서는 첫 가로등부터 세우지 못한다.
          </p>
        </div>

        <ExplainedFormula
          question="가로등 하나에 몇 사람의 이득을 더할까?"
          idea="한 물건을 한 사람만 쓰면 그 사람에게 생기는 이득으로 판단한다. 여럿이 동시에 누리면 그 한 개에서 생기는 모든 사람의 이득을 더해 비용과 견준다. 같은 숫자를 놓고도 어떤 방향으로 더하느냐가 달라진다."
          formula={String.raw`Q^{*} = \max\{Q : v_{Q} \ge c_{Q}\}, \qquad q^{*} = \max\Big\{q : \sum_{i=1}^{n} v_{i}(q) \ge c(q)\Big\}`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{Q^{*} = \max\{Q : v_{Q} \ge c_{Q}\}}_{\text{한 사람만 쓰는 것}}\\[5pt]\underbrace{q^{*} = \max\Big\{q : \textstyle\sum_{i} v_{i}(q) \ge c(q)\Big\}}_{\text{여럿이 같이 누리는 것}}\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}Q^*=\max\{Q:v_Q\ge c_Q\}\\q^*=\max_{\sum_{i=1}^{n}v_i(q)\ge c(q)} q\end{gathered}`}
          operations={[
            {
              expression: String.raw`v_{Q} \ge c_{Q}`,
              annotation: [
                "앞 네 글에서는 한 사람이 낼 금액과 물건 한 개의 비용을 비교했다.",
                "한 개를 한 사람만 쓸 때 이 방법이 맞는다. 사려는 사람들을 옆으로 나란히 세워 한 개씩 나눈 이유다.",
              ],
            },
            {
              expression: String.raw`\sum_{i=1}^{n} v_{i}(q)`,
              annotation: [
                "q번째 한 개를 더할 때 n명 각자가 더 얻는 값을 모두 합친다.",
                "n은 혜택을 누리는 사람 수다. 돈을 내지 않은 사람도 빼놓을 수 없다면 돈 낸 사람 수와 달라진다.",
              ],
            },
            {
              expression: String.raw`\sum_{i=1}^{n} v_{i}(q) \ge c(q)`,
              annotation: [
                "합이 비용을 넘으면 한 개 더 세울수록 이득이 늘어난다. 같을 때도 식에서는 포함한다.",
                "한 사람씩 얻는 몫은 모두 비용보다 작은데 합은 비용을 넘을 수 있다. 함께 만들면 이득인데 혼자서는 만들지 않는 구간이다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`v_{i}(q)`,
              name: "i번째 사람이 q번째 한 개에서 더 얻는 값",
              description:
                "가로등을 하나씩 더 세울 때 가가 더 얻는 6, 5, 4, 3이다. 이 예에서 얻는 값은 개수가 늘수록 줄거나 그대로라고 가정한다.",
            },
            {
              symbol: String.raw`c(q)`,
              name: "q번째 한 개를 만드는 데 드는 값",
              description: "이 예에서는 가로등 수와 무관하게 한 개에 9가 든다.",
            },
            {
              symbol: String.raw`n`,
              name: "누리는 사람의 수",
              description:
                "불빛을 실제로 누리는 사람을 센다. 돈을 내지 않은 사람을 빼놓지 못하면 돈 낸 사람 수와 다르다.",
            },
          ]}
          assumptions={[
            "한 사람이 더 누려도 남의 몫이 전혀 줄지 않는다고 가정한다. 길이 붐비면 달라질 수 있다. 여럿이 쓸수록 몫이 주는 경우는 뒤에서 따진다.",
            "각자 얻는 값을 숫자로 안다고 가정한다. 다음 절에서는 그 숫자를 알아내는 일이 왜 어려운지 살핀다.",
            "사람마다 얻은 가치를 돈으로 더할 수 있다고 가정한다. 같은 금액의 무게가 사람마다 다르면 합을 어떻게 해석할지 따로 물어야 한다.",
          ]}
          interpretation="가로등 한 개에 9가 든다. 한 개씩 늘릴 때 가는 6, 5, 4, 3을, 나는 4, 3, 2, 1을, 다는 2, 2, 1, 1을 더 얻는다. 세로로 더한 12, 10, 7, 5에서 9를 빼면 +3, +1, −2, −4다. 둘째까지 세우면 22를 얻고 18을 써 4가 남는다. 그런데 첫 개부터 각자 얻는 건 6, 4, 2라 아무도 혼자서 9를 내지 않는다. 앞 글과 달리 덜 만드는 쪽으로 어긋나 한 개도 못 세운다. 그렇다고 많을수록 좋을까? 셋째와 넷째는 모두의 이득을 합해도 비용을 못 채운다."
        />

        <CitationBlock
          source="Paul A. Samuelson, “The Pure Theory of Public Expenditure”, The Review of Economics and Statistics, Vol. 36, No. 4, November 1954, pp. 387–389"
          citeKey={1}
          href="https://www.jstor.org/stable/1925895"
        >
          새뮤얼슨은 함께 누리는 재화를 &ldquo;collective consumption goods&rdquo;로 정의하고 그 성질을 &ldquo;each individual&rsquo;s consumption of such a good leads to no subtraction from any other individual&rsquo;s consumption of that good&rdquo;이라고 썼다. 더하는 방향도 명시했다. &ldquo;A graphical interpretation of these conditions in terms of vertical rather than horizontal addition of different individuals&rsquo; marginal-rate-of-substitution schedules can be given.&rdquo; 논문의 조건식은 한계대체율의 합이 한계변환율과 같아진다는 형태다. 이 절의 부등식은 개수를 하나씩 늘리는 이산 형태로 옮긴 것이다. 1954년 11월호 원문 세 쪽을 내려받아 이 문장들과 다음 절의 인용문을 직접 대조했다. 가치를 더할 수 있다는 가정과 그 합이 누구의 기준이 되어야 하는지는 논문에서 사회후생함수로 따로 다룬다. 여기서는 그 문제까지 다루지 않는다.
        </CitationBlock>
      </section>

      <section id="revelation" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 얼마를 얻는지 물으면 그대로 답할까?
        </h2>
        <ReportVsTruthViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 절에서는 세 사람이 누릴 가치를 알고 있었다. 실제로는 그 숫자를 알아내려면 각자에게 물어봐야 한다.
          </p>

          <p className="leading-7">
            답하는 사람도 그 숫자가 어디에 쓰일지 안다. 자신이 얻을 이득을 그대로 밝히기보다 유리한 쪽으로 말할 수 있다.
          </p>

          <p className="leading-7">
            적게 말하는 편이 나을지 많이 말하는 편이 나을지는 돈을 걷는 방법에 달렸다.
          </p>

        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            먼저 <strong>각자가 신고한 금액만큼 걷는다.</strong> 둘째 가로등에서 가가 얻는 가치는 5, 나는 3, 다는 2다. 합이 10이므로 9를 써서 세우는 편이 낫다.
          </p>

          <p className="leading-7">
            사실대로 말하면 각자 얻는 만큼 내므로 남는 몫은 0이다. 걷은 10에서 비용 9를 뺀 1은 돌려주지 않는다고 가정한다. 가가 4로 낮춰 말해도 신고액의 합이 9라 가로등은 선다. 가는 4를 내고 5를 얻어 1이 남는다.
          </p>

          <p className="leading-7">
            다들 줄여 말할 이유가 있다. 셋이 1씩 줄이면 합은 7이라 비용을 못 채운다. <strong>세우면 이득일 둘째 가로등이 사라진다.</strong>
          </p>

          <p className="leading-7">
            이번에는 <strong>신고액과 무관하게 비용을 똑같이 나눠 걷는다.</strong> 셋째 가로등에서 가는 4, 나는 2, 다는 1을 얻는다. 합이 7이라 비용 9에 못 미친다. 세우면 손해다.
          </p>

          <p className="leading-7">
            그런데 셋이 3씩 나눠 내면 가는 3을 내고 4를 얻는다. 가로서는 세우는 편이 낫다. 가가 6이라고 부풀리면 신고액 합이 9가 되어 가로등이 선다.
          </p>

          <p className="leading-7">
            가는 1을 얻지만 나는 1을 잃고 다는 2를 잃는다. 합하면 2가 줄어든다. <strong>이번에는 세우면 손해일 셋째까지 생긴다.</strong>
          </p>

          <p className="leading-7">
            신고액이 늘면 자기 부담도 늘어나는 경우에는 낮춰 말할 이유가 생긴다. 부담이 그대로면 높여 말할 이유가 생긴다. 여기서 비교한 방식에서는 둘 중 적어도 한 가지 유인이 남는다.
          </p>
        </div>

        <CitationBlock
          source="Paul A. Samuelson, “The Pure Theory of Public Expenditure”, 1954, §3 Impossibility of decentralized spontaneous solution"
          citeKey={2}
          href="https://www.jstor.org/stable/1925895"
        >
          새뮤얼슨은 절 제목에 적은 결론을 이렇게 썼다. &ldquo;However no decentralized pricing system can serve to determine optimally these levels of collective consumption.&rdquo; 이유로 든 것이 첫 번째 방식이다. &ldquo;now it is in the selfish interest of each person to give false signals, to pretend to have less interest in a given collective consumption activity than he really has&rdquo;라고 썼고, 혜택에 따라 세금을 물려도 사적 재화처럼 분권적으로 풀 수 없다고 덧붙였다. 논문이 직접 짚은 방향은 <em>줄여 말하는</em> 쪽이다. 두 번째 방식에서 부풀려 말하는 결과는 논문의 문장을 인용하지 않고 부담과 신고를 분리해 다시 계산한 것이다. 논문은 이렇게 적었다. &ldquo;The solution &lsquo;exists&rsquo;; the problem is how to &lsquo;find&rsquo; it.&rdquo;
        </CitationBlock>

        <TermBreakdown
          title="걷는 방식이 답을 어떻게 바꿀까?"
          description="같은 사람이라도 신고액과 부담을 어떻게 연결하느냐에 따라 유리한 답이 반대가 된다."
          items={[
            {
              term: "신고한 만큼 걷는다",
              description:
                "얻는 만큼 신고해 그대로 내면 자기에게 남는 게 없다.",
              example:
                "둘째에서 얻는 5, 3, 2를 합치면 10이라 세우는 게 이득이다. 가가 4라고 해도 여전히 가로등은 서고 가는 4만 내고 5를 얻는다.",
              boundary:
                "셋 다 낮춰 말하면 합이 9에 못 미쳐 가로등을 못 세운다. 한 사람에게 이득인 행동을 모두 하니 함께 누릴 가로등이 사라진다.",
            },
            {
              term: "신고와 무관하게 나눠 걷는다",
              description:
                "신고액을 늘려도 낼 돈은 그대로고 설치 여부만 바뀐다. 설치를 원하는 사람이 부풀릴 이유가 생긴다.",
              example:
                "셋째에서 얻는 4, 2, 1을 합치면 7이라 설치하면 손해다. 가가 6으로 부풀리면 합이 9가 되어 가로등이 선다.",
              boundary:
                "가는 1을 얻지만 나와 다는 합해 3을 잃어 전체 이득은 −2다. 손해가 여럿에게 나뉘어 눈에 잘 띄지 않는다.",
            },
            {
              term: "그 사이를 고른다",
              description:
                "부담을 신고액과 조금만 연결하면 두 방향의 유인이 약해져도 둘 다 남을 수 있다.",
              example:
                "신고액에 비례해 걷되 비율을 낮추면 줄여 말할 이유와 부풀릴 이유가 모두 약해질 수 있다.",
              boundary:
                "유인이 약해져도 사라지지는 않는다. 사실대로 말하는 편이 각자에게 가장 이득이 되는 방식을 찾는 일은 별도 문제다.",
            },
          ]}
        />
      </section>

      <section id="congestion" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 호수에는 왜 배가 너무 많이 들어올까?
        </h2>
        <CatchVsBoatCostViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            이번에는 돈을 안 낸 사람을 빼놓기 어려운 데다 한 사람이 더 쓰면 다른 사람의 몫도 줄어드는 경우를 보자.
          </p>

          <p className="leading-7">
            누구의 배든 들어올 수 있는 호수가 있다. 배가 많아지면 한 척이 건지는 물고기의 양이 준다.
          </p>

          <p className="leading-7">
            배가 B척이면 한 척이 잡는 물고기의 가치는 12에서 B를 뺀 값이라고 하자. 배 한 척을 띄우는 데는 4가 든다.
          </p>

          <p className="leading-7">
            호수 전체에 가장 많이 남는 건 네 척일 때다. 32를 건지고 배에 16을 써 16이 남는다. 다섯 척이면 35를 건지지만 20을 써서 15만 남는다.
          </p>

          <p className="leading-7">
            새로 들어올 배의 주인이 보는 숫자는 다르다. 다섯째 배는 7을 건지고 4를 써서 3을 얻는다. <strong>자기 몫만 세면 들어오는 편이 낫다.</strong>
          </p>

          <p className="leading-7">
            다섯째가 들어오면 먼저 있던 네 척의 몫이 각각 8에서 7로 줄어 모두 4를 잃는다. 다섯째가 얻는 3보다 크다. 이 4는 새로 들어온 사람의 장부에는 없다.
          </p>

          <p className="leading-7">
            한 척이 4 이상을 건지면 들어온다고 하자. 여덟 척까지 들어오고 나서야 멈춘다. <strong>그때 호수 전체에 남는 이득은 0이다.</strong>
          </p>

        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            네 척일 때 남던 16이 사라졌다. 물고기를 덜 잡았을까? 여덟 척을 띄우는 비용이 잡은 물고기의 가치만큼 불어난 탓이다.
          </p>

          <p className="leading-7">
            가로등은 내지 않은 사람도 쓰기 때문에 아무도 혼자 만들지 않았다. 호수는 들어올 배를 막기 어려워 너무 많은 배가 들어왔다. 방향을 가른 건 한 사람이 더 쓰면 남의 몫이 줄어드는지였다.
          </p>
        </div>

        <CommonsEntryViz />

        <ExplainedFormula
          question="한 척 더 들어오면 누구의 몫이 줄까?"
          idea="들어오는 한 척이 얻을 이득에서 기존 배의 몫이 준 만큼 빼면 호수 전체가 더 얻을 이득이 나온다. 첫 척은 둘이 같고 둘째부터는 새 배가 얻는 몫이 더 크다. 그래서 호수 전체의 이득은 이미 줄기 시작했는데도 자기 몫이 0이 되는 곳까지 배가 들어온다."
          formula={String.raw`\Delta^{\text{전체}}(B) = T(B) - T(B-1) - k, \qquad \Delta^{\text{한 척}}(B) = \frac{T(B)}{B} - k, \qquad T(B) = B\,(a - B)`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{\Delta^{\text{전체}}(B) = T(B) - T(B-1) - k}_{\text{호수 전체가 더 남기는 것}}\\[5pt]\underbrace{\Delta^{\text{한 척}}(B) = \tfrac{T(B)}{B} - k}_{\text{들어오는 배가 보는 것}}\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}T(B)=B(a-B)\\[3pt]\Delta^{\text{전체}}(B)\\=T(B)-T(B-1)-k\\[3pt]\Delta^{\text{한 척}}(B)=\frac{T(B)}{B}-k\end{gathered}`}
          operations={[
            {
              expression: String.raw`T(B) = B\,(a - B)`,
              annotation: [
                "배가 B척일 때 전체가 잡은 물고기의 가치다. 배가 늘수록 한 척의 몫이 줄어 전체 어획 가치도 늘다가 줄어든다.",
                "a를 12로 두면 여섯 척일 때 36으로 가장 많이 건진다. 비용까지 빼면 가장 좋은 수량은 달라진다.",
              ],
            },
            {
              expression: String.raw`T(B) - T(B-1) - k`,
              annotation: [
                "한 척이 더 들어와 호수 전체에 더 남긴 이득이다. 먼저 들어온 배의 몫이 준 만큼은 이미 뺐다.",
                "이 예에서 추가 이득이 마지막으로 양수인 지점은 네 척이다. 이때 전체 순이득이 가장 크다.",
              ],
            },
            {
              expression: String.raw`\frac{T(B)}{B} - k`,
              annotation: [
                "새로 들어오는 배는 자기 몫을 본다. 배마다 몫이 같으므로 잡은 물고기의 가치 전체를 배의 수로 나눈다.",
                "여기에서는 다른 배의 몫이 준 만큼을 빼지 않았다. 그래서 이 값이 0이 되는 여덟 척까지 들어온다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`B`,
              name: "들어온 배의 수",
              description: "호수를 쓰는 사람 수다. 누구도 다른 배가 들어오지 못하게 막을 수 없다고 가정한다.",
            },
            {
              symbol: String.raw`k`,
              name: "배 한 척을 띄우는 데 드는 값",
              description:
                "배 한 척에 4가 들고 배가 몇 척이든 같다고 가정한다. 다른 곳에 쓰면 그만큼 벌 수 있다는 뜻도 있다.",
            },
            {
              symbol: String.raw`a`,
              name: "호수가 비어 있을 때 한 척이 건질 값의 기준",
              description:
                "이 예에서는 12다. a에서 배의 수를 뺀 것이 한 척의 어획 가치라고 가정했다.",
            },
          ]}
          assumptions={[
            "배마다 실력이 같아 몫도 같다고 가정한다. 실력 차이 때문에 먼저 들어온 쪽이 더 건진다면 새 배는 더 일찍 들어오기를 멈춘다.",
            "올해 잡은 양이 다음 해에 영향을 주지 않는다고 가정한다. 물고기의 씨가 마르면 올해의 과잉이 내년에 얻을 수 있는 최대 이득까지 낮춘다.",
            "들어올 사람이 충분히 많다고 가정한다. 여덟 척을 채울 만큼 사람이 없으면 그 전에 멈춘다.",
          ]}
          interpretation="한 척은 12에서 척수를 뺀 만큼 건지고 배에 4를 쓴다. 한 척부터 여덟 척까지 전체 순이득은 7, 12, 15, 16, 15, 12, 7, 0이다. 네 척에서 가장 크지만 한 척이 4 이상을 건지는 여덟 척까지 들어온다. 다섯째는 7을 건지고 4를 써서 3을 얻는다. 기존 네 척이 1씩 모두 4를 잃어 합은 −1이다. 전체 이득이 16에서 15로 준 것과 맞는다. 여덟 척이 잡은 가치는 32로 네 척 때와 같다. 배에 더 쓴 돈만큼 이득이 사라졌다. 각자 자기 몫은 정확히 셌다. 남의 몫이 줄어든 숫자가 자기 계산에 빠져 있었을 뿐이다."
        />

        <CitationBlock
          source="Garrett Hardin, “The Tragedy of the Commons”, Science, Vol. 162, No. 3859, 13 December 1968, pp. 1243–1248"
          citeKey={3}
          href="https://doi.org/10.1126/science.162.3859.1243"
        >
          하딘은 목초지에 한 마리를 더 들이는 경우의 이득을 &ldquo;Since the herdsman receives all the proceeds from the sale of the additional animal, the positive utility is nearly +1&rdquo;이라 하고 손해를 &ldquo;Since the effects of overgrazing are shared by all the herdsmen, the negative utility for any particular decision-making herdsman is only a fraction of −1&rdquo;이라 했다. 다섯째 배가 3을 얻으면서 다른 배에 손실 4를 안기는 구조와 같다. 여기서 인용한 건 이 계산까지다. 같은 논문은 곧바로 강제가 없으면 파멸을 피할 수 없다는 결론으로 나아간다. 그러나 규칙을 세워 공유자원을 오래 지켜 온 사례도 여럿 보고됐다. 그 조건은 <Link to="/politics/polity/collective-choice-problem#self-governance">공유자원의 자치</Link>에서 다룬다. 원문 전문은 열지 못했고 위 두 문장과 서지는 저자 재단이 공개한 전재본으로 확인했다.
        </CitationBlock>
      </section>

      <section id="excluding" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 요금을 받으면 두 문제를 다 풀 수 있을까?
        </h2>
        <EntryFeeStopViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            돈을 내지 않은 사람을 빼놓을 수 있다면 어떻게 될까? 호수에서 통하는 방식이 가로등에서도 그대로 통하지는 않는다.
          </p>

        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            호수에 주인을 정하고 배 한 척에 4씩 입어료를 받는다고 하자. 한 척이 건지는 값에서 배 값과 입어료를 빼도 손해가 없어야 들어온다. 네 척에서 멈추고 입어료로 16이 걷힌다. 앞에서 사라졌던 바로 그 16이다.
          </p>

          <p className="leading-7">
            남의 몫이 줄어드는 경우에는 이렇게 들어올 수 있는 사람을 가리는 방법이 통한다. 다섯째가 줄였을 남의 몫만큼 입어료를 매겨 들어오지 않게 했다.
          </p>

          <p className="leading-7">
            가로등 두 개에서 가가 얻는 가치는 11, 나는 7, 다는 4다. 합치면 22라 설치비 18을 넘는다. 둘을 세우는 게 낫다.
          </p>

        </div>

        <SinglePriceViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            이제 요금을 낸 사람만 불빛을 누리게 할 수 있다고 가정하자. 모두에게 같은 요금을 받으면 그만큼 낼 뜻이 없는 사람은 빠진다. 4를 받으면 셋이 내도 12다. 7을 받으면 둘이 내어 14고 11을 받으면 한 명만 내어 11이다.
          </p>

          <p className="leading-7">
            <strong>어느 요금을 골라도 설치비 18을 못 채운다.</strong> 세 사람이 합해 22만큼 누리는데도 그렇다. 요금을 올리면 내는 사람이 줄고 내리면 한 사람에게서 받는 돈이 준다.
          </p>

          <p className="leading-7">
            가에게 11, 나에게 7, 다에게 4를 따로 받으면 22가 걷힌다. 그러려면 먼저 각자의 금액을 알아야 한다. 물어보는 순간 앞 절의 신고 문제가 되풀이된다.
          </p>

          <p className="leading-7">
            한 가지 문제가 더 남는다. 설치 비용이 14라서 요금 7로 겨우 채웠다고 하자. 가로등은 서지만 다는 쓰지 못한다.
          </p>

          <p className="leading-7">
            이미 불이 켜져 다가 한 명 더 쓰는 비용은 0이다. 그런데 요금 때문에 다가 빠진다. <strong>설치비를 마련해 준 바로 그 요금이 설치 뒤에는 한 사람을 내보낸다.</strong>
          </p>
        </div>

        <FourCellsQuantityViz />

        <AlgorithmBlock
          title="두 조건으로 생산량과 이용량 따지기"
          input={[
            "내지 않은 사람을 빼놓을 수 있는지",
            "한 사람이 더 쓰면 남의 몫이 주는지",
            "각자의 값을 물어서 알아낼 수 있는지",
          ]}
          steps={[
            {
              code: "if 빼놓을 수 있고 남의 몫도 준다: 앞 네 글의 계산이 그대로 통한다",
              note: "빵과 커피가 여기에 든다. 앞의 가정에서 가격 하나가 두 줄을 맞춰 총잉여가 최대인 수량을 정한다.",
            },
            {
              code: "if 빼놓을 수 없고 남의 몫이 줄지 않는다: 값을 세로로 더하고, 덜 만들어질 것을 각오한다",
              note: "가로등을 각자에게 맡기면 한 개도 세우지 않는다. 몇 개를 만들지 정할 다른 절차가 필요하다.",
            },
            {
              code: "if 빼놓을 수 없고 남의 몫이 준다: 들어오기가 멈추지 않는다",
              note: "호수에서는 새 배의 이득과 전체가 더 얻는 이득이 다르다. 한 척에 남는 게 0이 될 때까지 배가 들어온다.",
            },
            {
              code: "if 빼놓을 수 있고 남의 몫이 줄지 않는다: 만들어지긴 하는데 들어올 수 있는 사람이 빠진다",
              note: "요금을 받는 다리와 이미 만들어진 지식이 이런 사례다. 한 사람을 더 받는 비용은 0인데도 요금 때문에 그 사람이 빠진다.",
            },
            {
              code: "값을 매길 때는 한 값으로 비용이 채워지는지 먼저 확인한다",
              note: "모두가 얻을 가치를 더하면 비용을 넘어도 한 요금으로는 못 채울 수 있다. 사람마다 다르게 받으려면 먼저 각자 얻을 가치를 알아야 한다.",
            },
          ]}
          output="이 재화가 네 칸 가운데 어디이고, 그 칸에서 수량이 어느 방향으로 얼마나 어긋나는지"
        />

        <ProgressiveDetail
          title="누가 규칙을 정하고 지킬까?"
          preview="정치 글에서는 배제성과 경합성의 정의부터 무임승차의 유인, 공유자원을 규칙에 따라 관리해 온 조건까지 다룬다."
        >
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              <Link to="/politics/polity/collective-choice-problem#two-kinds-of-choice">함께 결정할 문제</Link>에서는 돈을 내지 않은 사람을 빼놓을 수 있는지, 더 쓰면 남의 몫이 주는지에 따라 네 칸으로 나눴다. 여기서는 각 칸에서 수량이 얼마나 빗나가는지 계산했다.
            </p>

            <p className="leading-7">
              그 글에서는 비용을 보탤지 따지는 이유도 다뤘다. 각자가 되돌려 받는 몫은 전체 혜택을 구성원 수로 나눈 값이다. 사람이 많을수록 내지 않는 편이 유리해진다. 여기서는 한 걸음 더 나아가 <strong>얼마나 원한다고 말할지</strong>까지 따졌다.
            </p>

            <p className="leading-7">
              강제로 걷는 방법과 규칙을 정해 직접 관리하는 방법이 어떻게 다르고 규모가 커지면 어느 조건이 깨지는지는 <Link to="/politics/polity/collective-choice-problem#self-governance">같은 글의 뒷부분</Link>에서 살핀다. 여기서는 어느 방법을 고를지와 별도로 몇 개를 만들면 좋은지만 계산했다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          가로등 둘과 배 네 척을 누가 정할까?
        </h2>
        <ShortExplainer spec={LAMP_DECIDE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            전체 이득을 가장 크게 하는 수량은 가로등 두 개와 배 네 척이다. 누가 그 수를 정하고 집행할지는 여기서 다루지 않았다.
          </p>

          <p className="leading-7">
            수량을 구할 때도 각자의 금액을 안다고 가정했다. 그러나 신고액을 물어봐도 원래 금액을 꼭 알 수 있는 건 아니었다. 논문이 말하듯 답은 있어도 그 답을 찾기가 문제다.
          </p>

          <p className="leading-7">
            시장에서 풀기 어렵다는 이유만으로 정부가 잘할 거라고 단정할 수는 없다. 비용을 걷는 주체가 달라도 유리한 쪽으로 답할 이유는 남는다.
          </p>

          <p className="leading-7">
            가로등은 한 사람이 더 써도 다른 사람의 몫이 줄지 않는다고 봤다. 길이 붐비면 그렇지 않다. 호수에서는 올해 잡은 양과 다음 해를 분리했다. 실제로는 올해 너무 많이 잡으면 내년에 얻을 최대 이득이 낮아질 수 있다.
          </p>

          <p className="leading-7">
            사람마다 요금을 다르게 매기는 방법도 해결할 일이 남았다. 사실대로 말하는 게 각자에게 가장 이득이 되도록 설계할 수 있는지는 따로 다룰 문제다.
          </p>

          <p className="leading-7">
            다음 글에서는 한쪽만 아는 정보가 있을 때를 본다. 지금까지는 각자 자기 값을 안다고 봤지만 이제 중고차의 품질을 한쪽만 안다면 시장에 어떤 차가 남을지 따져 보자.
          </p>
        </div>
      </section>
    </div>
  );
}
