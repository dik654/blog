import { CitationBlock } from "@/components/ui/citation";
import CostAreaViz from "./electricity-grid-and-power/viz/CostAreaViz";
import PowerEnergyViz from "./electricity-grid-and-power/viz/PowerEnergyViz";
import ShiftToNightViz from "./electricity-grid-and-power/viz/ShiftToNightViz";
import ShortfallViz from "./electricity-grid-and-power/viz/ShortfallViz";
import StorageRateViz from "./electricity-grid-and-power/viz/StorageRateViz";
import TwoWayFlowViz from "./electricity-grid-and-power/viz/TwoWayFlowViz";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FACTORY, PATH, GRID, REGIONS } from "./electricity-grid-and-power/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";

/** teach-system S→B→0…7. 공식 문서 확인 2026-10-04, 사례 수치는 가정. */
export default function ElectricityGridAndPowerArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teaching-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">S · 발전소에서 공장까지 전기를 보내려면 무엇이 필요할까?</h2>
        <ShortExplainer spec={FACTORY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">공장을 지을 때는 전기를 얼마나 싸게 살 수 있는지와 원하는 날부터 꾸준히 공급받을 수 있는지를 함께 따진다. 발전소에 여유가 있어도 공장까지 전기를 보내는 길이 좁으면 생산을 시작하기 어렵다.</p>
          <p className="leading-8">공장이 기계를 돌리는 한 시간 동안 전기를 만들고 보내고 쓰는 과정을 따라가 보자. 설비를 더 짓거나 작업 시간을 바꾸면 어디가 덜 막힐까? 두 방법에 드는 비용은 각각 누가 낼까?</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">발전소에서 공장까지 전기가 어떤 길을 거치는지부터 살펴보자.</p>
      </section>
      <section id="black-box" data-teaching-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">B · 전기를 만들고 보내고 쓰는 곳에서 각각 확인할 일</h2>
        <TwoWayFlowViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">발전소는 그 시간에 얼마나 내보낼 수 있는지 알려 준다. 전기를 보내는 쪽은 전력망으로 안전하게 보낼 수 있는 양을 확인한다. 공장은 도착한 전기로 기계를 돌린다. 전기가 모자라면 다른 곳에서 받아 오거나 생산을 미룬다.</p>
          <p className="leading-8">돈은 전기와 반대 방향으로 흐른다. 사용자가 낸 돈으로 전기를 만들고 전력망을 유지하는 비용을 댄다. 어느 기관이 어떤 일을 맡든 세 가지 기능은 모두 필요하다.</p>
        </div>
        <NumericPath title="큰 흐름부터 읽기" steps={[{"label": "만들기", "value": "1"}, {"label": "보내기", "value": "2"}, {"label": "쓰기", "value": "3"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 한 시간이라도 발전소가 만들 수 있는 양과 공장이 받을 수 있는 양이 왜 다를까?</p>
      </section>
      <section id="case" data-teaching-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">0 · 한 시간에 100을 만들 수 있어도 80만 보내는 까닭</h2>
        <ShortfallViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">오후 한 시간 동안 발전소가 100MWh를 만들 수 있고 먼 공장에서는 100MWh가 필요하다고 하자(가정). 그 시간에 공장으로 보낼 수 있는 양은 80MWh까지다. 전기를 보내는 동안의 손실과 다른 이용자는 일단 고려하지 않는다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">그 발전소에서 공장까지 도착할 양은 80MWh다. 나머지 20MWh는 공장 근처의 다른 공급원에서 구하거나 그만큼 사용을 줄여야 한다. 발전소가 100MWh를 다 만든 뒤 보내는 도중에 20MWh를 버리는 것은 아니다. 미리 발전량을 줄일 수도 있다.</p>
        </div>
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">발전소가 만들 수 있는 100과 전력망으로 보낼 수 있는 80이 다를 때는 왜 20이 모자랄까?</p>
      </section>
      <section id="picture" data-teaching-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1 · 발전량과 송전량의 두 한도 가운데 작은 쪽이 기준이다</h2>
        <ShortExplainer spec={PATH} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">발전소가 내보낼 수 있는 100과 전력망을 통과할 수 있는 80을 동시에 지켜야 한다. 경로가 하나뿐인 이 예에서는 작은 쪽인 80이 도착할 수 있는 최대치다. 실제 전력망에서는 여러 길로 나뉘어 흐르는 양과 고장이 났을 때 안전하게 운영할 조건까지 계산한다.</p>
        </div>
        <NumericPath title="(가정) 한 시간 동안 보낼 수 있는 에너지" steps={[{"label": "만들 수 있는 양", "value": "100MWh"}, {"label": "길의 통과 한도", "value": "80MWh"}, {"label": "이 길로 도착", "value": "80MWh"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">발전소에 여유가 있어도 전력망에서 80까지만 보내는 이유는 무엇일까?</p>
      </section>
      <section id="need" data-teaching-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2 · 안전을 위해 여유를 두거나 작업 시간을 바꾸는 데도 비용이 든다</h2>
        <ShiftToNightViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">전기를 한도 없이 보내면 설비의 온도와 운전 조건이 허용 범위를 벗어날 수 있다. 여분의 통로나 공급원을 마련하는 이유는 평소에 생산량을 늘리려는 것만은 아니다. 고장이 나거나 수요가 갑자기 늘 때도 견디려는 것이다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">공장이 20MWh를 쓰는 작업을 밤으로 옮기면 전력망을 넓히지 않고도 일을 마칠 수 있다(가정). 대신 교대 인력을 쓰고 납품 일정을 조정하는 데 비용이 든다. 가까운 저장 설비에 미리 전기를 채워 두려면 충전 손실과 설치비를 감당해야 한다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">발전 설비와 송전망의 크기를 말할 때 쓰는 단위를 구분해 보자.</p>
      </section>
      <section id="names" data-teaching-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3 · 전력과 전력량의 단위, 송전망에 접속하는 조건</h2>
        <PowerEnergyViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">어느 순간에 얼마나 빠르게 전기를 만들거나 쓰는지를 나타내는 양이 전력이다. 단위는 MW다. 그 전력을 일정한 시간 동안 유지할 때 만들거나 쓰는 에너지는 MWh로 적는다. 100MW를 한 시간 유지하면 100MWh다.</p>
          <p className="leading-8">전기를 먼 거리로 옮기는 길이 송전망이다. 이 길에 새 발전소나 공장을 연결하는 조건을 망 접속이라고 한다. 이 사례에서는 접속 조건에 따라 한 시간에 80MWh까지만 공급할 수 있다.</p>
          <p className="leading-8">전기를 만드는 양과 쓰는 양을 계속 맞추는 담당자는 계통운영자다. 계통운영자가 망을 소유하는지, 최종 요금을 받는 사업자 역할까지 맡는지는 나라와 지역의 제도에 따라 다르다.</p>
        </div>
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">MW와 MWh를 구분했으니 이제 공장이 받는 양과 내는 돈을 계산해 보자.</p>
      </section>
      <section id="mechanism" data-teaching-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4 · 먼 곳에서 80을 받고 가까운 곳에서 20을 더 받는다</h2>
        <CostAreaViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">먼 발전소의 단가는 MWh당 5만 원이고 공장 근처 대체 공급의 단가는 10만 원이라고 하자(가정). 먼 곳에서 80MWh를 받아 400만 원, 가까운 곳에서 20MWh를 받아 200만 원을 낸다. 한 시간의 에너지 조달비는 모두 600만 원이다.</p>
          <p className="leading-8">송전 한도가 걸리지 않아 먼 곳에서 100MWh를 모두 살 수 있었다면 500만 원이 든다. 두 금액의 차이 100만 원이 이 한 시간에 더 든 조달비다. 이 돈을 아껴 송전선 건설비를 회수할 수 있을까? 1년 중 송전선이 한도까지 차는 혼잡 시간이 얼마나 되는지와 공사비를 더 알아야 한다.</p>
          <p className="leading-8">전력 시스템 전체의 비용을 구하려면 망을 유지하고 운영하는 비용도 더해야 한다. 고장에 대비하고 전기를 저장하는 데도 돈이 든다. 600만 원은 최종 청구액의 일부다. 실제 도매시장에서 단가를 정하는 방법이나 혼잡 비용을 나누는 방식은 계약에 따라 달라진다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">한 시간에 100MWh를 조달하는 데 600만 원이 들었다. 국제 보고서에서 다루는 전력망 문제가 이 사례에서는 어디에 나타날까?</p>
      </section>
      <section id="source" data-teaching-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5 · IEA가 지적한 전력망 접속 문제는 공장에서 어떻게 나타날까?</h2>
        <ShortExplainer spec={GRID} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">IEA의 전력망 분석은 발전 설비만 늘려서는 망에 연결하려고 기다리는 문제를 해결할 수 없다고 짚는다. 사례의 발전소가 100MWh를 만들 수 있어도 먼 공장에 80MWh만 도착한 이유도 여기에 있다.</p>
          <p className="leading-8">보고서가 모든 공장이 접속할 수 있는 용량을 계산해 주지는 않는다. 이 공장에 실제로 80이라는 한도가 있는지는 해당 망사업자의 접속 검토 결과와 보강 공사의 범위, 공급을 시작할 날짜를 적은 문서에서 확인해야 한다.</p>
        </div>
        <SourceApplication source="IEA Electricity 2026 · Grids" excerpt="Grids are emerging as a bottleneck for connecting supply, demand and storage" application="발전소에서 만들 수 있는 양은 100MWh이고 전력망으로 보낼 수 있는 양은 80MWh다. 나머지 20MWh는 다른 곳에서 공급받거나 그만큼 수요를 줄여야 한다." />
        <CitationBlock source="IEA Electricity 2026 · Grids" citeKey={1} href="https://www.iea.org/reports/electricity-2026/grids">전력망 접속이 지연되는 문제를 다룬 2026년 국제 분석이다. 현지 요금과 계약 조건은 따로 확인한다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">국제 보고서에서 짚은 문제와 현장 계약의 수치를 구분했다. 지역에 따라 비용을 정하는 방식도 달라질까?</p>
      </section>
      <section id="comparison" data-teaching-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6 · 미국에서도 지역마다 망을 운영하고 가격을 정하는 방식이 다르다</h2>
        <ShortExplainer spec={REGIONS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">미국 FERC의 시장 안내에서는 독립 운영자가 도매시장을 여는 지역과 한 전력회사가 발전·송전·배전을 함께 맡는 지역을 구분한다. 따라서 미국 전력요금 하나로 사례의 600만 원을 어떻게 청구할지 정할 수 없다.</p>
          <p className="leading-8">같은 100MWh를 써도 지역의 도매 규칙과 소매 계약, 망 요금, 수요를 줄여 달라는 약정에 따라 지급액이 달라진다. 다른 나라에서도 접속을 허가하고 망을 운영하고 요금을 승인하는 곳이 각각 어디인지 확인해야 한다.</p>
          <p className="leading-8">법과 시장을 비교할 때는 2026-10-04에 확인한 공식 안내를 기준으로 삼았다. 사례의 두 단가는 계산을 위해 가정했다. 어느 나라의 실제 요금표에서 가져온 값도 아니다.</p>
        </div>
        <SourceApplication source="FERC · Electric Power Markets, National Overview" excerpt="Utilities in these markets are frequently vertically integrated" application="같은 80MWh를 공급할 때도 발전과 전력망, 소매를 한 회사가 맡을 수 있다. 에너지 조달비 600만 원과 최종 요금을 어떻게 나눌지는 현지 계약에서 확인한다." />
        <CitationBlock source="FERC · Electric Power Markets, National Overview" citeKey={2} href="https://www.ferc.gov/electric-power-markets">미국 내부의 시장 구조 차이와 지역 규제 범위. 2026-10-04 확인.</CitationBlock>
        <CitationBlock source="US EIA · Generation, capacity and sales" citeKey={3} href="https://www.eia.gov/energyexplained/electricity/electricity-in-the-us-generation-capacity-and-sales.php">MW 출력과 MWh 에너지 단위를 구분하는 공식 안내.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">기관이 맡은 일과 접속 권리, 지급 계약을 확인했다. 이제 한 시간이라는 조건이 왜 중요한지 살펴보자.</p>
      </section>
      <section id="limits" data-teaching-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7 · 평균 요금이 싸도 전기가 필요한 순간에 모자랄 수 있다</h2>
        <StorageRateViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">20MWh를 담는 저장 설비도 최대 출력이 5MW라면 한 시간에 5MWh까지만 내보낼 수 있다(가정). 그 한 시간에 부족한 20MWh를 다 채울 수 없다. 그래서 저장량과 방전 속도를 함께 확인한다.</p>
          <p className="leading-8">전력 가격과 별개로 공급이 얼마나 안정적인지 살피려면 계약상 전기를 받을 권리와 실제 연결 용량, 정전 때의 대체 수단을 알아야 한다. 평균 요금이 낮고 연간 발전량이 많다는 것만으로 공장의 생산 손실을 추정할 수는 없다.</p>
          <p className="leading-8">실제 투자를 검토할 때는 전기를 가장 많이 쓰는 시간표와 접속일을 대조한다. 공급이 늦거나 전기가 끊길 때 생길 손실도 계산한다. 100·80·20 사례에서 무엇을 확인해야 할지 짚을 수 있지만 복잡한 전력의 흐름이나 고장 확률을 계산할 수는 없다.</p>
        </div>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">공장이 한 시간에 받는 전기와 비용, 저장 설비의 방전 속도를 살폈다. 조건을 바꾸면 어떤 결과가 나올까?</p>
        <ReviewPrompts questions={["다른 조건이 같을 때 공장 근처의 공급 단가가 오르면 600만 원 중 어느 부분이 달라질까? (답: 4절)", "20MWh를 담는 저장장치가 왜 한 시간 동안 부족한 20MWh를 다 채우지 못할 수 있을까? (답: 7절)"]} />
      </section>
    </div>
  );
}
