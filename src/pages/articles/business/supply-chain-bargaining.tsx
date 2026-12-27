import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FACTORY, HANDOVER, REPLACE, VALUE, MOVE } from "./supply-chain-bargaining/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import BorderRouteViz from "./supply-chain-bargaining/viz/BorderRouteViz";
import DenominatorViz from "./supply-chain-bargaining/viz/DenominatorViz";
import DoubleCountViz from "./supply-chain-bargaining/viz/DoubleCountViz";
import PriceSplitViz from "./supply-chain-bargaining/viz/PriceSplitViz";
import TariffRoutesViz from "./supply-chain-bargaining/viz/TariffRoutesViz";

/** 공식 자료 확인: 2026-10-04. 금액 사례는 본문에 표시한 가정이다. */
export default function SupplyChainBargainingArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 물건을 만든 회사가 가격도 정할까?</h2>
        <ShortExplainer spec={FACTORY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">하나의 제품이 손님에게 오기까지 여러 회사가 손을 보탠다. 어느 회사가 더 많은 몫을 가져갈까? 얼마나 많은 일을 했는지도 중요하지만 그 일을 대신할 회사를 쉽게 찾을 수 있는지도 중요하다.</p>
          <p className="leading-7">손님이 낸 돈을 생산과 운송, 판매 단계로 나눠 보자. 거래 조건을 정하는 힘이 누구에게 있는지, 나라마다 수출액을 어떻게 기록하는지 함께 볼 수 있다. 같은 물건이 국경을 몇 번 넘더라도 그때마다 거래액만큼 새 가치가 생기지는 않는다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">누가 일을 얼마나 맡고 가격은 누가 정하는지 보려면 먼저 생산과 판매 사이에 어떤 일이 있는지 알아야 한다.</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 공장에서 손님에게 오기까지 누가 무슨 일을 할까?</h2>
        <ShortExplainer spec={HANDOVER} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">만드는 회사는 주문에 맞는 물건을 제때 내놓는다. 운송하는 회사는 국경을 넘어 필요한 장소까지 보낸다. 판매하는 회사는 손님을 찾고 남은 물건을 팔 책임도 진다. 이 가운데 어느 일이 멈췄을 때 나머지 회사들이 돈을 더 주고서라도 그 일을 맡기려 할까?</p>
        </div>

        <FlowRail title="생산부터 판매까지 세 회사가 하는 일" steps={[{"actor": "누가 만드나", "movement": "주문에 맞는 물건을 만든다.", "receives": "출하 물건"}, {"actor": "어디로 옮기나", "movement": "물건이 필요한 곳까지 운반한다.", "receives": "판매할 물건"}, {"actor": "누가 팔 수 있나", "movement": "손님을 찾고 주문과 반품을 받는다.", "receives": "판매대금"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">손님이 최종적으로 100달러를 냈다면 중간에 물건이 국경을 지날 때는 얼마였을까?</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 손님이 100달러를 낸 물건이 공장에서 나올 때는 60달러였다</h2>
        <PriceSplitViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">손님이 낸 최종 소비가격은 100달러다. 제조에 60달러, 이후 국제 물류에 10달러, 판매와 브랜드에 30달러가 돌아간다. 제조 단계의 60달러에는 다른 나라에서 들여온 부품 40달러와 조립국에서 더한 20달러가 들어 있다. 세금 등은 생략했다. 모두 설명을 위해 정한 숫자다(가정).</p>
          <p className="leading-7">부품값 40달러는 모두 다른 나라에서 더한 가치라고 하자. 조립국에서 만든 가치가 부품에 담겨 되돌아온 부분은 없다. 조립할 때 이 부품 외에 다른 중간재를 사지 않는다. 공장에서 출하한 가격 60달러를 수출 통계에 적는 값으로 삼는다. 실제 공장 거래가격과 세관 평가액, 부가가치 통계가 언제나 이렇게 맞아떨어지지는 않는다.</p>
          <p className="leading-7">조립국이 이 사례에서 수출한 금액은 물건이 그 나라를 떠날 때의 거래가격인 60달러다. 손님이 낸 100달러를 그대로 수출액으로 쓰지 않는다. 조립국이 더한 20달러에는 노동과 자본 등에 돌아갈 몫도 들어 있어 전부가 회사의 순이익은 아니다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">출하가격 60달러에서 최종가격 100달러가 될 때까지 어느 단계에서 얼마씩 더해졌을까?</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 국경을 넘을 때의 가격과 그 단계에서 더한 금액을 나눠 본다</h2>
        <BorderRouteViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">조립국은 40달러짜리 부품을 들여와 20달러를 더해 완제품을 60달러에 내보낸다. 국경을 지난 뒤에 물류와 판매 몫을 더해야 최종가격 100달러가 된다. 어느 지점에서 잰 가격인지에 따라 금액이 다른 이유다.</p>
        </div>
        <FlowRail
          title="(가정) 최종소비 100달러, 수입부품 40달러 + 국내 조립 20달러, 물류 10달러, 유통·브랜드 30달러"
          steps={[
            { actor: "부품·조립 업체", movement: "40달러짜리 부품에 20달러를 더해 출하한다.", receives: "계약상 제조대금 60달러" },
            { actor: "물류·통관", movement: "국경을 넘는 물건을 운송하고 통관을 맡는다.", receives: "운송대금 10달러" },
            { actor: "브랜드·판매자", movement: "규격과 고객을 만나는 방식을 정하고 재고를 판다.", receives: "남은 30달러에서 마케팅과 위험 부담 비용 지급" },
          ]}
        />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">부품값 40달러에 조립 몫 20달러가 더해졌다. 어느 쪽이 이 조건을 정하는 데 더 큰 힘을 쓸 수 있을까?</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 다른 회사에 같은 일을 맡길 수 있을까?</h2>
        <ShortExplainer spec={REPLACE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">같은 품질로 조립하는 회사가 둘이라면 주문자는 다른 회사로 생산을 옮길 수 있다. 반대로 특정 부품을 한 회사에서만 받을 수 있다면 그 회사가 멈출 때 60달러짜리 완제품을 만들지 못한다.</p>
          <p className="leading-7">그래서 낮은 원가 외에도 인증을 다시 받는 시간과 새 설비를 갖추는 비용, 제품을 살 고객을 찾는 능력이 협상에 영향을 준다. 판매 몫 30달러에서도 광고와 반품, 재고 비용을 내야 한다. 다른 단계보다 큰 금액이 돌아갔다는 이유로 전부 독점이익이라고 볼 수는 없다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">지금까지 본 생산 과정과 새로 더한 가치, 거래 조건을 정하는 힘을 각각 무엇이라고 부를까?</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 글로벌 가치사슬에서 부가가치와 협상력을 구분한다</h2>
        <ShortExplainer spec={VALUE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">여러 나라에 걸쳐 생산과 판매가 이어지는 구조를 글로벌 가치사슬이라고 한다. 단계마다 가치를 더하는 일을 사슬처럼 이어 붙여 본다는 뜻이다.</p>
          <p className="leading-7">생산한 금액에서 그 과정에 사서 쓴 중간재와 서비스의 값을 빼면 부가가치가 남는다. 이 사례에서는 다른 중간투입이 없다고 했다. 조립국의 출하가격 60달러에서 외국 부품 40달러를 빼면 국내에서 더한 20달러가 남는다. 여기에는 임금과 자본 등에 돌아갈 몫도 들어 있으므로 회사의 순이익과 다르다.</p>
          <p className="leading-7">거래 조건을 자신에게 유리하게 정할 수 있는 힘이 협상력이다. 공장 크기만으로는 이 힘을 알기 어렵다. 대체할 회사가 있는지, 바꾸는 데 얼마가 드는지, 누가 규격을 정하고 고객에게 접근할 수 있는지 확인한다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 제품의 계약을 따라가며 어느 단계에서 가치를 더하고 누가 조건을 정하는지 살펴보자.</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 수출액을 더하면 같은 부품을 두 번 셀 수 있다</h2>
        <DoubleCountViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">부품업체가 40달러를 받고 조립국 업체가 20달러를 더해 60달러에 출하한다. 물류 10달러와 판매 몫 30달러를 더하면 손님이 낼 가격은 100달러다. 부품 40달러와 완제품 60달러가 각각 국경을 넘어 두 수출액의 합계도 100달러다. 그러나 이 합계에는 부품값이 두 번 들어가므로 전부 새로 만든 가치로 볼 수 없다.</p>
          <p className="leading-7">
            제품 규격을 누가 승인하고 불량이 생기면 누구에게 비용을 청구하는지 계약에서 확인한다. 국제 운송 중 손상과 지연을 누가 부담하고 어떤 통화로 언제까지 지급할지도 본다. 최종 판매가격이 그대로여도 이런 조건에 따라 제조 60달러, 물류 10달러, 판매 30달러의 배분이 달라질 수 있다.
          </p>
        </div>

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">조립국의 수출액 60달러와 손님이 낸 100달러는 가격을 잰 지점이 다르다. 통계에서는 수출액 안에 들어간 부품값을 어떻게 다룰까?</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. OECD는 수출액에 들어 있는 국내와 외국의 몫을 나눈다</h2>
        <DenominatorViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">출하가격 60달러를 수출액으로 적는 장부와 어느 나라가 얼마를 더했는지 적는 장부를 구분한다. OECD의 부가가치 무역 안내에서 둘을 구분하는 지표를 보자.</p>
        </div>
        <SourceApplication source="OECD TiVA · About, indicator list" excerpt="Domestic and foreign value added content of gross exports by exporting industry" application="조립국이 수출한 60달러를 외국 부품 40달러와 국내에서 더한 20달러로 나눈다. 실제로는 수입한 부품 안에 자국이 더한 가치가 섞여 되돌아오는 일도 있다. 기업의 송장 한 장에서 값을 빼는 것만으로는 부족해 산업연관 자료가 필요하다." />
        <p className="mt-5 leading-7">조립국 수출액 중 국내 몫은 20 ÷ 60으로 약 33.3%다. 같은 20달러를 손님이 낸 100달러로 나누면 20%다. 두 비율은 분모가 다르다. 물류 10달러와 판매 30달러도 각 회사가 사서 쓴 중간 서비스 비용을 확인하기 전에는 전부 부가가치로 볼 수 없다.</p>
        <CitationBlock source="OECD TiVA · About, indicator list" citeKey={1} href="https://www.oecd.org/en/topics/sub-issues/trade-in-value-added.html">2026-10-04에 원문 문구와 이 사례에 적용한 근거를 확인했다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          수출에서 국내와 외국의 몫을 나눠 봤다. 수입할 때 새로 관세를 내야 한다면 어느 쪽이 부담할까?
        </p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 관세 6달러를 누가 내고 누가 부담할까?</h2>
        <TariffRoutesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">세계은행의 국제 생산망 설명을 100달러 제품에 적용해 보자. 한 나라에서 비용이 오를 때 다른 나라의 계약까지 영향을 받는 과정을 볼 수 있다. 한국과 미국, 중국 같은 나라나 유럽이라는 지역에 제조와 설계, 규제 역할을 고정하면 같은 나라 안에서도 회사마다 권한이 다르다는 점을 놓친다.</p>
          <p className="leading-7">관세와 수출통제, 보조금과 표준 인증은 각 단계의 비용과 업체를 바꿀 가능성에 영향을 준다. 완제품을 들여오는 판매자가 과세가격 60달러에 10%의 관세를 낸다고 추가로 가정한다. 실제 국가나 품목의 세율과 평가액을 제시한 사례가 아니다. 다른 세금과 비용의 변화는 생략한다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">과세가격 60달러에는 운임을 넣지 않았다. WTO 관세평가협정 제8조 제2항에 따르면 회원국이 수입항까지의 운송비와 적재비, 하역비와 취급비, 보험료를 과세가격에 넣을지 뺄지 법으로 정한다. 물류 10달러를 넣는 나라라면 같은 10%를 적용해도 관세는 70 × 0.1 = 7달러다.</p>
          <p className="leading-7">운임을 뺀 나라라면 관세는 6달러다. 제조대금 60달러와 물류 10달러, 소비가격 100달러가 그대로라면 판매 몫은 30달러에서 24달러로 줄어든다. 모두 더하면 60 + 10 + 6 + 24 = 100이다. 반대로 판매자가 30달러를 유지하며 추가 비용을 전부 고객에게 넘길 수 있다면 소비가격은 106달러가 된다. 실제로 어느 쪽이 가능할지는 계약과 경쟁, 고객의 반응에 달려 있다.</p>
          <p className="leading-7">미국 CBP 안내에서 수입 신고와 관세, 세금과 수수료에 최종 책임을 지는 주체는 importer of record다. 세관에 누가 내야 하는지와 가격을 조정한 뒤 누가 그 돈을 부담하는지는 따로 본다. 위의 6달러가 외국 공장에 자동으로 청구되는 것은 아니다.</p>
        </div>
        <SourceApplication source="World Bank WDR 2020 · About" excerpt="Public policies and economic conditions in one country strongly affect trade partners through production linkages" application="60달러짜리 완제품에 관세 6달러가 붙었다고 가정하면 판매 몫이 24달러로 줄거나 소비가격이 106달러가 될 수 있다. 두 가지 계산은 설명을 위한 예다. 보고서가 추정한 수치로 볼 수 없다. 실제 부담은 재고 소유와 가격 조정 조항, 경쟁과 대체 공급자에 따라 달라진다." />
        <CitationBlock source="World Bank WDR 2020 · About" citeKey={2} href="https://www.worldbank.org/en/publication/wdr2020">이 절에서 인용한 원문과 관할 범위를 2026-10-04에 확인했다.</CitationBlock>
        <CitationBlock source="World Bank · Global Value Chains" citeKey={3} href="https://www.worldbank.org/ext/en/topic/trade/global-value-chains">Context에서 여러 나라가 투입한 요소와 단계별 생산을 확인했다. Strategy에서는 물류와 무역, 투자와 표준 등 정책이 어떻게 이어지는지 봤다. 자료에서 나라별 역할을 하나로 고정하지 않는다.</CitationBlock>
        <CitationBlock source="US CBP · Tips for New Importers and Exporters" citeKey={4} href="https://www.cbp.gov/trade/basic-import-export/importer-exporter-tips">통관업자를 써도 importer of record가 신고의 정확성과 관세, 세금과 수수료에 책임을 진다는 공식 본문을 확인했다. 이 자료가 10% 세율과 60달러 과세가격의 실제 근거는 아니다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          정책의 영향이 여러 회사에 전해지는 경로를 살폈다. 어느 나라에 이익이 남을지 알려면 또 무엇을 봐야 할까?
        </p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 공장이 늘면 국내에 남는 가치도 그만큼 늘어날까?</h2>
        <ShortExplainer spec={MOVE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">생산지를 옮기면 운송 거리와 인건비, 정치적 위험이 달라진다. 새 공장에서 양품이 나오는 비율인 수율과 주변 공급망이 뒷받침돼야 한다. 공장이 늘어도 수입 중간재의 비중이 높으면 국내 부가가치는 적게 늘 수 있다.</p>
          <p className="leading-7">시장을 지배하는 힘이 어디서 나오는지 알려면 특허와 생산을 가로막을 수 있는 핵심 장비, 전환 비용과 고객 계약, 규제 승인을 따로 살핀다. 가격을 한 번 올린 사실만으로 누가 계속 유리할지 알 수 없다.</p>
        </div>

        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">공장 수와 수출 총액을 보고 나서 거래 상대를 바꿀 수 있는지, 국내에서 새로 더한 가치는 얼마인지까지 확인한다.</p>

        <ReviewPrompts questions={["조립국이 출하한 60달러 중 국내 몫이 20달러라면 수출액 중 국내 몫은 몇 퍼센트일까? 최종가격 100달러를 분모로 써도 될까? (8절 참고)", "판매 몫 30달러가 조립국이 더한 20달러보다 크면 판매 회사의 순이익과 협상력도 더 크다고 할 수 있을까? (5절 참고)", "완제품 수입 관세 6달러가 새로 생겼는데 소비가격은 100달러다. 제조와 물류 비용이 같다면 판매 몫은 얼마일까? (9절 참고)"]} />
      </section>
    </div>
  );
}
