import { PAYMENT_CHECK } from "./shop-daily-operations/viz/calculation.shorts";
import { CitationBlock } from "@/components/ui/citation";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { OPEN_CLOSE, RECORDS, EVIDENCE, PAY_RULES } from "./shop-daily-operations/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import ShopDailyOperationsViz from "./ShopDailyOperationsViz";
import MoneyWaterfallViz from "./shop-daily-operations/viz/MoneyWaterfallViz";
import ShiftRecordViz from "./shop-daily-operations/viz/ShiftRecordViz";
import StockGapViz from "./shop-daily-operations/viz/StockGapViz";
import TwoDayLedgerViz from "./shop-daily-operations/viz/TwoDayLedgerViz";
import VenueCriteriaViz from "./shop-daily-operations/viz/VenueCriteriaViz";
import WeeklyThresholdViz from "./shop-daily-operations/viz/WeeklyThresholdViz";

/** 공식 자료 확인: 2026-11-01. 주문, 금액과 정산 시점은 가정이다. */
export default function ShopDailyOperationsArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 카드로 판 20건을 언제 통장에서 볼 수 있을까?</h2>
        <ShopDailyOperationsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">가게에서 주문 한 건을 받을 때마다 재료를 쓰고 사람의 손이 간다. 카드로 결제받으면 아직 받지 못한 돈도 늘어난다. 많이 팔아도 재료가 새거나 입금이 빠지고 급여 계산이 틀리면 은행 잔액은 예상과 달라진다.</p>
          <p className="leading-7">한 음식점에서 하루 동안 받은 주문을 따라가 보자. 재료를 사서 음식을 만들고 직원이 일한 시간을 기록한다. 결제한 돈이 통장에 들어오면 세금 자료까지 챙긴다. 이 기록을 서로 맞춰 보면 어디서 무엇이 빠졌는지 알 수 있다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          같은 주문 20건도 재고와 정산, 근무 장부에 기록하는 시점이 다르다. 장부마다 무엇을 확인할까?
        </p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 영업 준비부터 판매와 마감까지 같은 날의 장부를 맞춘다</h2>
        <ShortExplainer spec={OPEN_CLOSE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">영업을 준비할 때는 재료와 일할 사람을 확보한다. 판매할 때는 어떤 물건을 얼마에 팔았는지 기록한다. 마감할 때는 남은 재료와 나중에 들어올 돈, 직원에게 줄 돈을 확인한다. 세 단계의 기록이 같은 하루를 가리켜야 한다.</p>
          <p className="leading-7">점주 혼자 가게를 운영해도 세 가지 일을 모두 해야 한다. 재료를 주문한 사람과 받은 사람이 다르다면 누가 몇 개를 주문하고 받았는지 특히 주의해서 맞춰야 한다.</p>
        </div>

        <FlowRail title="하루 영업을 마치기 전에 확인할 세 가지" steps={[{"actor": "무엇을 준비했나?", "movement": "필요한 재료와 일할 사람을 정한다.", "receives": "영업 준비"}, {"actor": "무엇을 팔았나?", "movement": "판매한 물건과 결제 금액을 기록한다.", "receives": "주문 기록"}, {"actor": "기록과 일치하나?", "movement": "남은 재료를 세고 지급할 돈을 확인한다.", "receives": "하루 마감"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">오전에 준비한 재료로 하루 20건을 팔면 마감 때 어떤 숫자가 남을까?</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 20건에 16만 원을 결제받고 이틀 뒤에 입금된다</h2>
        <MoneyWaterfallViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">작은 음식점에서 하루에 20건을 건당 8천 원에 팔았다. 손님은 모두 카드로 결제했다. 음식을 한 개 만들 때 쓰는 재료를 한 개 분량으로 센다. 아침에 10개 분량이 있었고 새로 15개 분량을 받았다. 한 개 분량의 원가는 모두 2천 원이다. 마감 때 세어 보니 4개 분량이 남았고 1개 분량은 버렸다. 결제업체는 판매대금의 2%를 떼고 이틀 뒤에 돈을 보낸다. 숫자와 지급기한은 모두 가정이다. 세금 계산과 환불, 보류와 추가 조정은 생략한다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">고객이 결제한 16만 원에서 수수료 3천200원을 떼면 15만6천800원을 받는다. 여기서 판매에 쓴 재료 20개의 원가 4만 원과 버린 재료 1개의 원가 2천 원을 빼면 11만4천800원이 남는다. 아직 입금 전이니 이 돈이 오늘 통장에 들어온 건 아니다. 인건비와 월세, 세금도 내야 한다.</p>
          <p className="leading-7">이날 직원 한 사람은 실제로 4시간 일했다. 근무 도중 자유롭게 쓴 휴게 30분은 이 4시간과 별도로 기록했다. 임금률과 유급 휴게, 수당 등은 계약과 현지 규정에 따라 계산한다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">재료 25개가 어디로 갔는지, 주문 20건의 대금이 언제 들어오는지 따라가 보자.</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 주문 번호로 사용한 재료와 받을 돈을 찾는다</h2>
        <TwoDayLedgerViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">판매일과 입금일을 같은 날로 기록하면 실제로 이틀을 기다렸다는 사실이 사라진다. 재료도 입고한 15개를 모두 그날 판매에 썼다고 기록하면 시작할 때 있던 재료와 마감 때 남은 4개, 버린 1개가 맞지 않는다.</p>
        </div>
        <FlowRail title="(가정) 20건 × 8천 원, 재료 25개 중 판매 20·폐기 1·잔여 4" steps={[
          { actor: "무엇을 받았나", movement: "처음에 있던 10개와 새로 받은 15개를 확인한다.", receives: "25개 분량의 재료" },
          { actor: "무엇을 제공했나", movement: "20개를 만들어 팔고 1개를 버려 4개가 남는다.", receives: "고객 결제 16만 원" },
          { actor: "얼마가 들어오나", movement: "수수료 3천200원을 뺀 돈이 이틀 뒤에 들어왔는지 확인한다.", receives: "입금 예정 15만6천800원" },
        ]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          은행 잔액만으로는 재료 수량과 결제 금액이 맞는지 알 수 있을까?
        </p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 장부에 남아야 할 재료 5개 중 1개가 보이지 않는다</h2>
        <StockGapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">판매한 수량만 빼면 5개가 남아야 하는데 실제로는 4개다. 이 1개 차이를 기록한다. 상해서 버렸는지, 직원이 식사로 썼는지, 주문 기록이 빠졌는지에 따라 다음 날 할 일이 달라진다. 이 가게에서는 재료 1개를 버린 사실을 확인해 2천 원을 손실로 기록한다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">통장에 15만6천800원이 들어온 날 매출 16만 원을 또 잡으면 한 번 판 음식을 두 번 판 셈이다. 주문 기록으로는 판매를 확인한다. 결제업체 자료로는 송금 대상과 차감액을, 은행 자료로는 실제 입금을 확인한다.</p>
          <p className="leading-7">직원이 일한 4시간 중 손님이 뜸했던 시간도 실제로 근무했는지와 계약 조건에 따라 임금을 줘야 할 수 있다. 매출만 보고는 언제 일했는지 알 수 없어 출퇴근과 휴게 기록이 따로 필요하다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          재료 수량과 입금액, 일한 시간을 각각 무엇과 대조할까?
        </p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 재고실사와 매출 정산 대조, 급여 대조</h2>
        <ShortExplainer spec={RECORDS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">남은 물건을 직접 세어 기록과 맞추는 일이 재고실사다. 처음에 있던 10개와 입고한 15개가 판매 20개, 폐기 1개, 잔여 4개와 맞는지 본다.</p>
          <p className="leading-7">판매 기록을 결제업체의 송금 내역과 은행 입금에 맞춰 보는 일이 매출 정산 대조다. 고객이 낸 16만 원과 통장에 들어온 15만6천800원의 차이가 수수료 3천200원과 일치하는지 확인한다.</p>
          <p className="leading-7">일한 시간과 약정 임금률, 적용할 수당과 공제, 실제 지급액을 맞춰 보는 일을 여기서는 급여 대조라고 한다. 이 직원의 급여를 계산할 때는 실제로 일한 4시간에서 출발한다. 주문 수만 보고 임금을 임의로 정하지 않는다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">이 세 장부를 쓰는 과정을 영업 전부터 주문 20건을 마감할 때까지 살펴보자.</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 주문 20건을 준비하고 이틀 뒤 입금까지 확인한다</h2>
        <ShiftRecordViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">영업 전에 남은 재료 10개를 직접 확인하고 공급자에게 15개를 주문한다. 입고할 때 수량과 상태, 납품일과 보관 조건을 확인하고 거래명세를 세금 증빙과 연결한다. 납품이 늦어지면 누가 대신 주문할지, 어떤 경우에 반품할 수 있는지, 다시 주문하면 언제 받을 수 있는지도 정해 둔다.</p>
          <p className="leading-7">주방에서는 보관 온도와 사용기한을 확인해 먼저 써야 할 재료부터 꺼낸다. 20건을 제공하고 1개를 버려 4개가 남았다. 버린 날짜와 이유를 적어 두면 다음 주문 때 너무 많이 샀는지, 보관에 문제가 있었는지 살펴 고칠 수 있다. 주문량을 정할 때는 판매량 외에 입고까지 걸리는 날과 실제 판매량의 변동도 고려한다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">일을 시작하기 전에 할 일과 시간, 임금과 지급일을 정한 계약을 주고받는다. 출퇴근 시각을 적고 실제 근로와 휴게를 나눠 기록한다. 적용 법령에 따라 얼마나 쉬게 해야 하는지, 그 시간을 유급으로 처리할지도 확인한다. 이 직원이 일한 4시간에는 이미 휴게가 빠져 있으므로 다시 빼지 않는다.</p>
          <p className="leading-7">한국 근로기준법 제54조에 따르면 4시간 일할 때는 30분 이상, 8시간 일할 때는 1시간 이상 근로 도중에 쉬게 해야 한다. 근로자가 자유롭게 쓸 수 있는 휴게시간을 줘야 하며 5인 미만 사업장에도 적용된다. 2026년 최저임금은 업종 구분 없이 시간당 10,320원이다. 이 직원이 일한 4시간에는 적어도 4 × 10,320 = 41,280원이 든다.</p>
        </div>
        <WeeklyThresholdViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">같은 직원이 매주 4일씩 일하기로 했다면 주 소정근로시간은 16시간이다. 그 주 소정근로일에 개근하면 주휴수당을 받는다(시행령 제30조 제1항). 매주 3일이면 12시간으로 4주 평균 주 15시간에 못 미친다. 이때는 제18조 제3항에 따라 주휴일(제55조)과 연차휴가(제60조) 규정이 적용되지 않는다. 주휴일은 1주일에 평균 1회 이상 주는 유급휴일이다(제55조 제1항). 근무일수는 가정이다. 2026-11-01에 확인한 근로기준법과 2026년 최저임금 공식 고시를 적용했다.</p>
          <p className="leading-7">급여일에는 근무 기록으로 계산한 총액에서 세금과 보험료 등 적법한 공제를 반영해 실제로 준 돈과 맞춰 보고 명세서를 건넨다. 입사와 퇴사 때는 근무형태에 따라 사회보험 신고 대상과 기한도 확인한다.</p>
          <p className="leading-7">마감할 때 판매 20건의 매출 16만 원을 결제방식별로 모은다. 결제업체가 보내기로 한 15만6천800원에 어떤 주문과 수수료 3천200원이 포함됐는지 확인한다. 이틀 뒤 은행에서 실제 입금을 확인하기 전까지는 미입금으로 남긴다. 배달 주문이라면 플랫폼과 점주가 각각 부담한 할인액, 광고비와 배달비, 환불을 따로 대조한다. 이때는 사례의 카드 수수료율 2%를 그대로 쓰지 않는다.</p>
          <p className="leading-7">2%는 정산 구조를 설명하려고 정한 값이다. 금융위원회의 2026년 하반기 안내를 보면 연매출 3억 원 이하 영세가맹점의 우대수수료율은 신용카드 0.40%, 체크카드 0.15%다. 연매출 30억 원 이하의 다른 구간에는 이보다 높은 우대율이 적용된다. 이 음식점이 연매출 3억 원 이하 신용카드 우대 대상이라고 다시 가정하면 16만 원의 수수료는 640원이다. 실제 적용률은 여신금융협회나 카드사의 가맹점 조회와 정산 내역에서 확인한다.</p>
          <p className="leading-7">사업에 쓰는 계좌를 생활비 계좌와 나누면 거래를 찾기 쉽다. 한국에서 사업용계좌를 신고하고 써야 하는지는 복식부기의무자 등 적용 대상에 드는지에 따라 달라진다. 모든 영세 점주가 같은 신고 의무를 지지는 않는다. 카드와 플랫폼에 등록한 예금주와 사업자, 환불 경로도 맞춰 본다. 개인 생활비를 인출한 내역을 재료 구입비로 적지 않는다.</p>
          <p className="leading-7">매일 거래 자료를 모은다. 월말에는 빠진 거래와 취소, 미입금 내역을 확인하고 실제 재고를 정리한다. 세금계산서와 카드 영수증, 현금영수증 등 증빙을 회계 기록에 연결하고 과세유형에 맞춰 신고 일정을 관리한다. 여기서는 세금 전 운영 결과만 비교했다. 16만 원만으로 부가세나 소득세를 모두 계산할 수는 없다.</p>
        </div>
        <ShortExplainer spec={PAYMENT_CHECK} />
        <AlgorithmBlock title="판매일의 재료와 이틀 뒤 카드 입금을 맞추는 절차 (의사코드)" input={["판매일: 시작 재료 10, 입고 15, 판매 20, 폐기 1, 실사 4", "판매일 결제 160000원과 수수료 3200원, 이틀 뒤 실제 입금 156800원"]} steps={[
          { code: "예상 잔여 ← 시작 + 입고 − 판매 − 폐기", note: "10 + 15 − 20 − 1 = 4개 분량이 남는다." },
          { code: "재고 차이 ← 실사 − 예상 잔여", note: "4 − 4 = 0이므로 기록과 실제 수량이 맞는다. 이유를 알 수 없는 차이는 지우지 않는다." },
          { code: "예정 입금 ← 고객 결제 − 수수료", note: "환불과 보류, 추가 조정이 없다고 가정하면 156800원이다." },
          { code: "입금 차이 ← 실제 입금 − 예정 입금", note: "같은 묶음에 든 주문과 지급일을 맞춘 뒤 차이가 0인지 확인한다." },
        ]} output="재고 차이 0개와 입금 차이 0원, 폐기 손실 2000원과 근무 4시간은 별도 기록" />
        <CitationBlock source="고용노동부 · [카드뉴스] 5인미만 사업장 적용 노동법(2022-05-10)" citeKey={1} href="https://www.moel.go.kr/news/cardinfo/view.do?bbs_seq=20220500493">근로계약서 교부와 임금명세서의 구성과 계산, 공제 항목을 확인했다. 5인 미만 사업장에도 휴게시간과 주휴일 규정이 적용된다는 안내가 있다. 2022년 자료라 당시 최저임금 9,160원은 쓰지 않고 2026-11-01에 2026년 공식 고시와 대조했다.</CitationBlock>
        <CitationBlock source="고용노동부 · 2026년 적용 최저임금" citeKey={2} href="https://www.moel.go.kr/news/enews/report/enewsView.do?news_seq=18144">2026년 시간급 10,320원과 모든 사업장에 같은 금액을 적용한다는 공식 고시 안내를 2026-11-01에 확인했다. 본문의 4만1천280원은 수당과 공제, 보험을 반영하기 전의 단순 하한이다.</CitationBlock>
        <CitationBlock source="금융위원회 · 2026년 하반기 영세·중소가맹점 우대수수료율" citeKey={3} href="https://www.fsc.go.kr/po010104/87498?srchCtgry=4">2026-08-14부터 적용한 연매출 구간별 신용카드와 체크카드 우대수수료율과 실제 적용률 조회 방법을 2026-11-01에 확인했다. 본문에서 쓴 2%는 이 표에서 가져온 값이 아니다.</CitationBlock>
        <CitationBlock source="한국 소득세법 제160조의5" citeKey={4} href="https://www.law.go.kr/법령/소득세법/제160조의5">2026-07-01 시행본에서 사업용계좌 사용 대상과 신고 범위를 2026-11-01에 확인했다.</CitationBlock>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 20건으로 재료와 근무, 정산 기록을 맞춰 봤다. 폐기 손실과 실제 입금은 어떤 자료에서 확인할 수 있을까?</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 버린 재료와 은행에 들어온 돈을 따로 확인하는 근거</h2>
        <ShortExplainer spec={EVIDENCE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">판매한 20개와 버린 1개는 모두 재고에서 빠진다. 그래도 판매에 쓴 비용과 폐기 손실은 구분해 적는다. IAS 2 공식 안내에서 재고 손실을 언제 비용으로 잡는지 읽어 보자. 여기서는 재고 손실을 구분하는 원리를 가져왔다. 모든 소상공인이 IFRS를 의무적으로 적용한다고 가정하지 않는다.</p>
        </div>
        <SourceApplication source="IAS 2 · About, inventory losses" excerpt="all losses of inventories are recognised as an expense" application="버린 재료 1개 × 2천 원 = 2천 원을 따로 기록한다. 판매에 쓴 재료비 4만 원과 합치면 4만2천 원이다. 매출 16만 원에서 이 금액과 수수료 3천200원을 빼면 인건비와 월세, 세금을 내기 전에 11만4천800원이 남는다." />
        <CitationBlock source="IAS 2 Inventories" citeKey={5} href="https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/">공식 About에서 재고를 팔거나 손실이 났을 때 비용으로 잡는 시점을 설명한다.</CitationBlock>
        <p className="mt-5 leading-7">Stripe의 정산 대조 문서에서는 은행 송금 한 건에 어떤 거래가 들어갔는지 찾는다. 이 사례라면 같은 송금에 포함된 20건과 수수료를 찾아 15만6천800원과 맞춘다. 실제 보고서에서는 환불과 분쟁, 다른 조정도 확인한다. 이 보고서는 자동 송금 등을 다룬다. 일반 수동 송금에는 잔액 보고서를 쓰고 즉시 송금은 거래 이력과 별도로 대조하라고 안내한다.</p>
        <CitationBlock source="Stripe · Payout reconciliation report" citeKey={6} href="https://docs.stripe.com/reports/payout-reconciliation">송금별 거래와 수수료, 잔액을 대조하는 결제업체의 문서다. 2%와 이틀은 설명을 위해 가정한 값으로 Stripe의 요금이나 일정을 뜻하지 않는다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">폐기 1개의 원가를 판매 비용에서 구분한 근거를 살폈다. 직원이 일한 기록은 나라마다 어떻게 남길까?</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 같은 4시간을 일해도 나라에 따라 급여 계산이 달라진다</h2>
        <ShortExplainer spec={PAY_RULES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">호주의 해당 노동법에 따라 직원을 고용하면 근무 기록과 지급 기록을 남기고 직원에게 임금명세서를 준다. 이 사례의 4시간에 해당하는 임금을 호주에서 계산하려면 화폐 단위 외에도 직종별 규정과 고용형태, 시간대별 수당과 연금 부담을 다시 확인해야 한다.</p>
          <p className="leading-7">한국에서는 근로계약과 출퇴근 기록, 임금대장과 명세서를 고용 및 급여 신고와 연결해 확인한다. 미국 등에서는 연방과 주, 지방의 규칙이 해당 사업장에 적용되는지 살핀다. 자료를 보관할 기간과 명세서를 줄 시점도 현지 규정을 따른다. 호주의 기간을 다른 나라에 그대로 적용할 수는 없다.</p>
        </div>
        <SourceApplication source="Fair Work Ombudsman · Record-keeping fact sheet, Overview" excerpt="make and keep accurate and complete records for all of their employees" application="20건을 팔던 날에 실제로 일한 4시간을 기록한다. 약정과 법에 따라 계산한 총액과 공제액을 실제로 지급한 돈과 맞춰 본다. 매출이 적다고 근무 기록을 줄이지 않는다." />
        <CitationBlock source="Australia Fair Work Ombudsman · Record-keeping and pay slips" citeKey={7} href="https://www.fairwork.gov.au/tools-and-resources/fact-sheets/rights-and-obligations/record-keeping-pay-slips">호주의 해당 노동법에 따른 근무 기록과 명세서, 보관 의무에 관한 설명을 2026-11-01에 확인했다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">4시간을 일한 대가를 계산할 때 적용할 규칙까지 살펴봤다. 장부가 모두 맞아도 영업 중에 바로 대응해야 할 일은 무엇일까?</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 장부를 맞춘 뒤에도 남는 안전과 관리 책임</h2>
        <VenueCriteriaViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            11만4천800원에서 직원이 일한 4시간의 임금과 임대료, 보험료, 세금, 설비 비용까지 반영해야 하루 순이익을 알 수 있다. 돈을 받지 않고 일한 점주의 시간은 사업 선택을 비교할 때 기회비용으로 따진다. 장부에 임금으로 바로 올리지는 않는다. 같은 20건도 언제 주문이 몰렸는지에 따라 필요한 인력과 조리 대기시간이 달라진다. 근무표를 짤 때 하루 평균만 봐서는 안 되는 이유다.
          </p>
          <p className="leading-7">음식점에서는 재료 수량을 세는 일만큼 안전하게 보관하고 조리하는 일도 중요하다. 한국에서는 영업자 위생교육과 종사자 건강진단, 시설과 영업자가 지켜야 할 사항을 관할 위생부서와 확인한다. 냉장 설비 고장이나 교차오염, 알레르기 문의로 고객이 피해를 볼 수도 있다. 마감까지 기다리지 않고 영업 중에 바로 대응할 책임자를 정해 둔다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            화재보험과 배상책임보험은 무엇을 얼마까지 보장하고 자기부담금과 면책 조건이 어떻게 되는지 살핀다. 법정 의무보험과 임대차에서 약속한 보험은 따로 확인한다. 한국에서 음식점이 다중이용업소에 해당하는지는 면적과 층, 출입구에 따라 달라진다. 영업장 바닥면적 합계가 100㎡ 이상이면 해당하고 지하층은 66㎡ 이상부터 해당한다. 지상 1층이나 지상과 직접 닿는 층이면서 주된 출입구가 건물 밖 지면과 바로 이어지면 제외된다. 앞 글에서 본 내부 계단으로 연결된 복층 영업장은 이 예외에서 빠진다. 보험에 들어도 예방 점검과 안전 책임은 남는다.
          </p>
          <p className="leading-7">쓰레기와 폐유 등은 종류별로 어떻게 수거하고 보관하고 처리할지 관할 지자체와 계약 업체에 확인한다. 고객 연락처와 CCTV, 직원 급여정보는 업무에 필요한 사람만 볼 수 있게 하고 보관 목적과 기한을 정한다. 가게를 넘기거나 문을 닫을 때는 이 자료와 미정산 거래도 함께 정리한다.</p>
          <p className="leading-7">
            한국 개인정보 보호법 제21조에 따르면 필요 없어진 개인정보는 지체 없이 파기한다. 다른 법령에 따라 보존할 의무가 있으면 그 자료를 분리해 관리한다. 폐업했다고 급여와 세무 증빙을 모두 지우거나 모든 고객 연락처를 계속 보관해서는 안 된다.
          </p>
        </div>
        <CitationBlock source="법제처 · 음식점 화재배상책임보험과 안전시설" citeKey={8} href="https://easylaw.go.kr/CSP/OnhunqueansInfoRetrieve.laf?onhunqnaAstSeq=91&onhunqueSeq=4365">페이지 하단의 &ldquo;2026년 9월 15일 기준으로 작성&rdquo; 안내를 2026-11-01에 확인했다. 면적과 층, 출입구와 업종에 따른 대상과 예외를 확인했다.</CitationBlock>
        <CitationBlock source="한국 개인정보 보호법 제21조" citeKey={9} href="https://www.law.go.kr/LSW/lsLawLinkInfo.do?chrClsCd=010202&lsJoLnkSeq=900078981">2026-09-11 시행본에서 불필요한 개인정보 파기와 다른 법령에 따라 보존할 자료의 분리 저장 및 관리에 관한 내용을 2026-11-01에 확인했다.</CitationBlock>
        <CitationBlock source="법제처 · 음식점 건강진단" citeKey={10} href="https://easylaw.go.kr/CSP/CnpClsMain.laf?ccfNo=4&cciNo=1&cnpClsNo=1&csmSeq=839&popMenu=ov">일을 시작하기 전에 건강진단을 받아야 하는 대상과 시기, 예외를 2026-11-01에 확인했다. 개별 사례에 적용되는지는 관할기관에 확인한다.</CitationBlock>
        <CitationBlock source="법제처 · 식품위생교육 대상과 예외" citeKey={11} href="https://easylaw.go.kr/CSP/CnpClsMain.laf?popMenu=ov&csmSeq=839&ccfNo=4&cciNo=1&cnpClsNo=2">2026-10-15 기준 안내에서 영업자 교육과 대리, 면제 범위를 2026-11-01에 확인했다. 안내 상단에는 2026-12-31 시행 개정을 아직 반영하지 않았다고 표시돼 있었다.</CitationBlock>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">한 건의 주문에 쓰인 재료와 일한 시간, 실제로 받은 돈을 대조하면 이익이나 손실이 어디서 생겼는지 찾아 다음 영업에 반영할 수 있다.</p>
        <ReviewPrompts questions={["25개 분량에서 20개를 팔고 1개를 버렸다. 남은 수량과 다른 비용을 빼기 전 금액은 얼마일까? 오늘 통장 잔액과도 같을까? (3절 참고)", "매출 16만 원과 이틀 뒤 입금 15만6천800원을 모두 매출로 적으면 무엇이 잘못될까? (5절 참고)", "판매일에 아직 입금되지 않은 정산 예정액과 직원이 실제로 일한 4시간은 각각 어떻게 기록할까? (7절 참고)"]} />
      </section>
    </div>
  );
}
