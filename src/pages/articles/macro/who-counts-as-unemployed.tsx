import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { THREE_TESTS, DENOMINATOR, LINE_MOVES, JOBS_OUT } from "./who-counts-as-unemployed/viz/sectionHeads.shorts";
import ThreeGatesViz from "./who-counts-as-unemployed/viz/ThreeGatesViz";
import FourMeasuresViz from "./who-counts-as-unemployed/viz/FourMeasuresViz";
import TwoDeclinesViz from "./who-counts-as-unemployed/viz/TwoDeclinesViz";

/**
 * 실업률이 내리면 취업자가 늘었을까?
 *
 * 경제학 1권 4장의 넷째 글. 1차 자료는 국제노동통계인회의(ICLS)의 공식
 * 결의문이다. contract 1.3.1이 허용하는 "공식 규격"이 실물이며, 조항
 * 번호와 원문을 그대로 싣고 쪽 이미지로 대조했다. 100명 보기는 설명을
 * 위해 이 글이 만든 것이고 실제 통계가 아니다 — 본문에서 그 경계를
 * 반복해 적는다.
 */
export default function WhoCountsAsUnemployedArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          일자리를 찾다 지친 사람은 실업률에 들어갈까?
        </h2>
        <ThreeGatesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            반년 동안 일자리를 찾다 지쳐 지난달부터 구직을 멈춘 사람이 있다. 일하고 싶고 자리가 생기면 내일부터 나갈 수 있다. 그런데 최근 한 달 동안 구직 활동을 하지 않은 이 사람은 국제 기준의 일반적인 정의에 따르면 <strong>실업자로 세지 않는다.</strong> 실업률의 분자와 분모에서 모두 빠진다.
          </p>

          <p className="leading-7">
            명단에서 실수로 빠뜨린 게 아니다. 실업자를 가리는 세 조건 중 하나가 맞지 않는다. 이 조건들은 어느 한 나라가 마음대로 고른 것이 아니라 국제 통계 기준 문서의 조항에 적혀 있다.
          </p>

          <p className="leading-7">
            <strong>실업률은 무엇을 잴까? 실업률이 내려갔다는 말은 무엇을 뜻할까?</strong> 앞 두 편에서는 합계를 무엇으로 나눌지와 가격 변화의 몫을 어떻게 걷어 낼지 살폈다. 이번에는 한 단계 더 앞서 누구를 셀지부터 정한다.
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            다섯 단계로 보자. 세 조건으로 실업자를 가리고 무엇을 분모로 쓰는지 확인한다. 같은 사람들을 두고 네 지표를 구해 본 다음 조건을 바꾸면 어떻게 달라지는지, 그 결과를 어떻게 읽을지 살핀다.
          </p>

          <p className="leading-7">
            <em>실업률을 계산하기에 앞서 누가 실업자인지 정하는 기준이 있다.</em>
          </p>
        </div>
      </section>

      <section id="three-conditions" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 취업 여부, 구직 활동, 일을 시작할 수 있는지
        </h2>
        <ShortExplainer spec={THREE_TESTS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            첫째는 조사 기준 주에 취업한 상태가 아니어야 한다는 조건이다. 이 예에서는 그 주에 한 시간 이상 일하면 취업자로 센다. 주말에 세 시간 아르바이트를 했다면 <strong>일주일 내내 다른 일자리를 찾았더라도</strong> 취업자다.
          </p>

          <p className="leading-7">
            둘째는 최근에 실제로 일을 찾았어야 한다는 조건이다. 기준 문서는 최근 넉 주 또는 한 달을 구직 기간으로 잡고 구직 활동의 예를 일곱 가지로 든다. 고용 서비스 등록, 고용주에게 직접 지원, 구인 광고에 답하기, 친척이나 지인에게 도움 청하기, 사업을 시작할 자금이나 허가 알아보기 등이다.
          </p>

          <p className="leading-7">
            셋째는 일자리가 생기면 지금 일을 시작할 수 있어야 한다는 조건이다. 기준 문서는 현재 일을 시작할 준비가 됐는지를 확인하는 방법이라고 설명한다. 다음 달에야 가능해 이 기간을 넘기는 사람은 빠진다. 나라 사정에 따라 기간을 최대 두 주까지 늘려 잡을 수 있다는 단서도 있다.
          </p>

          <p className="leading-7">
            첫머리의 사람은 첫째와 셋째를 충족하지만 둘째에서 빠진다. 일하고 싶고 지금 가능해도 최근 한 달간 구직 활동을 하지 않았다. <strong>일하고 싶다는 마음만으로 구직 활동을 대신할 수는 없다.</strong>
          </p>
        </div>

        <CitationBlock
          source="국제노동통계인회의(ICLS), 「Resolution concerning statistics of work, employment and labour underutilization」 19차 결의(2013)의 2023년 개정 통합본(21차 회의 Resolution II, ICLS/21/2023/RES. II), 47항"
          citeKey={1}
          href="https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@dgreports/@stat/documents/normativeinstrument/wcms_230304.pdf"
        >
          47항은 실업자를 이렇게 정의한다. “Persons in unemployment are defined as all those of working age who were not in employment, carried out activities to seek employment during a specified recent period and were currently available to take up employment given a job opportunity.” 같은 항 (b)는 구직 기간을 “the last four weeks or one month”로 정하고 (b)(i)~(vii)에 구직 활동의 예를 든다. “currently available”이 “a test of readiness to start a job in the present”라는 설명과 최대 두 주까지 늘려 잡을 수 있다는 단서는 (d)에 있다. 한 시간 기준은 27항 계열의 “work for at least one hour”다. ILO 공개 PDF를 내려받아 읽고 47항은 쪽 이미지를 직접 열어 대조했다. 한국어는 이 글에서 옮겼으며 공식 번역이 아니다. 링크의 PDF는 2023년 10월 21차 회의가 채택한 개정을 반영한 통합본이다. 2013년 원문은 <a href="https://web.archive.org/web/20140429080051id_/http://www.ilo.org/wcmsp5/groups/public/---dgreports/---stat/documents/normativeinstrument/wcms_230304.pdf">Wayback 사본(2014-04-29)</a>에 남아 있다. 이 글에서 인용한 16·21·27·47·51·55·73(c)항은 두 판의 문구가 같다(2026-10-09 확인).
        </CitationBlock>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>실업자를 가렸다면 이제 그 수를 무엇으로 나눌지 보자.</em>
          </p>
        </div>
      </section>

      <section id="denominator" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 취업자 60명과 실업자 9명을 더한 분모
        </h2>
        <ShortExplainer spec={DENOMINATOR} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            실업률을 구할 때 실업자 수를 나라 전체 인구나 일할 나이의 인구 전체로 나누지 않는다. 취업자와 실업자를 더한 수로 나눈다. 기준 문서는 이 합을 노동력이라고 부른다.
          </p>
        </div>

        <ExplainedFormula
          question="실업률의 분모에는 누가 들어갈까?"
          idea={
            <>
              실업자 수를 취업자와 실업자를 합친 수로 나눈다. 실업자 한 명이 일자리를 얻지 못한 채 구직 활동을 멈추면{" "}
              <strong>분자와 분모에서 함께 빠진다.</strong> 이 예에서는 실업률이 내려간다.
            </>
          }
          formula={String.raw`\mathrm{LU1} \;=\; \frac{U}{E + U} \times 100`}
          annotatedFormula={String.raw`\mathrm{LU1} \;=\; \frac{\underbrace{U}_{\text{세 조건을 다 통과한 사람}}}{\underbrace{E + U}_{\text{일하는 사람과 그들을 더한 수}}} \times 100`}
          mobileFormula={String.raw`\begin{gathered}\mathrm{LU1}=\frac{U}{E+U}\times100\end{gathered}`}
          operations={[
            {
              expression: String.raw`E + U`,
              annotation: [
                "노동력이라고 부르는 분모",
                "일할 나이의 인구 전체와 다르다",
              ],
            },
            {
              expression: String.raw`U \to U - 1,\; E + U \to E + U - 1`,
              annotation: [
                "실업자 한 명이 구직을 그만두면",
                "분자와 분모가 함께 1씩 줄어든다",
              ],
            },
            {
              expression: String.raw`\frac{U-1}{E+U-1} < \frac{U}{E+U}`,
              annotation: [
                "이 예에서 실업률은 낮아진다",
                "새 일자리를 얻은 사람이 없어도 그렇다",
              ],
            },
          ]}
          terms={[
            {
              symbol: "E",
              name: "취업자",
              description:
                "이 예에서는 그 주에 한 시간 이상 일한 사람이다. 더 오래 일하고 싶어도 취업자에 들어간다.",
            },
            {
              symbol: "U",
              name: "실업자",
              description: "세 조건을 모두 충족한 사람이다.",
            },
            {
              symbol: String.raw`E + U`,
              name: "노동력",
              description:
                "실업률의 분모다. 취업하지 않았고 실업자 조건도 충족하지 못한 사람은 여기서도 빠진다.",
            },
          ]}
          interpretation="실업률이 내려갔다는 사실만으로 일자리가 늘었는지, 구직을 그만둔 사람이 늘었는지 알 수 없다. 둘 다 이 비율을 낮출 수 있다."
          assumptions={[
            "한 사람을 취업자와 실업자로 동시에 세지 않는다. 기준 문서는 취업 여부를 먼저 판단하도록 한다.",
            "세 조건을 충족하는지는 설문 응답으로 판단한다. 같은 사람도 묻는 방식에 따라 다르게 분류될 수 있다.",
            "여기서는 비율의 성질을 본다. 실제 자료에서 분자와 분모가 정확히 1씩 변할지는 조사 설계에 달려 있다.",
          ]}
        />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            다른 사정은 같은데 실업자 중 구직을 그만둔 사람이 늘면 실업률은 <strong>내려간다.</strong> 상황은 나빠졌는데 숫자만 보면 좋아 보일 수 있다. 실업률이 재도록 정한 범위 밖으로 사람이 옮겨 갔기 때문이다.
          </p>

          <p className="leading-7">
            <em>그래서 국제 기준은 실업률 외에 다른 지표도 함께 보도록 한다.</em>
          </p>
        </div>
      </section>

      <section id="four-measures" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 같은 100명에게서 네 지표가 나오는 이유
        </h2>
        <FourMeasuresViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            기준 문서는 일할 수 있는데도 충분히 일하지 못하는 사람을 네 지표로 나눠 살핀다. 이 가운데 <strong>둘 이상이 필요하다</strong>고 명시한다. 나라와 경기 국면에 따라 일손이 충분히 쓰이지 않는 모습이 다르기 때문이다.
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            네 지표는 분자에 누구를 더하고 분모에 누구를 넣는지가 다르다. 첫째는 실업자만 분자에 넣는다. 둘째는 일하는 시간이 모자란 취업자를, 셋째는 구직을 그만둔 사람 등을 포함한 잠재 노동력을 실업자에 더한다. 넷째는 세 집단을 전부 더해 가장 넓게 센다.
          </p>

          <p className="leading-7">
            잠재 노동력을 분자에 넣을 때는 분모에도 넣는다. 이때의 분모를 확장 노동력이라고 부른다. 분자만 넓히고 분모는 그대로 두면 같은 자료로 더 큰 값이 나온다. 그러면 기준 문서가 정한 지표를 잘못 계산한 것이다.
          </p>
        </div>

        <CitationBlock
          source="같은 결의 51·55·73항"
          citeKey={2}
          href="https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@dgreports/@stat/documents/normativeinstrument/wcms_230304.pdf"
        >
          73항 (c)에 네 지표의 식이 있다. LU1은 실업자 수를 노동력으로 나눈다. LU2는 시간 관련 불완전취업자와 실업자의 합을 노동력으로 나눈다. LU3은 실업자와 잠재 노동력의 합을, LU4는 세 집단의 합을 확장 노동력으로 나눈다. 같은 항은 “more than one amongst the following headline indicators is needed”라고 적어 하나만 쓰지 않도록 한다. 51항은 잠재 노동력을 두 집단으로 설명한다. 일을 찾았지만 당장 시작하기 어려운 사람과 찾지 않았지만 일하고 싶고 당장 시작할 수 있는 사람이다. 확장 노동력이 노동력과 잠재 노동력의 합이라는 정의는 55항에 있다.
        </CitationBlock>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>이번에는 지표 하나를 고정하고 사람을 세는 조건을 바꿔 보자.</em>
          </p>
        </div>
      </section>

      <section id="moving-the-line" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 세 조건의 기준을 옮기면
        </h2>
        <ShortExplainer spec={LINE_MOVES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            취업자로 보는 최소 시간, 구직 활동을 인정하는 기간, 일을 시작할 수 있어야 하는 기간이 있다. 기준 문서는 셋 모두에 숫자를 붙인다. 같은 사람들의 응답이라도 이 숫자를 바꾸면 결과가 달라질 수 있다.
          </p>
        </div>

        <AlgorithmBlock
          title="조건을 바꾸면 실업률이 어느 쪽으로 움직일까?"
          input={[
            "취업으로 보는 최소 시간은 한 시간이다",
            "구직 활동을 보는 기간은 넉 주 또는 한 달이다",
            "일을 시작할 수 있어야 하는 기간은 기준 주에서 최대 두 주까지 늘릴 수 있다",
          ]}
          steps={[
            {
              code: "최소 시간을 늘리면 취업자가 줄고 실업자가 늘 수 있다",
              note: "주말에 몇 시간만 일한 사람이 취업자에서 빠진다고 하자. 나머지 두 조건을 충족하면 실업자가 된다. E가 1 줄고 U가 1 늘어 분모 E+U는 그대로고 분자만 커진다. 100명 예(E=60, U=9)라면 9/69=13.0%에서 10/69=14.5%로 오른다. 나머지 두 조건을 다 충족하지 못하면 노동력 밖으로 가므로 분모만 1 줄어든다(9/68=13.2%).",
            },
            {
              code: "구직 활동을 더 오래 살피면 실업자가 늘 수 있다",
              note: "두 달 전에 일을 찾고 그 뒤로 쉰 사람은 넉 주 기준에서 빠진다. 가령 석 달로 바꾸면 나머지 조건을 충족할 때 들어온다. 분자와 분모가 함께 늘어 실업률이 오른다.",
            },
            {
              code: "일을 시작할 수 있는 기간을 늘리면 실업자가 늘 수 있다",
              note: "기간을 충분히 늘리면 다음 달에야 가능한 사람도 들어올 수 있다. 이 기간이 결과에 크게 영향을 미치므로 기준 문서는 최대 두 주까지만 허용한다.",
            },
          ]}
          output="같은 자료에서도 기준이 다르면 계산에 오류가 없어도 실업률은 달라질 수 있다"
        />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            나라별로 노동시장이 서로 달라 기준 문서는 일부 기간에 범위와 단서를 둔다. 그만큼 나라끼리 비교하기가 어려워진다. <strong>같은 이름으로 발표한 숫자라도 만드는 방식이 같다고 단정할 수 없다.</strong>
          </p>

          <p className="leading-7">
            앞 글에서는 물가를 구할 때 어떤 물건에 얼마씩 비중을 둘지 골랐다. 여기서는 누구를 셀지 고른다. <Link to="/economics/macro/what-the-price-level-hides">가격 변화의 몫을 걷어 낼 때</Link>처럼 사람을 셀 때도 선택이 들어간다.
          </p>

          <p className="leading-7">
            <em>이런 차이를 감안하면 실업률을 어떻게 읽어야 할까?</em>
          </p>
        </div>
      </section>

      <section id="how-to-read" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          5. 실업률이 내려가는 두 경로를 구별하려면
        </h2>
        <TwoDeclinesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            같은 나라에서 같은 정의로 여러 해를 재면 실업률의 변화는 의미가 있다. 다만 실업률 하나를 일자리 사정 전체로 읽으면 곤란하다.
          </p>

          <p className="leading-7">
            실업률이 내렸다면 취업자가 늘었을까, 구직을 멈춘 사람이 늘었을까? 앞 글의 네 수를 보고 물가가 올랐을 때 더 확인할 항목을 찾았다. 여기서는 <strong>실업자를 정하는 세 조건이 다음 질문을 알려 준다.</strong>
          </p>
        </div>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            기준 문서는 네 지표 가운데 둘 이상을 함께 보도록 한다. 그림처럼 다른 사람의 상태가 그대로인 두 경우를 견줘 보자. 한 사람이 구직을 멈춰 잠재 노동력으로 가면 실업률은 내리지만 잠재 노동력까지 세는 LU3·LU4는 그대로다. 일을 구해 시간도 충분하면 넷이 함께 내려간다. 이 두 경우는 실업률에 넓은 지표 하나를 더 보면 구별할 수 있다. 실제로 여러 사람이 동시에 움직였다면 지표만 보고 취업자가 늘었다고 단정할 수는 없다.
          </p>
        </div>

        <TermBreakdown
          title="실업률이 내려간 두 경우"
          description="LU1은 둘 다 내린다. 더 넓은 지표를 함께 보면 차이가 보인다."
          items={[
            {
              term: "일자리가 늘어난 경우",
              description:
                "실업자 한 사람이 취업자가 된다. 분자에서 빠지지만 분모에서는 취업자 수에 들어간다.",
              example:
                "LU1이 내려가고 잠재 노동력까지 세는 지표도 함께 내려간다.",
              boundary:
                "노동력 안에서 자리를 옮기므로 이 예에서는 분모가 그대로다.",
            },
            {
              term: "구직을 그만둔 경우",
              description:
                "실업자 한 사람이 둘째 조건을 충족하지 못해 분자와 분모에서 동시에 빠진다.",
              example:
                "LU1은 내려간다. 잠재 노동력까지 세는 지표는 그대로거나 취업한 경우보다 덜 내려갈 수 있다.",
              boundary:
                "이 사람은 실업률 계산에서 빠졌을 뿐 일자리를 얻지는 못했다.",
            },
          ]}
        />

        <ProgressiveDetail
          title="실업자의 범위를 왜 이렇게 좁혔을까?"
          preview="좁게 세는 기준에도 이유가 있다. 그래서 기준 문서는 좁은 지표와 넓은 지표를 함께 둔다."
        >
          <p className="leading-7">
            구직 활동을 확인하면 일하고 싶은 마음과 실제로 노동시장에 나와 있는 상태를 구별할 수 있다. 의향만 물으면 설문 답변에 따라 결과가 달라져 나라끼리 비교하거나 해마다 견주기도 어렵다. 지금 일을 시작할 수 있는지 묻는 이유도 같다.
          </p>
          <p className="leading-7">
            좁게 정의하면 견주기 쉬워도 놓치는 사람이 생긴다. 넓게 정의하면 놓치는 사람은 줄지만 비교하기 어렵다. 그래서 기준 문서는 둘을 함께 보라고 한다. 각 지표가 누구를 세는지 알아야 해석할 수 있다.
          </p>
        </ProgressiveDetail>

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            <em>세 조건이 실업률의 범위를 정한다. 실업률만 봐서는 그 밖의 사정을 알 수 없다.</em>
          </p>
        </div>
      </section>

      <section id="handoff" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          다음에는 국경을 넘는 거래의 조건을 본다
        </h2>
        <ShortExplainer spec={JOBS_OUT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            이제 합계를 읽는 규칙을 세 가지 봤다. 무엇으로 나눌지, 가격이 변한 몫을 어떻게 걷어 낼지, 누구를 셀지 정하는 일이다. 모두 숫자를 만드는 과정에서 어떤 선택을 하느냐가 결과에 영향을 준다.
          </p>

          <p className="leading-7">
            다음 장은 나라 밖과의 거래로 이어진다. 1장에서 두 쪽이 잘하는 것이 서로 다르면 거래로 함께 이득을 얻을 수 있음을 봤다. 그 주장이 처음 나온 글로 돌아가 무엇을 가정했고 어디에 근거를 뒀는지 살핀다. 그 가정이 오늘날에도 성립하는지는 자료로 따로 살펴야 하므로 다음 글에서 단정하지 않는다.
          </p>

          <h3 className="mt-10 mb-4 text-lg font-bold">
            읽고 나서 맞춰 볼 질문
          </h3>

          <p className="leading-7">
            1. 어떤 나라의 실업률이 내려갔는데 취업자 수는 그대로다. 무슨 일이 있었을까? <strong>(2절 참고)</strong>
          </p>

          <p className="leading-7">
            2. 주말에 세 시간만 일하고 평일 내내 다른 일자리를 찾는 사람은 어떻게 셀까? <strong>(1절 참고)</strong>
          </p>

          <p className="leading-7">
            3. 구직을 그만두고 잠재 노동력으로 옮긴 사람을 분자에 더하면서 분모를 그대로 두면 왜 안 될까? <strong>(3절 참고)</strong>
          </p>
        </div>

        <ContentBoundary article="who-counts-as-unemployed" />
      </section>
    </div>
  );
}
