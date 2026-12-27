import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { COUNT_PEOPLE, WAGE_GAP, SPREAD_EXIT } from "./measuring-the-spread/viz/sectionHeads.shorts";
import LorenzCurveViz from "./measuring-the-spread/viz/LorenzCurveViz";
import BowAndAreaViz from "./measuring-the-spread/viz/BowAndAreaViz";
import AxisSwapViz from "./measuring-the-spread/viz/AxisSwapViz";
import TrapezoidSumViz from "./measuring-the-spread/viz/TrapezoidSumViz";
import GapNettingViz from "./measuring-the-spread/viz/GapNettingViz";

/**
 * 열 사람이 100달러를 나눌 때 지니계수가 놓치는 것
 *
 * 경제 2단계 5편, 노동 2편. contract 1.3의 층위 사다리를 따른다. 입구에서
 * 이름 없이 Lorenz 218쪽의 열 사람 사례를 세우고, 부품 1에서 계급별 표가 왜
 * 답을 못 주는지, 부품 2에서 쌓아 그리는 방법, 부품 3에서 한 숫자로 줄이는
 * 나눗셈, 부품 4에서 그 숫자가 입구의 사례를 어떻게 잘못 세우는지, 부품 5에서
 * 앞 글의 틈과 잇는다. 원자료는 Lorenz(1905)이고 표와 반례는 쪽 이미지로
 * 대조했다.
 */
