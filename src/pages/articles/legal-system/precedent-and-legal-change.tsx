import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import DistinguishingTestViz from "./precedent-and-legal-change/viz/DistinguishingTestViz";
import JurisdictionForceViz from "./precedent-and-legal-change/viz/JurisdictionForceViz";
import OverrulingThresholdViz from "./precedent-and-legal-change/viz/OverrulingThresholdViz";
import PrecedentChainViz from "./precedent-and-legal-change/viz/PrecedentChainViz";
import RetroactivityTimelineViz from "./precedent-and-legal-change/viz/RetroactivityTimelineViz";
import { FOUR_QUESTIONS_SHORT } from "./precedent-and-legal-change/viz/four-questions.shorts";
import { WHAT_BINDS_SHORT } from "./precedent-and-legal-change/viz/what-binds.shorts";

/** 앞 사건의 이유가 다음 사건에서 어떤 힘을 갖고, 어떻게 바뀌는지 설명한다. */
export default function PrecedentAndLegalChangeArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          판례는 지난 답을 복사하는 장치가 아니다
        </h2>
        <PrecedentChainViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            판례는 앞 사건의 결론을 새 사건에 그대로 붙이는 장치가 아니다. 앞
            결론에 꼭 필요했던 법적 이유를 꺼낸 다음, 새 사건의 중요한 사실이
            그 이유의 사정거리 안에 들어오는지를 확인한다.
          </p>
          <p className="leading-7">
            공원에 차량 출입을 금지한 조항이 있고, 첫 사건에서 전동 킥보드가
            금지 대상이라는 판단이 나왔다고 해 보자. 다음에는 환자를 태운
            구급차가 들어온다. &ldquo;둘 다 동력으로 움직인다&rdquo;는 공통점만
            보고 같은 답을 내도 될까?
          </p>
          <p className="leading-7">
            중요한 사실이 같으면 앞 이유를 따르고, 목적과 직접 연결된 사실이 다르면 앞 판례를 부정하지 않은
            채 구별할 수 있다. 앞 이유 자체를 더는 유지하지 않겠다면 이야기가
            달라지는데, 판례를 뒤집는 별도의 문턱을 넘어야 한다.
          </p>
        </div>

        <ContentBoundary article="precedent-and-legal-change" />
      </section>

      <section id="what-binds" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          다음 사건으로 넘어가는 것은 결론에 필요했던 이유다
        </h2>
        <ShortExplainer spec={WHAT_BINDS_SHORT} />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            &ldquo;원고 승소&rdquo;나 &ldquo;킥보드 출입 금지&rdquo; 같은 주문만
            읽어서는 그 답이 다음 사건의 어디까지 미치는지 알 수 없다. 법원이
            어떤 법적 질문에 답했는지, 그 답에 어떤 사실이 꼭 필요했는지를 함께
            읽어야 한다.
          </p>
          <p className="leading-7">
            영미법에서는 결론을 지탱하는 핵심 이유를 보통{" "}
            <strong>판결 이유</strong> 또는 <strong>ratio decidendi</strong>라
            부르고, 결론에 필요하지 않았던 설명은 <strong>방론</strong> 또는{" "}
            <strong>obiter dictum</strong>이라 부른다. 다만 실제 판결문의 문장에
            이런 이름표가 붙어 나오지는 않아서, 무엇이 꼭 필요했는지부터가 뒤
            사건의 쟁점이 되기도 한다.
          </p>
          <p className="leading-7">
            그래서 &ldquo;그 문장을 빼도 같은 결론이 나올까?&rdquo;는 첫 질문으로는
            좋지만 자동 판별식은 아니다. 판결이 답한 법적 질문과 중요한 사실,
            법원이 내놓은 규칙을 한데 놓고 좁혀 읽어야지, 넓은 한 문장만 떼어
            내면 판례가 실제 사건보다 멀리 뻗는 잘못이 생긴다.
          </p>
        </div>

        <TermBreakdown
          title="판결문에서 세 층을 갈라 읽기"
          items={[
            {
              term: "결론",
              description: "그 사건에서 누가 무엇을 얻거나 잃었는지를 말한다.",
              example: "전동 킥보드 운전자에 대한 출입 제한 처분이 적법하다고 판단했다.",
              boundary: "당사자와 사실이 다른 다음 사건에 결론만 그대로 붙일 수는 없다.",
            },
            {
              term: "결론에 필요한 이유",
              description: "법적 질문에 답하면서 결론을 지탱한 규칙과 중요한 사실이다.",
              example: "개인 이동용 동력 장치가 보행자 충돌 위험을 만든다는 점이 금지 목적과 연결됐다.",
              boundary: "필요한 이유가 정확히 어디까지 넓은지는 뒤 사건에서 다시 다툴 수 있다.",
            },
            {
              term: "곁들인 설명",
              description: "결론을 이해하는 데 도움이 되지만 그 결론에는 없어도 되었던 말이다.",
              example: "공원에는 어떤 동력 장치도 절대 들어와서는 안 된다는 넓은 언급이 붙었다.",
              boundary: "구속력과 설득력은 다르다. 방론도 뒤 법원을 설득할 수는 있다.",
            },
          ]}
        />

        <CitationBlock
          source="Stanford Encyclopedia of Philosophy · Precedent and Analogy in Legal Reasoning"
          citeKey={1}
          href="https://plato.stanford.edu/entries/legal-reas-prec/"
        >
          판례의 구속 부분과 방론, 구별의 구조를 정리한 철학 백과 항목이다. 이
          구분은 영미법의 전형적인 설명에 가까우며, 모든 나라가 판례의 효력을
          같은 방식으로 정한다는 뜻은 아니다.
        </CitationBlock>
      </section>

      <section id="why-follow" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          판례의 힘: 나라, 법원 위계, 같은 사건인지에 따라 다르다
        </h2>
        <JurisdictionForceViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            &ldquo;판례는 법원을 구속한다&rdquo;는 문장은 너무 넓다. 한국의
            파기환송 사건, 미국 연방법원의 수직적 선례구속, 영국 대법원이 자기
            종전 결정을 다루는 방식에는 서로 다른 규칙이 적용된다.
          </p>
          <p className="leading-7">
            앞 판단을 따르는 이유로는 같은 사안을 같게 다루는 것, 형성된 기대를 지키는 것, 결과를 내다볼 수 있게 하는 것, 법원이 법을 다듬게 하는 것이 흔히 꼽힌다.
          </p>
          <p className="leading-7">
            한국 법원조직법 제8조는 상급법원의 판단이 <strong>해당 사건</strong>의
            하급심을 기속한다고 정한다. 이와 별도로 대법원은 한 판결에서,
            대법원 판례가 유사 사건의 하급심에 법령 해석·적용의 일반적 기준을
            제시한다고 설명했다. 같은 사건의 환송 기속력과 다른 유사 사건에서
            판례가 하는 일은 한 문장으로 합칠 수 없다.
          </p>
          <p className="leading-7">
            미국 연방법원에서는 하급법원이 같은 관할의 상급법원 판례를 따르는
            수직 관계와 법원이 자기 판례를 존중하는 수평 관계를 구분한다. 영국
            대법원은 종전 최고법원 결정을 보통 구속적인 것으로 다루면서도 옳다고
            보일 때는 이탈할 수 있는데, 확실성과 일관성 때문에 그 권한을 매우
            신중하게 쓴다고 밝힌다.
          </p>
        </div>

        <CitationBlock
          source="대한민국 법원조직법 제7조·제8조와 대법원 2022. 5. 12. 선고 2018다248626 전원합의체 판결"
          citeKey={2}
          href="https://www.law.go.kr/LSW/precInfoP.do?mode=0&precSeq=234931"
        >
          제8조는 해당 사건의 하급심 기속력을 정하고, 제7조 제1항 제3호는 기존
          대법원 해석 의견을 바꿀 필요가 있을 때 전원합의체가 심판하도록 한다.
          대법원은 이 판결에서 대법원 판례가 유사 사건에 일반적인 해석 기준을
          제시한다고 설명했다.
        </CitationBlock>

        <CitationBlock
          source="Congressional Research Service · The Supreme Court’s Overruling of Constitutional Precedent"
          citeKey={3}
          href="https://www.congress.gov/crs_external_products/R/PDF/R45319/R45319.4.pdf"
        >
          미국 연방법원의 수직·수평 선례구속을 구분하고, 연방대법원이 헌법 판례를
          바꿀 때 쓰는 비배타적 요소를 정리한 공식 의회조사국 보고서다.
        </CitationBlock>

        <CitationBlock
          source="UK Supreme Court Practice Directions 4.7 · Practice Statement (Judicial Precedent)"
          citeKey={4}
          href="https://www.supremecourt.uk/how-to-appeal/practice-directions"
        >
          영국 대법원은 1966년 Practice Statement가 지금의 대법원에서도 효력을
          갖는 확립된 법리라고 설명한다. 종전 결정을 떠날 수는 있지만 확실성과
          일관성 때문에 매우 신중해야 한다는 최근 판결의 설명도 함께 확인된다.
        </CitationBlock>
      </section>

      <section id="distinguishing" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          중요한 사실이 다를 때: 뒤집지 않고 구별하기
        </h2>
        <DistinguishingTestViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            구별은 &ldquo;이번에는 마음에 들지 않으니 예외&rdquo;라고 말하는
            기술이 아니다. 새 사건의 차이가 앞 판례의 이유와 왜 직접 관련되는지를
            보여 주는 작업이다.
          </p>
          <p className="leading-7">
            킥보드 사건에 필요했던 이유가 개인 이동과 보행자 위험이었다면, 환자를
            옮기는 구급차는 목적부터 다르다. 이 차이 때문에 앞 이유가 구급차까지
            닿지 않는다고 설명하면, 앞 판례를 유지하면서 적용 범위를 좁힐 수
            있다.
          </p>
          <p className="leading-7">
            반대로 색상이나 제조사처럼 판결 이유와 무관한 차이를 내세운다면,
            사실상 판례를 피하면서 구별이라고 부르는 셈이다. 구별이 거듭되어
            예외가 원칙보다 길어지면 지금의 규칙이 무엇인지 예측하기 어려워지고,
            그때는 판례 자체를 정리할 필요가 커진다.
          </p>
          <p className="leading-7">
            미국 의회조사국 보고서도, 법원은 앞 사건의 법이나 사실을 구별하거나
            판시 범위를 제한해서 판례를 뒤집을지 정하지 않고도 눈앞의 사건을
            해결할 수 있다고 설명한다. 중요한 것은 붙인 이름이 아니라 앞 이유를
            여전히 인정하는가다.
          </p>
        </div>
      </section>

      <section id="when-to-overrule" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          판례를 바꾸려면 틀렸다는 생각만으로는 모자라다
        </h2>
        <OverrulingThresholdViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            판례 변경은 앞 판례의 이유 자체를 더는 유지하지 않는 일이라서
            구별보다 파장이 크다. 새 재판부가 다른 답을 선호한다는 이유만으로
            바꾼다면, 재판부가 바뀔 때마다 법도 흔들린다.
          </p>
          <p className="leading-7">
            미국 연방대법원의 헌법 판례를 정리한 의회조사국 보고서는 이유의 질,
            실제 적용 가능성, 관련 판결들과의 일관성, 판결 뒤에 달라진 사실
            이해, 기존 판단에 대한 신뢰를 비배타적 요소로 든다. 그러면서도 요소의
            완전한 목록이나 고정된 가중치는 없어 결과를 예측하기 어렵다고
            경고한다.
          </p>
          <p className="leading-7">
            영국은 종전 결정을 떠날 권한을 인정하되 신중함을 강조하고, 한국에서는
            기존 대법원 해석 의견을 바꾸는 일이 전원합의체 심판 사항이다. 미국의
            다섯 요소를 한국과 영국에 그대로 넣어 점수를 계산하는 식으로는 실제
            법이 움직이지 않는다.
          </p>
        </div>

        <div id="retroactivity" className="scroll-mt-20">
          <h3 className="mb-4 mt-12 text-xl font-bold">
            바뀐 판단이 과거의 모든 사건을 자동으로 다시 여는 것은 아니다
          </h3>
          <RetroactivityTimelineViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              판례를 바꾼 사건, 아직 재판 중인 비슷한 사건, 이미 확정된 사건은
              서로 다른 시간대에 있다. 그러니 &ldquo;판례가 바뀌었다&rdquo;는 한
              문장만으로는 세 묶음의 결과를 모두 말할 수 없다.
            </p>
            <p className="leading-7">
              새 판단은 우선 그 판단을 만든 현재 사건을 해결한다. 진행 중인 다른
              사건에 얼마나 적용되는지는 해당 국가와 법 분야의 소급효 규칙을
              확인해야 하는데, 미국 연방법만 보아도 직접심이 끝나지 않은 사건과
              이미 확정된 사건을 구분한다.
            </p>
            <p className="leading-7">
              이미 확정된 판결은 판례가 바뀌었다는 것만으로 자동 취소되지 않는다.
              한국 민사소송에서도 확정판결의 효력을 없애려면 법이 정한 재심
              사유가 필요하다는 것이 원칙이다. 형사·헌법·조세처럼 분야가 달라지면
              구제와 소급효 규칙도 달라지므로, &ldquo;유리하면 전부 소급, 불리하면
              전부 장래&rdquo; 같은 한 줄 공식으로 정리해서는 안 된다.
            </p>
          </div>

          <CitationBlock
            source="대법원 2012. 12. 13. 선고 2011다103809 판결 · 확정판결과 재심"
            citeKey={5}
            href="https://www.law.go.kr/LSW/precInfoP.do?precSeq=171783"
          >
            민사 확정판결에는 기판력이 생기며, 그 효력을 배제하려면 재심 사유가
            있는 경우 재심으로 취소를 구하는 것이 원칙이라고 설명한다. 판례
            변경과 확정 사건의 자동 재개를 구분하는 근거다.
          </CitationBlock>
        </div>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          다음 사건에서는 네 질문만 차례로 확인하면 된다
        </h2>
        <ShortExplainer spec={FOUR_QUESTIONS_SHORT} />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            먼저 앞 판결이 답한 법적 질문과 결론에 필요했던 이유를 찾고, 그다음
            새 사건의 중요한 사실이 같은지를 본다. 같으면 해당 법체계와 법원
            위계가 요구하는 힘에 맞춰 따르고, 다르면 그 차이가 이유와 어떻게
            연결되는지를 설명해 구별한다.
          </p>
          <p className="leading-7">
            앞 이유 자체를 버리려 할 때는 누가 어떤 절차로 바꿀 수 있는지,
            유지하는 비용과 바꾸는 비용은 각각 무엇인지를 확인한다. 마지막으로
            따로 볼 것은 새 판단이 현재 사건, 진행 중인 사건, 확정된 사건 가운데
            어디까지 닿는가다.
          </p>
          <p className="leading-7">
            이 흐름을 알고 나면 판례가 &ldquo;외워야 할 결론 모음&rdquo;으로 보이지
            않는다. 이유의 범위를 다음 사건에서 시험해 보고, 필요하면 좁히거나
            정식 절차를 거쳐 바꾸면서 쌓아 가는 체계가 판례다. 다음 글부터는 이
            장치가 실제 권리와 의무를 어떻게 만드는지{" "}
            <Link to="/law/private-law/contract-and-enforceable-promise">계약</Link>
            에서 확인한다.
          </p>
        </div>
      </section>
    </div>
  );
}
