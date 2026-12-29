import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PIPES, SUPPLY, PAY, ACCESS, GAP, BILL } from "./water-utility-and-tariffs/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import BillLedgerViz from "./water-utility-and-tariffs/viz/BillLedgerViz";
import ConservationGapViz from "./water-utility-and-tariffs/viz/ConservationGapViz";
import ShortfallViz from "./water-utility-and-tariffs/viz/ShortfallViz";
import TariffReachViz from "./water-utility-and-tariffs/viz/TariffReachViz";
import TariffShapeViz from "./water-utility-and-tariffs/viz/TariffShapeViz";

/** teach-system S→B→0…7. 공식 문서 확인 2026-10-04, 사례 수치는 가정. */
export default function WaterUtilityAndTariffsArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teaching-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">S · 내년에도 깨끗한 물을 받으려면 오늘 무엇에 돈을 써야 할까?</h2>
        <ShortExplainer spec={PIPES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">오늘 수돗물이 잘 나온다고 땅속의 배관을 계속 쓸 수 있는 것은 아니다. 지금 쓰는 물을 깨끗하게 만드는 일과 낡은 관을 교체하는 일에는 돈을 쓰는 시점이 다르다.</p>
          <p className="leading-8">수도 요금을 정할 때는 물을 안전하게 공급하는 데 드는 총비용과 가구가 감당할 몫을 함께 따진다. 어떤 가구가 요금을 덜 내도록 지원한다면 그 차이를 누가 채울지도 정해야 한다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">물을 계속 공급하는 데 드는 돈은 누가 어떻게 낼까?</p>
      </section>
      <section id="black-box" data-teaching-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">B · 물을 공급받은 가구가 요금을 내고 정부가 일부를 지원한다</h2>
        <ShortExplainer spec={SUPPLY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">수도사업자는 물을 모아 처리한 뒤 집으로 보낸다. 가구는 사용한 물의 요금을 낸다. 일부 가구의 요금을 정부가 대신 내면 수도사업자가 받는 돈의 출처가 달라진다.</p>
          <p className="leading-8">사용한 물을 처리하는 하수 처리는 별도의 서비스다. 한 청구서에 함께 적혀 있어도 물을 공급하는 일과 쓴 물을 처리하는 일을 나눠 본다. 그래야 비용을 빠뜨리거나 두 번 세지 않는다.</p>
        </div>
        <NumericPath title="큰 흐름부터 읽기" steps={[{"label": "공급하기", "value": "1"}, {"label": "사용·지급하기", "value": "2"}, {"label": "차액 채우기", "value": "3"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">물을 공급하는 데 드는 비용을 가구와 정부가 낸 돈으로 충당할 수 있는지 한 장부에서 확인해 보자.</p>
      </section>
      <section id="case" data-teaching-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">0 · 공급 비용 90 가운데 가구가 80을 내고 정부가 10을 낸다</h2>
        <BillLedgerViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">한 해 정수와 운영에 60, 배관 교체에 30이 필요하다고 하자(가정). 서비스를 제공하는 데 필요한 자원은 모두 90이다. 정부가 취약 가구를 대신해 요금 10을 내면 가구가 낸 80과 정부가 낸 10을 합쳐 수도사업자가 90을 받는다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">지원금 10은 원래 가구가 내야 할 요금을 대신 낸 돈이다. 같은 돈을 서비스 비용에 또 더해 100으로 적으면 중복이다. 별도의 연결 공사나 지원 행정에 실제로 10이 더 들었다면 그때는 추가 자원 비용으로 센다.</p>
        </div>
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">서비스에 드는 90 중 10은 부담하는 사람만 달라졌다. 정부가 이 돈을 제때 보내지 않으면 어떻게 될까?</p>
      </section>
      <section id="picture" data-teaching-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1 · 지원금을 약속한 날과 실제 입금한 날이 다를 수 있다</h2>
        <ShortExplainer spec={PAY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">가구가 80을 내면 정부가 대신 내기로 한 10이 들어와야 필요한 90이 모인다. 예산을 승인한 뒤에도 지급이 늦어지면 수도사업자는 현금이 모자란다. 지원을 약속했는지와 지금 쓸 돈이 있는지는 따로 살펴야 한다.</p>
        </div>
        <NumericPath title="(가정) 같은 공급 비용의 지급자를 나누기" steps={[{"label": "가구 지급", "value": "80"}, {"label": "정부가 대신 지급", "value": "+10"}, {"label": "공급자 수입·필요액", "value": "90"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">80+10=90이 되려면 두 금액이 모두 들어와야 한다. 돈이 모자라 배관 교체를 미루면 어떤 일이 생길까?</p>
      </section>
      <section id="need" data-teaching-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2 · 물을 아껴도 땅속의 관은 계속 고쳐야 한다</h2>
        <ConservationGapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">가구에서 물을 아끼면 정수에 드는 전력과 약품을 일부 줄일 수 있다. 하지만 이미 깔아 둔 관은 계속 수리하고 교체해야 한다. 필요한 인력도 물 사용량만큼 줄지는 않는다. 사용량에 비례해 요금을 받으면 절수로 수입부터 줄어들 수 있다.</p>
          <p className="leading-8">요금을 낮추려고 배관 교체에 쓸 30을 뒤로 미루면 올해 수입과 지출은 맞을 수 있다. 그사이 설비 상태가 나빠지면 나중에 누수와 단수로 비용을 치르게 된다. 그래서 지금 쓰는 사람과 나중에 쓸 사람의 부담을 함께 본다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">물을 적게 써도 드는 비용을 누가 낼까? 요금을 낮춰도 물을 쓸 수 없는 집이 있을까?</p>
      </section>
      <section id="names" data-teaching-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3 · 서비스 비용과 최종 부담자, 물을 쓸 수 있는 조건</h2>
        <ShortExplainer spec={ACCESS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">물을 끌어오고 깨끗하게 처리하는 일부터 배관 유지와 교체까지 포함해 서비스의 전체 비용을 센다. 여기서 90은 한 해에 필요한 현금 지출을 단순화한 값이다. 감가상각을 반영한 회계 비용과는 다르다.</p>
          <p className="leading-8">비용을 결국 누가 내는지 따지는 것을 부담 귀속이라고 한다. 같은 90도 가구가 전부 낼 수 있고 세금으로 일부를 충당할 수도 있다.</p>
          <p className="leading-8">필요한 때에 안전한 물을 쓸 수 있고 그 비용을 감당할 수 있는지를 서비스 접근성이라고 한다. 수도관이 없는 집은 이미 연결된 집의 요금을 깎아 줘도 혜택을 받지 못한다.</p>
        </div>
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">공급 비용이 90으로 같을 때 가구에서 받는 요금을 바꿔 보자.</p>
      </section>
      <section id="mechanism" data-teaching-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4 · 가구가 60을 내고 정부가 10을 지원해도 20이 모자란다</h2>
        <ShortfallViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">가구에서 걷은 80에 정부가 지급한 10을 더하면 서비스 비용 90을 충당할 수 있다. 가구에서 걷는 돈을 60으로 낮추고 지원은 10으로 두면 총수입은 70이고 20이 모자란다(가정). 지원을 더 받거나 다른 수입을 마련하지 못하면 배관 교체나 운영을 줄여야 한다.</p>
        </div>
        <TariffShapeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">사용량에 관계없이 받는 기본요금을 높이면 수입은 안정되지만 물을 적게 쓰는 집의 부담이 커질 수 있다. 사용량에 따라 내는 단가를 높이면 절수에 도움이 될 수 있다. 다만 식구가 많은 저소득 가구에는 불리할 수 있다.</p>
          <p className="leading-8">요금표를 바꿔도 수도 서비스를 제공하는 데 드는 비용은 사라지지 않는다. 요금과 세금, 차입 중 어느 방법을 쓰느냐에 따라 누가 언제 부담할지가 달라진다. 빌린 돈은 나중에 갚아야 하므로 그때 필요한 돈을 어디서 마련할지도 함께 정해야 한다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">정부가 지원한 뒤에도 20이 모자란다. 요금으로만 비용을 얼마나 회수했는지도 따로 계산해야 할까?</p>
      </section>
      <section id="source" data-teaching-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5 · 세계은행이 설명한 재원 공백을 수입 70과 비용 90으로 계산한다</h2>
        <ShortExplainer spec={GAP} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">세계은행의 수도 요금 연구에서는 요금만으로 전체 비용을 충당하지 못한 부분을 따로 본다. 사례에서 서비스 비용 90과 가구가 낸 요금 60의 차이는 30이다. 정부가 10을 지급한 뒤에도 20이 모자란다.</p>
          <p className="leading-8">요금으로 얼마를 걷고 다른 재원에서 얼마를 받을지는 정책으로 정한다. 다만 둘을 합쳐도 90에 못 미치는 상황에서 안정적인 공급을 약속하면 설비 교체나 다른 사업에 쓸 돈을 가져와야 한다.</p>
        </div>
        <SourceApplication source="World Bank · Troubled Tariffs, How Should Costs Be (re)Covered?" excerpt="the difference between revenues collected through tariffs and full economic cost recovery constitutes an economic shortfall" application="서비스 비용 90에서 요금 60을 빼면 30이 부족하다. 정부가 10을 지급한 뒤에도 20이 모자란다. 지원금은 서비스 비용에 다시 더하지 않는다." />
        <CitationBlock source="World Bank · Troubled Tariffs, How Should Costs Be (re)Covered?" citeKey={1} href="https://documents1.worldbank.org/curated/en/568291635871410812/pdf/Troubled-Tariffs-Revisiting-Water-Pricing-for-Affordable-and-Sustainable-Water-Services.pdf">요금과 지원, 전체 비용을 나눠 보는 세계은행 연구다. 본문 사례에서는 현금 지출을 단순화했다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">요금만으로 모자란 30과 지원을 받아도 부족한 20을 구분했다. 실제 청구서에는 어떤 항목이 들어갈까?</p>
      </section>
      <section id="comparison" data-teaching-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6 · 싱가포르의 수도 요금 청구서에는 목적이 다른 세 항목이 있다</h2>
        <ShortExplainer spec={BILL} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">싱가포르 PUB는 물을 생산하고 공급하는 요금과 절약을 유도하고 물의 희소성을 반영하는 세금, 사용한 물을 처리하는 세금을 구분한다. 단가를 비교하기 전에 어떤 비용과 정책 목적을 담았는지 살핀다.</p>
          <p className="leading-8">여기서 가정한 공급 비용 90을 싱가포르의 요금으로 바꿔 계산할 수는 없다. 물을 공급하는 비용만 센 값과 하수 처리까지 포함한 청구액은 범위가 다르다. 다른 나라에서도 지역 수도사업자의 요금표와 정부가 지원하는 대상을 확인한다.</p>
          <p className="leading-8">제도는 2026-10-04에 확인했다. 건조한 지역은 물을 끌어오는 비용이 다르고 인구가 흩어져 사는 곳은 긴 배관을 놓는 비용이 다르다. 요금이 같다고 효율도 같다고 볼 수는 없다.</p>
        </div>
        <SourceApplication source="PUB Singapore · Water Price, Components of the Water Price" excerpt="There are three components to the water price in the monthly bill." application="서비스 비용 90과 청구액을 비교하려면 급수와 절약 유도, 하수 처리 중 어디까지 포함했는지 맞춘다. 같은 10이라도 세금과 가구 지원금은 역할이 다르다." />
        <CitationBlock source="PUB Singapore · Water Price, Components of the Water Price" citeKey={2} href="https://www.pub.gov.sg/Public/WaterLoop/Water-Price">싱가포르 급수·절약세·하수처리세의 목적. 2026-10-04 확인.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">청구서에서 돈을 걷는 목적과 비용의 범위를 확인했다. 요금을 낮춰도 혜택을 받지 못하는 집은 어디일까?</p>
      </section>
      <section id="limits" data-teaching-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7 · 수도 요금을 깎으면 어느 집이 혜택을 받을까?</h2>
        <TariffReachViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">배관을 연결한 집의 요금을 낮추면 물을 많이 쓰는 집이 더 큰 금액을 지원받을 수 있다. 연결하지 못한 집은 여전히 다른 판매자에게 더 비싼 값을 치르고 물을 살 수 있다. 배관 연결비를 지원하는 일과 매달 수도 요금을 지원하는 일은 서로 다른 문제를 푼다.</p>
          <p className="leading-8">가구가 요금을 감당할 수 있는지, 안전한 물이 꾸준히 나오는지 알려면 가구 소득에 비해 청구액이 얼마인지 살핀다. 수질과 공급 시간, 누수와 수도관이 닿지 않는 가구도 확인한다. 요금이 낮다는 사실만으로 공정한지 판단할 수 없다.</p>
          <p className="leading-8">비용이 90인 장부는 누가 얼마를 대신 내는지 보여 주려는 가정이다. 실제 공사로 설치한 시설의 수명이나 물 수요를 추정한 값은 아니다. 실제 요금을 조정할 때는 사업자의 설비 상태와 현지 지원 규칙을 대조한다.</p>
        </div>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">공급을 이어 가는 데 드는 돈과 요금 할인 혜택을 받는 집을 확인했다. 비용과 지급 내역을 다시 계산해 보자.</p>
        <ReviewPrompts questions={["서비스 비용이 90일 때 가구가 60을 내고 정부가 10을 지원하면 얼마나 모자랄까? (답: 4절)", "정부가 요금 10을 대신 냈을 때 총서비스 비용을 100이라고 쓰면 무슨 돈을 두 번 센 것일까? (답: 0절)"]} />
      </section>
    </div>
  );
}