export default function MeasuringTheSpreadArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          열 사람이 100달러를 나누는 두 가지 방법
        </h2>
        <LorenzCurveViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            첫째 분배에서는 적게 받은 사람부터 차례로 6, 7, 8, 9, 10, 12, 12, 12, 12, 12달러를 받았다. 둘째 분배에서는 8, 8, 8, 8, 8, 8, 8, 14, 14, 16달러를 받았다. 둘 다 열 명이 100달러를 나눴다. 어느 쪽이 더 고르게 나눴을까?
          </p>

          <p className="leading-7">
            가장 적게 받은 사람만 보면 첫째 분배의 6달러보다 둘째 분배의 8달러가 많다. 그런데 가장 많이 받은 사람도 첫째 분배에서 12달러, 둘째 분배에서 16달러를 받았다. 어느 쪽 사람을 보느냐에 따라 답이 달라질 것 같다.
          </p>

          <p className="leading-7">
            <strong>여러 사람의 몫을 한꺼번에 비교하려면 무엇을 재야 할까?</strong> 앞 글에서는 가게가 한 시간에 얼마를 지급할지 계산했다. 이번에는 사람마다 받은 돈을 한데 모아 얼마나 고르게 나뉘었는지 살펴본다.
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            먼저 소득 구간별로 사람 수를 세어 본다. 여기에 각 구간의 사람들이 받은 몫까지 더해 곡선을 그리면 무엇이 보일까? 곡선의 모양을 숫자 하나로 요약할 때 사라지는 정보도 있다. 마지막에는 임금 차이가 어떻게 생기는지 앞 글의 가게로 돌아가 살펴본다.
          </p>

          <p className="leading-7">
            <em>소득이 높은 구간에 속한 사람이 줄면 소득도 더 고르게 나뉘었을까?</em>
          </p>
        </div>
      </section>

      <section id="why-tables-fail" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 높은 소득 구간의 사람이 줄어도 그들의 몫은 커질 수 있다
        </h2>
        <ShortExplainer spec={COUNT_PEOPLE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            소득 구간마다 사람이 몇 명인지 세어 보자. 가운데 구간의 사람이 늘면 소득이 더 고르게 퍼졌다고 생각하기 쉽다. 로렌츠(Lorenz)가 1905년 논문에 실은 영국 소득세 자료를 보자. 1877년에서 1886년 사이 150~500파운드 구간의 인원은 21.4% 늘었다. 500~1,000파운드 구간은 그대로였고 1,000~5,000파운드 구간은 2.5%, 5,000파운드를 넘는 구간은 2.3% 줄었다.
          </p>

          <p className="leading-7">
            높은 소득 구간의 <strong>사람 수</strong>가 줄었다. 이 표만 보고 소득이 더 고르게 나뉘었다고 할 수 있을까? 그 사람들이 전체 소득에서 차지한 <strong>몫</strong>은 표에 없다. 사람은 줄었어도 남은 사람들이 훨씬 더 많은 소득을 올려 이들의 몫이 커졌을 수 있다.
          </p>

          <p className="leading-7">
            쏠림의 방향을 알려면 <strong>사람 수와 소득의 몫</strong>을 함께 세어야 한다. 어느 한쪽만 알면 소득이 더 쏠렸는지 더 고르게 나뉘었는지 판정할 수 없다.
          </p>
        </div>

        <CitationBlock
          source="M. O. Lorenz, “Methods of Measuring the Concentration of Wealth,” Publications of the American Statistical Association, Vol. 9, No. 70 (June 1905), pp. 209–219"
          citeKey={1}
          href="https://archive.org/details/jstor-2276207"
        >
          210쪽에서 로렌츠는 인원만으로 쏠림을 알 수 없는 까닭을 이렇게 설명했다. “It is impossible to tell from such a table whether there has been a concentration or diffusion of wealth because it might be true that the incomes over five thousand pounds, although a smaller proportion of the total number in the second epoch, nevertheless constitute a much larger proportion of the total income.” 영국 소득세 자료의 네 구간과 증감률도 같은 쪽의 표에서 옮겼다. 209쪽에 적은 연구 목적은 “at what point a community is to be placed between the two extremes, — equality, on the one hand, and the ownership of all wealth by one individual on the other”다. JSTOR Early Journal Content 공개본을 내려받아 읽고 인용문과 표를 해당 쪽 이미지와 직접 대조했다.
        </CitationBlock>

        <TermBreakdown
          title="구간별 인원과 누적 소득의 차이"
          description="사람 수에 더해 소득의 몫까지 알면 무엇을 비교할 수 있을까?"
          items={[
            {
              term: "소득 구간마다 사람 수만 센다",
              description:
                "소득을 구간으로 나누고 각 구간에 몇 명이 있는지만 적는다.",
              example:
                "가장 높은 구간에서 사람이 2.3% 줄었다. 소득이 더 고르게 나뉜 듯 보인다.",
              boundary:
                "그 사람들의 소득 비중이 커졌는지 작아졌는지 알 수 없어 쏠림의 방향은 정할 수 없다.",
            },
            {
              term: "인원과 소득을 함께 더한다",
              description:
                "소득이 적은 사람부터 차례로 인원과 그들의 소득을 더해 간다.",
              example:
                "다음 절의 두 해를 어림해 보면 한 해는 하위 70%가 소득의 41%를, 다른 해는 하위 60%가 32%를 받았다.",
              boundary:
                "두 해의 구간 경계가 달라 바로 견줄 수 없다. 누적 비율로 곡선을 그려 같은 인구 비율에서 몫을 비교한다.",
            },
          ]}
        />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>두 해의 구간 경계가 달라도 사람과 소득의 비율을 한 그림에 담을 수 있다.</em>
          </p>
        </div>
      </section>

      <section id="cumulate-and-draw" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 적게 받은 사람부터 인원과 소득을 더해 곡선을 그린다
        </h2>
        <BowAndAreaViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            로렌츠는 한 축에 소득이 적은 사람부터 센 인구의 누적 비율을, 다른 축에 그들이 받은 소득의 누적 비율을 놓았다. 로렌츠 곡선의 한 점은 하위 몇 퍼센트의 사람이 전체 소득의 몇 퍼센트를 받았는지 보여 준다.
          </p>

          <p className="leading-7">
            모두 똑같이 나눠 가졌다면 하위 1%가 전체의 1%를, 하위 2%가 2%를 받는다. 점을 이으면 대각선이 된다. 인구나 평균 재산이 달라도 비율은 같으므로 <strong>규모가 다른 집단에서도 같은 직선이 나온다.</strong>
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            지금은 보통 가로축에 누적 인구 비율을, 세로축에 누적 소득 비율을 둔다. 고르지 않게 나누면 곡선은 대각선 아래로 처진다. 아무도 세지 않은 출발점은 두 값 모두 0이고, 마지막 사람까지 더하면 두 값 모두 100%다. 두 끝이 같으니 <strong>중간에서 얼마나 휘는지</strong>를 보면 된다. 로렌츠는 활에 빗대어 더 많이 휠수록 더 쏠렸다고 설명했다.
          </p>

          <p className="leading-7">
            위 그림의 두 번째 장면은 로렌츠가 214쪽 표에 실은 프로이센 자료를 지금의 관례에 맞춰 그린 것이다. 1892년 하위 70.1%는 전체 소득의 41.2%를 받았고, 1901년 하위 60.5%는 31.7%를 받았다. 두 점의 인구 비율이 다르므로 이 숫자만 바로 비교할 수는 없다. 표 전체로 그린 곡선을 보고 로렌츠는 1901년에 소득이 더 쏠렸다고 판단했다.
          </p>
        </div>
        <AxisSwapViz />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            218쪽의 원래 그림은 세로축이 사람 수의 비율(Percents of Number), 가로축이 소득의 비율(Percents of Total Income)이라 곡선이 대각선 위로 휜다. 217쪽 본문은 어느 축에 무엇을 놓을지 정하지 않았다. 두 축을 맞바꿔도 활이 더 휠수록 더 쏠렸다는 해석은 같다.
          </p>
        </div>

        <CitationBlock
          source="Lorenz (1905), 214쪽 표 · 217–218쪽"
          citeKey={2}
          href="https://archive.org/details/jstor-2276207"
        >
          217쪽에는 곡선을 그리는 방법이 나온다. “Plot along one axis cumulated per cents, of the population from poorest to richest, and along the other the per cent, of the total wealth held by these per cents, of the population.” 이어서 곡선을 읽는 법도 설명한다. “With an unequal distribution, the curves will always begin and end in the same points as with an equal distribution, but they will be bent in the middle; and the rule of interpretation will be, as the bow is bent, concentration increases” 프로이센 수치는 214쪽 표의 여섯 계급을 소득이 적은 쪽부터 더한 값이다. 두 해를 비교한 218쪽의 판단은 “It is evident at a glance that the figures for 1901 show a greater concentration than those for 1892”다. 표와 인용문은 해당 쪽 이미지로 대조했다.
        </CitationBlock>
      </section>

      <section id="one-number" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 대각선과 곡선 사이의 넓이로 지니계수를 구한다
        </h2>
        <TrapezoidSumViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            여러 나라와 여러 해의 곡선을 한꺼번에 대조하려면 곡선이 얼마나 휘었는지 숫자로 요약하면 편하다. 대각선과 곡선 사이의 넓이를 그대로 쓰면 그림이 클수록 값도 커진다. 이 넓이를 대각선 아래 삼각형 전체 넓이로 나누면 어떻게 될까?
          </p>
        </div>

        <ExplainedFormula
          question="그림 크기가 달라도 휜 정도를 같은 기준으로 재려면?"
          idea={
            <>
              대각선과 곡선 사이의 넓이를 대각선 아래 삼각형 넓이로 나눈다.
              분자와 분모가 같은 비율로 커지므로{" "}
              <strong>그림을 키워도 값이 같다.</strong> 똑같이 나누면 0이다.
              한 사람이 전부 가질 때의 값은 인구가 클수록 1에 가까워진다.
            </>
          }
          formula={String.raw`G \;=\; \frac{A}{A + B}`}
          annotatedFormula={String.raw`G \;=\; \frac{\underbrace{A}_{\text{대각선과 곡선 사이}}}{\underbrace{A + B}_{\text{대각선 아래 삼각형 전체}}}`}
          mobileFormula={String.raw`\begin{gathered}G=\frac{A}{A+B}\\A:\text{대각선과 곡선 사이}\\A+B:\text{삼각형 전체}\end{gathered}`}
          operations={[
            {
              expression: String.raw`A + B = \tfrac{1}{2}`,
              annotation: [
                "가로·세로를 비율로 두면 삼각형 넓이는 늘 1/2",
                "삼각형 넓이를 분모로 쓰면 값이 고정된다",
              ],
            },
            {
              expression: String.raw`B = \int_0^1 L(p)\,dp`,
              annotation: [
                "곡선 아래 넓이",
                "하위 p만큼의 인구가 받은 몫을 전 구간에 걸쳐 적분한 값이다",
              ],
            },
            {
              expression: String.raw`G = 1 - 2\int_0^1 L(p)\,dp`,
              annotation: [
                "두 식을 대입한 결과",
                "곡선 아래 넓이만 알면 계산할 수 있다",
              ],
            },
          ]}
          terms={[
            {
              symbol: "L(p)",
              name: "누적 소득 비율을 나타내는 곡선",
              description:
                "소득이 적은 사람부터 인구의 p만큼 셌을 때 그들의 소득이 전체에서 차지하는 비율이다. L(0)=0, L(1)=1이다.",
            },
            {
              symbol: "A",
              name: "대각선과 곡선 사이의 넓이",
              description: "활이 휜 만큼 생긴 넓이다. 똑같이 나누면 0이다.",
            },
            {
              symbol: "B",
              name: "곡선 아래의 넓이",
              description:
                "A와 B를 더하면 대각선 아래 삼각형의 넓이가 된다. 두 축을 비율로 놓으면 늘 1/2이다.",
            },
          ]}
          interpretation="이 숫자는 곡선이 대각선에서 평균적으로 얼마나 떨어졌는지 보여 준다. 어느 구간에서 얼마나 벌어졌는지는 알 수 없다."
          assumptions={[
            "소득이 적은 사람부터 줄을 세운다. 같은 값을 받은 사람끼리는 순서가 바뀌어도 된다.",
            "각자의 몫은 음수가 아니고 총액은 양수라고 가정한다. 빚으로 순재산이 음수인 사람이 있으면 곡선이 0 아래로 내려가 넓이 비가 1을 넘을 수 있다.",
            "구간이 넓은 자료에서 점을 직선으로 이으면 구간 안의 몫이 고르다고 가정하는 셈이다. 실제로 몫이 다르면 선이 덜 휘고 계산한 값도 실제보다 작아진다.",
          ]}
        />

        <AlgorithmBlock
          title="자료로 지니계수를 구하는 순서"
          input={[
            "가장 적게 받은 사람부터 정리한 몫의 목록",
            "또는 소득 구간별 인구 비율과 소득 비율을 %로 적은 표",
          ]}
          steps={[
            {
              code: "적게 받은 사람부터 인원과 소득을 각각 더해 간다",
              note: "누적 인구 비율과 누적 소득 비율을 짝지으면 곡선의 한 점이 된다. 마지막 점은 반드시 (100, 100)이다.",
            },
            {
              code: "이웃한 두 점을 직선으로 잇고 사다리꼴 넓이를 더해 B를 구한다",
              note: "구간 안에서도 몫이 다르면 직선이 실제 곡선보다 위에 놓인다. 이때 B가 커지고 지니계수는 작아진다.",
            },
            {
              code: "G = 1 − B ÷ (삼각형 넓이)",
              note: "두 축을 0~100으로 두면 삼각형 넓이는 5,000이고 비율로 두면 1/2이다.",
            },
          ]}
          output="0과 1 사이의 값으로, 프로이센은 1892년에 0.357, 1901년에 0.394다."
        />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <strong>로렌츠의 1905년 글에는 이 나눗셈이 없다.</strong> 그가 제안한 것은 곡선을 그리는 방법과 해석이다. 넓이로 수치를 구하는 방법은 뒤에 나왔다. 위 식은 이 글에서 로렌츠의 곡선을 바탕으로 정리했다. 프로이센의 0.357과 0.394도 여기서 그의 표를 이용해 계산한 값이다.
          </p>
          <p className="leading-7">
            통계표에서 이 넓이 비를 지니계수(Gini coefficient)라고 한다. 이탈리아 통계학자 코라도 지니(Corrado Gini)는 1912년에 평균차를 이용한 계산식을 제시했다. 1914년 논문에서는 자신의 집중비 R이 다가가는 극한값이 로렌츠 곡선과 균등선 사이 넓이를 삼각형 넓이로 나눈 비와 같음을 보였다.
          </p>

          <p className="leading-7">
            <em>처음의 열 사람에게 이 계산을 적용하면 숫자 하나가 놓치는 부분도 알 수 있다.</em>
          </p>
        </div>
      </section>

      <section id="what-one-number-loses" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 다섯 명까지 더하면 두 분배 모두 40달러다
        </h2>
        <GapNettingViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            처음의 열 사람을 적게 받은 순서로 세어 보자. 첫째 분배의 누적액은 6, 13, 21, 30, 40, 52, 64, 76, 88, 100달러다. 둘째 분배에서는 8, 16, 24, 32, 40, 48, 56, 70, 84, 100달러다. 다섯 번째에서 둘 다 40달러가 되고 그 앞뒤로 큰 쪽이 바뀐다.
          </p>

          <p className="leading-7">
            한 명만 세면 첫째는 6달러, 둘째는 8달러다. 네 명까지는 둘째 쪽 누적액이 더 크고, 다섯 명에서는 같다. 여섯 명부터 아홉 명까지는 첫째가 앞선다. 둘째 분배에서는 가장 많이 받은 세 명에게 14, 14, 16달러가 돌아갔다. <strong>두 곡선은 가운데에서 엇갈리고 마지막 점에서 다시 만난다.</strong>
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">

          <p className="leading-7">
            지니계수를 구하면 첫째가 0.120, 둘째가 0.144다. 이 수치로 보면 둘째 분배가 더 쏠렸다. 그래도 가장 적게 받은 네 명까지 합치면 둘째 분배에서 받은 몫이 더 크다. 지니계수는 두 곡선이 대각선에서 평균적으로 얼마나 떨어졌는지 요약할 뿐, <strong>어느 구간에서 더 벌어졌는지 알려 주지는 않는다.</strong>
          </p>

          <p className="leading-7">
            로렌츠는 곡선을 제안한 글에서 이 반례도 직접 들었다. 이런 경우에도 그림은 무슨 일이 있었는지 알려 준다고 썼다. 숫자만 남기면 바로 그 정보가 사라진다.
          </p>
        </div>

        <CitationBlock
          source="Lorenz (1905), 218쪽"
          citeKey={3}
          href="https://archive.org/details/jstor-2276207"
        >
          로렌츠는 “The curves may not always give so clear an answer as in the previous illustration, because opposing tendencies may exist at the same time, but the diagram will always tell what has happened”라고 썼다. 바로 아래에 “the distribution of $100 among a group of ten persons at two epochs”라는 설명과 함께 두 줄로 숫자를 실었다. Case I은 6 7 8 9 10 12 12 12 12 12, Case II는 8 8 8 8 8 8 8 14 14 16이다. 해당 쪽 이미지를 직접 열어 수치를 대조했다. 0.120과 0.144는 원문에 없는 값으로 이 글에서 두 줄의 숫자로 계산했다.
        </CitationBlock>

        <ProgressiveDetail
          title="지니계수만으로 어느 분배가 더 낫다고 할 수 있을까?"
          preview="지니계수의 크기로 순위를 매길 수는 있다. 어느 분배가 더 나은지 판단하려면 누구의 몫을 비교할지도 정해야 한다."
        >
          <p className="leading-7">
            한 곡선이 다른 곡선보다 전 구간에서 아래에 있으면 대각선과의 넓이도 더 크다. 먼저 두 곡선이 엇갈리는지 확인하는 이유다. 프로이센 표의 점들을 직선으로 이으면 1901년 선이 대체로 더 낮지만, 인구 70.1%와 99.9% 부근에서는 잠시 더 높다. 전체 넓이 비가 커졌다고 해서 모든 구간에서 더 멀어졌다고 할 수는 없다.
          </p>
          <p className="leading-7">
            같은 곡선에서도 하위 절반의 몫이나 상위 1%의 몫만 따로 구할 수 있다. 넓이 비는 전 구간을 함께 반영한다. 1권의 <Link to="/economics/prices/surplus-and-efficiency">효율과 공정함을 구분한 글</Link>에서처럼 무엇을 잴지 정하는 일과 어느 쪽이 나은지 판단하는 일은 다르다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="where-the-spread-comes-from" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          5. 같은 일을 해도 시급이 달라질 수 있는 이유
        </h2>
        <ShortExplainer spec={WAGE_GAP} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            앞 글의 가게가 주어진 시급으로 노동을 구할 때는 내부 최적점에서 한계수입생산과 시급이 같았다. 반대로 일을 더 맡기려면 모든 시간의 시급을 올려야 하는 고용주는 한계수입생산보다 낮은 시급을 줬다. 두 값의 차이는 <strong>다른 일자리로 얼마나 쉽게 옮길 수 있는지</strong>와도 관련이 있다.
          </p>

          <p className="leading-7">
            같은 도시에서도 여러 곳에서 자격을 인정받는 사람은 일자리를 옮기기 쉽다. 한 공장에서만 쓰는 기술을 가진 사람에게는 선택지가 적다. 이 차이로 시급이 바뀔 때 노동공급이 반응하는 정도가 달라지면 같은 수입을 더 벌어 주는 두 사람도 시급이 다를 수 있다.
          </p>

          <p className="leading-7">
            임금 차이에는 적어도 두 가지 원인이 섞인다. 노동을 더 써서 벌어들이는 수입 자체가 다를 수 있다. 같은 수입을 벌어도 옮길 곳이 적어 시급을 덜 받을 수도 있다. 곡선에는 두 원인이 합쳐진 결과만 남는다. 각각 얼마나 영향을 미쳤는지 가려내는 일은 이 글의 범위를 벗어난다.
          </p>

          <p className="leading-7">
            <em>인원과 소득을 함께 더해 곡선을 그리면 쏠림을 잴 수 있다. 두 곡선이 엇갈릴 때는 지니계수와 함께 관심 있는 구간의 몫도 확인해야 한다.</em>
          </p>
        </div>
      </section>

      <section id="handoff" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          다섯 편에서 살펴본 기업의 선택과 사람들의 몫
        </h2>
        <ShortExplainer spec={SPREAD_EXIT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            1권에서 가격을 중심으로 살펴본 거래를 2권에서는 기업과 사람의 입장에서 다시 봤다. 밖에서 거래하는 비용이 크면 회사 안에서 일감을 나눌 수 있다. 생산량을 늘릴 때 단가가 낮아지는 데는 다른 생산 방식이 가능해지는 이유도 있다. 가격을 정할 수 있는 판매자와 시급을 정할 수 있는 고용주의 선택을 살핀 뒤, 사람들에게 돌아간 몫을 모아 곡선을 그렸다.
          </p>

          <p className="leading-7">
            한 가게의 거래를 모두 합치면 어디까지 알 수 있을까? 1권에서 다룬 성장과 물가, 실업과 국경을 넘는 거래는 경제 전체의 숫자를 따졌다. 다음 장에서는 다시 가게 한 곳으로 돌아가서 물건을 팔아 매출이 생기는 시점과 실제로 돈이 들어오는 시점부터 비교한다.
          </p>

          <h3 className="mt-10 mb-4 text-lg font-bold">
            읽고 나서 확인할 질문
          </h3>

          <p className="leading-7">
            1. 한 나라에서 소득이 일정액을 넘는 사람의 비중이 줄었다. 상위 1%의 소득 몫도 줄었다고 곧바로 판단할 수 없는 이유는 무엇일까? <strong>(1절 참고)</strong>
          </p>

          <p className="leading-7">
            2. 양 끝을 제외한 모든 지점에서 한 분배의 곡선이 다른 분배의 곡선보다 아래에 있다. 어느 쪽의 넓이 비가 더 클까? <strong>(4절 참고)</strong>
          </p>

          <p className="leading-7">
            3. 같은 일을 해서 같은 수입을 벌어 주는데 시급이 다른 두 사람이 있다. 앞 글의 식으로 어떻게 설명할 수 있을까? <strong>(5절 참고)</strong>
          </p>
        </div>

        <ContentBoundary article="measuring-the-spread" />
      </section>
    </div>
  );
}
