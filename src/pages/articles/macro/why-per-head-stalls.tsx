import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TWO_RATES, DIVIDE, MORE_FOOD, PER_OUT } from "./why-per-head-stalls/viz/sectionHeads.shorts";
import TwoRatiosViz from "./why-per-head-stalls/viz/TwoRatiosViz";
import CheckLoopViz from "./why-per-head-stalls/viz/CheckLoopViz";
import WhatBrokeViz from "./why-per-head-stalls/viz/WhatBrokeViz";

/**
 * 식량이 늘어도 한 사람 몫은 줄 수 있다
 *
 * 경제학 1권 4장의 둘째 글. contract 1.3의 층위 사다리를 따른다. 원자료는
 * Malthus(1798) 초판이고 쪽수(14·20~21·21~24·25~26쪽)는 Internet Archive
 * 초판 스캔의 OCR 본문에 찍힌 쪽 머리글 기준이다(2026-10-09 재대조). 이 글은 그의 결론을 지지하지 않는다 — 셈을 끝까지
 * 따라가 보이고, 예측이 빗나간 뒤에 어느 가정이 깨졌는지를 짚는 것이
 * 목적이다.
 */
export default function WhyPerHeadStallsArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          100년 뒤 7,700만 명분이 모자란다는 계산
        </h2>
        <TwoRatiosViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            섬에 700만 명이 산다. 지금 거두는 식량으로 딱 700만 명을 먹여 살릴 수 있다. 25년마다 인구는 두 배가 되고 수확량은 25년마다 지금 거두는 만큼씩 늘어난다고 하자. 100년 뒤 인구는 1억 1,200만 명이고 식량은 3,500만 명분이다. 7,700만 명분이 모자란다.
          </p>

          <p className="leading-7">
            맬서스가 1798년에 적은 계산이다. 이 계산에서는 <strong>인구와 수확량이 둘 다 늘어난다.</strong> 100년 전보다 식량을 훨씬 많이 거두는데 한 사람에게 돌아갈 몫은 줄었다.
          </p>

          <p className="leading-7">
            <strong>수확량이 늘어도 한 사람 몫은 왜 줄어들까?</strong> 앞의 다섯 편에서는 한 가게와 한 사람의 선택부터 살폈고 바로 앞 글에서는 각자의 소득을 더했다. 이제 합계를 무엇으로 나눠야 할지 따져 보자.
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            다섯 단계로 살펴본다. 인구와 식량이 늘어나는 방식을 견주고, 두 수를 나눠 한 사람 몫을 계산한다. 그 몫이 왜 제자리에 머문다고 봤는지, 실제로는 왜 달랐는지 짚은 뒤 남은 질문을 정리한다.
          </p>

          <p className="leading-7">
            <em>합계가 커졌다는 사실만으로 살림이 나아졌다고 할 수 없다.</em>
          </p>
        </div>
      </section>

      <section id="two-ratios" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 인구는 두 배씩, 식량은 700만 명분씩
        </h2>
        <ShortExplainer spec={TWO_RATES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            인구가 25년마다 두 배가 되면 700만 명에서 1,400만, 2,800만, 5,600만, 1억 1,200만 명으로 늘어난다. 매번 <strong>직전 인구에 같은 배수를 곱한다.</strong> 그래서 한 번에 늘어나는 인원도 커진다. 네 번째 25년 동안에만 5,600만 명이 더 늘어난다.
          </p>

          <p className="leading-7">
            식량은 25년마다 처음 거둔 만큼 더 거둔다. 700만 명분에서 1,400만, 2,100만, 2,800만, 3,500만 명분이 된다. 매번 <strong>더하는 양이 같다.</strong> 네 번째 25년 동안에도 700만 명분만 늘어난다.
          </p>

          <p className="leading-7">
            처음에는 차이가 잘 보이지 않는다. 첫 25년 동안에는 둘 다 두 배가 돼 딱 맞는다. 그 뒤부터 인구와 먹일 수 있는 인원 사이의 차이가 벌어지고 이 가정이 이어지는 한 좁혀지지 않는다.
          </p>
        </div>

        <TermBreakdown
          title="늘어나는 두 가지 방식"
          description="매번 곱하는 것과 매번 더하는 것의 차이는 시간이 갈수록 커진다."
          items={[
            {
              term: "일정한 배수를 곱할 때",
              description:
                "매번 직전 값에 같은 배수를 곱한다. 이 예에서는 늘어나는 양도 점점 커진다.",
              example:
                "700만 → 1,400만 → 2,800만 → 5,600만. 한 번에 늘어나는 인원은 700만 명에서 2,800만 명으로 커진다.",
              boundary:
                "배수가 1보다 크면 결국 일정한 양씩 더하는 쪽을 따라잡는다. 언제 따라잡을지는 배수에 달렸다.",
            },
            {
              term: "일정한 양을 더할 때",
              description:
                "매번 같은 양을 더한다. 처음부터 끝까지 늘어나는 양이 같다.",
              example:
                "700만 명분 → 1,400만 명분 → 2,100만 명분 → 2,800만 명분. 언제나 700만 명분씩 늘어난다.",
              boundary:
                "더 천천히 늘어날 뿐 총량은 계속 커진다.",
            },
          ]}
        />

        <CitationBlock
          source="T. R. Malthus, 『An Essay on the Principle of Population』 (London: J. Johnson, 1798) 초판, 14·20~26쪽"
          citeKey={1}
          href="https://archive.org/details/essayonprincipl00malt"
        >
          맬서스는 초판 14쪽에 두 비율을 적었다. “Population, when unchecked, increases in a geometrical ratio. Subsistence increases only in an arithmetical ratio.” 미국에서 인구가 25년마다 두 배가 됐다는 관찰은 20~21쪽에 나온다. “In the United States of America … the population has been found to double itself in twenty-five years” 21쪽에서 이를 계산의 규칙으로 삼는다. 인구 700만 명인 섬(“this Island”)의 설정은 21~23쪽, 100년 뒤의 수치는 24쪽에 있다. 원문은 “the population would be one hundred and twelve millions, and the means of subsistence only equal to the support of thirty-five millions; which would leave a population of seventy-seven millions totally unprovided for”이다. 세계로 넓힌 두 수열(1·2·4·8…과 1·2·3·4…)은 25쪽에 있다. 225년 뒤(원문은 “two centuries and a quarter”)의 비율 “512 to 10”을 적은 문장은 25쪽에서 시작해 26쪽 첫 줄에서 끝난다. Internet Archive의 1798년 초판 스캔을 내려받아 읽었다. 같은 스캔의 OCR 본문에 찍힌 쪽 머리글로 쪽수를 확인했다(2026-10-09 재대조). 쪽 이미지와 따로 대조하지는 않았다.
        </CitationBlock>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>두 수가 어떻게 벌어지는지 봤다. 이제 하나를 다른 하나로 나눠 보자.</em>
          </p>
        </div>
      </section>

      <section id="per-head" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 수확량을 인구로 나누면
        </h2>
        <ShortExplainer spec={DIVIDE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            인구와 수확량이 다 늘었다는 것만으로는 살림이 나아졌는지 알 수 없다. 먹일 수 있는 양을 사람 수로 나누면 한 사람에게 돌아갈 평균 몫이 나온다.
          </p>
        </div>

        <ExplainedFormula
          question="수확량이 늘 때 한 사람 몫도 늘었을까?"
          idea={
            <>
              총량을 인구로 나누고 분자와 분모가 커지는 속도를 견준다.{" "}
              <strong>분모가 더 빨리 늘면 총량이 커져도 한 사람 몫은 준다.</strong>
            </>
          }
          formula={String.raw`y_t \;=\; \frac{Y_t}{N_t}`}
          annotatedFormula={String.raw`y_t \;=\; \frac{\underbrace{Y_t}_{\text{거두는 양 전체}}}{\underbrace{N_t}_{\text{나눠 가질 사람 수}}}`}
          mobileFormula={String.raw`\begin{gathered}y_t=\frac{Y_t}{N_t}\end{gathered}`}
          operations={[
            {
              expression: String.raw`Y_t = Y_0 + a\,t`,
              annotation: [
                "매번 같은 양을 더하는 경우",
                "t가 커져도 매번 더하는 a는 같다",
              ],
            },
            {
              expression: String.raw`N_t = N_0 \cdot 2^{\,t}`,
              annotation: [
                "매번 두 배가 되는 경우",
                "t가 커질수록 한 번에 늘어나는 인원이 커진다",
              ],
            },
            {
              expression: String.raw`\frac{Y_t}{N_t} \to 0`,
              annotation: [
                "분모가 분자를 따라잡고 앞지른다",
                "수확량이 계속 늘어도 이 값은 작아진다",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`Y_t`,
              name: "수확량 전체",
              description:
                "그해에 생산한 양을 더한 값이다. 여기서는 먹일 수 있는 사람 수로 센다.",
            },
            {
              symbol: String.raw`N_t`,
              name: "나눠 가질 사람 수",
              description: "그해의 인구다.",
            },
            {
              symbol: String.raw`y_t`,
              name: "한 사람 몫",
              description:
                "수확량을 인구로 나눈 값이다. 살림이 나아졌는지 묻는다면 우선 이 값을 본다.",
            },
          ]}
          interpretation="분자와 분모가 서로 다른 속도로 늘면 총량과 한 사람 몫이 반대 방향으로 움직일 수 있다. 둘 다 늘었다는 사실만으로는 결과를 알 수 없다."
          assumptions={[
            "모두가 똑같이 나눠 갖는다고 가정한다. 실제로 사람마다 몫이 얼마나 다른지는 이 나눗셈으로 알 수 없다.",
            "수확량을 먹일 수 있는 사람 수로 센다. 종류가 여럿이면 먼저 각각 얼마로 평가할지 정해야 한다.",
            "25년마다 한쪽은 두 배, 다른 쪽은 일정량만 늘어난다고 맬서스(Malthus)가 가정했다. 두 방식을 구별하는 설정으로 실제 관측값과 구분해야 한다.",
          ]}
        />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            글 첫 그림의 세 번째 장면에서 이 나눗셈을 볼 수 있다. 처음 한 사람 몫을 1로 두면 25년 뒤에도 1이고 50년 뒤에는 0.75, 75년 뒤에는 0.5, 100년 뒤에는 약 0.31이다. 같은 기간 수확량은 다섯 배가 됐다. <strong>총량이 다섯 배로 늘었는데 한 사람 몫은 처음의 약 3분의 1로 줄었다.</strong>
          </p>

          <p className="leading-7">
            이 계산은 모두가 똑같이 나눈다고 본다. 앞에서 다섯 사람이 나눈 소득 100을 떠올려 보자. 사람마다 <Link to="/economics/labor/measuring-the-spread">몫이 얼마나 벌어졌는지</Link>는 이 값에 담기지 않는다. 평균이 올라도 적게 받는 사람의 몫은 줄 수 있다. 평균 하나로 두 질문에 모두 답할 수 없다.
          </p>

          <p className="leading-7">
            <em>맬서스는 이 몫이 계속 떨어지지도, 계속 오르지도 않을 거라고 봤다. 왜 그랬을까?</em>
          </p>
        </div>
      </section>

      <section id="the-check" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 한 사람 몫이 줄면 인구도 영향을 받는다
        </h2>
        <CheckLoopViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            여기까지는 인구가 아무 제약 없이 두 배씩 늘어난다고 봤다. 100년 뒤에 식량이 7,700만 명분 부족하다고 해서 실제로 그만큼의 사람이 태어나 굶는다는 뜻은 아니다. 맬서스는 그만큼 <strong>태어나는 사람이 줄거나 살아남지 못할 것</strong>이라고 봤다.
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            인구가 늘면 한 사람 몫이 줄고 살기 어려워진다. 그러면 인구 증가에 제동이 걸려 한 사람 몫은 다시 커진다. <strong>인구 증가의 결과가 다시 인구 증가를 억제한다.</strong>
          </p>

          <p className="leading-7">
            이 관계가 계속 작동하면 한 사람 몫은 오르내려도 장기적으로 제자리 근처에 머문다. 수확량이 늘어도 그만큼 인구가 늘어 다시 몫이 줄기 때문이다. 이 모형에서는 총량이 계속 커져도 살림은 나아지지 않는다.
          </p>
        </div>

        <AlgorithmBlock
          title="한 해가 지날 때 인구와 수확량을 다시 구하는 순서"
          input={[
            "N: 올해 사람 수",
            "Y: 올해 거두는 양 (먹일 수 있는 사람 수로 셈)",
            "a: 한 기간에 더해지는 거두는 양",
          ]}
          steps={[
            {
              code: "y ← Y ÷ N",
              note: "한 사람 몫부터 구한다. 이후의 판단은 이 값에서 출발한다.",
            },
            {
              code: "Y ← Y + a",
              note: "인구와 관계없이 매번 수확량에 같은 양만 더한다. 맬서스는 땅이 늘지 않는다는 점을 근거로 삼았다.",
            },
            {
              code: "N ← N × g(y)",
              note: "한 사람 몫에 따라 인구가 변하는 배수가 달라진다. 넉넉하면 g가 1보다 크고 모자라면 1보다 작다. 이로써 한 사람 몫이 다음 인구를 바꾼다.",
            },
          ]}
          output="g(y)=1이 되는 y 하나, 곧 인구가 일정할 때의 한 사람 몫"
          repeatUntil="사람 수가 더 늘지도 줄지도 않는 y에 닿을 때까지"
        />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>이제 모형의 결론과 실제 기록을 견줘 보자.</em>
          </p>
        </div>
      </section>

      <section id="what-broke" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 지난 두 세기에는 어떤 가정이 맞지 않았을까?
        </h2>
        <WhatBrokeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            맬서스가 이 계산을 적은 1798년 뒤로 두 세기 동안 인구도 늘고 한 사람 몫도 커졌다. 흐로닝언대학교의 Maddison Project Database 2023에서 세계 추정치가 있는 가장 이른 해는 1820년이다. 그때 약 10억 4천만 명이던 세계 인구가 2022년에는 약 78억 명이 됐다. 같은 기간 1인당 GDP는 2011년 달러 기준 1,128달러에서 16,677달러로 올랐다. 인구가 약 7.5배가 되는 동안 한 사람 몫은 약 15배가 됐다. 여기서 1인당 GDP는 식량에 한정하지 않고 생산 전체를 인구로 나눈 값이다. 왜 모형과 다른 결과가 나왔을까?
          </p>

          <p className="leading-7">
            예측이 빗나갔다고 계산을 버리기 전에 <strong>어느 가정이 맞지 않았는지</strong> 살펴보자. 수확량은 매번 같은 양만 늘고, 한 사람 몫이 늘면 인구도 그만큼 늘고, 땅은 늘지 않는다는 세 가정이다. 셋이 다 맞는 곳에서는 같은 관계가 지금도 성립할 수 있다.
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            세 가지 가운데 두 가지가 달라졌다. 첫째, 같은 땅에서 거두는 양이 매번 일정량만 늘지 않았다. 일정한 양을 더하기보다 배수를 곱하는 쪽에 가깝게 늘었다. 둘째, 한 사람 몫이 늘어도 인구는 그만큼 늘지 않았다. 인구가 반응하는 정도가 약해졌고 더 넉넉해지면서 아이를 덜 낳은 곳도 있었다.
          </p>

          <p className="leading-7">
            두 번째는 수치로 살펴볼 수 있다. 여성 한 명이 평생 낳을 것으로 보는 아이 수인 합계출산율은 세계 평균으로 1950년 4.85명에서 2023년 2.25명으로 내려갔다. 세계 1인당 GDP는 1950년 3,360달러에서 2022년 16,677달러로 올랐다(2011년 달러). 출산율은 유엔의 세계인구전망(World Population Prospects 2024), 생산은 Maddison Project Database 2023을 썼다. 두 표는 소득이 오른 시기에 출산율이 떨어졌다는 사실만 보여 준다. 소득이 출산율을 낮췄다는 인과까지 알 수는 없다. 첫 번째인 농업 생산성이 배수를 곱하듯 늘었다는 설명은 이 글에서 통계로 따로 확인하지 않은 일반적인 서술이다.
          </p>

          <p className="leading-7">
            세 번째 가정인 땅이 늘지 않는다는 조건은 그대로다. 달라진 것은 <strong>같은 땅에서 더 많이 거두게 됐다는 점이다.</strong> 여기서 다음 질문이 생긴다.
          </p>
        </div>

        <ProgressiveDetail
          title="예측이 빗나가도 이 계산을 쓰는 이유는 무엇일까?"
          preview="어떤 조건에서 한 사람 몫이 제자리에 머무는지 알 수 있다. 같은 조건이 성립한다면 지금도 같은 결과가 나온다."
        >
          <p className="leading-7">
            이 계산은 세 가정을 함께 놓고 본다. 수확량은 일정한 양만 늘고, 인구는 한 사람 몫에 맞춰 늘고, 더 나눌 땅은 없다. 세 가지가 모두 맞으면 한 사람 몫은 제자리 근처에 머문다.
          </p>
          <p className="leading-7">
            이 글에서는 맬서스의 결론을 통째로 받아들이거나 기각하지 않는다. 결론에 필요한 조건과 어긋난 가정을 살펴보는 데까지다. <Link to="/economics/labor/wage-floor-natural-experiment">같은 임금 하한을 두고 두 모형이 반대 결과를 예측한 경우</Link>에도 결론을 읽기 전에 조건을 살펴야 한다.
          </p>
        </ProgressiveDetail>

        <CitationBlock
          source="Jutta Bolt · Jan Luiten van Zanden, Maddison Project Database, version 2023 (Groningen Growth and Development Centre), Regional data 시트"
          citeKey={2}
          href="https://www.rug.nl/ggdc/historicaldevelopment/maddison/releases/maddison-project-database-2023"
        >
          배포 파일 mpd2023_web.xlsx의 Regional data 시트에서 World GDP pc와 World Population 열을 읽었다. 1820년 1,127.7달러와 1,042,017(천 명), 1950년 3,360.2달러와 2,518,196(천 명), 2022년 16,676.7달러와 7,802,034(천 명)다. 단위는 Notes 시트의 “Real GDP per capita in 2011$”와 “Population, mid-year (thousands)”다. 7.5배와 15배는 이 값들을 나눠 구했다. 2026-10-09에 GGDC 페이지가 연결한 dataverse.nl 파일을 내려받아 확인했다. 방법은 Bolt · Van Zanden (2024), Journal of Economic Surveys, DOI 10.1111/joes.12618에 있다.
        </CitationBlock>

        <CitationBlock
          source="United Nations, Department of Economic and Social Affairs, Population Division, World Population Prospects 2024, Demographic Indicators (Medium variant)"
          citeKey={3}
          href="https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard)/CSV_FILES/WPP2024_Demographic_Indicators_Medium.csv.gz"
        >
          WPP2024_Demographic_Indicators_Medium.csv에서 Location이 World인 행의 TFR(합계출산율, 여성 1명당 출생아 수) 열을 읽었다. 1950년 4.8519, 2023년 2.2505다. 2026-10-09에 유엔 인구국 배포 파일을 내려받아 확인했다.
        </CitationBlock>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>가정이 어긋난 곳을 찾았다. 이제 무엇이 한 사람 몫을 늘릴 수 있는지 살펴보자.</em>
          </p>
        </div>
      </section>

      <section id="what-it-leaves" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          5. 같은 땅에서 더 많이 거두려면
        </h2>
        <ShortExplainer spec={MORE_FOOD} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            달라진 두 가정 중 여기서 더 살펴볼 것은 첫째다. 어떻게 같은 땅에서 더 많이 거둘까? <Link to="/economics/firms/scale-and-cost-structure">규모와 비용의 관계</Link>를 생각해 보자. 생산량이 충분히 커지면 공정을 더 거쳐도 하나당 비용이 낮아지는 방법을 쓸 수 있다.
          </p>

          <p className="leading-7">
            나라 전체에서도 인구가 늘면 한 사람에게 돌아갈 몫은 작아질 수 있다. 한편 수량이 커져 그런 생산 방법을 쓰기 쉬워질 수도 있다. 두 힘은 반대로 작용한다. <strong>어느 쪽이 더 클지는 미리 정해져 있지 않다.</strong> 맬서스(Malthus)의 계산에서는 뒤쪽 힘을 0으로 뒀다.
          </p>

          <p className="leading-7">
            총량만 보고 살림을 판단할 수는 없다. 한 사람 몫이 늘려면 나눌 양이 인구보다 빠르게 늘어야 한다. 무엇이 실제로 그 속도를 높였는지까지는 여기서 답하지 않는다.
          </p>

          <p className="leading-7">
            <em>한 사람 몫은 두 수를 나눈 값이다. 맬서스가 본 관계가 이어지면 그 몫은 제자리 근처에 머문다. 실제로는 두 군데서 가정이 어긋났다.</em>
          </p>
        </div>
      </section>

      <section id="handoff" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          더한 숫자를 읽을 때 남은 세 가지 질문
        </h2>
        <ShortExplainer spec={PER_OUT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            거시경제에서는 개별 거래를 더한 값을 다룬다. 한 건씩 볼 때 없던 질문도 생긴다. 여기서는 무엇으로 나누느냐에 따라 같은 총량의 변화가 반대로 읽힐 수 있음을 봤다.
          </p>

          <p className="leading-7">
            이어지는 세 편에서는 각각 다른 질문을 다룬다. 여러 해의 합계를 비교하려면 가격이 바뀐 몫을 어떻게 걷어 낼까? 일자리를 셀 때 누구부터 셀까? 나라 밖과 거래하면 국내에서 누구에게 이득과 손해가 돌아갈까? 세 경우 모두 숫자를 만든 과정을 되짚어 본다.
          </p>

          <h3 className="mt-10 mb-4 text-lg font-bold">
            읽고 나서 맞춰 볼 질문
          </h3>

          <p className="leading-7">
            1. 어떤 나라의 총생산이 10년 동안 60% 늘었다. 같은 기간 인구가 80% 늘었다면 한 사람 몫은 어떻게 바뀌었을까? <strong>(2절 참고)</strong>
          </p>

          <p className="leading-7">
            2. 한 사람 몫이 늘 때 인구가 늘어나는 마지막 연결이 사라진다면 한 사람 몫은 어떻게 움직일까? <strong>(3절 참고)</strong>
          </p>

          <p className="leading-7">
            3. “땅이 늘지 않았으니 Malthus가 옳았다”는 판단은 어떤 가정을 놓쳤을까? <strong>(4절 참고)</strong>
          </p>
        </div>

        <ContentBoundary article="why-per-head-stalls" />
      </section>
    </div>
  );
}
