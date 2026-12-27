import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BOUNDARY_FLOW, OPEN_FLOW, PROCEDURE_FLOW, SELECTION_FLOW } from "./settlement-and-access/viz/sections.shorts";
import SettlementRangeViz from "./settlement-and-access/viz/SettlementRangeViz";
import ShadowOfJudgmentViz from "./settlement-and-access/viz/ShadowOfJudgmentViz";
import NoOverlapViz from "./settlement-and-access/viz/NoOverlapViz";
import AccessCostViz from "./settlement-and-access/viz/AccessCostViz";

/** 경보기 분쟁 하나로 합의 범위, 재판 선택, 법의 그림자와 접근 격차를 추적한다. */
export default function SettlementAndAccessArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 break-keep text-2xl font-bold">
          1,200만원을 청구했다고 그 금액이 합의금은 아니다
        </h2>
        <ShortExplainer spec={OPEN_FLOW} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 글의 가상 사건은 이제 민사 분쟁으로 이어진다. H가 물건을 훔친 뒤
            가게 주인 M은 경보기 업체 V가 계약대로 알람을 보내지 않아 손해가
            커졌다고 주장한다. M은 V에게 1,200만원을 요구하지만 V는 자기 책임이
            확실하지 않다며 거절한다. 사건과 숫자는 설명을 위한 가상 사례다.
          </p>
          <p className="leading-7">
            M이 그냥 포기할 수도 있고, 둘이 중간 금액에 합의할 수도 있고,
            법원에서 책임과 금액을 다툴 수도 있다. 어느 쪽으로 갈지는 청구액
            하나로 정해지지 않는다. 승소 전망과 걸리는 시간, 각자의 비용, 증거,
            판결을 실제로 집행할 수 있는지가 함께 작용한다.
          </p>
          <p className="leading-7">
            <strong>
              법은 합의금을 직접 찍어 내는 가격표가 아니라, 재판까지 갔을 때 각
              당사자가 기대할 수 있는 대안값을 바꾸어 협상 범위를 움직인다.
            </strong>{" "}
            그러니 법원에 갈 힘이 약하면 그 대안값도 약해진다.
          </p>
        </div>

        <ContentBoundary article="settlement-and-access" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            여기서 꼬리 질문 둘이 따라 나온다. 재판을 열지 않아도 법이 작동하는
            까닭은 무엇일까? 같은 권리를 가졌는데 자금과 정보가 부족한 쪽은 왜 더
            낮은 금액에 합의하거나 아예 청구하지 못할까?
          </p>
          <p className="leading-7">
            답은 M과 V의 대안값을 한 줄씩 계산하는 데서 시작한다. 그 값이 있어야
            합의 범위가 왜 사라지는지, 재판 기록이 왜 전체 분쟁의 무작위 표본이
            아닌지, 법 규칙이 어떤 길로 협상에 들어오고 접근 장치가 무엇을
            바꾸는지 차례로 따질 수 있다.
          </p>
        </div>
      </section>

      <section id="settlement-range" className="scroll-mt-20">
        <h2 className="mb-6 break-keep text-2xl font-bold">
          합의 범위는 두 사람의 재판 대안값 사이에서 열린다
        </h2>
        <SettlementRangeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            M은 “재판하면 얼마를 받을까?”를 따지고 V는 “재판하면 얼마까지
            물게 될까?”를 따진다. 둘을 같은 방향으로 견주려면 V 자신의 승소
            확률이 아니라, V가 보기에 <em>M의 청구가 받아들여질 확률</em>을 써야
            한다.
          </p>
          <p className="leading-7">
            M은 자기 대안값보다 많이 준다면 합의를 받아들일 수 있고, V는 자기
            대안값보다 적게 낸다면 합의하는 편이 낫다. 그래서 M의 최저선이 V의
            최고선보다 낮을 때에만 둘이 함께 받아들일 금액이 생긴다.
          </p>
        </div>

        <ExplainedFormula
          question="M이 받을 최소 합의금과 V가 낼 최대 합의금은 어떻게 계산할까?"
          idea="판결로 받을 금액 J에 각자가 보는 M의 승소 가능성 p와 시간 할인 d를 곱한다. 거기서 M은 자기 소송부담을 빼고, V는 재판을 피하면 아낄 자기 소송부담을 더한다. 이렇게 나온 두 값은 공정한 가격이 아니라, 각자가 협상을 깨고 재판으로 갈 때의 단순 대안값이다."
          formula={String.raw`R_M=d\,p_MJ-C_M,\qquad R_V=d\,p_VJ+C_V,\qquad R_M\le R_V`}
          annotatedFormula={String.raw`\underbrace{R_M=d\,p_MJ-C_M}_{\text{M의 최소 수락액}},\qquad \underbrace{R_V=d\,p_VJ+C_V}_{\text{V의 최대 지급액}},\qquad \underbrace{R_M\le R_V}_{\text{겹치는 합의 범위가 있음}}`}
          operations={[
            {
              expression: String.raw`d\,p_MJ`,
              annotation: ["M이 보는 승소 가능성으로 판결액을 가중하고", "나중에 받는 돈이라 현재가치로 할인한다."],
            },
            {
              expression: String.raw`d\,p_MJ-C_M`,
              annotation: ["재판으로 기대하는 금액에서 M의 부담을 빼면", "그보다 낮은 제안은 거절할 이유가 생긴다."],
            },
            {
              expression: String.raw`d\,p_VJ+C_V`,
              annotation: ["V가 예상하는 지급액에 재판을 피하면 아낄 부담을 더하면", "그보다 높은 제안은 거절할 이유가 생긴다."],
            },
            {
              expression: String.raw`R_M\le R_V`,
              annotation: ["M의 최저선이 V의 최고선을 넘지 않아야", "둘이 함께 받아들일 수 있는 금액이 있다."],
            },
          ]}
          terms={[
            {
              symbol: String.raw`J`,
              name: "인정될 수 있는 판결액",
              description: "청구서에 적은 1,200만원이 자동으로 인정된다는 뜻은 아니다. 이 단순 사례에서 책임이 인정되면 오가는 금액을 1,200만원으로 고정한 값이다.",
            },
            {
              symbol: String.raw`p_M,\,p_V`,
              name: "각자가 보는 M의 승소 가능성",
              description: "같은 증거를 보고도 M과 V의 평가는 다를 수 있다. 법원이 실제로 판결문에 백분율을 적는다는 뜻은 아니다.",
            },
            {
              symbol: String.raw`d`,
              name: "시간 할인계수",
              description: "판결금이 나중에 지급되는 만큼 현재가치를 줄이는 가상 계수다. 0.90이면 미래의 1원을 지금 0.9원으로 본다.",
            },
            {
              symbol: String.raw`C_M,\,C_V`,
              name: "각자의 소송부담",
              description: "이 예에서는 직접비용과 시간 부담을 같은 백만원 단위로 환산했다고 둔다. 법원이 상대에게 돌려주라고 명하는 소송비용과는 다른 말이다.",
            },
          ]}
          assumptions={[
            "M과 V는 위험에 중립적이어서 돈의 기대값만 비교한다고 둔다.",
            "책임이 인정되면 판결액은 1,200만원으로 같고, 전부 아니면 전무인 한 번의 재판이라고 둔다.",
            "합의 협상 자체의 비용, 변호사 보수의 전가 규칙, 세금, 이자와 항소는 생략한다.",
            "V는 지급 능력이 있고 판결을 집행할 수 있다고 둔다. 회수 가능성이 낮으면 M의 대안값은 더 내려간다.",
            "평판, 선례, 비밀유지, 사과 같은 비금전 목적은 넣지 않는다.",
          ]}
          interpretation="모든 금액의 단위는 백만원이다. J=12, d=0.90에서 M이 승소 가능성을 0.70으로 보고 C_M=3을 부담한다면 R_M=0.90×0.70×12−3=4.56이므로, 단순 모형의 M은 456만원보다 적은 제안을 받느니 재판을 택한다. V가 M의 승소 가능성을 0.60으로 보고 C_V=2를 부담한다면 R_V=0.90×0.60×12+2=8.48이어서, 848만원보다 많이 달라고 하면 V도 재판을 택한다. 두 선 사이인 456만~848만원이 겹치는 구간이다. 이 안에서 어느 금액이 될지는 협상력, 정보, 위험 회피와 절차 규칙이 정한다. 가운데 값이 법적으로 공정한 정답이라는 뜻은 아니다."
        />

        <TermBreakdown
          title="비슷해 보이지만 다른 네 값"
          items={[
            { term: "청구액", description: "M이 요구서나 소장에 적은 금액이다.", example: "M은 1,200만원 전액을 요구한다.", boundary: "청구액이 곧 승소액·기대값·합의금은 아니다." },
            { term: "예상 판결액", description: "책임과 손해가 인정될 가능성으로 재판 결과를 가중한 값이다.", example: "M의 단순 기대 판결액은 0.70×1,200만원이다.", boundary: "실제 법원은 이 예처럼 확률 하나를 곱해 판결하지 않는다." },
            { term: "재판 대안값", description: "시간과 자기 부담까지 따졌을 때, 협상을 깨고 재판하면 남는 값이다.", example: "M의 가상 대안값은 456만원이다.", boundary: "비금전 목적이나 지급불능 위험을 넣으면 값이 달라진다." },
            { term: "합의금", description: "겹치는 범위 안에서 양쪽이 실제로 고른 금액이다.", example: "600만원은 둘의 범위 안이라 가능한 합의지만 유일한 답은 아니다.", boundary: "합의했다는 사실만으로 진실·공정성·자발성이 모두 확인되지는 않는다." },
          ]}
        />
      </section>

      <section id="no-overlap" className="scroll-mt-20">
        <h2 className="mb-6 break-keep text-2xl font-bold">
          합의가 깨지는 까닭은 고집보다 겹치지 않는 대안값일 수 있다
        </h2>
        <NoOverlapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            M이 새 증거를 보고 승소 가능성을 90%로 올려 잡는 사이, V는 60%로
            보던 것을 오히려 30%로 낮춘다고 해 보자. M의 최저선은 올라가고 V의
            최고선은 내려간다. 할인계수·판결액·소송부담을 앞 절 값 그대로
            두면(가정) M의 최저선은 672만원, V의 최고선은 524만원이다. 두 선이
            이렇게 엇갈리면 둘이 함께 받아들일 금액이 없다. 고집을 부리지 않아도
            대안값이 겹치지 않으면 합의는 깨질 수 있다.
          </p>
          <p className="leading-7">
            전망이 갈리는 것이 단순한 낙관 때문만은 아니다. 한쪽만 경보기 로그를
            갖고 있거나, 적용될 계약조항을 서로 다르게 읽거나, 상대가 무엇을
            아는지 모를 수도 있다. 정보가 비대칭이면 상대의 제안 자체를 신호로
            읽게 되어, 둘 다 아낄 소송비용이 있는데도 합의가 막힐 수 있다.
          </p>
          <p className="leading-7">
            그래서 증거 공개, 중립 평가, 조정은 “사이를 좋게 만드는 절차”에
            그치지 않는다. 서로 다른 입력을 좁혀 겹치는 범위를 다시 찾는 장치가
            될 수 있다. 거꾸로 공익적 판결이나 긴급한 금지명령이 필요한 사건이라면
            돈이 겹친다는 이유만으로 끝내는 것이 바람직하지 않을 수도 있다.
          </p>
        </div>
        <CitationBlock source="Lucian A. Bebchuk · Litigation and Settlement under Imperfect Information (RAND Journal of Economics 15, 1984)" citeKey={1} href="https://hls.harvard.edu/bibliography/litigation-and-settlement-under-imperfect-information/">
          이 논문은 불완전한 정보가 소송과 합의 결정을 어떻게 바꾸고 합의를
          어떻게 실패하게 할 수 있는지 모형화한다. 이 글의 숫자 사례는 논문의
          실증값을 옮긴 것이 아니라, 정보 차이 때문에 대안값이 겹치지 않을 수
          있다는 구조를 보이려고 만든 예다.
        </CitationBlock>
      </section>

      <section id="selection" className="scroll-mt-20">
        <h2 className="mb-6 break-keep text-2xl font-bold">
          재판 기록은 전체 분쟁의 축소판이 아니다
        </h2>
        <ShortExplainer spec={SELECTION_FLOW} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            M과 V처럼 대안값이 겹치는 사건은 판결이 나기 전에 끝날 수 있고,
            포기한 청구는 소장조차 남기지 않는다. 그러니 재판이나 항소 기록에
            남는 것은 비용, 정보 차이, 법적 불확실성, 전략적 목적이라는 체를
            거쳐 선택된 사건이다.
          </p>
          <p className="leading-7">
            여기서 안전하게 말할 수 있는 결론은 “재판 사건은 전체 분쟁의 무작위
            표본이 아니다”까지다. 재판 승률이 언제나 50% 근처로
            간다거나 애매한 사건만 남는다고 단정해서는 안 된다. 이해관계의
            비대칭, 정보 구조, 비용 분담, 판정 기준이 달라지면 선택되는 방향도
            달라진다.
          </p>
          <p className="leading-7">
            판례집만 읽고 “현실의 분쟁은 모두 이만큼 애매하다”고 하거나 소송
            승률만 보고 어떤 권리가 강하다고 판단하면 선택효과를 놓친다. 시작조차
            안 된 청구, 중간에 합의한 사건, 조정과 집행의 실패까지 함께 봐야 한다.
          </p>
        </div>
        <CitationBlock source="George L. Priest · Benjamin Klein · The Selection of Disputes for Litigation (Journal of Legal Studies 13, 1984)" citeKey={2} href="https://www.journals.uchicago.edu/doi/10.1086/467732">
          이 논문은 재판까지 간 분쟁과 그전에 합의한 분쟁의 관계를 분석하면서,
          재판 사건만으로 사회 전체의 분쟁을 곧장 추론할 수 없다는 선택 문제를
          제기한다. 널리 알려진 50% 승률 예측은 대칭적 이해관계와 오차 같은 제한된
          조건에서 나온 결과라서 이 글은 일반 법칙으로 쓰지 않는다.
        </CitationBlock>
      </section>

      <section id="shadow" className="scroll-mt-20">
        <h2 className="mb-6 break-keep text-2xl font-bold">
          법 규칙은 재판의 예상 결과를 타고 협상에 들어온다
        </h2>
        <ShadowOfJudgmentViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            경보기 계약의 면책조항을 제한하는 새 판결이 나왔다고 해 보자. M과 V가
            그 판결을 자기 사건과 비슷하다고 받아들이면 M의 승소 전망이나 인정될
            손해액이 올라간다. 그러면 M의 최저선과 V의 최고선이 함께 움직여,
            재판을 실제로 열지 않아도 합의 범위가 달라진다.
          </p>
          <p className="leading-7">
            “법의 그림자 아래에서 협상한다”는 말의 핵심이 여기에 있다. 법이 합의
            결과를 혼자 정한다는 뜻은 아니다. 협상을 깨고 법원에 가면 각자 무엇을
            얻는지가 법에 따라 만들어지고, 그 선택지가 협상력의 한 부분이 된다.
          </p>
        </div>
        <CitationBlock source="Robert H. Mnookin · Lewis A. Kornhauser · Bargaining in the Shadow of the Law: The Case of Divorce (Yale Law Journal 88, 1979)" citeKey={3} href="https://openyls.law.yale.edu/bitstream/handle/20.500.13051/15889/47_88YaleLJ950_April1979_.pdf?isAllowed=y&amp;sequence=2">
          원문은 법의 역할을 법정이 내리는 명령에서만 찾지 말고 법정 밖 협상에
          어떤 틀을 주는지에서 보자고 제안한다. 출발 사례가 이혼이라 세부 결론을
          모든 민사 분쟁에 옮길 수는 없다. 이 글은 “법적 대안이 협상 범위를
          움직인다”는 일반 구조만 경보기 분쟁에 적용했다.
        </CitationBlock>
      </section>

      <section id="access" className="scroll-mt-20">
        <h2 className="mb-6 break-keep text-2xl font-bold">
          권리가 있어도 법원에 못 가면 협상 대안은 약해진다
        </h2>
        <AccessCostViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            M의 승소 전망과 청구액은 그대로인데, 자료를 확보하고 대리인을 쓰는
            비용 때문에 부담 C<sub>M</sub>이 300만원에서 800만원으로 늘었다고 해
            보자. M의 대안값은 456만원에서 −44만원으로 떨어진다. 이 단순
            모형에서는 소송을 시작하지 않는 편이 낫다.
          </p>
          <p className="leading-7">
            흥미롭게도 이미 시작된 협상이라면 비용이 늘수록 M의 최저선이 내려가
            합의 범위가 넓어질 수 있다. 하지만 시작할지 말지까지 보면 전혀 좋은
            소식이 아니다. M이 소송할 수 없다는 것을 V가 알면 더 낮은 금액을
            내밀거나 아무것도 제안하지 않을 수 있다. “합의가 잘 됐다”는 지표만
            보면 이 접근 격차가 보이지 않는다.
          </p>
          <p className="leading-7">
            법원에 다가가는 문턱은 변호사 비용 하나가 아니다. 증거를 보존하고
            얻어 낼 능력, 절차와 언어를 이해할 수 있는지, 시간을 낼 수 있는지,
            상대 재산에서 실제로 회수할 수 있는지, 디지털 절차를 이용할 수
            있는지가 모두 대안값을 바꾼다.
          </p>
        </div>
        <TermBreakdown
          title="접근 장치마다 바꾸는 항이 다르다"
          items={[
            { term: "소송구조·법률구조", description: "비용이나 법률 지원의 장벽을 일부 낮춰 C를 줄일 수 있다.", example: "대한민국 민사소송법 제128조는 자금 능력이 부족하고 패소가 명백하지 않은 경우의 소송구조를 정한다.", boundary: "승소를 보장하거나 시간·증거·집행 문제를 전부 없애는 제도는 아니다." },
            { term: "소액·간이 절차와 조정", description: "절차 시간과 복잡성을 줄이거나 정보 차이를 좁혀 d와 C를 바꿀 수 있다.", example: "중립자가 쟁점과 자료를 정리하면 전망 차이가 줄어 합의 범위가 열릴 수 있다.", boundary: "권력 차이가 크거나 긴급한 보호·공익 판결이 필요하면 조정만으로는 모자랄 수 있다." },
            { term: "청구의 결합", description: "하나하나는 너무 작아 제기하기 어려운 청구들을 모아 고정비용을 나눌 수 있다.", example: "반복되는 소액 피해를 함께 다루면 개별 청구에서 음수였던 대안값이 달라질 수 있다.", boundary: "집단 절차의 허용 범위와 대표성·분배 방식은 법제마다 다르다." },
            { term: "집행 가능성", description: "이겨도 실제로 받아 낼 가능성이 낮으면 기대 판결액 자체가 줄어든다.", example: "상대에게 재산이 없거나 해외 집행이 어려우면 승소 전망이 높아도 강한 대안이 되지 않는다.", boundary: "판결을 얻는 일과 판결을 집행하는 일은 같은 문제가 아니다." },
          ]}
        />
        <CitationBlock source="대한민국 민사소송법 제1조·제128조 · 국가법령정보센터" citeKey={4} href="https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1009251225">
          제1조는 법원이 절차를 공정·신속·경제적으로 진행하도록 노력해야 한다고
          정한다. 제128조는 소송비용을 낼 자금능력이 부족한 사람에게 소송구조를
          두되 패소할 것이 분명한 경우는 뺀다. 비용 장벽을 낮추는 제도는 있지만
          모든 사건의 접근 비용을 모두 없애 주는 장치는 아닌 셈이다.
        </CitationBlock>
        <CitationBlock source="European Court of Human Rights · Guide on Article 6, civil limb (2025-08-31 갱신)" citeKey={5} href="https://ks.echr.coe.int/documents/d/echr-ks/guide_art_6_eng-pdf">
          유럽인권재판소 공식 가이드는 법원에 접근할 권리를 공정한 재판의 한
          요소로 다룬다. 그 권리가 절대적이지는 않고, 제한하려면 정당한 목적과
          비례성이 있어야 한다고도 정리한다. 유럽인권협약 체계의 비교 자료일 뿐
          대한민국 민사소송법을 직접 해석하는 근거로 내세운 것은 아니다.
        </CitationBlock>
      </section>

      <section id="procedure" className="scroll-mt-20">
        <h2 className="mb-6 break-keep text-2xl font-bold">
          사적 합의, 법원 조정, 판결은 끝나는 방식도 효력도 다르다
        </h2>
        <ShortExplainer spec={PROCEDURE_FLOW} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            M과 V가 전화로 600만원을 주고받기로 한 사적 합의, 법원의 조정조서,
            법원이 책임과 금액을 정한 판결을 모두 “합의로 끝났다”고 뭉뚱그리면
            안 된다. 끝나는 방식부터 누가 결론을 정했는지, 무엇을 근거로
            기록하고 집행하는지까지 서로 다르기 때문이다.
          </p>
        </div>
        <TermBreakdown
          title="분쟁이 끝나는 세 경로"
          items={[
            { term: "사적 합의", description: "M과 V가 스스로 조건을 정하는 계약이다.", example: "600만원 지급, 비밀유지, 앞으로의 청구 포기를 함께 약속할 수 있다.", boundary: "어겼을 때 바로 강제집행할 수 있는지는 문서 형식과 법제에 따라 달라 따로 확인해야 한다." },
            { term: "법원 조정", description: "중립적 절차 안에서 당사자가 합의해 조서에 남기는 경로다.", example: "대한민국 민사조정법 제28조·제29조의 조정은 합의사항을 조서에 적으면 성립하고 재판상 화해와 같은 효력이 있다.", boundary: "모든 민간 조정이나 온라인 합의에 자동으로 같은 효력이 붙는다는 뜻은 아니다." },
            { term: "판결", description: "합의가 없으면 법원이 증거와 법을 적용해 결론을 정한다.", example: "V의 계약 위반, 인과관계와 손해액을 법원이 판단한다.", boundary: "판결의 선례 효과, 공개 범위, 항소와 집행 방식은 관할과 심급에 따라 다르다." },
          ]}
        />
        <CitationBlock source="대한민국 민사조정법 제28조·제29조 · 국가법령정보센터" citeKey={6} href="https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=91594">
          제28조는 당사자 사이에 합의된 사항을 조서에 적어 조정이 성립한다고
          정하고, 제29조는 그 조정에 재판상 화해와 같은 효력을 준다. 법원 조정의
          효과에 관한 조문이므로 모든 사적 합의의 효력까지 설명하는 것으로 넓혀
          읽으면 안 된다.
        </CitationBlock>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 break-keep text-2xl font-bold">
          합의율보다 먼저 물을 것: 대안값은 어떻게 만들어졌나
        </h2>
        <ShortExplainer spec={BOUNDARY_FLOW} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            M과 V가 600만원에 합의했다면 앞의 계산이 말해 주는 것은 “범위
            안이었다”까지다. 456만원이 아니라 600만원이 된 까닭, M에게 정보가
            충분했는지, 무슨 권리를 포기하는지 알았는지, 분쟁을 반복해서 겪는
            V가 자료와 시간을 더 많이 가졌는지는 따로 살펴야 한다.
          </p>
          <p className="leading-7">
            거꾸로 판결이 나왔다고 협상이 실패했다고만 볼 수도 없다. 공익적
            기준을 만들고 정보 차이를 풀거나 한쪽이 감당할 수 없는 압박을 막으려면
            판결이 필요할 수 있다. 좋은 제도는 합의를 가장 많이 만드는 제도가
            아니라, 당사자가 권리를 실제 대안으로 삼을 수 있고 필요한 사건은
            판단을 받게 하는 제도다.
          </p>
          <ProgressiveDetail title="이 글의 식으로 예측한 뒤 반드시 확인할 질문" preview="범위가 열렸다는 계산은 시작일 뿐이다. 계산 밖의 권력과 절차를 확인해야 한다.">
            <ul className="space-y-2 leading-7">
              <li>M과 V는 같은 증거에 접근했고 계약조항을 이해했을까?</li>
              <li>소송부담 C에 넣지 못한 생계·언어·돌봄·평판 비용은 없을까?</li>
              <li>판결을 받으면 실제로 회수할 수 있을까?</li>
              <li>금지명령·사과·공개 기준처럼 돈으로 바꾸기 어려운 목적이 있을까?</li>
              <li>V처럼 같은 유형을 반복해서 상대하는 쪽은 미래 사건까지 계산할까?</li>
              <li>자유롭게 고른 합의일까, 법원에 갈 길이 막혀 남은 하나뿐인 선택일까?</li>
            </ul>
          </ProgressiveDetail>
          <p className="leading-7">
            앞 글인{" "}
            <Link to="/law/criminal-law/procedure-and-proof">형사 절차와 증명</Link>
            이 재판 안에서 오류 위험을 어떻게 나누는지 물었다면, 여기서는 그
            재판을 실제 대안으로 쓸 수 있는지를 물었다. 법 시리즈를 처음부터 다시
            읽으려면{" "}
            <Link to="/law/legal-system/what-makes-law-law">같은 10만 원 요구인데 왜 하나만 법일까</Link>
            로 돌아가면 된다.
          </p>
        </div>
      </section>
    </div>
  );
}
