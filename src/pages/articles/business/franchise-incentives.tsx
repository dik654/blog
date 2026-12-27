import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FEE, REPUTATION, BOOKS, SUPPLY } from "./franchise-incentives/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import ContractTimelineViz from "./franchise-incentives/viz/ContractTimelineViz";
import EscrowViz from "./franchise-incentives/viz/EscrowViz";
import LossThresholdViz from "./franchise-incentives/viz/LossThresholdViz";
import MonthlySplitViz from "./franchise-incentives/viz/MonthlySplitViz";
import TerritoryMapViz from "./franchise-incentives/viz/TerritoryMapViz";
import UnpaidLaborViz from "./franchise-incentives/viz/UnpaidLaborViz";
import WaitPeriodViz from "./franchise-incentives/viz/WaitPeriodViz";

/** 공식 자료 확인: 2026-10-04. 금액 사례는 본문에 표시한 가정이다. */
export default function FranchiseIncentivesArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 손님이 낸 돈에서 본부와 점주 몫은 어떻게 정해질까?</h2>
        <ShortExplainer spec={FEE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">익숙한 간판을 보면 손님은 어디로 갈지 빨리 정할 수 있다. 점주는 그 이름과 운영 방법을 쓰는 대가로 돈을 내고 가게 운영에 관한 약속을 한다. 브랜드가 커질 때 점주에게 남는 돈도 늘어날까? 답을 찾으려면 어떤 약속을 했는지부터 살펴야 한다.</p>
          <p className="leading-7">가게 한 곳의 장부에서 손님이 낸 돈이 누구에게 어떤 조건으로 가는지 따라가 보자. 처음 문을 열 때 한 번 내는 돈과 매달 내는 돈을 나눠 보고 계약이 끝날 때 누가 무엇을 책임지는지도 확인한다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          먼저 본부는 무엇을 지원하고 점주는 어떤 일을 맡는지 살펴보자.
        </p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 같은 간판을 내건 가게에서 손님은 무엇을 기대할까?</h2>
        <ShortExplainer spec={REPUTATION} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">본부는 이름과 운영 방법을 제공하고 점포마다 일정한 품질을 기대한다. 점주는 일할 사람과 공간을 마련해 매일 손님을 맞는다. 손님은 같은 간판을 보고 찾아오지만 실제 서비스는 각 점포에서 경험한다. 본부와 점주 가운데 어느 한쪽이 약속을 지키지 못하면 다른 쪽도 손해를 볼 수 있다.</p>
        </div>

        <FlowRail title="본부와 점포, 손님이 각각 하는 일" steps={[{"actor": "무엇을 지원하나", "movement": "본부가 이름과 운영 방법을 제공한다.", "receives": "운영 약속"}, {"actor": "누가 손님을 맞나", "movement": "점주가 사람과 공간을 마련한다.", "receives": "실제 서비스"}, {"actor": "누가 다시 오나", "movement": "손님이 서비스를 평가하고 다시 찾을지 정한다.", "receives": "반복 구매"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">손님이 한 달 동안 한 점포에서 3천만 원을 썼다면 본부에는 얼마가 돌아갈까?</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 월매출 3천만 원의 5%인 150만 원을 본부에 낸다</h2>
        <MonthlySplitViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">한 점포의 월매출은 3천만 원이다. 본부에 매출의 5%를 낸다. 재료비는 1천만 원이고 월세는 300만 원이다. 모든 숫자는 가정이다. 금액에서 부가세는 모두 뺐다. 재료는 그달에 다 쓰고 판매대금도 그달에 받는다. 세 가지 비용도 같은 달에 낸다. 아직 임금과 광고비, 공과금과 세금은 넣지 않았다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">매출의 5%를 계산하면 본부에 낼 돈은 150만 원이다. 여기에 재료비와 월세까지 내고 나면 1천550만 원이 남는다. 점주는 이 돈으로 다른 운영비도 내야 한다. 본부가 받는 금액은 점주에게 최종적으로 얼마가 남는지와 별개로 정해진다. 매출로 금액을 정한다고 해서 다른 비용보다 먼저 송금하는 것은 아니다. 실제 지급일과 연체 조건은 계약에서 확인한다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">손님이 낸 3천만 원 중 150만 원이 본부로 간다. 같은 돈이 두 장부에 어떻게 적힐까?</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 본부가 받는 150만 원은 점포가 내는 돈이다</h2>
        <ShortExplainer spec={BOOKS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">손님이 점포에 낸 3천만 원은 이 점포의 월매출이다. 이 가운데 약속한 150만 원이 본부로 간다. 같은 150만 원을 점포와 본부의 장부에 각각 적어 보자.</p>
        </div>
        <FlowRail
          title="(가정) 월 3천만 원에서 본부 150만 원, 재료 1천만 원, 월세 300만 원"
          steps={[
            { actor: "고객", movement: "점포에서 3천만 원을 결제한다.", receives: "상품과 브랜드 경험" },
            { actor: "점포", movement: "본부에 150만 원을 내고 재료비 1천만 원과 월세 300만 원을 낸다.", receives: "다른 비용을 내기 전 1천550만 원" },
            { actor: "본부", movement: "이름과 운영 방법을 제공하고 약속한 돈을 받는다.", receives: "이 사례의 반복 지급액 150만 원" },
          ]}
        />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">이 금액을 정하는 약속 외에 품질을 지키기로 한 약속도 점포 비용에 영향을 줄까?</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 맛을 맞추려는 약속은 점주의 선택에도 영향을 준다</h2>
        <TerritoryMapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">어느 지점에서나 같은 맛을 내려면 재료와 작업 방법을 맞춰야 한다. 물건값이 오르면 점주는 싼 재료를 찾고 싶다. 그런데 본부가 재료를 지정했다면 다른 공급자로 바꿔 원가를 낮추기 어려울 수 있다.</p>
          <p className="leading-7">점주가 손님을 제대로 대하지 않으면 같은 간판을 단 다른 가게의 평판도 나빠질 수 있다. 반대로 본부가 가까이에 새 점포를 열면 기존 점포의 손님이 나뉠 수 있다. 비용을 비교하기 전에 품질과 지역별 판매 기회를 계약에서 어떻게 조정하는지 살펴보는 이유다.</p>
          <p className="leading-7">한국에서는 「가맹사업거래의 공정화에 관한 법률」(이하 가맹사업법) 제12조의4에 따라 본부가 계약을 맺을 때 점주의 영업지역을 정해 계약서에 적는다. 계약기간 중 본부는 정당한 사유 없이 그 지역 안에 같은 업종의 직영점이나 가맹점을 낼 수 없다. 계열회사의 점포도 포함된다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">계약서의 영업지역이 &ldquo;매장 반경 500m&rdquo;(가정)라고 하자. 본부가 계약기간 중 300m 떨어진 곳에 같은 업종의 매장을 내는 일은 정당한 사유가 없는 한 금지된다(2026-10-02 시행본, 2026-10-09 확인).</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">간판을 쓰는 권리와 주기적으로 내는 돈, 재료를 사는 조건은 계약에서 뭐라고 부를까?</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 가맹계약에서 로열티와 필수품목을 구분한다</h2>
        <ShortExplainer spec={SUPPLY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">본부의 상표와 사업 방식을 쓸 권리를 얻는 계약이 가맹계약이다. 프랜차이즈는 이 계약 관계와 운영 체계를 가리킨다.</p>
          <p className="leading-7">그 권리를 계속 쓰는 대가로 내는 돈이 로열티다. 이 점포는 매출의 5%를 내지만 정액을 내는 방식도 있다. 계약마다 금액을 정하는 기준을 확인한다.</p>
          <p className="leading-7">본부나 본부가 지정한 공급자에게서 사야 하는 물건이 필수품목이다. 품목과 가격을 정하는 방식을 살펴보면 본부가 로열티 외에 다른 수입도 얻는지 알 수 있다.</p>
          <p className="leading-7">한국 가맹사업법 제11조 제2항 제12호는 본부나 본부가 지정한 자와 거래하도록 강제할 때 계약서에 적어야 할 내용을 정한다. 거래 대상인 부동산과 용역, 설비와 상품, 원재료 등의 종류와 공급 가격 산정방식이다(2024-01-02 개정). &ldquo;소스는 본부에서 산다&rdquo;는 말만 있고 가격을 정하는 방식이 없다면 서명 전에 산정방식을 요구할 근거가 있다.</p>
          <p className="leading-7">점포가 지정 공급자에게 재료비로 1천만 원을 냈다고 본부가 1천만 원을 번 것은 아니다. 이 돈은 점포가 지출한 금액이다. 본부가 직접 공급했는지, 다른 회사가 공급했는지 살펴보고 각각 얼마에 사서 어떤 비용으로 배송했는지도 확인해야 이익을 알 수 있다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">한 달 매출과 로열티를 계산해 봤다. 개업부터 계약이 끝날 때까지 추가로 돈을 낼 때는 언제일까?</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 개업부터 계약을 끝낼 때까지 언제 어떤 돈이 나갈까?</h2>
        <ContractTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">한 달 동안 손님에게서 받은 3천만 원에서 본부에 150만 원을 내고 재료비 1천만 원과 월세 300만 원을 내면 1천550만 원이 남는다. 직원 급여 등 실제 비용을 빼고 난 뒤 점주가 그 시간에 다른 곳에서 벌 수 있었던 돈도 비교한다. 이 노동 대가는 사업을 선택할 때 따지는 기회비용이다. 실제로 지급하지 않은 점주 급여를 장부나 세금 계산에서 자동으로 비용 처리한다는 뜻은 아니다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">계약을 맺기 전에 비용이 나갈 날짜를 짚어 본다. 문을 열 때는 가맹비와 교육비, 장비 비용이 들고 가맹금을 예치기관에 맡기는지도 살핀다. 영업 중에는 로열티와 광고분담금을 내고 갱신할 때는 시설을 바꿀 수 있다. 가게를 넘길 때는 승인과 교육 비용이 생길 수 있다. 지정품목 가격을 바꿀 때 어떻게 알리고 협의하는지, 광고비를 어디에 썼는지 어떤 문서로 확인하는지도 묻는다.</p>
          <p className="leading-7">영업지역과 온라인 및 배달 주문의 배분, 계약기간과 갱신 조건을 함께 읽는다. 임대차가 먼저 끝나거나 본부와의 계약이 해지되면 간판을 누가 떼고 재고를 어떻게 처리하는지, 장비 리스료는 얼마나 남는지 확인한다. 본부가 최근에 늘린 점포 수만 보지 말고 가게를 양도하거나 폐점한 점주에게도 실제 비용을 물어본다.</p>
          <p className="leading-7">한국에서는 갱신할 때 시설을 교체하는 비용을 본부도 부담할 수 있다. 가맹사업법 제12조의2에 따르면 본부는 대통령령에서 정한 정당한 사유 없이 점포환경개선을 강요할 수 없다. 점주의 점포환경개선 비용 중 대통령령이 정한 비용에 대해서는 본부가 100분의 40 이내에서 대통령령이 정한 비율만큼 부담한다.</p>
          <p className="leading-7">리모델링 비용 5천만 원(가정)이 전부 대상 비용이라면 본부가 낼 수 있는 상한은 5천만 × 0.4 = 2천만 원이다. 대상 비용의 범위와 실제 비율은 시행령에서 따로 확인한다. 온라인 주문과 배달 주문을 지역별로 나누는 방식은 법에서 직접 정하지 않으므로 계약서를 살핀다.</p>
        </div>

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">본부에 줄 금액을 어떻게 정하고 언제 주는지 살폈다. 점포가 적자를 보더라도 이 돈을 내야 할까?</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 점포가 적자여도 매출에 따른 로열티는 남을 수 있다</h2>
        <LossThresholdViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">월매출 3천만 원의 5%를 내면 본부는 150만 원을 받는다. 점주가 생활비로 쓸 돈이 얼마나 남는지는 이 약속으로 알 수 없다. 미국 FTC가 반복해서 지급할 비용에 관해 소비자에게 어떻게 설명하는지 보자.</p>
        </div>
        <SourceApplication source="US FTC · Consumer Guide, Royalties" excerpt="even if you are losing money" application="직원 급여와 광고비, 공과금 등 추가 비용이 1천550만 원을 넘으면 이 계산에서는 적자다. 매출에 따라 본부에 내기로 한 150만 원이 저절로 없어지지는 않는다. 면제하거나 지급을 미룰 수 있는지는 계약에서 확인한다." />
        <CitationBlock source="US FTC · Consumer Guide, Royalties" citeKey={1} href="https://www.ftc.gov/business-guidance/resources/consumers-guide-buying-franchise">원문 문구와 이 점포의 사례에 적용할 근거를 2026-10-04에 확인했다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">로열티를 계산할 때 쓴 매출액이 타당한지 판단하려면 공시에서 무엇을 찾아야 할까?</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 매출에 관한 공시로 점주가 벌 돈까지 알 수 있을까?</h2>
        <WaitPeriodViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">미국 FTC의 Franchise Rule이 적용되는 가맹 판매에서는 23개 항목을 담은 Franchise Disclosure Document(약칭 FDD)를 확인한다. 면제 대상이 아닌 미국과 미국령 점포의 거래라면 구속력 있는 계약에 서명하거나 본부 또는 관계회사에 돈을 내기 최소 14일 전에 이 문서를 받아야 한다. 16 CFR 436.2(a)의 14일은 달력일로 센다.</p>
          <p className="leading-7">한국에도 숙려기간이 있다. 가맹사업법 제7조 제3항에 따르면 본부가 등록한 정보공개서와 인근 가맹점 현황 문서를 제공한 날부터 14일이 지나기 전에는 가맹금을 받거나 가맹계약을 맺을 수 없다. 가맹희망자가 변호사나 가맹거래사에게 자문했다면 기간이 7일로 줄어든다. 가맹거래사는 같은 법 제27조의 자격을 갖춘 가맹사업 자문인이다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">제11조 제1항에서 정한 가맹계약서 내용을 담은 문서에도 같은 14일이 적용된다. 자문을 받았다면 7일이다. 11월 2일(가정)에 정보공개서를 제공하고 바로 다음 날 본부가 계약금을 받으면 이 기간을 지키지 않은 셈이다. 서둘러 계약하자는 말로 숙려기간을 건너뛸 수 없다.</p>
          <p className="leading-7">돈을 어디에 맡길지도 정해져 있다. 제6조의5 제1항에 따르면 본부는 점주가 내는 가맹금을 대통령령이 정한 기관에 예치하게 해야 한다. 가맹비 3천만 원(가정)을 낼 때는 원칙적으로 본부 계좌로 보내지 않고 예치기관에 맡긴다. 본부가 제15조의2의 가맹점사업자피해보상보험계약 등을 맺은 경우에만 예외다(가맹사업법 2026-10-02 시행본, 2026-10-09 확인).</p>
        </div>
        <EscrowViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">한국 공정거래위원회 비교 화면에는 연간 평균 매출과 산정기준, 면적 3.3㎡당 매출이 나온다. 계약종료와 계약해지, 명의변경도 나눠 보여 준다. 연매출을 12로 나누면 월평균은 구할 수 있지만 성수기와 비수기 차이는 보이지 않는다. 앞의 월매출 3천만 원과 비교하려면 조사 연도와 면적, 포함한 점포와 세금 포함 여부부터 맞춰야 한다. 명의변경만 보고 폐점으로 세어서도 안 된다.</p>
          <p className="leading-7">유럽연합의 2022년 수직적 제한 가이드라인 165~168항은 상표와 운영 방법을 제공하면서 계약에 제한을 두는 일을 경쟁법 관점에서 다룬다. 이 설명은 EU 전역에서 미국의 FDD와 같은 공시 서식을 요구한다는 뜻이 아니다. 품질을 일정하게 유지한다는 이유만으로 모든 가격 제한과 판매지역 제한이 허용되지도 않는다. 계약 구조와 각 제한의 적용 요건을 따로 확인한다.</p>
        </div>
        <SourceApplication source="US FTC · FDD Item 19 안내" excerpt="Item 19 contains claims the franchisor chooses to make about sales or earnings." application="본부가 월매출 3천만 원이라는 실적을 제시한다면 Item 19에서 표본과 가정, 근거를 대조한다. 이 항목에 실적 수치를 반드시 적어야 하는 것은 아니다. 특정 기존 점포의 실제 기록 등 좁은 예외도 있다. 공시를 읽은 뒤에도 비용을 따로 확인해야 한다. 사례에서 구한 1천550만 원을 순이익으로 보장받는 것은 아니다." />
        <CitationBlock source="US FTC · FDD Item 19 안내" citeKey={2} href="https://www.ftc.gov/business-guidance/blog/2023/05/franchise-fundamentals-taking-deep-dive-franchise-disclosure-document">이 절에서 인용한 원문과 관할 범위를 2026-10-04에 확인했다.</CitationBlock>
        <CitationBlock source="16 CFR 436.2(a) · FDD 제공 의무" citeKey={3} href="https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-436/subpart-B/section-436.2">미국과 미국령의 비면제 거래에서 계약이나 지급보다 최소 14달력일 앞서 제공해야 한다는 적용 범위를 2026-10-04에 읽었다.</CitationBlock>
        <CitationBlock source="US FTC Consumer Guide to Buying a Franchise" citeKey={4} href="https://www.ftc.gov/business-guidance/resources/consumers-guide-buying-franchise">미국에서 FDD를 14일 전에 제공하는 절차와 항목별 검토 방법에 관한 설명이다.</CitationBlock>
        <CitationBlock source="한국 공정위 가맹 정보공개서 비교" citeKey={5} href="https://franchise.ftc.go.kr/firHope/comparePopup.do">한국의 점포 수와 평균 매출, 비용 비교 항목을 확인했다.</CitationBlock>
        <CitationBlock source="EU Vertical Guidelines 2022 · 165~168항" citeKey={6} href="https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A52022XC0630%2801%29">2022/C 248/01에서 가맹계약과 수직적 제한을 설명한다. 적용 제외와 일괄 면제, 개별 평가에 각각 요건이 있으므로 이 자료로 개별 조항의 적법성을 한꺼번에 판정하지 않는다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">공시된 평균이 어떤 점포를 반영하고 어떤 점포를 놓치는지 살펴보자.</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 같은 이익을 내는 가게에서 가족이 무급으로 일한다면?</h2>
        <UnpaidLaborViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">평균에는 오래 영업해 자리를 잡은 우량점과 이제 막 문을 연 점포가 섞일 수 있다. 폐점한 점포가 표본에서 빠졌는지, 매출을 어떻게 추정했는지 확인한다. 현재 점주 외에도 가게를 넘기거나 폐점한 점주에게 이전과 철거에 든 돈, 남은 리스료 등 실제 종료 비용을 물어본다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">장부상 이익이 같아도 점주와 가족이 얼마나 일했는지에 따라 사업의 매력이 달라진다. 무급으로 일한 시간에 직원을 쓰려면 얼마가 들지, 다른 일을 했다면 얼마를 벌 수 있었을지 비교한다. 이 기회비용을 회계상 임금으로 꼭 기록하는 것은 아니다. 다른 사람이 가게를 인수해 운영할 때 얼마나 남을지 따져 보려면 장부상 이익과 기회비용을 함께 본다.</p>
          <p className="leading-7">유명한 간판이 손님을 모아도 임대료가 비싸거나 가까이에 새 가맹점이 생기면 점주 몫이 줄 수 있다. 예상 매출은 하나의 가정으로 두고 계약에서 정한 책임과 구분한다.</p>
        </div>

        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          한 달에 얼마를 팔지 예상한 뒤 운영 비용과 계약 종료 조건을 반영해야 점주에게 남는 돈을 비교할 수 있다.
        </p>

        <ReviewPrompts questions={["다른 비용이 1천550만 원보다 커지면 매출 3천만 원의 5%를 내기로 한 약속은 어떻게 될까? (8절 참고)", "한국의 연간 평균 매출과 명의변경 수를 월매출과 폐점 수로 바로 읽으면 무엇을 놓칠까? (9절 참고)", "두 가게의 장부상 이익이 같다. 한쪽 가족만 무급으로 오래 일한다면 가게를 인수한 뒤의 수익성을 어떻게 비교할까? (10절 참고)"]} />
      </section>
    </div>
  );
}
