import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GOAL, BUILD, TIME, TERMS, LOCAL } from "./land-development-residual/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import CashDepthViz from "./land-development-residual/viz/CashDepthViz";
import CashViewMatchViz from "./land-development-residual/viz/CashViewMatchViz";
import CheckOrderViz from "./land-development-residual/viz/CheckOrderViz";
import ContractBranchViz from "./land-development-residual/viz/ContractBranchViz";
import CostScopeViz from "./land-development-residual/viz/CostScopeViz";
import DelayInterestViz from "./land-development-residual/viz/DelayInterestViz";
import ResidualBarViz from "./land-development-residual/viz/ResidualBarViz";
import ResidualWaterfallViz from "./land-development-residual/viz/ResidualWaterfallViz";
import ValuationDateViz from "./land-development-residual/viz/ValuationDateViz";

/** 공식 자료 확인: 2026-10-04. 금액 사례는 본문에 표시한 가정입니다. */
export default function LandDevelopmentResidualArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 완공 뒤 받을 돈에서 거꾸로 계산하는 토지 예산</h2>
        <ShortExplainer spec={GOAL} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">땅을 사서 건물을 지어 팔기로 했다. 완공한 뒤 비싼 값에 팔 수 있다고 해서 지금 그만큼을 땅값으로 치를 수는 없다. 그 사이에 여러 사람이 돈과 시간을 들여 건물을 지어야 한다.</p>
          <p className="leading-7">
            개발사업에서 땅을 사는 데 얼마를 쓸 수 있을까? 예상 판매대금에서 공사비를 비롯해 대금을 받을 때까지 드는 비용을 빼고 개발업자가 남기려는 이익도 뺀다. 예산이 남아도 계획한 규모로 건물을 지을 수 있는지, 사업에 실패하면 빚이 얼마나 남을지 확인해야 한다.
          </p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          어떤 건물을 지어 언제 돈을 회수할 수 있는지부터 살펴보자.
        </p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 지을 수 있는 규모를 확인하고 공사한 뒤 대금을 받는다</h2>
        <ShortExplainer spec={BUILD} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">먼저 그 땅에 어떤 건물을 얼마나 크게 지을 수 있는지 확인한다. 그에 맞춰 돈을 마련해 공사한 뒤 완성한 공간을 팔거나 임대해 비용을 회수한다. 얼마에 팔릴지, 돈이 언제 들어올지 모르는 상태에서 지출부터 확정해야 한다.</p>
        </div>

        <FlowRail title="개발 계획을 세워 돈을 회수하기까지" steps={[{"actor": "무엇을 지을 수 있나", "movement": "해당 지역에서 허용하는 조건을 확인한다.", "receives": "계획 가능한 규모"}, {"actor": "무엇을 먼저 쓰나", "movement": "돈을 마련해 건물과 시설을 짓는다.", "receives": "완공한 공간"}, {"actor": "언제 회수하나", "movement": "건물을 팔거나 빌려줘 돈을 받는다.", "receives": "회수액과 시점"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">허가를 받아 건물을 짓고 100억 원에 판다면 땅을 사는 데 얼마를 쓸 수 있을까?</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 100억 원에서 70억 원과 15억 원을 뺀다</h2>
        <ResidualWaterfallViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">완공한 상태의 부동산을 100억 원에 판다고 하자. 토지를 제외한 공사·금융·판매 등 개발비는 70억 원이고 개발업자가 목표로 삼은 이익은 15억 원이다. 같은 기준일의 가격과 비용을 쓰고 매달 돈을 주고받는 시점에 따른 할인은 생략했다. 사업과 금액을 모두 가정한 단순한 예산이므로 결과를 오늘의 토지 시장가격으로 해석할 수는 없다.</p>
          <p className="leading-7">매각대금 100억 원에서 개발비 70억 원과 목표 이익 15억 원을 빼면 땅값과 취득 부대비용에 쓸 돈이 15억 원 남는다. 개발비가 80억 원으로 오르면 5억 원만 남는다. 처음에 계산한 15억 원을 모두 땅을 파는 사람에게 줄 수 있을까?</p>
          <p className="leading-7">취득에 드는 세금과 법률 비용, 중개 비용을 합쳐 2억 원이라고 하자. 매도자에게 줄 수 있는 돈은 15억 − 2억 = 13억 원이다. 이때 2억 원은 특정 국가의 세율을 적용한 값이 아니다. 앞에서 뺀 목표 이익 15억 원은 개발업자가 남기려는 몫이다. 그만큼 수입이 보장되지도 않고 누군가에게 청구서를 받아 내는 돈도 아니다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">토지와 취득에 15억 원을 배정했다. 실제로 누가 언제 누구에게 돈을 내는지 따라가 보자.</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 매각대금을 받기 전에 땅값과 공사비부터 낸다</h2>
        <CashDepthViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">매각대금은 공사를 마친 뒤에 들어온다. 토지대금과 공사비를 내는 날을 표시해 보면 매각대금에서 비용을 한꺼번에 뺄 때는 보이지 않던 문제가 드러난다. 도중에 돈이 모자랄 수 있다.</p>
        </div>
        <FlowRail
          title="토지와 취득에 15억 원, 개발비로 70억 원을 쓰고 100억 원을 회수하는 예(가정)"
          steps={[
            { actor: "취득할 때", movement: "개발업자가 토지 매도자에게 줄 돈 13억 원과 취득 부대비용 2억 원을 각각 배정한다.", receives: "조건을 충족하면 개발업자는 모두 15억 원을 들여 토지를 취득한다." },
            { actor: "설계·허가·공사·판매 과정", movement: "개발업자가 계약에 적힌 지급일에 맞춰 나머지 70억 원을 시공사와 금융기관 등에 나눠 낸다.", receives: "개발업자는 완공한 공간과 필요한 서비스를 받는다. 돈을 내는 날은 여러 번이다." },
            { actor: "매각대금을 받을 때", movement: "완공한 부동산을 산 사람이 개발업자에게 100억 원을 지급한다.", receives: "가정이 모두 맞으면 지출 합계 85억 원을 빼고 15억 원이 남는다." },
          ]}
        />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          허가 조건이 바뀌거나 공사가 늦어지면 이 예산은 어떻게 달라질까?
        </p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 허가 조건과 공사 기간이 바뀌면 예산도 달라진다</h2>
        <ShortExplainer spec={TIME} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">계획한 면적만큼 지을 수 없다면 100억 원에 팔 수 있다는 가정부터 다시 살펴야 한다. 도로를 내고 전기와 수도를 연결하는 비용을 빼놓았다면 개발비 70억 원도 너무 적게 잡은 셈이다. 도면과 허가 조건을 근거로 금액을 정하는 이유다.</p>
          <p className="leading-7">완공이 늦어지면 같은 100억 원을 받아도 이자와 관리비가 더 든다. 공사비를 제때 내지 못하면 건물을 팔기도 전에 사업이 멈출 수 있다. 예상 매각 총액과 함께 매달 얼마가 필요한지도 계산해야 한다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          이 계산에서 완공 가치와 토지 예산은 각각 무엇을 뜻할까?
        </p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 총개발가치와 잔여법, 개발행위허가</h2>
        <ShortExplainer spec={TERMS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">RICS 지침에서 총개발가치(GDV)는 평가일에 이미 개발이 끝났다고 가정한 부동산의 시장가치다. 이 글에서는 100억 원으로 잡았다. 미래에 반드시 100억 원을 받고 판다거나 세후 순이익이 100억 원이라는 뜻은 아니다.</p>
          <p className="leading-7">완공 가치에서 개발비와 목표 이익을 빼 얼마가 남는지 구하는 방법을 잔여법이라고 한다. 앞에서 구한 15억 원은 이 가정에서 남는 금액이다. 토지 거래가격이 15억 원으로 정해진 것은 아니다.</p>
          <p className="leading-7">
            국토계획법에 따라 일정한 개발행위를 할 수 있는지 판단해 내주는 허가가 개발행위허가다. 토지 소유권과는 별개다. 건축허가 등을 받을 때 의제와 협의 절차를 거쳐 함께 처리할 수도 있다.
          </p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          이제 100억 원에 팔 계획을 세운 개발업자가 확인할 조건과 금액을 순서대로 짚어 보자.
        </p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 소유권과 허가, 기반시설, 자금 일정을 하나씩 확인한다</h2>
        <CheckOrderViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">100억 원에 팔려면 어떤 용도로 얼마나 넓게 지어야 할지 계획 도면에서 확인한다. 소유권과 실제 경계, 도로 접근성, 오염과 기존 점유자의 권리를 조사해야 그 땅을 쓸 수 있는지 알 수 있다. 지역 계획과 기반시설 연결 조건을 확인한 뒤 70억 원에 어떤 비용을 넣을지 정한다.</p>
          <p className="leading-7">설계와 인허가, 공사, 기반시설, 세금과 금융비, 판매비, 예비비를 돈이 나가는 시점에 맞춰 적는다. 70억 원은 공사비를 비롯해 토지를 제외한 비용을 모두 더한 금액이다. 토지와 취득에 15억 원을 쓸 수 있다고 계산했다면 허가와 자금 조달, 토질 조사 결과에 따라 어떤 조건에서 계약을 진행할지 정한다. 계약이 성립하지 않을 때 계약금을 어떻게 처리할지도 정한다.</p>
          <ResidualBarViz />
          <p className="leading-7">매각대금만 90억 원으로 낮춰 보자. 90 − 70 − 15 = 5억 원이 토지와 취득에 쓸 예산으로 남는다. 개발비만 80억 원으로 올려도 100 − 80 − 15 = 5억 원이다. 두 변화가 겹치면 90 − 80 − 15 = −5억 원이다. 실제 땅값이 음수가 됐다는 뜻일까? 이 조건으로는 땅값을 조금이라도 내면서 목표 이익을 남길 여력이 없다는 뜻이다.</p>
          <DelayInterestViz />
          <p className="leading-7">이번에는 대금을 받는 날이 6개월 늦어진다고 하자. 그동안 대출 잔액이 50억 원으로 일정하고 연 8%의 단리만 붙는다면 추가 이자는 50억 × 0.08 × 6/12 = 2억 원이다. 수수료와 추가 관리비, 복리는 계산에서 뺐다. 이 가정에서 개발비가 모두 72억 원이 되므로 목표 이익 15억 원을 지키려면 토지와 취득에 쓸 예산을 13억 원으로 줄여야 한다.</p>
          <p className="leading-7">
            이미 토지와 취득에 15억 원을 썼다면 그 지출이 줄어들지는 않는다. 같은 지연으로 실제 남는 이익이 100 − 72 − 15 = 13억 원으로 줄어든다. 앞에서는 목표 이익 15억 원을 고정하고 토지 예산을 구했다. 이번에는 토지 지출 15억 원을 고정하고 이익을 구했다.
          </p>
          <CashViewMatchViz />
          <p className="leading-7">월별 현금흐름을 할인할 때는 누구에게 돌아가는 돈인지에 맞춰 할인율을 정한다. RICS 부록 B1.2.8~9는 두 방식을 구별한다. 차입금과 이자를 제외한 사업 현금흐름에는 사업의 목표 수익률을 쓴다. 차입과 상환, 이자를 반영한 자기자본 현금흐름은 그 위험에 맞춰 평가한다. 이 글의 개발비 70억 원에는 이미 금융비가 들어 있고 목표 이익도 15억 원으로 정했다. 여기에 임의의 할인율을 더한다고 평가를 마칠 수는 없다.</p>
        </div>

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">RICS가 제시한 잔여법 식에서도 개발비와 이익을 한 번씩만 빼는지 확인해 보자.</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. RICS의 식에 100억 원과 70억 원, 15억 원을 대입한다</h2>
        <CostScopeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">잔여법은 예상 완공 가치에서 비용과 목표 이익을 빼 토지를 취득하는 데 쓸 수 있는 돈을 구한다. RICS가 2019년 10월 펴내 2020년 2월 1일부터 효력이 생긴 『Valuation of development property』 6.1.1절, 인쇄본 24쪽에 다음 식이 나온다.</p>
          <p className="leading-7">처음 발간할 때는 guidance note(지침)였다. 2026-10-09 확인한 RICS 페이지는 같은 문서를 Professional Standard(전문 표준)로 분류한다. 식과 용어의 정의는 그대로다.</p>
        </div>
        <SourceApplication source="RICS Valuation of development property · 6.1.1, p.24" excerpt="gross development value (GDV) - total development costs (including profit) = residual land value" application="100−(70+15)=15억 원이다. 인용한 식은 비용에 이익까지 넣으므로 70억 원과 15억 원을 한 번씩만 뺀다. 같은 지침의 용어집에서 total development cost는 토지와 이익을 제외한 금액이다. 표 제목이 같아도 실제 식에 어느 항목이 들어갔는지 확인해야 한다." />
        <div className="prose prose-neutral mt-5 max-w-none dark:prose-invert">
          <ValuationDateViz />
          <p className="leading-7">이 뺄셈에는 돈이 오가는 시점의 차이를 아직 반영하지 않았다. 지침 부록 B3은 기본 잔여모형에서 완공 시점에 남는 금액을 평가일로 환산한 뒤 취득 부대비용을 빼는 과정을 설명한다. 할인 현금흐름 방식은 시점별 현금의 현재가치에서 출발한다. 앞서 구한 15억 원과 매도자에게 배정한 13억 원은 계산 순서를 보여 주는 단순한 예산이다.</p>
        </div>
        <CitationBlock source="RICS Valuation of development property · 2019(2020-02-01 발효)" citeKey={1} href="https://www.rics.org/content/dam/ricsglobal/documents/to-be-sorted/valuation-of-development-property---first-edition.pdf">실제 PDF의 용어집과 6.1~6.3절, 7.1절, 부록 B1.2.8~9, B3을 확인했다. 인쇄본 24쪽의 식도 화면에서 대조했다. 이 PDF 표지에는 guidance note 1판으로 적혀 있다. 2026-10-09 확인한 RICS 페이지는 같은 문서를 Professional Standard로 분류한다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">계산에 쓰는 개발비는 허가 조건에 따라 달라진다. 한국과 잉글랜드에서는 어떤 조건을 확인할까?</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 한국과 잉글랜드에서 지을 수 있는 규모와 공사 조건을 확인하는 법</h2>
        <ShortExplainer spec={LOCAL} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">한국 국토계획법의 개발행위허가와 건축법의 건축허가는 법적 근거가 다르다. 일정 요건을 충족하면 건축허가 과정에서 의제와 협의 절차를 거쳐 함께 처리할 수 있다. 언제나 순서대로 두 번 신청해야 하는 것은 아니다. 지을 수 있는 면적과 기반시설 조건은 지역 계획과 조례에서 확인한다.</p>
          <p className="leading-7">
            잉글랜드의 GOV.UK 안내는 계획 허가와 건축 규정 승인을 따로 확인하라고 설명한다. 한 절차를 마쳐도 다른 절차가 남을 수 있고 두 가지가 모두 필요할 수도 있다. 한국의 인허가 의제 절차를 그대로 적용할 수 없으므로 같은 계획이라도 용도와 규모, 공사 조건을 해당 지역 담당 기관에 확인한다.
          </p>
          <p className="leading-7">
            RICS 2019년판(2020-02-01 발효, 현재 Professional Standard로 분류)의 잔여법은 계산 구조를 확인하는 근거로 썼다. 이 자료만으로 2026년 개별 감정평가에 필요한 최신 전문기준을 모두 확인한 것은 아니다. 비슷한 거래와 비교하고 현금 지급 시점도 함께 검토해야 한다.
          </p>
        </div>
        <SourceApplication source="한국 국토계획법 제56조 제1항 제2호" excerpt="토지의 형질 변경" application="100억 원에 팔 계획으로 토지와 취득에 15억 원을 배정해도 땅을 깎고 메우는 데 허가가 필요한지 먼저 확인한다. 허가 조건 때문에 도로와 배수에 10억 원을 더 써야 한다면 다른 가정이 같을 때 남는 돈은 5억 원으로 줄어든다." />
        <CitationBlock source="한국 국토계획법 제56~58조" citeKey={2} href="https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1016204783">2026-07-01 시행한 제56~58조에서 형질 변경의 허가와 예외, 기반시설 등 조건, 규모와 계획, 환경 기준을 함께 확인했다.</CitationBlock>
        <CitationBlock source="한국 건축법 제11조" citeKey={5} href="https://www.law.go.kr/LSW/lsSideInfoP.do?lsiSeq=273437&amp;joNo=0011&amp;joBrNo=00&amp;docCls=jo&amp;urlMode=lsScJoRltInfoR">2026-02-27 시행한 제11조의 제3·5·6항에서 구비서류와 개발행위허가 의제, 관계기관과의 사전 협의 절차를 확인했다.</CitationBlock>
        <CitationBlock source="GOV.UK · Planning permission" citeKey={6} href="https://www.gov.uk/planning-permission-england-wales">신축과 주요 변경, 용도 변경, 관할 계획기관 확인 방법을 설명한다. 영국 내 다른 지역의 제도는 별도 링크로 안내한다.</CitationBlock>
        <CitationBlock source="GOV.UK · Building regulations approval" citeKey={7} href="https://www.gov.uk/building-regulations-approval">계획 허가와 건축 규정 승인은 서로 다른 절차이며 둘 다 필요할 수 있다는 설명을 본문에서 확인했다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          허가 조건을 확인하고도 계획을 실행할 수 없는 경우는 언제일까?
        </p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 개발 호재라는 말만으로는 확률과 비용을 알 수 없다</h2>
        <ContractBranchViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">도로가 새로 나면 오가기 편해질 수 있지만 사업비 분담과 토지 수용, 입지 경쟁도 달라진다. 허가를 받을 가능성이 높아도 공사비와 금융비가 오르면 토지에 쓸 돈은 줄어든다.</p>
          <p className="leading-7">토지 등기와 실제 경계가 일치하는지 살피고 오염 여부와 기존 임차인의 권리, 설정된 담보권도 조사한다. 이런 조건을 빠뜨리면 계산이 맞아도 계획을 실행하기 어렵다.</p>
          <p className="leading-7">허가를 받지 못하거나 자금을 구하지 못하면 계약을 어떻게 해제하고 어떤 돈을 돌려받을지 계약 전에 정한다.</p>
        </div>

        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">계산상 남는 돈이 많아도 토지 권리와 허가 조건, 자금 일정이 맞아야 계획을 실행할 수 있다.</p>

        <ReviewPrompts questions={["매각대금 100억 원에서 개발비 70억 원과 목표 이익 15억 원을 뺀다. 취득 부대비용이 2억 원이라면 매도자에게 얼마를 배정할 수 있을까? (답: 3절)", "6개월 지연으로 이자가 2억 원 늘었다. 토지를 사기 전이라면 예산이, 이미 취득에 15억 원을 썼다면 이익이 각각 얼마로 줄어들까? (답: 7절)", "허가 조건에 따른 도로와 배수 비용 10억 원을 빠뜨렸다면 같은 매각대금에서 토지와 취득에 쓸 수 있는 돈은 어떻게 달라질까? (답: 9절)"]} />
      </section>
    </div>
  );
}
