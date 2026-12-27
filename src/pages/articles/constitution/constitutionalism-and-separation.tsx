import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import AmendmentGatesViz from "./constitutionalism-and-separation/viz/AmendmentGatesViz";
import JudicialLayerViz from "./constitutionalism-and-separation/viz/JudicialLayerViz";
import PaperBindsViz from "./constitutionalism-and-separation/viz/PaperBindsViz";
import SeparationRoutesViz from "./constitutionalism-and-separation/viz/SeparationRoutesViz";
import VetoPlayerViz from "./constitutionalism-and-separation/viz/VetoPlayerViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  BOUNDARY_HEAD_SHORT,
  CHECKS_HEAD_SHORT,
  OVERVIEW_HEAD_SHORT,
} from "./constitutionalism-and-separation/viz/sectionHeads.shorts";

/**
 * 헌법은 종이인데도 힘을 묶는다
 *
 * 2편이 남긴 "지배자의 계산에 기대지 않고 미리 묶을 수 있는가"를 받는다.
 * 종이가 실제 힘을 제약하는 메커니즘, 나누기, 견제, 굳히기 네 부품을 다루고
 * 정부 형태별 배분 방식은 다음 글이 소유한다.
 */
export default function ConstitutionalismAndSeparationArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          영장 없이 언론사를 닫으라는 명령 E
        </h2>
        <ShortExplainer spec={OVERVIEW_HEAD_SHORT} />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            답부터 말하면 헌법은 스스로 권력을 멈추는 종이가 아니다. 무엇이 위반인지 공개된 기준을 만들고, 서로 다른 기관과 시민이 그 기준을 보고 함께 대응할 수 있게 하며, 한쪽이 혼자 밀어붙이는 데 필요한 동의와 비용을 늘리는 장치다.
          </p>

          <p className="leading-7">
            가상의 나라에서 행정부가 법원의 영장 없이 언론사 문을 90일 닫는 명령
            <strong> E</strong>를 냈다고 하자. 헌법에는 “언론사 폐쇄에는 사전 영장이 필요하다”고 적혀 있지만 이 문장만으로 경찰이 멈추지는 않는다.
          </p>

          <p className="leading-7">
            법원이 E를 무효라고 판정하고, 공무원이 집행을 보류하고, 언론과 야당이 같은 위반을 알리고, 유권자가 정치적 책임을 물을 수 있을 때 비로소 글자가 제약으로 이어진다.
          </p>

          <p className="leading-7">
            그러면 곧바로 꼬리 질문이 붙는다. 행정부가 경찰과 예산을 쥐고 있는데 왜 다른 기관의 판정을 따를까? E 하나를 끝까지 따라가면 공통 신호, 기능 배분, 상호 견제, 위헌심사, 개정 문턱이 어디에서 제동을 걸고 언제 실패하는지가 드러난다.
          </p>
        </div>

        <ContentBoundary article="constitutionalism-and-separation" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            붙들고 갈 물음은 하나다. <strong>집행력을 갖지 않은 문서가 어떻게 집행력을 가진 쪽을 제약하는가</strong>?
          </p>

          <p className="leading-7">
            먼저 그 작동 원리를 보고, 권력을 기능으로 나누는 장치와 나눈 것들이 서로 막게 하는 장치, 바꾸기 어렵게 굳히는 장치로 넘어간다. 마지막에는 이 장치들이 어디까지 통하는지 따진다.
          </p>

          <p className="leading-7">
            대통령제와 의원내각제가 이 권한들을 구체적으로 어떻게 배분하는지는 다음 글{" "}
            <Link to="/politics/constitution/government-forms">
              정부 형태
            </Link>
            의 몫이고, 여기서는 형태와 무관한 공통 구조만 본다.
          </p>
        </div>
      </section>

      <section id="why-paper-binds" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 1. 무엇이 위반인지 모두에게 알리는 같은 신호
        </h2>
        <PaperBindsViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            E를 본 기자 한 명은 다른 사람들이 침묵할까 두렵고, 공무원 한 명은 혼자 집행을 거부했다가 징계를 받을 수 있다. 각자 위반이라고 생각해도 남의 판단과 행동을 모르면 먼저 나서기 어렵다. 개인의 불만과 집단의 제동 사이에 <strong> 조정 문제</strong>가 끼어 있는 것이다.
          </p>

          <p className="leading-7">
            여기서 헌법이 할 일이 생긴다. 어디까지가 허용이고 어디부터가 위반인지를 미리 문서로 못 박아 두면, 선을 넘는 순간 모두가 같은 시점에 같은 판단을 하게 된다. 제각각이던 불만이 하나의 공통 신호로 바뀌는 셈이다.
          </p>

          <p className="leading-7">
            그러니 지배자가 물러설 유인은 문서를 존중하는 마음에만 있지 않다. 선을 넘었다가는 법원·공무원·언론·야당·유권자의 대응이 한 사건에 몰릴 위험이 커지기 때문이다.
          </p>

          <p className="leading-7">
            헌법의 구속력은 종이 자체가 아니라 그 종이가 도울 수 있는 조정 효과에서, 그리고 실제로 대응할 수 있는 독립 기관·정보·집행 능력에서 나온다.
          </p>

          <p className="leading-7">
            이 설명은 예측도 하나 내놓는다. 선이 모호하면 구속력이 약해진다는 것이다. 무엇이 위반인지 사람마다 다르게 읽으면 같은 시점에 같은 판단이 모이지 않고, 선을 넘어도 큰일이 생기지 않는다.
          </p>
        </div>

        <TermBreakdown
          title="이 설명이 맞다면 따라 나오는 것들"
          items={[
            {
              term: "선은 뚜렷할수록 세다",
              description:
                "해석이 갈리지 않는 조항일수록 위반 여부가 한 번에 공유되니 구속력도 크다. 임기 제한이나 선거 주기처럼 날짜와 숫자로 적힌 조항이 대표적이다.",
              example:
                "임기 연장은 누가 봐도 위반이라 판단이 갈리지 않지만, '공공복리를 위한 제한'은 읽는 사람마다 다르다.",
              boundary:
                "뚜렷함이 좋기만 한 것은 아니다. 상황이 바뀌어도 조정할 여지가 없어져 다른 문제를 만든다.",
            },
            {
              term: "공개성이 필요하다",
              description:
                "내용을 모두가 알아야 하고 위반이 일어났다는 사실도 널리 알려져야 조정이 일어난다. 공포 절차와 언론의 존재가 구속력의 조건인 까닭이다.",
              example:
                "같은 조항이라도 위반 사실이 알려지지 않으면 저항이 조직되지 않는다.",
              boundary:
                "알려진다고 반드시 저항이 일어나는 것은 아니다. 조정은 가능해질 뿐 보장되지는 않는다.",
            },
            {
              term: "누가 선을 판정하느냐가 중요해진다",
              description:
                "위반 여부를 공적으로 선언하는 자리가 있으면 조정이 훨씬 쉬워지는데, 위헌심사 기관이 그 역할을 맡는다.",
              example:
                "법원이 위헌이라고 선언하면 각자 판단하던 사람들이 하나의 판정을 공유하게 된다.",
              boundary:
                "그 기관 자체가 포섭되면 신호가 오히려 위반을 정당화하는 쪽으로 쓰일 수 있다.",
            },
          ]}
        />

        <CitationBlock
          source="Barry R. Weingast · The Political Foundations of Democracy and the Rule of Law (APSR 91:2, 1997)"
          citeKey={1}
          href="https://www.cambridge.org/core/journals/american-political-science-review/article/political-foundations-of-democracy-and-the-rule-of-the-law/564FB92EE1808897FD0041E25289CF1F"
        >
          <p><strong>문제:</strong> 국가가 강제력을 쥐는데도 정치적 한계를 지킬 유인이 어떻게 생기는지 설명한다.</p>
          <p><strong>기여:</strong> 시민이 권리 침해에 대응하는 일을 분산된 조정 문제로 모델링하고, 한계 준수가 스스로 유지되는 균형이어야 한다는 틀을 제시한다.</p>
          <p><strong>전제:</strong> 시민이 국가 행동을 허용·위반으로 분류하고 다른 사람의 대응 가능성을 고려할 수 있다고 둔다.</p>
          <p><strong>근거 범위:</strong> 이 절의 “공개된 선이 공통 초점이 될 수 있다”는 이론적 경로다.</p>
          <p><strong>말하지 않는 것:</strong> 조항 하나가 자동으로 저항을 만들거나 모든 나라에서 같은 효과를 낸다고 입증하지 않는다.</p>
        </CitationBlock>
      </section>

      <section id="separation" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 2. 규칙·집행·판정을 한 손에 두지 않기
        </h2>
        <SeparationRoutesViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            E를 만든 행정부가 영장 발부와 최종 위헌 판정까지 독점한다면 “영장이 없었다”는 신호는 제동으로 이어지기 어렵다. 자기 행동의 허용 범위를 자기가 최종 결정하기 때문이다. 규칙 만들기, 집행하기, 다툼 판정하기를 서로 다른 책임 경로에 두는 이유가 여기에 있다.
          </p>

          <p className="leading-7">
            그렇게 갈라낸 셋이 일반적인 규칙을 정하는 입법, 개별 사안에 그 규칙을 적용해 실행하는 행정, 다툼이 생겼을 때 규칙에 맞는지 판정하는 사법이다.
          </p>

          <p className="leading-7">
            모든 나라에서 사람이 절대 겸직하지 못한다는 뜻은 아니어서, 의원내각제처럼 입법 다수와 행정부가 인적으로 겹치는 체계도 있다. 관건은 한 행위자가 규칙 제정·집행·최종 판정을 아무 독립 제약 없이 모두 독점하지 못하게 기능과 책임 경로를 배분하는 데 있다.
          </p>

          <p className="leading-7">
            나누는 것만으로도 얻는 게 있다. 하나를 장악해도 나머지를 통해 제동이 걸리니, 권력을 남용하려면 여러 기관을 한꺼번에 장악해야 한다. 비용이 올라가고 그 과정이 눈에 띄는 만큼 앞에서 본 신호가 켜질 시간이 생긴다.
          </p>
        </div>

        <CitationBlock
          source="Publius · The Federalist No. 51 (1788년 2월 8일)"
          citeKey={2}
          href="https://avalon.law.yale.edu/18th_century/fed51.asp"
        >
          권력분립의 근거를 사람의 덕성이 아니라 제도적 이해관계에서 찾은
          글이다. &ldquo;야심은 야심으로 맞서게 해야 한다&rdquo;고 적고, 각
          부서를 맡은 사람에게 다른 부서의 침범에 저항할 헌법적 수단과 개인적
          동기를 함께 주는 것이 권력 집중에 대한 큰 안전장치라고 말한다. 이
          글의 부품 2와 부품 3이 이 구도에서 나온다. 다만 18세기의 특정 헌법안을
          옹호하려고 쓴 정치 문헌일 뿐, 여기 제시된 설계가 실제로 권력 집중을
          얼마나 막았는지 따진 실증 연구는 아니다.
        </CitationBlock>
      </section>

      <section id="checks" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 3. 나누기만으로 모자라 쥐여 주는 제동 수단
        </h2>
        <ShortExplainer spec={CHECKS_HEAD_SHORT} />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            기능만 갈라 놓으면 각자 자기 영역에서 마음대로 하게 된다. 그래서 서로의 결정에 끼어들 수단을 쥐여 주는데, 거부권·동의 요건·탄핵·위헌심사가 그런 장치다. 이제 한쪽이 무언가를 하려면 다른 쪽의 승인이 필요하다.
          </p>

          <p className="leading-7">
            E 사례라면 의회는 행정부 권한의 법적 근거를 정하고 법원은 영장 없는 명령을 심사한다. 의회가 예산·조사·탄핵 같은 수단으로 책임을 물을 수도 있다. 다만 이 수단은 나라마다 다르며, 어느 하나가 모든 체계에 반드시 있는 것은 아니다.
          </p>

          <p className="leading-7">
            장치들의 효과를 한 마디로 줄이면 <strong>바꿀 수 있는 것이 줄어든다</strong>는 말이 된다. 승인해야 하는 사람이 늘수록 모두가 동의하는 변경안의 범위가 좁아지고, 어느 지점부터는 아무것도 바꿀 수 없게 된다.
          </p>

          <p className="leading-7">
            남용을 막는 바로 그 장치가 정상적인 변경도 막는다. 서로 다른 두 문제가 아니라 같은 성질의 두 얼굴인데, 아래 계산이 그 점을 드러낸다.
          </p>
        </div>

        <ExplainedFormula
          question="승인이 필요한 사람이 늘어나면 바꿀 수 있는 정책은 어떻게 줄어드는가?"
          idea="거부권자는 저마다 현재 상태보다 자기에게 나은 안에만 동의한다. 정책을 하나의 축 위에 놓으면 그 조건은 현상유지보다 자기 이상점에 가까운 구간이 되는데, 통과하려면 모든 거부권자의 구간에 한꺼번에 들어야 한다. 통과 가능한 영역이 구간들의 교집합인 이유다."
          formula={String.raw`W(q) = \bigcap_{i=1}^{n} \{\, x : |x - x_i| < |q - x_i| \,\}`}
          annotatedFormula={String.raw`W(q) = \bigcap_{i=1}^{n} \underbrace{\{\, x : |x - x_i| < |q - x_i| \,\}}_{i\text{가 현상유지보다 낫다고 보는 구간}}`}
          operations={[
            {
              expression: String.raw`|x - x_i| < |q - x_i|`,
              annotation: [
                "새 안이 현상유지보다 자기 이상점에 더 가까운지를 두 거리의 비교로 쓴다.",
                "부등식이라 딱 같은 거리인 안은 동의하지 않는 쪽으로 본다.",
              ],
            },
            {
              expression: String.raw`\bigcap_{i=1}^{n}`,
              annotation: [
                "한 사람이라도 반대하면 통과되지 않으니 합집합이 아니라 교집합이다.",
                "거부권자를 한 명 늘릴 때마다 구간은 좁아지거나 그대로일 뿐 넓어지지는 않는다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`x_i`,
              name: "거부권자 i의 이상점",
              description:
                "그 사람이 가장 원하는 정책 위치, 곧 정책을 하나의 축으로 단순화했을 때의 좌표.",
            },
            {
              symbol: String.raw`q`,
              name: "현상유지",
              description:
                "아무것도 바꾸지 않았을 때의 정책 위치이며 모든 비교의 기준점이다.",
            },
            {
              symbol: String.raw`W(q)`,
              name: "통과 가능 영역",
              description:
                "모든 거부권자가 현상유지보다 낫다고 보는 안들의 집합이다. 비어 있으면 어떤 변경도 통과되지 않는다.",
            },
          ]}
          assumptions={[
            "정책을 하나의 축 위에 놓을 수 있다고 둔다. 축이 둘 이상이면 교집합의 모양이 훨씬 복잡해진다.",
            "각 거부권자의 선호가 자기 이상점에서 좌우 같은 속도로, 멀어질수록 나빠진다고 둔다.",
            "거래나 연계가 없다고 둔다. 다른 사안과 묶어 주고받으면 여기서 막히는 안도 통과될 수 있다.",
          ]}
          interpretation="거부권자가 둘이고 이상점이 각각 5와 7인데 현상유지가 6이라고 하자. 첫째는 5까지의 거리가 6에서 5까지보다 짧은 곳, 곧 4보다 크고 6보다 작은 곳을 원하고 둘째는 7까지의 거리가 6에서 7까지보다 짧은 곳, 곧 6보다 크고 8보다 작은 곳을 원한다. 두 구간이 겹치지 않아 통과 가능 영역이 비니 아무것도 바꿀 수 없다. 여기서 읽어야 할 것은 교착이 누구의 고집 때문이 아니라 현상유지의 위치 때문에 생긴다는 점이다. 거부권자가 많으면 언제나 교착이라는 결론으로 읽어서는 안 된다. 현상유지가 모든 이상점의 바깥에 있으면 거부권자가 아무리 많아도 함께 옮길 여지가 남기 때문이다."
        />

        <VetoPlayerViz />

        <CitationBlock
          source="George Tsebelis · Decision Making in Political Systems (BJPS 25:3, 1995)"
          citeKey={3}
          href="https://www.cambridge.org/core/journals/british-journal-of-political-science/article/abs/decision-making-in-political-systems-veto-players-in-presidentialism-parliamentarism-multicameralism-and-multipartyism/5E1E9DBFB4106517287328AEE1879A1E"
        >
          <p><strong>문제:</strong> 대통령제·의원내각제·단원제·양원제처럼 이름이 다른 체계를 정책 변경 능력이라는 같은 기준으로 비교한다.</p>
          <p><strong>기여:</strong> 현상유지를 바꾸려면 동의가 필요한 개인·집단을 거부권자로 정의하고, 수·입장 차이·집단 내부 응집성이 정책 안정과 연결되는 틀을 제시한다.</p>
          <p><strong>전제:</strong> 이 글의 계산은 한 정책 축, 단봉 선호, 사안 간 거래 없음, 나열된 행위자의 만장일치를 단순 가정한다.</p>
          <p><strong>근거 범위:</strong> 승인 구간의 교집합이 넓어지지 않는다는 비교정태를 설명하는 데 쓴다.</p>
          <p><strong>말하지 않는 것:</strong> 거부권자가 많으면 반드시 좋은 제도이거나 반드시 교착한다는 결론은 아니다.</p>
        </CitationBlock>

        <div id="judicial-review" className="scroll-mt-20">
          <h3 className="mb-4 mt-12 text-xl font-bold">
            뽑히지 않은 기관이 선출된 결정을 뒤집어도 될까
          </h3>
          <JudicialLayerViz />

          <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            견제 장치 가운데 위헌심사는 성격이 다르다. 선거로 뽑히지 않은 소수가 다수의 대표가 만든 법을 무효로 만들기 때문이다. 다수결로 정한 것을 다수결로 뽑히지 않은 쪽이 뒤집으니 긴장이 생길 수밖에 없다.
          </p>

          <p className="leading-7">
            이 긴장은 흔히 층을 나누어 푼다. 지금의 다수가 정한 것을 뒤집는 근거는 더 앞선 시점의 더 큰 합의, 곧 헌법이라는 설명이다. 여기서 심사 기관은 자기 뜻을 관철하는 곳이 아니라 그 합의를 대신 읽는 자리다.
          </p>

          <p className="leading-7">
            그런데 이 답에는 조건이 붙는다. 헌법의 선이 읽는 사람에 따라 크게 달라지지 않아야 한다. 해석의 폭이 넓어질수록 그 기관은 합의를 읽는 자리보다 스스로 정하는 자리에 가까워지고, 부품 1의 신호도 함께 흐려진다.
          </p>

          <p className="leading-7">
            위헌심사의 형식도 하나가 아니다. 일반 법원이 사건마다 심사하는 체계가 있고 별도 헌법재판기관이 집중 심사하는 체계가 있는가 하면, 의회가 최종 책임을 더 크게 지는 체계도 있다.
          </p>

          <p className="leading-7">
            어느 쪽에서든 던져야 할 물음은 같다. “누가 E를 어떤 절차와 근거로 무효화하고, 그 판정을 누가 실제로 집행하는가”이다.
          </p>
        </div>

          <CitationBlock
            source="Alexander Hamilton · The Federalist No. 78 (1788)"
            citeKey={4}
            href="https://avalon.law.yale.edu/18th_century/fed78.asp"
          >
            <p><strong>문제:</strong> 법원이 입법부가 만든 법률보다 헌법을 우선해 판단하는 일을 어떻게 정당화할지 논증한다.</p>
            <p><strong>기여:</strong> 헌법을 상위의 선행 의사, 법률을 하위의 후행 의사로 놓고 충돌 시 법원이 전자를 적용해야 한다는 방어 논리를 제시한다.</p>
            <p><strong>전제:</strong> 법원이 정치적 의지보다 법적 판단을 행사하고 다른 부문으로부터 충분히 독립적이라고 둔다.</p>
            <p><strong>근거 범위:</strong> 미국 헌법 비준을 옹호한 18세기 정치 문헌의 위헌심사 정당화다.</p>
            <p><strong>말하지 않는 것:</strong> 모든 국가의 심사 제도나 법원의 실제 독립성을 실증한 연구가 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="entrenchment" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 4. 바꾸기 어려울수록 지켜지고 굳는다
        </h2>
        <AmendmentGatesViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            마지막 장치는 헌법 자체를 바꾸기 어렵게 만드는 것이다. 일반 법률은 과반으로 바꿀 수 있어도 헌법에는 훨씬 높은 문턱을 둔다. 특별다수, 여러 기관의 동의, 국민투표, 기간을 두고 두 번 의결하기 같은 방식이 쓰인다.
          </p>

          <p className="leading-7">
            왜 필요할까? 바꾸기 쉬우면 힘을 쥔 쪽이 제약부터 없앤 뒤 원하는 일을 하면 되기 때문이다. 문턱을 높여 그 우회로를 막아야 부품 1의 선이 실제로 선 노릇을 한다.
          </p>

          <p className="leading-7">
            대가는 견제에서 본 것과 닮았지만 계산까지 같지는 않다. 여러 기관·지역·국민투표의 동의를 더 요구하면 별도 거부 지점이 늘 수 있고, 한 의회 안에서 과반을 3분의 2로 높이면 집단 내부의 승인 규칙이 더 엄격해진다.
          </p>

          <p className="leading-7">
            둘 다 통과를 어렵게 하지만 “거부권자 한 명 추가”와 “정족수 상향”을 같은 변수로 취급해서는 안 된다. 너무 어려워지면 고쳐야 할 것도 못 고치고, 압력은 개정 대신 해석 변경이나 조문 무시로 빠져나간다.
          </p>
        </div>

        <AlgorithmBlock
          title="어떤 변경이 통과될 수 있는지 판정하는 절차"
          input={[
            "정책 축과 현상유지 위치 q",
            "거부권을 가진 행위자 목록과 각자의 이상점",
            "요구되는 정족수: 각 단계에서 누구의 동의가 필요한가",
          ]}
          steps={[
            {
              code: "거부권자를 빠짐없이 나열한다. 형식적 동의권만 있는 자리도 포함한다.",
              note: "목록에서 빠진 행위자가 실제 교착의 원인인 경우가 많다. 상원·대통령·헌법재판소·지방정부가 각각 거부권자일 수 있다.",
            },
            {
              code: "각 거부권자 i에 대해 승인 구간을 구한다: q와 2·x_i − q 사이.",
              note: "현상유지보다 자기 이상점에 가까운 구간으로, 이상점을 중심으로 q를 반사한 지점까지다.",
            },
            {
              code: "모든 구간의 교집합을 구한다.",
              note: "한 명이라도 반대하면 끝이라 교집합을 쓴다. 여기서 비면 다음으로 넘어갈 필요가 없다.",
            },
            {
              code: "교집합이 비면 '현상유지 고착'으로 판정하고, 비지 않으면 그 구간이 실현 가능한 변경 범위다.",
              note: "교착이 확인되면 원인을 따로 봐야 한다. 거부권자 수 때문인지, 현상유지가 이상점들 사이에 있기 때문인지에 따라 해법이 다르다.",
            },
            {
              code: "교착이면 우회 경로를 점검한다: 사안 묶기, 해석 변경, 정족수 자체의 변경, 조문 무시.",
              note: "제도가 막아도 압력은 사라지지 않고 다른 통로로 나온다. 어느 통로로 나오는지가 그 체제의 성격을 드러낸다.",
            },
          ]}
          output="실현 가능한 변경의 범위, 또는 교착이라는 판정과 그 원인 및 압력이 빠져나갈 통로 목록"
        />

        <ProgressiveDetail
          title="문턱을 얼마나 높여야 적당할까?"
          preview="한쪽 끝에는 제약이 사라지는 위험이, 다른 끝에는 고칠 수 없어 무시당하는 위험이 있다."
        >
          <p className="leading-7">
            문턱이 낮으면 헌법은 일반 법률과 다를 바 없어진다. 힘을 쥔 쪽이 제약부터 고치고 원하는 일을 하면 그만이라, 부품 1에서 말한 선이 선 노릇을 못 한다.
          </p>
          <p className="leading-7">
            너무 높으면 거꾸로 탈이 난다. 사회가 크게 바뀌어 조문이 현실과 어긋나도 고칠 수 없으니 실제 운용이 조문과 따로 놀기 시작한다. 조문을 지키지 않는 것이 관행으로 굳으면 다른 조문의 구속력까지 약해진다.
          </p>
          <p className="leading-7">
            그래서 부분마다 다른 문턱을 두는 헌법도 있다. 통치 구조는 상대적으로 고치기 쉽게 두고 기본권의 핵심은 더 높은 문턱이나 개정 금지로 묶는 식이다. 무엇을 어느 층에 둘지가 곧 그 사회가 무엇을 흔들리지 않게 하고 싶은지에 대한 답이다.
          </p>
        </ProgressiveDetail>

        <CitationBlock
          source="Venice Commission · Report on Constitutional Amendment · CDL-AD(2010)001"
          citeKey={5}
          href="https://www.venice.coe.int/webforms/documents/default.aspx?pdffile=CDL-AD%282010%29001-e"
        >
          <p><strong>문제:</strong> 여러 국가의 헌법 개정 절차와 민주적 정당성·안정성 사이의 긴장을 비교한다.</p>
          <p><strong>기여:</strong> 의회 특별다수, 반복 의결, 국민투표와 여러 기관 참여처럼 서로 다른 개정 장치를 국가별로 정리한다.</p>
          <p><strong>전제:</strong> 법문상의 절차와 실제 정치 운용을 구분해 읽어야 한다.</p>
          <p><strong>근거 범위:</strong> 개정 문턱이 하나의 보편 공식이 아니라 여러 절차 조합이라는 비교 근거다.</p>
          <p><strong>말하지 않는 것:</strong> 어느 한 문턱이 모든 국가와 모든 조항에 최적이라고 판정하지 않는다.</p>
        </CitationBlock>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          조문이 같으면 제약도 같을까
        </h2>
        <ShortExplainer spec={BOUNDARY_HEAD_SHORT} />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            지금까지의 논리는 모두 부품 1에 얹혀 있다. 헌법이 구속력을 갖는 까닭은 위반 신호가 공유되고 그 신호에 반응할 수 있어서다. 이 조건이 없으면 같은 조문도 종이로 남는다.
          </p>

          <p className="leading-7">
            앞 글에서 본 국가 능력이 여기서 다시 걸린다. 정보와 집행이 닿지 않는 지역에서는 조문이 무엇이든 실제 운용이 달라진다. 제도를 비교할 때 조문만 봐서는 안 되는 이유가 두 글에서 같은 모양으로 나온 셈이다.
          </p>

          <p className="leading-7">
            여기까지가 형태와 무관한 공통 구조다. 실제 헌법들은 이 장치들을 저마다 다르게 조합하는데, 특히 입법과 행정을 한 덩어리로 묶느냐 따로 뽑느냐에 따라 앞에서 본 거부권자 목록부터 달라진다.
          </p>

          <p className="leading-7">
            다음 글{" "}
            <Link to="/politics/constitution/government-forms">
              정부 형태
            </Link>
            에서 그 두 갈래를 본다. 같은 권력분립 원칙에서 왜 전혀 다른 두 체계가 나오고, 각각 어떤 교착과 어떤 위험을 안는지가 거기서 다룰 물음이다.
          </p>
        </div>
      </section>
    </div>
  );
}
