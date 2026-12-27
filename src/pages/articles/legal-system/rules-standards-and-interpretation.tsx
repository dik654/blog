import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import DecisionTimingViz from "./rules-standards-and-interpretation/viz/DecisionTimingViz";
import RuleOrStandardViz from "./rules-standards-and-interpretation/viz/RuleOrStandardViz";
import InterpretationCoreViz from "./rules-standards-and-interpretation/viz/InterpretationCoreViz";
import GapAnalogyBranchViz from "./rules-standards-and-interpretation/viz/GapAnalogyBranchViz";
import { RSI_CLOSE, RSI_TIMING } from "./rules-standards-and-interpretation/viz/section-flows.shorts";

/**
 * 법은 언제 구체적인 답을 정할까요?
 *
 * 앞 글의 법적 효력·명확성에서 출발해, 하나의 빙판길 속도 사건을 두 방식으로
 * 판정한다. 행동 전 구체화와 행동 후 구체화의 비용을 비교한 뒤, 어느 쪽에도
 * 남는 해석과 법의 빈칸까지 간다. 판단이 선례가 되는 과정은 다음 글이 소유한다.
 */
export default function RulesStandardsAndInterpretationArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">법은 답을 정할 때를 고른다</h2>

        <DecisionTimingViz />

        <div className="prose prose-neutral mt-6 max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            시속 95킬로미터로 빙판길을 달린 차가 있다. 법에 “시속
            100킬로미터를 넘지 말라”고 적혀 있다면 위반이 아니지만, “안전한
            속도로 달려야 한다”고 적혀 있다면 노면과 시야를 확인한 뒤 위반이라고
            판단할 수도 있다.
          </p>

          <p className="leading-7">
            행동도 같고 안전이라는 목표도 같은데 결론이 달라진 까닭은 답을 정한
            시점에 있다. 첫 문장은 행동하기 전에 선을 그어 두었고, 둘째 문장은
            사건이 생긴 뒤에 사정을 살피게 했다.
          </p>

          <p className="leading-7">
            <strong>
              행동 전에 구체적인 선을 정하면 되풀이해 판단하는 비용은 줄지만
              현실과 어긋날 수 있다. 사건 뒤에 정하면 사정에는 잘 맞는 대신 매번
              판단 비용을 치른다.
            </strong>{" "}
            이 맞바꿈이 처음 물음에 대한 한 문장짜리 답이다.
          </p>

          <p className="leading-7">
            위 그림에서 같은 95킬로미터 사건의 두 경로를 번갈아 보면, 한쪽은
            선이 먼저 생기고 다른 쪽은 사실 조사가 먼저 일어난다. 두 방식은
            “엄격한 법과 느슨한 법”으로 갈리는 것이 아니라, 같은 목표에 필요한
            구체적인 내용을 언제 채우느냐로 갈린다. 그렇다면 어느 시점에 정하는
            편이 나을까?
          </p>
        </div>

        <ContentBoundary article="rules-standards-and-interpretation" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            답하려면 사안 수와 어긋남의 손해를 놓고 셈부터 해 봐야 한다. 그런데
            숫자로 선을 그어도 해석은 남고, 적용할 조문이 아예 없을 때는 비슷한
            조문을 어디까지 가져올 수 있는지가 또 문제가 된다.
          </p>
          <p className="leading-7">
            한 사건의 판단이 다음 사건을 얼마나 구속하는지는 다음 글{" "}
            <Link to="/law/legal-system/precedent-and-legal-change">
              선례와 법의 변화
            </Link>
            의 몫이다.
          </p>
        </div>
      </section>

      <section id="two-timings" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          같은 95킬로미터가 왜 다르게 판정될까?
        </h2>
        <div className="not-prose mb-6">
          <ShortExplainer spec={RSI_TIMING} />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            시속 100킬로미터라는 선은 운전자가 출발하기 전부터 있다. 운전자는
            계기판만 보면 자기가 선의 어느 쪽인지 알고, 단속하는 쪽은 측정값을
            선과 견주기만 하면 된다. 다만 빙판 위의 위험한 시속 95킬로미터는
            놓친다.
          </p>

          <p className="leading-7">
            “안전한 속도”라고 적으면 숫자를 미리 정하지 않는 셈이어서, 판단하는
            쪽이 사건 뒤에 노면·시야·교통량을 조사해 답을 구체화한다. 실제
            위험에는 더 잘 맞출 수 있지만 운전자는 결과를 정확히 내다보기 어렵고,
            같은 조사가 사건마다 되풀이된다.
          </p>

          <p className="leading-7">
            이제 두 방식에 이름을 붙일 수 있다. 행동 전에 구체적인 내용을 정해
            둔 형식이 <strong>규칙(rule)</strong>이고, 사건 뒤에 사정을 평가해
            내용을 구체화하는 형식이 <strong>기준(standard)</strong>이다. 둘을
            가르는 것은 문장의 길이가 아니라 구체화하는 시점이다.
          </p>
        </div>

        <TermBreakdown
          title="시점 하나가 바꾸는 세 가지"
          items={[
            {
              term: "비용을 치르는 때",
              description:
                "규칙은 제정할 때 조사와 합의 비용을 먼저 치르고, 기준은 사건이 생길 때마다 당사자와 판단자가 비용을 치른다.",
              example:
                "속도 제한선은 한 번 정하면 되지만, 안전했는지는 사건마다 노면과 시야를 다시 확인해야 한다.",
              boundary:
                "제정 비용은 눈에 잘 띄지 않는데 재판 비용은 겉으로 드러나므로, 장부를 합치지 않으면 한쪽이 실제보다 싸 보일 수 있다.",
            },
            {
              term: "결과를 아는 때",
              description:
                "규칙은 행동 전에 결과를 알기 쉽고, 기준은 사건 뒤에야 결과가 선명해진다.",
              example:
                "시속 100이라는 선이 있으면, 95로 달린 운전자는 적어도 그 조항의 숫자를 어긴 것은 아니라고 내다볼 수 있다.",
              boundary:
                "예측 가능성은 선 바로 아래까지 가도 된다는 유인을 만들 수 있다.",
            },
            {
              term: "오차가 남는 곳",
              description:
                "규칙은 고정선의 양쪽에 과잉 포함과 과소 포함을 남기는 반면, 기준이 남기는 것은 사건별 판단의 차이와 불확실성이다.",
              example:
                "빙판의 95는 위험해도 선에 걸리지 않고, 안전한 직선도로의 105는 덜 위험해도 선에 걸릴 수 있다.",
              boundary:
                "조건을 계속 붙여 규칙을 정교하게 만들면 읽고 적용하는 비용도 함께 커진다.",
            },
          ]}
        />
      </section>

      <section id="cost-comparison" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          어느 쪽이 나은지 알려면 무엇을 세어야 할까?
        </h2>

        <RuleOrStandardViz />

        <div className="prose prose-neutral mt-6 max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            가상의 비용 장부를 하나 만들어 보자. 규칙을 조사해 만드는 데 1000이
            한 번 들고, 고정선이 현실과 어긋날 때마다 평균 2의 손해가 생긴다고
            하자. 기준 쪽은 만드는 비용을 따로 잡지 않는 대신 사건마다 12를 들여
            판단한다.
          </p>

          <p className="leading-7">
            한 해 20건이면 규칙은 1000에 20×2를 더한 1040이고 기준은 20×12인
            240이다. 500건으로 늘면 2000 대 6000이 되어 규칙이 싸지는데, 한 번만
            내는 1000은 되풀이할수록 사건 하나에 돌아가는 몫이 작아지지만 매번
            내는 12는 그대로이기 때문이다.
          </p>

          <p className="leading-7">
            위 그림은 사안 수를 20건, 100건, 500건으로 바꿔 가며 두 총비용을
            견준다. 마지막 장면에서는 사안 수를 200건에 두고 고정선의 어긋남만 2에서 8로 키워, 결론이 다시 바뀌는지 확인한다.
          </p>

          <p className="leading-7">
            그러니 “사안이 많으면 규칙이 낫다”만 기억해서는 안 된다. 고정선의
            어긋남이 커지면 아무리 여러 번 되풀이돼도 규칙의 총비용이 더 클 수
            있다. 그렇다면 결론은 어느 숫자에서 뒤집힐까?
          </p>
        </div>

        <ExplainedFormula
          question="두 방식의 총비용이 뒤집히는 사안 수는 몇 건일까?"
          idea="규칙 쪽에는 한 번 드는 제정 비용과 사건마다 생기는 어긋남 손해를, 기준 쪽에는 사건마다 드는 판단 비용을 넣는다. 그다음 규칙의 총비용이 기준보다 작아지는 조건을 사안 수 n에 대해 풀면 갈림길이 나온다."
          formula={String.raw`c_{R} + n\,m \;<\; n\,c_{S} \quad\Longleftrightarrow\quad n \;>\; n^{*} = \frac{c_{R}}{c_{S}-m}`}
          annotatedFormula={String.raw`\underbrace{c_{R} + n\,m}_{\text{규칙의 총비용}} \;<\; \underbrace{n\,c_{S}}_{\text{기준의 총비용}} \quad\Longleftrightarrow\quad n \;>\; \underbrace{\frac{c_{R}}{c_{S}-m}}_{\text{비용이 뒤집히는 사안 수}}`}
          operations={[
            {
              expression: String.raw`c_{R} + n\,m`,
              annotation: [
                "규칙을 만드는 비용 c_R은 한 번만 들지만, 고정선의 어긋남 m은 사안 수 n만큼 반복된다.",
                "그래서 n이 커질수록 c_R을 사건 하나에 나눈 몫은 작아진다.",
              ],
            },
            {
              expression: String.raw`n\,c_{S}`,
              annotation: [
                "기준을 적용할 때 사건 하나에 드는 판단 비용 c_S가 n번 반복되는 값이다.",
                "사안이 늘어도 사건 하나당 판단 비용은 줄지 않는다고 단순화한 장부다.",
              ],
            },
            {
              expression: String.raw`\frac{c_{R}}{c_{S}-m}`,
              annotation: [
                "분모 c_S−m은 사건 하나를 규칙으로 처리했을 때 아끼는 순비용이다.",
                "m이 c_S에 가까워지면 사건 하나에서 아끼는 몫이 거의 없어져, 제정 비용을 회수하려면 사안이 매우 많아야 한다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`c_{R}`,
              name: "규칙 제정 비용",
              description:
                "경우의 수를 조사하고 선을 정해 문장으로 만드는 데 한 번 드는 비용이다.",
            },
            {
              symbol: String.raw`c_{S}`,
              name: "기준의 사건당 판단 비용",
              description:
                "당사자가 결과를 알아보고 판단자가 사실관계를 평가하느라 사건마다 드는 비용이다.",
            },
            {
              symbol: String.raw`m`,
              name: "규칙의 사건당 어긋남 손해",
              description:
                "고정선이 실제 위험과 맞지 않아 생기는 손해를 사건 하나당 평균으로 나타낸 값이다.",
            },
          ]}
          assumptions={[
            "두 방식이 같은 목표를 담을 수 있다고 둔다. 애초에 미리 정할 수 없는 판단이라면 이 비교를 그대로 쓸 수 없다.",
            "사안 수와 사건당 비용을 미리 어림할 수 있다고 두는데, 새 영역에서는 바로 이 값들이 가장 불확실하다.",
            "어긋남의 손해는 평균으로 잡는다. 드물지만 큰 손해가 섞여 있다면 평균만으로 위험을 판단하면 안 된다.",
            "c_S가 m보다 크다고 둔다. 그렇지 않으면 사안이 아무리 많아도 규칙이 싸지지 않는다.",
          ]}
          interpretation="c_R=1000, c_S=12, m=2이면 분모는 10이고 문턱은 100건이다. 100건보다 적으면 사건별 판단이, 많으면 규칙이 싸다는 뜻이다. 다만 m을 8로 높이면 분모가 4가 되어 문턱은 250건으로 밀린다. 실제 제도에서는 이 세 값뿐 아니라 공정성, 권한 배분, 기본권, 집행 가능성도 함께 검토해야 하므로, 이 식은 비용에 대한 직관을 보여 주는 설명용 모형이다."
        />

        <CitationBlock
          source="Louis Kaplow · Rules Versus Standards: An Economic Analysis (Duke Law Journal 42권 3호, 1992)"
          citeKey={1}
          href="https://hls.harvard.edu/bibliography/rules-versus-standards-an-economic-analysis/"
        >
          Kaplow는 구체적인 내용을 행동 전에 주느냐, 행동 뒤 재판에서 주느냐로
          규칙과 기준을 나눈다. 그의 설명에 따르면 규칙은 만들 때 비용이 더 드는
          경향이 있고, 기준은 개인이 행동을 정할 때와 판단자가 과거 행위에 적용할
          때 비용이 더 드는 경향이 있다. 위 문턱 식과 숫자는 이 비용 비대칭을
          따라가도록 여기서 만든 설명용 모형일 뿐, 논문이 제시한 실증 결과나 원래
          수식이 아니다.
        </CitationBlock>
      </section>

      <section id="interpretation" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          숫자로 선을 그어도 남는 해석
        </h2>

        <InterpretationCoreViz />

        <div className="prose prose-neutral mt-6 max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            속도는 숫자로 적을 수 있어도 “차량”과 “도로”의 범위는 다시 말로
            적어야 한다. 공원에 차량 출입을 금지한다고 해 보자. 승용차는 금지
            안에 들고 보행자는 벗어나지만, 자전거·전동 휠체어·응급차·전시용
            전차는 그 사이에 남는다.
          </p>

          <p className="leading-7">
            그러니 해석은 조문 전체를 마음대로 다시 쓰는 일이 아니다. 비교적
            분명한 안쪽과 바깥쪽 사이에서 그 문장과 법체계가 어느 쪽을 가리키는지
            근거를 확인하는 일이다.
          </p>

          <p className="leading-7">
            위 그림은 확실히 적용되는 사례에서 출발해 회색 지대로 옮겨 가고,
            마지막 장면에서 말의 통상적 의미, 조문 사이의 관계, 목적과 연혁, 입법
            자료를 차례로 펼친다.
          </p>

          <p className="leading-7">
            이 네 항목은 모든 나라와 모든 사건에 똑같이 적용되는 고정 사다리가
            아니다. 한국 대법원은 문언의 통상적 의미를 원칙으로 삼고 입법 취지와
            목적, 제·개정 연혁, 법질서 전체, 다른 법령과의 관계를 함께 보는데,
            미국에서도 문언, 법률 맥락, 해석 원칙, 입법 연혁과 집행 자료를 쓰고 있다.
            다만 자료에 얼마나 무게를 둘지는 해석 이론마다 다르다.
          </p>
          <p className="leading-7">
            따라서 다음 절차는 보편적인 우선순위를 선언하는 규칙이 아니다. 근거가
            조문에서 얼마나 멀어졌는지 놓치지 않으려고 만든 설명용 점검 순서다.
          </p>
        </div>

        <AlgorithmBlock
          title="한 사건에서 해석 근거를 넓혀 가는 과정"
          input={[
            "적용 여부를 다투는 조문과 관련 조문",
            "빙판길·시속 95킬로미터처럼 확인된 사실",
            "제정·개정 연혁과 필요한 범위의 입법 자료",
          ]}
          steps={[
            {
              code: "1. 문장의 통상적 의미로 사례가 확실히 안쪽인지 바깥쪽인지 확인한다.",
              note: "승용차와 보행자처럼 답이 선명하면 더 넓은 자료를 끌어오지 않고 여기서 멈출 수 있다.",
            },
            {
              code: "2. 같은 법의 정의·예외·관련 조문을 맞춰, 단어가 법 전체에서 같은 뜻으로 쓰였는지 확인한다.",
              note: "예외를 따로 적었다는 사실과 정의 조항은 원칙의 범위를 좁히거나 넓히는 근거가 된다.",
            },
            {
              code: "3. 문언의 가능한 범위 안에서 입법 목적과 제정·개정 연혁을 함께 본다.",
              note: "공원 조문이 소음과 사고를 막으려는 것이라면 전시용 전차와 응급차를 달리 볼 이유가 생긴다. 목적이 여러 개일 때는 하나만 골라 결론을 만들면 안 된다.",
            },
            {
              code: "4. 그래도 답이 갈리면 입법 자료와 실제 집행 맥락을 검토하고, 어느 근거가 결론을 바꿨는지 밝힌다.",
              note: "한 사람의 발언을 입법자의 공통 의사로 취급할 수는 없으므로, 자료의 대표성과 법체계별 허용 범위를 따로 확인해야 한다.",
            },
            {
              code: "5. 적용할 문장 자체가 없다면 해석 문제와 법의 빈칸 문제를 분리한다.",
              note: "여기서부터는 있는 문장의 뜻을 찾는 일보다 비슷한 규범으로 빈칸을 메울 수 있는지가 쟁점이다.",
            },
          ]}
          output="사례에 조문을 적용할지의 결론, 결론을 바꾼 근거, 문언의 가능한 범위 안에서 해결됐는지 여부"
        />

        <CitationBlock
          source="대법원 2020. 9. 3. 선고 2016두32992 전원합의체 판결"
          citeKey={2}
          href="https://law.go.kr/precInfoP.do?precSeq=226511"
        >
          대법원은 법률의 입법 취지와 목적, 제·개정 연혁, 법질서 전체와의 조화,
          다른 법령과의 관계를 고려하더라도 가능한 한 문언의 통상적 의미에
          충실하게 해석하는 것이 원칙이라고 밝혔다. 문언이 비교적 명확하면 다른
          해석방법을 쓸 필요가 없거나 그 사용이 제한된다는 점도 함께 적었다.
        </CitationBlock>

        <CitationBlock
          source="U.S. Congressional Research Service · Statutory Interpretation: Theories, Tools, and Trends"
          citeKey={3}
          href="https://www.congress.gov/crs_external_products/R/PDF/R45153/R45153.6.pdf"
        >
          미국 의회조사국 보고서는 통상적 의미, 법률 맥락, 해석 원칙, 입법 연혁,
          실제 집행을 주요 도구로 소개하면서, 문언주의와 목적주의 같은 접근이
          자료의 사용과 무게를 다르게 본다고 설명한다. 위 점검 순서를 전 세계
          공통 규칙으로 오해하지 않게 해 주는 비교 근거다.
        </CitationBlock>
      </section>

      <section id="gaps-and-analogy" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">적용할 문장이 아예 없다면</h2>

        <GapAnalogyBranchViz />

        <div className="prose prose-neutral mt-6 max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            새 기술이나 예상하지 못한 거래가 나타나면 단어의 경계가 아니라 적용할
            조문 자체가 없을 수 있다. 이때는 입법자가 빠뜨린 빈칸인지, 일부러
            규율하지 않은 영역인지부터 물어야 한다.
          </p>

          <p className="leading-7">
            빠뜨린 빈칸이라면 비슷한 사안을 다루는 조문을 가져와 적용할 수 있는데,
            이것이 <strong>유추 적용</strong>이다. 다만 두 사안이 그 조문이 겨냥한
            성질에서 비슷해야 하고, 법체계와 입법 목적에 비춰 같은 효과를 주는
            것도 정당해야 한다.
          </p>

          <p className="leading-7">
            반면 입법자가 일부러 비워 둔 곳을 빈칸이라고 부르면 법원이 새 규율을
            만드는 결과가 된다. 특히 형벌처럼 국가가 개인에게 중대한 불이익을 주는
            영역에서는 이 경계가 더 엄격하다.
          </p>
        </div>

        <CitationBlock
          source="대한민국헌법 제12조 제1항·제13조 제1항"
          citeKey={4}
          href="https://www.law.go.kr/lsInfoP.do?lsiSeq=53088"
        >
          헌법은 법률에 의하지 않은 처벌을 금지하고, 행위 당시 범죄가 아니었던
          행위로 소추하지 못하도록 정한다. 그래서 행위 당시 문언의 가능한 범위를
          넘어 피고인에게 불리하게 처벌 범위를 새로 만드는 유추는 허용되지
          않는다.
        </CitationBlock>

        <CitationBlock
          source="헌법재판소 2012. 5. 31. 2009헌바123 등 결정"
          citeKey={5}
          href="https://www.law.go.kr/LSW/detcInfoP.do?detcSeq=19781"
        >
          헌법재판소는 일반 법률에서는 체계적·합목적적 해석이나 유추로 흠결을
          보충할 수 있다고 설명하면서도, 형벌조항은 죄형법정주의 때문에
          입법목적을 내세운 유추가 금지된다고 밝혔다. 조세 법규처럼 법률상 근거가
          엄격히 필요한 영역에서도 해석으로 새로운 부과 근거를 만드는 것은
          허용되지 않는다고 함께 판시했다.
        </CitationBlock>

        <ProgressiveDetail
          title="형벌에서는 목적을 전혀 볼 수 없다는 뜻일까?"
          preview="금지되는 것은 목적을 보는 일 자체가 아니라, 가능한 문언을 넘어 피고인에게 불리한 처벌 근거를 새로 만드는 일이다."
        >
          <p className="leading-7">
            형벌 조항에서도 단어의 통상적 의미가 허용하는 범위 안이라면 입법
            취지와 목적을 볼 수 있고, 연혁과 다른 조문도 함께 검토한다. 단어
            하나를 사전에서 찾는 것만으로 모든 사건을 풀 수는 없기 때문이다.
          </p>
          <p className="leading-7">
            다만 그 자료를 써서 문언의 가능한 범위를 넘어, 피고인에게 불리한 새
            처벌 근거를 만들 수는 없다. 이 한계는 “해석을 하느냐”가 아니라
            “해석으로 없던 처벌을 만들었느냐”에 놓인다.
          </p>
          <p className="leading-7">
            침익적 행정처분이나 조세처럼 법률상 근거가 엄격히 요구되는 영역에서도
            불리한 확장·유추가 제한된다. 그러니 “형벌에서만 유추가 막힌다”고 외우면
            안 되고, 누가 어떤 불이익을 부과하는지, 법률이 얼마나 명확한 근거를
            요구하는지 확인해야 한다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">세 값을 함께 놓고 고르기</h2>
        <div className="not-prose mb-6">
          <ShortExplainer spec={RSI_CLOSE} />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            빙판길의 시속 95킬로미터로 돌아가 보자. 같은 사례가 자주 되풀이되고
            시속 100이라는 선의 어긋남이 작다면, 행동 전에 규칙으로 정해 두는
            편이 반복 비용과 불확실성을 줄인다. 도로 상태가 크게 다르고 고정선의
            오차가 큰 경우에는 기준으로 남겨 사건 뒤에 판단하는 편이 나을 수 있다.
          </p>

          <p className="leading-7">
            고를 때는 사안 수, 사건별 판단 비용, 고정선의 어긋남 손해를 함께 보고,
            기본권과 권한 배분처럼 비용으로만 바꿀 수 없는 한계도 더해야 한다.
            규칙과 기준 가운데 어느 하나가 언제나 낫다는 결론이 나오지 않는 까닭이
            여기에 있다.
          </p>

          <p className="leading-7">
            어느 쪽을 택해도 해석은 사라지지 않으며, 한 사건에서 메운 회색은 다음
            사건의 근거가 되기 시작한다. 그 판단이 왜 따라야 할 이유가 되고 언제
            거두어야 하는지는 다음 글{" "}
            <Link to="/law/legal-system/precedent-and-legal-change">
              선례와 법의 변화
            </Link>
            에서 살펴본다.
          </p>
        </div>
      </section>
    </div>
  );
}
