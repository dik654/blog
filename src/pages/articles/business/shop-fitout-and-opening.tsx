import { CitationBlock } from "@/components/ui/citation";
import { Link } from "react-router-dom";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PERMISSION, RENT_DAYS, PROGRESS, DEFECTS, LEASES, INSPECTION } from "./shop-fitout-and-opening/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import ShopFitoutAndOpeningViz from "./ShopFitoutAndOpeningViz";
import HiddenRoutesViz from "./shop-fitout-and-opening/viz/HiddenRoutesViz";
import MultiUseCheckViz from "./shop-fitout-and-opening/viz/MultiUseCheckViz";
import TaxTypeThresholdViz from "./shop-fitout-and-opening/viz/TaxTypeThresholdViz";

/** 공식 자료 확인: 2026-11-01. 금액 사례는 본문에 표시한 가정입니다. */
export default function ShopFitoutAndOpeningArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 공사가 끝나면 바로 손님을 받을 수 있을까?</h2>
        <ShopFitoutAndOpeningViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            음식점 벽을 다 마감한 뒤 배기 시설이 맞지 않는다는 걸 알았다. 완성한 벽을 다시 뜯으려면 공사비가 더 든다. 원하는 음식을 만들고 손님과 직원이 안전하게 오갈 수 있어야 한다. 영업에 필요한 절차까지 마쳐야 비로소 손님을 받을 수 있다.
          </p>
          <p className="leading-7">점포를 넘겨받은 날부터 처음 문을 여는 날까지 따라가 보자. 공간을 쓰는 점주와 건물주, 공사를 맡은 업체와 영업 요건을 확인하는 기관은 언제 무엇을 결정할까?</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">공사하는 동안에는 손님을 받지 못해도 월세가 나간다. 설비를 넘겨받는 일과 영업 요건을 갖추는 일도 별개다. 단계마다 누가 무엇을 확인하고 어떤 기록을 남기는지 살펴보자.</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 공간을 바꿀 권한과 시설의 작동, 영업 요건을 나눠 본다</h2>
        <ShortExplainer spec={PERMISSION} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">먼저 공간을 어디까지 바꿀 수 있는지 확인한다. 다음에는 시설을 설치하고 실제로 작동하는지 시험한다. 마지막에는 그 시설에서 해당 업종으로 영업할 수 있는지 확인하고 주문받을 준비를 한다. 한 단계에서 받은 승인이나 사진만으로 나머지 단계까지 마쳤다고 할 수는 없다.</p>
        </div>

        <FlowRail title="점포를 넘겨받아 문을 열 때까지 세 가지 질문" steps={[{"actor": "공간을 바꿔도 될까?", "movement": "공간의 사용 범위와 작업 동의를 확인한다.", "receives": "허용된 범위"}, {"actor": "제대로 만들었을까?", "movement": "설치한 시설을 작동시켜 본다.", "receives": "사용할 시설"}, {"actor": "문을 열어도 될까?", "movement": "업종별 요건을 갖추고 영업할 준비가 됐는지 확인한다.", "receives": "첫 영업"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          이 작업을 하는 동안 돈이 얼마나 들고 손님을 며칠이나 기다려야 할까?
        </p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 공사비가 4천만 원에서 4천800만 원으로 늘고 30일 동안 매출이 없다</h2>
        <ShortExplainer spec={RENT_DAYS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">작은 음식점에서 기본 공사에 4천만 원, 전기와 배기 추가 작업에 800만 원이 든다. 시설을 완성하고 신고를 준비하는 데 30일이 걸린다고 하자. 이 30일을 월세 한 번의 납부 기간으로 두고 공사 중에도 월세 200만 원을 전액 낸다. 공사비도 개업 전에 모두 지급하기로 했다. 금액과 기간은 가정이다. 세금과 이자, 처음에 살 재료와 보험은 별도로 계산한다.</p>
          <p className="leading-7">이렇게 확인한 현금만 5천만 원이 필요하다. 시설에 4천800만 원이 들고 손님을 못 받는 한 달 동안 월세로 200만 원이 나간다. 착공 전에 다음 달 운영비를 따로 확보하지 않으면 시설을 다 만들고도 직원을 쓰거나 재료를 살 돈이 모자랄 수 있다.</p>
          <p className="leading-7">개업이 한 달 더 늦어져 같은 월세를 한 번 더 내면 월세만 200만 원이 늘어난다. 다른 조건이 같다면 확인한 금액은 5천200만 원이다. 기다리는 동안 이자와 보험료도 늘어나면 그만큼 더 필요하다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">월세 200만 원과 따로 잡은 공사비 4천800만 원은 언제 어떤 작업을 확인하고 낼까?</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 공사비를 세 번에 나눠 낼 때 무엇을 확인할까?</h2>
        <ShortExplainer spec={PROGRESS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">공사 계약을 맺을 때 지급일마다 확인할 일도 정한다. 4천800만 원을 세 번에 나눠 지급하기로 한 예를 보자. 이 비율은 설명을 위해 정한 값이다. 업계에 정해진 표준은 아니다. 벽 안 배관 사진과 전기 및 환기 시험 결과, 인수 문서는 서로 다른 작업의 증거다.</p>
        </div>
        <FlowRail
          title="(가정) 공사비 1천만 + 2천만 + 1천800만 = 4천800만 원, 월세 200만 원은 별도"
          steps={[
            { actor: "작업을 시작할 때", movement: "허용 범위와 도면, 수량과 총액, 일정에 합의하고 점주가 1천만 원을 낸다.", receives: "업체가 시작할 일과 지급액에 관한 합의" },
            { actor: "벽과 바닥을 닫기 전", movement: "약속한 배관과 방수, 배선의 검수 결과와 기록을 받고 2천만 원을 낸다.", receives: "마감하면 가려질 부분의 기록" },
            { actor: "시설을 인수할 때", movement: "계약한 기능을 시험하고 도면과 보증서를 넘겨받은 뒤 1천800만 원을 낸다.", receives: "시설을 쓰고 이후에 보수할 때 필요한 자료" },
          ]}
        />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          벽과 바닥을 닫은 뒤에는 보이지 않는 부분부터 살펴보자.
        </p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 벽을 닫기 전에 설비와 출입 경로를 살핀다</h2>
        <HiddenRoutesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">추가 작업 800만 원이 필요하다는 걸 벽을 마감한 뒤에 알면 완성한 곳을 뜯는 비용도 생긴다. 실제 장비에 필요한 전력과 가스, 물이 들어오고 빠지는 경로, 조리 냄새가 빠져나갈 곳을 도면에 먼저 표시하는 이유다.</p>
          <p className="leading-7">손님 자리를 더 만들려고 통로나 출입구를 좁히면 안전을 해치고 시설기준에도 어긋날 수 있다. 설계 전에 관할 부서와 소방서에서 적용 요건을 확인한다. 건물 관리자가 정한 공사 시간과 자재 반입, 폐기물 반출 규칙도 일정에 반영한다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">설비를 설치하고 대금을 나눠 낼 때 계약에서 어떤 말을 쓸까?</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 시설을 설치하고 기성금을 지급한 뒤 하자가 생기면</h2>
        <ShortExplainer spec={DEFECTS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">점포의 영업 시설을 설치하는 일을 인테리어 공사 또는 fit-out이라고 한다. 공간을 꾸미는 일과 조리 설비, 전기와 급배수 설비를 설치하는 일이 여기에 들어간다.</p>
          <p className="leading-7">작업이 진행된 만큼 나눠 지급하는 돈이 기성금이다. 총공사비 4천800만 원 중 어떤 작업을 확인했을 때 얼마를 지급할지 계약에 적는다.</p>
          <p className="leading-7">앞의 두 번째 지급액 2천만 원은 약속한 공정을 확인하는 조건으로 정했다. 마지막 1천800만 원도 계약한 시공 결과와 인계 자료를 확인한 뒤 주기로 했다. 관청의 영업 절차까지 시공사가 맡을지, 개업이 늦어지면 지급일도 밀릴지는 따로 합의해야 한다. 사진이 마음에 들지 않는다는 이유로 한쪽이 지급 약정을 임의로 바꾸는 절차는 아니다.</p>
          <p className="leading-7">약정한 성능이나 시공 상태에 못 미치는 부분이 하자다. 장비 자체의 보증과 시공사가 맡은 하자 보수를 구분한다. 연락처와 접수 방법, 보수 기간과 범위를 인수 문서에 남긴다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">30일 공정을 따라가면서 시설과 지급, 보수 책임을 누가 맡는지 확인하자.</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 작업 동의부터 영업 신고까지 30일을 어떻게 쓸까?</h2>
        <MultiUseCheckViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">공사비가 4천800만 원인 이 점포는 임대차에서 허용한 작업 범위와 필요한 임대인 동의를 서면으로 확인하고 현장을 실측하는 데서 시작한다. 기본 견적 4천만 원과 전기 및 배기 비용 800만 원에 합의한다. 자재와 수량, 부가세 포함 여부와 제외 항목을 한 표에서 맞춘다. 앞의 자금 비교에서는 세금을 뺐지만 실제 계약을 볼 때는 금액마다 어떤 세금 기준을 썼는지 확인한다.</p>
          <p className="leading-7">추가 작업은 시작하기 전에 범위와 금액, 일정에 미치는 영향과 승인자를 기록한다. 800만 원이 더 든다고 개업일이 꼭 늦어지지는 않는다. 기존 작업과 함께 마칠 수 있는지, 허가와 자재, 앞선 공정을 기다려야 하는지에 따라 30일 안에 끝날지가 달라진다. 건축물대장의 용도와 업종이 맞지 않아 「건축법」 제19조의 용도변경(허가 또는 신고)이 필요하면 그 기간도 공사 일정과 따로 적는다.</p>
          <p className="leading-7">
            철거 전에 건물 관리 규칙을 확인하고 전기와 가스 차단, 반출 경로를 정한다. 벽과 바닥을 닫기 전에 배관과 방수, 배선 상태를 촬영한다. 장비를 함께 켰을 때의 전기 부하와 배기 및 배수 작동도 시험한다. 시공사에서 시험 결과와 도면, 장비 보증서를 넘겨받는 일도 잔금 조건에 넣는다.
          </p>
          <p className="leading-7">30일 중 신고와 검사에 필요한 날짜를 따로 둔다. 한국 음식점에서는 식품위생법상 시설기준과 영업자 교육, 종사자 건강진단 등 무엇이 적용되는지 관할 위생부서에 확인한다. 소방 안전시설 완비증명과 의무보험은 다중이용업소 해당 여부 등에 따라 달라지므로 모든 작은 음식점에 일괄 적용할 수 없다.</p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">법제처 생활법령 안내(2026-09-15 기준 작성, 2026-11-01 확인)는 휴게음식점과 제과점, 일반음식점의 층과 면적, 출입구 조건을 설명한다. 영업장 바닥면적 합계가 100㎡ 이상이면 다중이용업소에 해당하고, 지하층에 있는 영업장은 66㎡ 이상부터 해당한다. 다음의 예외도 함께 확인한다.</p>
          <p className="leading-7">지상 1층이나 지상과 직접 닿는 층에 있고 주된 출입구가 건물 밖 지면과 바로 이어지면 면적과 관계없이 제외된다. 다만 내부 계단으로 이어진 복층 영업장은 이 예외를 적용하지 않는다. 면적을 가정해 보면 2층 120㎡와 지하 70㎡ 매장은 해당하고, 길에서 바로 들어오는 단층 구조의 1층 150㎡ 매장은 해당하지 않는다.</p>
          <p className="leading-7">
            개업 직전에는 신고와 등록 문서의 주소와 영업자, 계약서의 사용 범위를 맞춰 본다. 결제단말과 사업용 입금계좌를 연결해 시험 결제와 취소를 해 보고 처음 들여온 재료의 보관과 직원 교육도 마친다. 첫날부터 주문과 정산을 연결하는 과정은 다음 글에서 살펴본다.
          </p>
        </div>

        <CitationBlock source="법제처 · 음식점 화재배상책임보험 가입과 소방 안전 의무" citeKey={7} href="https://easylaw.go.kr/CSP/OnhunqueansInfoRetrieve.laf?onhunqnaAstSeq=91&onhunqueSeq=4365">페이지 하단에 &ldquo;2026년 9월 15일 기준으로 작성&rdquo;이라고 적힌 안내를 2026-11-01에 확인했다. 업종별 대상과 제외 조건, 면적 100㎡(지하 66㎡), 층과 출입구 조건을 대조했다.</CitationBlock>
        <CitationBlock source="법제처 · 음식점 건강진단" citeKey={8} href="https://easylaw.go.kr/CSP/CnpClsMain.laf?ccfNo=4&cciNo=1&cnpClsNo=1&csmSeq=839&popMenu=ov">2026-09-15 기준 안내를 2026-11-01에 확인했다. 식품위생법 제40조가 정한 대상과 시기, 예외를 살폈다.</CitationBlock>
        <CitationBlock source="법제처 · 식품위생교육" citeKey={10} href="https://easylaw.go.kr/CSP/CnpClsMain.laf?popMenu=ov&amp;csmSeq=839&amp;ccfNo=4&amp;cciNo=1&amp;cnpClsNo=2">2026-10-15 기준 안내에서 제41조의 교육과 대리, 예외를 2026-11-01에 확인했다. 안내 상단에는 2026-12-31 시행 개정을 아직 반영하지 않았다고 표시돼 있었다.</CitationBlock>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">신고와 검사 일정을 확인했다. 사업자등록은 이 가운데 어떤 역할을 할까?</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 사업자등록을 해도 영업 신고가 남는 이유</h2>
        <TaxTypeThresholdViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">시설을 만든 뒤에는 업종의 시설기준과 신고나 허가 요건을 확인한다. 세무서의 사업자등록은 납세자를 등록하는 절차다. 그 시설에서 영업해도 된다는 승인과는 다르다.</p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">개인사업자는 등록을 신청할 때 과세유형도 고른다. 아래 국세청 안내에서는 부가세를 포함한 매출인 연간 공급대가의 예상액을 기준으로 설명한다. 1억400만 원 미만이면 간이과세자, 그 이상이면 일반과세자로 구분한다. 다만 1억400만 원 미만이어도 간이과세를 적용받을 수 없는 사업자가 따로 있다.</p>
          <p className="leading-7">하루 매출 30만 원(가정)으로 360일 영업하면 연 1억800만 원이므로 이 기준에서 일반과세자다. 하루 25만 원이면 연 9천만 원으로 제외 대상이 아닐 때 간이과세를 고를 수 있다. 이 사례는 4천800만 원 공사의 세금계산서를 받기 전에 등록을 신청하면서 유형을 정한다(2026-11-01 확인).</p>
        </div>
        <SourceApplication source="국세청 · 사업자등록 신청 절차" excerpt="사업개시 전 또는 사업을 시작한 날로부터 20일 이내" application="30일 동안 공사하면서 임대차계약서와 업종 신고에 필요한 서류를 준비한다. 개업 전에도 등록을 신청할 수 있으므로 공사비 4천800만 원의 증빙을 받을 사업자 정보를 정한다. 영업을 시작할 수 있는지는 업종별 요건을 따로 확인해 판단한다." />
        <CitationBlock source="국세청 · 사업자등록 신청 절차" citeKey={1} href="https://g.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7777&mi=2444">2026-11-01에 원문 문구와 이 사례에 적용한 근거를 확인했다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">다른 나라의 음식점이나 소매점에서도 공간을 사용할 권한과 공사를 할 권한이 같을까?</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 용도를 바꾸는 일과 실제 공사에 필요한 승인</h2>
        <ShortExplainer spec={LEASES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">한국의 일반음식점은 식품위생법 시행규칙에서 업종별 시설기준을 확인한다. 호주 NSW 소매 임차 안내는 시설 설치비와 퇴거 때 원상회복하는 make good 조건을 함께 살피라고 설명한다. 앞의 공사비 4천800만 원을 지급해도 나중에 어떤 시설을 남기고 무엇을 철거할지에 관한 약속은 남는다.</p>
          <p className="leading-7">잉글랜드의 계획 허가 안내는 용도를 바꿀 때와 실제 공사를 할 때 필요한 승인을 구분한다. 같은 용도군 안에서 바꾸더라도 공사 자체에는 별도 계획 승인이나 건축 승인이 필요할 수 있다. 행정 요건과 함께 임대차가 허용한 사용 범위, 수선과 퇴거에 관한 계약상 책임도 따로 확인한다.</p>
          <p className="leading-7">미국 Square의 식당 공사 영상에 나온 매장은 공간을 인수한 날부터 임대료를 냈다. 주방 설비에 필요한 만큼 가스를 공급할 수 없어 배관 증설과 개업 지연을 걱정했다. 최종 검사 때까지도 허가 누락이 발견될 수 있다는 현장 발언이 나온다. 한 매장의 사례지만 예비비와 매출 없이 지낼 기간을 따로 기록하는 이유를 보여 준다.</p>
        </div>
        <SourceApplication source="NSW Retail Tenancy Guide · Shopping centre tips" excerpt="what fit-out items can stay and what must be removed" application="4천800만 원을 들여 설비를 설치하기 전에 남길 배관과 철거할 간판을 적는다. 지금 쓰는 공사비는 퇴거 때 받을 가격이나 철거비까지 반영한 최종 비용과 다르다." />
        <CitationBlock source="NSW Retail Tenancy Guide · Shopping centre tips" citeKey={2} href="https://www.smallbusiness.nsw.gov.au/about-retail-leases/retail-tenancy-guide">2026-10-04에 이 절의 원문과 관할 범위를 확인했다.</CitationBlock>
        <CitationBlock source="한국 식품위생법 시행규칙 제36조 및 별표 14" citeKey={3} href="https://www.law.go.kr/LSW/lumLsLinkPop.do?chrClsCd=010202&lspttninfSeq=115900">2026-09-01 시행본 제36조에서 업종별 시설기준으로 별표 14를 지정한 내용을 2026-10-04에 확인했다. 이 조문만으로 개별 점포가 기준을 충족하는지나 허가가 날지 판단하지 않는다.</CitationBlock>
        <CitationBlock source="GOV.UK · When is permission required?" citeKey={4} href="https://www.gov.uk/guidance/when-is-permission-required">용도변경과 같은 용도군, 관련 물리적 공사를 다룬 011·012·012a 문단을 확인했다. 개별 공사의 승인 여부를 여기서 판단하지 않는다.</CitationBlock>
        <CitationBlock source="YouTube · Square The Build Out (Ggiata)" citeKey={5} href="https://www.youtube.com/watch?v=odwii7_bJww">게시기관의 공식 전사에서 임대료가 먼저 나간 사실과 가스 용량 부족, 최종 검사의 불확실성을 확인했다. 정확한 영상 시각은 확인하지 않았다. 특정 미국 매장의 사례로만 다룬다.</CitationBlock>
        <CitationBlock source="Square · The Build Out 전사" citeKey={6} href="https://squareup.com/us/en/the-bottom-line/videos/making-a-restaurant-with-ggiata/the-build-out">해당 영상의 공식 전사다. Square는 Ggiata가 제작에 참여한 대가를 받았다고 밝혔다. 독립적인 성과 검증과 구분한다.</CitationBlock>
        <CitationBlock source="GOV.UK · 상가 임차인의 책임" citeKey={9} href="https://www.gov.uk/renting-business-property-tenant-responsibilities">임대차에서 정할 수선과 유지, 퇴거 때의 복구 책임을 확인했다. 현지 법정 의무와 계약에서 나눈 책임을 함께 읽는다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">처음부터 퇴거할 때의 비용을 고민했다면 이제 완성 사진으로 알 수 없는 부분을 살펴보자.</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 완성 사진으로는 영업 요건과 철거 비용을 알 수 없다</h2>
        <ShortExplainer spec={INSPECTION} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">가구를 들여놨어도 위생 신고나 소방 검사가 남았을 수 있다. 임대인이 간판이나 배기 덕트 설치를 허용하지 않으면 이미 만든 도면도 고쳐야 한다. 계약에서 빠진 전기와 가스 증설비까지 들면 처음 견적이 낮아도 최종 비용은 커진다.</p>
          <p className="leading-7">퇴거할 때 어떤 시설은 다음 점주에게 넘길 수 있고 어떤 시설은 돈을 들여 철거해야 한다. 새 점주가 배기 덕트를 원해도 임대차와 적용법, 임대인 동의와 새 점주와의 인수 합의가 맞아야 남길 수 있다. 반대로 임대인이 요구했다고 계약에 없던 철거 의무가 모두 생긴다고 단정할 수도 없다. 설치 전에 남길 것과 제거할 것, 비용을 누가 낼지를 문서로 맞춘다.</p>
        </div>
        <p className="mt-4 leading-7"><Link className="text-sky-700 underline dark:text-sky-300" to="/economics/business/shop-daily-operations">다음 글</Link>에서는 개업한 가게에서 주문과 직원 근무, 재고와 정산을 어떻게 연결하는지 살펴본다.</p>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">첫 영업을 준비하려면 설비의 기능을 시험하고 서류와 하자 보수 정보를 넘겨받아야 한다.</p>

        <ReviewPrompts questions={["공사비 4천800만 원, 매출이 없는 기간 30일, 월세 200만 원이면 확인된 현금 필요액은 얼마이고 어떤 돈이 아직 빠졌을까? (3절 참고)", "사업자등록증을 받은 뒤에도 영업 전에 따로 확인할 시설과 신고, 소방 조건은 무엇일까? (7절 참고)", "벽을 닫기 전에 800만 원짜리 전기 작업이 추가됐다. 개업일이 달라질지 알려면 금액 외에 무엇을 확인해야 할까? (7절 참고)"]} />
      </section>
    </div>
  );
}
