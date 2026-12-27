import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { REMAIN, CLOSE, EVIDENCE, DATES, TAX } from "./shop-closure-and-restoration/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import CapChangeTimelineViz from "./shop-closure-and-restoration/viz/CapChangeTimelineViz";
import CashGapTimelineViz from "./shop-closure-and-restoration/viz/CashGapTimelineViz";
import ClosureLanesViz from "./shop-closure-and-restoration/viz/ClosureLanesViz";
import DeductionBranchViz from "./shop-closure-and-restoration/viz/DeductionBranchViz";
import DemolitionSupportCapViz from "./shop-closure-and-restoration/viz/DemolitionSupportCapViz";
import DepositSettlementCellsViz from "./shop-closure-and-restoration/viz/DepositSettlementCellsViz";
import EstimateVsSupportViz from "./shop-closure-and-restoration/viz/EstimateVsSupportViz";
import ReturnStateLayersViz from "./shop-closure-and-restoration/viz/ReturnStateLayersViz";
import SupportGateViz from "./shop-closure-and-restoration/viz/SupportGateViz";

/** 공식 자료 확인: 2026-10-04. 금액 사례는 본문에 표시한 가정입니다. */
export default function ShopClosureAndRestorationArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 가게 문을 닫은 뒤에도 남는 약속</h2>
        <ShortExplainer spec={REMAIN} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">마지막 손님에게 물건을 건넸다고 돈 문제까지 다 끝나지는 않는다. 고객에게 돌려줄 돈과 직원에게 지급할 돈이 남아 있다. 점포를 돌려줄 때는 어떤 상태인지도 확인해야 한다.</p>
          <p className="leading-7">폐업할 때는 앞으로 제공할 물건이나 서비스가 있는지, 더 지급할 돈이 있는지 살핀다. 돈이 들어오는 날과 나가는 날을 맞춰야 정리하는 도중에 다시 빚을 지는 일을 줄일 수 있다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">문을 닫기로 했다면 누구에게 어떤 약속이 남았는지부터 나눠 보자.</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 마지막 주문과 근무, 공간 반환과 신고는 끝나는 날이 다르다</h2>
        <ShortExplainer spec={CLOSE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            고객과는 주문과 환불을 정리하고 직원과 공급자에게는 미지급액을 확인한다. 점포는 약속한 상태로 돌려준다. 관청에는 영업을 끝낸 사실을 알리고 세무상 폐업도 신고한다. 어느 한 가지를 마쳐도 나머지 약속은 그대로 남는다.
          </p>
        </div>

        <FlowRail title="영업을 마치고 남은 돈을 확인하기까지" steps={[{"actor": "어떤 약속이 남았나", "movement": "주문과 근무, 공급 내역을 정리한다.", "receives": "미정산 목록"}, {"actor": "무엇을 돌려주나", "movement": "물건과 공간을 약속대로 돌려준다.", "receives": "인도 확인"}, {"actor": "얼마가 남나", "movement": "입금과 지급, 신고를 마무리한다.", "receives": "확인된 잔액"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          약속마다 마치는 날짜가 다르다. 그중 점포를 돌려줄 때 정산하는 보증금부터 계산해 보자.
        </p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 보증금 3천만 원에서 400만 원과 600만 원을 빼는 조건</h2>
        <DepositSettlementCellsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">보증금이 3천만 원이고 미납 월세가 400만 원인 점포에서 복구 견적이 600만 원 나왔다. 임대인이 복구 비용을 처리하고 점주에게 돌려줄 돈에서 600만 원을 공제하기로 유효하게 합의했다고 하자. 월세 400만 원도 공제하기로 확정했다면 돌려받을 돈은 3천만 − 400만 − 600만 = 2천만 원이다. 금액과 정산 조건은 모두 가정이다.</p>
          <p className="leading-7">이 계산에는 고객 환불과 임금, 세금, 대출을 넣지 않았다. 보증금 정산서의 2천만 원이 폐업한 뒤 점주에게 남는 최종 순현금이라고 단정할 수 없는 이유다. 600만 원이 견적에 불과하다면 공제할 수 있는지와 실제 정산할 금액부터 확인한다.</p>
          <p className="leading-7">점주가 업체에 600만 원을 직접 내고 약속한 복구를 끝냈다면 어떨까? 같은 비용을 보증금에서 또 뺄 수는 없다. 다른 공제가 없다면 미납 월세 400만 원만 뺀 2천600만 원을 돌려받는다. 직접 지급한 600만 원을 반영한 순유입액은 2천만 원이다. 복구비가 같아도 누가 누구에게 먼저 내느냐에 따라 통장에 들어오는 금액과 날짜가 달라진다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">임대인이 복구비를 처리해 2천만 원을 돌려받는 경우를 더 살펴보자. 견적을 받은 뒤 언제 무엇을 합의하고 점포를 넘겨줄까?</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 점포를 넘기는 날과 보증금을 돌려받는 날</h2>
        <ShortExplainer spec={EVIDENCE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">점포를 돌려주는 과정과 돈을 돌려받는 과정을 함께 살펴보자. 철거업체가 낸 견적과 임대인과 합의한 반환 상태, 실제 인도 기록은 각각 다른 단계의 증거다.</p>
        </div>
        <FlowRail
          title="임대인이 복구비를 처리하고 보증금에서 공제하는 경우(가정)"
          steps={[
            { actor: "반환할 돈 확인", movement: "점주가 처음 맡긴 3천만 원과 미납 월세 400만 원의 근거를 대조한다.", receives: "양쪽이 정산을 시작할 때의 금액을 확인한다." },
            { actor: "복구와 인도 합의", movement: "임대인이 비용을 처리하고 600만 원을 공제하기로 한 범위와 조건을 살핀다. 실제로 점포를 넘겼는지도 확인한다.", receives: "임대인이 약속한 대로 점포를 넘겨받는다." },
            { actor: "남은 돈 반환", movement: "임대인이 점주에게 3천만 − 400만 − 600만 = 2천만 원을 돌려준다.", receives: "점주가 잔액과 정산서를 받는다. 다른 채무는 별도로 남는다." },
          ]}
        />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          보증금을 돌려받기 전에 낼 돈이 있다면 어떨까? 남은 일마다 기한을 따로 적는 이유를 살펴보자.
        </p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 정산을 마치지 못한 일마다 담당자와 기한을 정하는 이유</h2>
        <ShortExplainer spec={DATES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            마지막 카드 매출은 폐점 뒤에 들어올 수 있다. 이미 받은 쿠폰 대금도 고객에게 돌려줘야 할 수 있다. 계정을 너무 일찍 닫으면 입금과 환불 기록을 확인하기 어렵다. 먼저 자료를 확보한 뒤 계정을 닫을 순서를 정한다.
          </p>
          <p className="leading-7">600만 원인 복구 견적도 작업 범위에 따라 달라진다. 철거할 부분과 남길 부분, 폐기물 처리와 안전 차단부터 정해야 작업 뒤 같은 시설을 두고 추가 비용을 다투는 일을 줄일 수 있다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          돈을 주고받는 일과 공간을 돌려놓는 일, 관청에 알리는 일을 구분해 보자.
        </p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 정산과 원상복구, 폐업 신고는 어떻게 다를까?</h2>
        <ReturnStateLayersViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">정산은 서로 주고받을 돈과 근거를 맞춰 잔액을 확정하는 일이다. 보증금 3천만 원에서 인정한 공제액을 빼고 남은 돈을 장부에 적는 일이 그 예다.</p>
          <p className="leading-7">원상복구는 약속한 상태로 공간을 돌려놓는 일이다. 무조건 빈 콘크리트 상태로 되돌리라는 뜻은 아니다. 입주 당시 상태와 계약, 나중에 한 합의와 적용 법을 함께 본다.</p>
          <p className="leading-7">폐업 신고는 관청과 세무서에 영업을 끝냈다고 알리는 일이다. 신고가 수리돼도 고객과 직원, 임대인에게 지고 있던 채무는 남을 수 있다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">정산과 원상복구, 폐업 신고를 구분해 마지막으로 영업하는 날부터 점포를 넘길 때까지 따라가 보자.</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 고객과 직원, 공급자, 임대인, 관청에 남은 일</h2>
        <ClosureLanesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">먼저 고객에게 마지막 주문일과 선불권 환불 방법을 알리고 아직 처리하지 못한 주문을 정리한다. 재고와 장비는 소유자를 확인해 팔지, 돌려줄지, 버릴지 결정한다. 리스 장비는 업체에 반납 조건과 중도 종료 금액을 확인하고 철거할 물건에서 뺀다.</p>
          <p className="leading-7">직원의 마지막 근무일과 퇴직 정산 내역을 적는다. 한국 근로기준법 제36조에 따르면 원칙적으로 사유가 발생한 날부터 14일 이내에 금품을 청산해야 한다. 특별한 사정이 있으면 당사자 합의로 기일을 연장할 수 있다. 폐업해도 해고예고 등 고용 절차가 모두 면제되지는 않아 요건을 따로 확인한다.</p>
          <CashGapTimelineViz />
          <p className="leading-7">돌려받을 보증금이 얼마인지와 함께 돈을 내야 할 날짜도 계산한다. 보증금을 받기 전에 지급하기로 한 임금과 환불액의 합계가 300만 원이고 현재 통장에 100만 원이 있다면 그날 200만 원이 모자란다. 나중에 보증금 2천만 원이 들어와도 앞선 지급 기한은 저절로 바뀌지 않는다. 300만 원과 100만 원, 지급 순서는 추가로 둔 가정이다.</p>
          <p className="leading-7">임대차 종료 통지 기간을 확인한 뒤 남길 시설과 제거할 시설을 임대인과 서면으로 정한다. 철거 견적 600만 원에는 수량과 단가, 폐기물 반출과 처리, 전기와 가스 차단, 배관 마감과 간판 제거를 나눠 적는다. 처리업체가 적법하게 처리할 수 있는 범위와 반출 증빙도 확인한다.</p>
          <p className="leading-7">점주가 복구하는 계약이면 공사 전후 사진과 하자를 확인한 뒤 점포를 넘긴다. 임대인이 복구 비용을 처리하면 점포를 넘길 상태와 600만 원을 정산할 범위와 기한을 합의한 문서로 확인한다. 보증금 3천만 원에서 미납 400만 원과 복구비 600만 원을 뺀 정산서에는 점주가 같은 복구비를 이미 따로 지급하지 않았는지도 표시한다. 합의하지 않은 견적을 확정 채무로 적지 않는다.</p>
          <p className="leading-7">
            카드와 배달 대금은 마지막 입금과 환불까지 거래 기록을 대조한다. 이후에도 법에서 정한 기간에는 관련 자료를 보관한다. 전기와 가스, 통신의 최종 검침과 해지 날짜도 확인한다. 철거하거나 점포를 넘기는 동안의 사고에 대비해 보험 보장 기간과 종료 조건을 살펴본다. 개인정보는 필요 없어지면 파기하되 법정 보존 자료는 따로 보관하고 접근을 제한한다.
          </p>
        </div>

        <CitationBlock source="한국 근로기준법 제36조" citeKey={7} href="https://law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&amp;lsJoLnkSeq=1029728519">2026-10-04 확인 당시 시행 중인 조문을 읽었다. 2026-10-09 같은 링크에서 2026-10-08 시행판(법률 제21533호)을 확인했을 때도 제36조 문언은 그대로였다. 지급 사유가 생긴 때부터 14일 이내에 청산하는 원칙과 특별한 사정이 있을 때 합의로 기일을 연장하는 경우를 구분한다.</CitationBlock>
        <CitationBlock source="한국 개인정보 보호법 제21조" citeKey={8} href="https://law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029335625">2026-09-11 시행한 조문을 2026-10-04 확인했다. 불필요한 정보의 파기와 법정 보존 자료의 분리 관리를 구별한다.</CitationBlock>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">거래를 모두 마치고 폐업 신고까지 해도 남는 세무 기한이 있다. 국세청 안내에서 확인해 보자.</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 폐업 신고 뒤에도 세금 신고 일정이 남는다</h2>
        <ShortExplainer spec={TAX} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">보증금을 정산해 2천만 원을 받았어도 마지막 거래와 재고에 관한 세무 처리는 확인해야 한다. 한국 국세청 안내는 폐업 신고와 부가가치세 신고를 나눠 설명한다.</p>
        </div>
        <SourceApplication source="국세청 · 사업을 폐업하는 경우의 신고 안내" excerpt="폐업일이 속한 달의 다음달 25일 이내" application="보증금 3천만 원을 정산하는 일과 별도로 폐업일까지의 거래와 남은 재화를 확인한다. 2026-10-04 확인한 위 기한을 세무 달력에 적는다. 폐업 신고를 했다고 부가세와 소득세, 원천세 신고 등이 모두 끝났다고 처리하지 않는다." />
        <CitationBlock source="국세청 · 사업을 폐업하는 경우의 신고 안내" citeKey={1} href="https://nts.go.kr/nts/na/ntt/selectNttInfo.do?mi=2448&nttSn=1393">2026-10-04 확인한 원문 문구를 근거로 위 사례를 설명했다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">보증금 정산과 세금 신고는 별개다. 정산서에서 복구비를 뺄 수 있는지도 판례의 구체적인 조건을 살펴야 한다.</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 복구비를 공제할 수 없다고 본 판결의 조건</h2>
        <DeductionBranchViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">한국 대법원 2002다52657 판결은 실제로 복구할 의사 없이 시설을 그대로 써서 다시 임대하려 한 경우에 복구비를 공제할 수 있는지 판단했다. 이전 점주가 설치한 시설을 물려받은 점포라면 시설을 넘겨받을 때의 상태와 복구 특약도 따로 확인해야 한다.</p>
          <p className="leading-7">호주 NSW도 계약할 때 반환할 상태를 확인하도록 안내한다. 다만 한국 판결의 결론을 그대로 적용할 수는 없다. 복구 의무는 해당 관할의 법과 계약 내용을 근거로 판단한다.</p>
        </div>
        <SourceApplication source="대법원 2002다52657 · 판결요지 [2]" excerpt="원상복구할 의사 없이 임차인이 설치한 시설을 그대로 이용하여 타에 다시 임대하려 하는 경우" application="견적이 600만 원 나왔어도 곧바로 공제하지 않고 실제로 반환에 관해 무엇을 합의했는지, 시설을 어떻게 쓰는지 확인한다. 이 판결은 특정 사실관계에서 공제를 부정했다. 모든 복구 의무가 없어진다는 결론으로 확대할 수는 없다." />
        <CitationBlock source="대법원 2002다52657 · 판결요지 [2]" citeKey={2} href="https://www.law.go.kr/LSW/precInfoP.do?precSeq=194367">2026-10-04 이 절에서 인용한 원문과 관할 범위를 확인했다.</CitationBlock>
        <CitationBlock source="NSW · What to do at the end of the lease" citeKey={5} href="https://www.smallbusiness.nsw.gov.au/help/common-questions/what-to-do-at-the-end-of-the-lease">Make good 항목에서 최초 기록과 계약상 반환 상태, 공사 대신 금전 정산을 합의하는 경우를 확인했다. 2026-10-09 다시 확인할 때는 페이지가 응답하지 않아 검색 색인의 문장으로만 대조했다. 이 자료로 한국 법의 공제 범위를 정할 수는 없다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          기존 시설을 그대로 쓴다는 사실이 모든 책임을 없애 주지는 않는다. 시설을 넘길 수 있는지, 그 뒤에도 어떤 채무가 남는지 따져 보자.
        </p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 가게 양도와 철거비 지원도 조건과 지급일을 확인한다</h2>
        <CapChangeTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">새 점주가 시설을 원해도 임대인이 새 임대차를 승인하지 않으면 넘기기 어려울 수 있다. 임대인이 시설을 그대로 쓰기로 해도 기존 점주의 미납금과 고객에게 진 채무는 남는다. 각각 어떤 조건에서 언제 의무가 끝나는지 따로 살펴야 한다.</p>
          <p className="leading-7">보증금 정산표의 금액은 예시를 위한 가정이다. 실제 금액은 임대차계약과 점포를 넘겨받을 당시의 상태, 공사 견적과 합의서, 해당 지역의 판례와 세무 기준에 맞춰 확인해야 한다.</p>
          <p className="leading-7">재고를 다른 사업으로 옮기거나 버리는 일, 직원 퇴직 정산, 리스 장비 반납, 고객 개인정보가 담긴 계정 폐기에는 서로 다른 계약과 법이 적용된다. 폐업 신고가 수리된 화면만으로 모든 채무가 사라졌다고 볼 수는 없다.</p>
          <p className="leading-7">철거비 지원금이 확정되기 전에는 돌려받을 돈에 더하지 않는다. 중소벤처기업부의 2025년 1월 영상 03:50에는 최대 400만 원이라고 나온다. 같은 해 7월 영상 01:53에는 400만 원에서 600만 원으로 바뀌었다고 나온다. 두 화면을 게시기관의 자막 전사와 대조하면 두 발표 사이에 지원 한도가 늘었음을 알 수 있다. 7월 30일 보도자료는 2025년 7월 11일 이후 폐업한 경우에 확대된 한도를 적용한다고 설명한다.</p>
          <DemolitionSupportCapViz />
          <p className="leading-7">한국 소상공인시장진흥공단이 2026년 1월 19일에 낸 『희망리턴패키지 원스톱폐업지원』 공고에는 두 가지 한도가 있다. 먼저 폐업일이 2023-01-01~2025-07-10이면 최대 400만 원, 2025-07-11 이후면 최대 600만 원이다. 면적에 따른 한도는 전용면적 3.3㎡당 20만 원이다. 지원금은 두 한도 중 작은 금액을 넘지 못한다. 전자세금계산서의 공급가액만 인정하므로 부가세는 빠진다.</p>
          <p className="leading-7">이 점포가 2025-09-30에 폐업했고 인정받은 전용면적이 33㎡라고 하자(가정). 폐업일 기준 한도는 600만 원이고 면적 한도는 33 ÷ 3.3 × 20만 = 200만 원이다. 따라서 상한은 min(600만, 200만) = 200만 원이다. 같은 33㎡ 점포가 2025-03-10에 폐업했어도 min(400만, 200만) = 200만 원으로 결과는 같다.</p>
          <p className="leading-7">면적이 99㎡라면(가정) 면적 한도는 99 ÷ 3.3 × 20만 = 600만 원으로 커진다. 폐업일이 2025-03-10이면 min(400만, 600만) = 400만 원, 2025-09-30이면 600만 원이 상한이다. 어느 경우든 신청할 수 있는 상한일 뿐 지급액이 확정된 것은 아니다.</p>
          <SupportGateViz />
          <p className="leading-7">한도를 계산하기 전에도 확인할 조건이 있다. 같은 공고는 2023-01-01 이후 폐업한 경우에만 지원하며 점포철거비를 받을 수 있는 횟수는 주민등록번호 기준 1회다. 국세청에 사업자등록을 한 업체를 통해 철거해야 한다. 점주가 직접 철거하면 지원하지 않는다. 지원금을 받은 날부터 3년간은 같은 장소에서 다시 창업하는 데 제한이 있다(2026-01-19 공고, 2026-10-09 확인).</p>
          <p className="leading-7">공고에 나온 정산 서류에는 공사내역서와 세금계산서 또는 카드전표, 업체에 지급한 사실을 확인할 자료, 철거 전후 사진 등이 있다. 임대인이 보증금에서 600만 원을 공제한 정산서만으로 요건을 갖췄다고 볼 수 없다. 점주가 업체에 직접 지급했어도 지원 대상과 인정 비용은 따로 심사받아야 한다.</p>
          <EstimateVsSupportViz />
          <p className="leading-7">그래서 견적 600만 원에서 영상에 나온 최대 지원금 600만 원을 곧바로 빼지 않는다. 33㎡ 사례에서는 상한이 200만 원이다. 실제로 얼마를 받을지는 신청 시점 공고의 대상 공사와 폐업일, 1회 한정 여부, 심사 결과를 확인해야 안다. 지원금 지급일도 보증금 반환일과 따로 적는다. 위 계산은 2026년 1월 공고를 읽는 예다. 그 뒤로 달라진 내용과 남은 예산을 확인해 현재 신청 결과를 판정한 것은 아니다.</p>
        </div>

        <CitationBlock source="중소벤처기업부 · 2025 소상공인 지원사업 영상" citeKey={9} href="https://www.youtube.com/watch?v=T6KNxj3hawQ&t=230s">2025-01-23 공개한 영상의 03:50 화면에서 250만 원→400만 원을 확인했다. 아래 게시기관 전사와 대조했으며 당시 발표의 근거로 쓴다.</CitationBlock>
        <CitationBlock source="중소벤처기업부 · 1월 영상 공식 자막" citeKey={10} href="https://www.mss.go.kr/site/smba/brdcststnVod/brdcststnVodView.do?ctgr_code=C03&searchSeq=ST_000000001222422">희망리턴패키지의 점포 철거비 설명을 읽었다. 게시기관이 영상을 등록한 날은 2025-01-24다.</CitationBlock>
        <CitationBlock source="중소벤처기업부 · 2차 추경 요약 영상" citeKey={11} href="https://www.youtube.com/watch?v=A55z8XrEEdM&t=113s">2025-07-11 공개한 영상의 01:53 화면에서 400만 원→600만 원을 확인했다. 영상 설명의 경영회복 장은 00:58부터 시작한다.</CitationBlock>
        <CitationBlock source="중소벤처기업부 · 7월 영상 공식 자막" citeKey={12} href="https://www.mss.go.kr/site/smba/brdcststnVod/brdcststnVodView.do?ctgr_code=C03&searchSeq=ST_000000001231716">지원 확대 설명과 이후의 세부 공고 안내를 대조했다. 영상 발표만으로 개별 신청의 지급액을 확정할 수는 없다.</CitationBlock>
        <CitationBlock source="중소벤처기업부 · 2025-07-30 점포철거비 확대 보도자료" citeKey={13} href="https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1060542&cbIdx=86&parentSeq=1060542">영상 뒤에 나온 서면 자료에서 한도를 적용할 폐업일과 변경 공고 일정을 확인했다.</CitationBlock>
        <CitationBlock source="소상공인시장진흥공단 · 2026-01-19 원스톱폐업지원 공고" citeKey={14} href="https://ssrf.or.kr/site/kr/html/sub04/0401.html?category=sc04&file_id=3953&mode=D&no=abaae44719e649e9f32b348bdd1d35f0">서천군지속가능지역재단이 게시한 공단 공고의 인쇄면 3~5쪽을 확인했다. PDF 한 페이지에 인쇄면 두 쪽이 들어 있다. 33㎡는 이 공고의 면적 한도를 계산하려고 둔 가정이다.</CitationBlock>

        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">문을 닫은 뒤 남는 현금을 알려면 각 의무가 언제 끝났는지 기록과 증빙을 맞춰 봐야 한다.</p>

        <ReviewPrompts questions={["점주가 업체에 복구비 600만 원을 직접 냈다면 보증금 반환액과 복구비를 반영한 순유입액은 각각 얼마일까? (3절 참고)", "보증금 2천만 원을 받기 전에 300만 원을 내야 하는데 통장에 100만 원만 있다면 그날 얼마가 모자랄까? (7절 참고)", "2026년 1월 공고에서 인정한 면적이 33㎡라면 면적 한도는 얼마일까? 임대인이 600만 원을 공제한 정산서만으로 지원금 지급을 확정할 수 있을까? (10절 참고)"]} />
      </section>
    </div>
  );
}
