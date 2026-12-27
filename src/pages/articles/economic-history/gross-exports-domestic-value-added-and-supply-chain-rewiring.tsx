import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import ExportPathViz from "./gross-exports-domestic-value-added-and-supply-chain-rewiring/viz/ExportPathViz";
import {
  BLACKBOX_SPEC,
  COMPARISON_SPEC,
  LIMITS_SPEC,
  NAMES_SPEC,
  NEED_SPEC,
  OVERVIEW_SPEC,
  PICTURE_SPEC,
  SOURCE_SPEC,
} from "./gross-exports-domestic-value-added-and-supply-chain-rewiring/viz/sections.shorts";
import TivaTreeViz from "./gross-exports-domestic-value-added-and-supply-chain-rewiring/viz/TivaTreeViz";
import ValueLedgerViz from "./gross-exports-domestic-value-added-and-supply-chain-rewiring/viz/ValueLedgerViz";

const proseClass = "prose prose-neutral max-w-none dark:prose-invert";
const bridgeClass = "mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400";

export default function GrossExportsDomesticValueAddedAndSupplyChainRewiringArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 수출 100 가운데 국내에서 새로 만든 값은 60일 수 있다</h2>
        <ShortExplainer spec={OVERVIEW_SPEC} />
        <div className={proseClass}>
          <p className="text-lg leading-8">완제품 수출액이 100이고 그 안의 수입 부품이 40이라고 하자. 국내 조립이 20을, 국내 부품·물류·설계가 40을 더했다면 국내 부가가치는 60이다. 통관에서는 100이 한 번 잡히는데, 생산망을 들여다보면 외국 40과 국내 60으로 갈린다.</p>
          <p className="text-lg leading-8">여기서 수입 부품 10을 국내에서 만들어 쓰면, 다른 조건이 같을 때 국내 부가가치는 70이 되고 외국 부가가치는 30으로 준다. 그러니 공급망 재편은 국적표시만 바꿔 다는 일이 아니다. 비용·품질·시간·노동·배출과 위험을 어느 단계가 맡을지 다시 정하는 일이다.</p>
        </div>
        <p data-stage-bridge="overview" className={bridgeClass}>통관가격 하나를 부품·조립·서비스가 실제로 더한 가치로 다시 나눠 보자는 것이다.</p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 총수출·외국 부가가치·국내 직접가치·국내 간접가치</h2>
        <ShortExplainer spec={BLACKBOX_SPEC} />
        <div className={proseClass}>
          <p className="leading-8">총수출은 상품이나 서비스가 국경을 넘을 때의 전체 가격을 적은 숫자다. 그 안에서 외국 부가가치는 수출품을 만들려고 들여온 원료·부품·서비스에 앞선 나라가 더한 가치를 가리키고, 국내 직접가치는 수출 업종이 스스로 더한 임금, 이익, 세금을 가리킨다.</p>
          <p className="leading-8">국내 간접가치는 수출기업에 전력·금융·운송·부품을 댄 국내 업종의 몫이다. 중간재가 국경을 여러 번 오가면 총무역에는 같은 값이 거듭 잡힐 수 있다. 그래서 나라끼리 생산을 얼마나 의존하는지, 국내 몫이 실제로 얼마인지 보려면 투입산출표로 단계를 풀어야 한다.</p>
        </div>
        <FlowRail title="여러 나라의 투입이 한 수출품과 최종수요로 이어지는 길" steps={[
          { actor: "외국 공급자", movement: "원료·부품·서비스를 국경 너머로 보낸다.", receives: "가치 40" },
          { actor: "국내 생산망", movement: "부품·물류·설계 40과 조립 20을 더한다.", receives: "국내 가치 60" },
          { actor: "수출·최종수요", movement: "통관액 100을 소비하거나 다시 가공한다.", receives: "총수출 100" },
        ]} />
        <p data-stage-bridge="black-box" className={bridgeClass}>마지막으로 조립한 나라가 상품가치 100을 모두 만들었다는 오해는 여기서 풀린다.</p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 외국 40·국내 조립 20·국내 공급 40으로 총수출 100 맞추기</h2>
        <ValueLedgerViz />
        <div className={proseClass}>
          <p className="leading-8">첫 장부는 외국 부품 40+국내 조립 20+국내 부품·서비스 40=100이다. 국내 부가가치는 20+40=60이고 외국 부가가치 비중은 40%다.</p>
          <p className="leading-8">만약 수출액 100을 그대로 국내소득 100으로 읽으면 외국이 만든 40까지 국내 몫으로 잘못 세게 된다. 세계 무역 총액에서는 그 40이 앞선 수출국의 수출에 한 번, 이 나라의 수출에 또 한 번, 두 번 잡힌다.</p>
          <p className="leading-8">수입 부품 10을 국내 공급자가 대신하면 외국 30+국내 조립 20+국내 공급 50=100이 되어 국내 몫이 70%로 오른다. 다만 국내에서 대는 비용이 높아 판매가나 수출량이 달라진다면 이 단순 비교는 그대로 쓸 수 없다.</p>
        </div>
        <NumericPath title="총수출을 국내·외국 부가가치로 나누는 장부" steps={[
          { label: "외국 투입", value: "40", detail: "수입 부품·서비스" },
          { label: "국내 직접", value: "20", detail: "수출 업종의 조립 가치" },
          { label: "국내 간접", value: "40", detail: "국내 공급 업종의 가치" },
          { label: "재편 뒤", value: "국내 70·외국 30", detail: "외국 투입 10을 국내가 대신한다는 단순 가정" },
        ]} />
        <p data-stage-bridge="case" className={bridgeClass}>한 제품의 통관 장부와 가치 장부가 같은 숫자 위에서 맞춰졌다.</p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 해외직접투자·컨테이너·1990년대 분업에서 2008년 둔화와 최근 재편까지</h2>
        <ShortExplainer spec={PICTURE_SPEC} />
        <div className={proseClass}>
          <p className="leading-8">다국적기업이 움직이고 컨테이너와 통신, 무역협정이 갖춰지면서 설계·부품·조립·판매를 여러 나라에 나눠 맡기기가 쉬워졌다. 1990년대 이후에는 중간재가 국경을 여러 번 넘으며 세계 가치사슬이 빠르게 커졌고, 일부 개발국은 그 안에서 제조업과 서비스업의 일자리와 기술을 얻었다.</p>
          <p className="leading-8">2008년 금융위기를 지나자 확대 속도가 둔해졌고, 뒤이은 팬데믹, 전쟁, 수출통제, 기후 재해는 특정 공급자에게 기대고 있던 자리를 드러냈다. 기업과 국가가 재고와 복수조달, 지역화, 친환경 투자, 산업정책을 늘렸지만, 효율과 비용, 안보 가운데 무엇을 내줄지는 여전히 남는다.</p>
        </div>
        <p data-stage-bridge="picture" className={bridgeClass}>가치사슬이 한 번 생긴 뒤 그대로 세계화됐다는 식의 연표로는 이 흐름을 담지 못한다.</p>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 수출액이 늘어도 국내 임금·기술·세수가 얼마나 남는지는 달라질 수 있다</h2>
        <ShortExplainer spec={NEED_SPEC} />
        <div className={proseClass}>
          <p className="leading-8">수입 부품을 조립해 다시 내보내면 총수출과 고용은 늘어도 국내 부가가치는 작을 수 있다. 거꾸로 설계·소프트웨어·금융·물류처럼 눈에 잘 안 띄는 일이 국내에 있으면, 제조 통관액이 말해 주는 것보다 많은 가치가 남을 수 있다.</p>
          <p className="leading-8">국내 몫을 높인다는 목표가 모든 부품을 안에서 만들라는 뜻도 아니다. 작은 시장에 같은 설비를 겹쳐 세우면 비용과 품질 위험이 오히려 커질 수 있다. 핵심 병목이 어디인지, 배우는 효과와 갈아타는 비용은 얼마인지, 노동·환경 기준은 어떤지를 단계별로 따져야 한다.</p>
        </div>
        <p data-stage-bridge="need" className={bridgeClass}>무역의 규모가 커지는 일과 생산능력이 쌓이는 일은 따로 봐야 한다.</p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 무역의 부가가치·후방 참여·공급망 재편</h2>
        <ShortExplainer spec={NAMES_SPEC} />
        <div className={proseClass}>
          <p className="leading-8">최종 수출액을 나라와 업종마다 새로 더한 가치로 쪼갠 것이 무역의 부가가치다. 참여는 방향이 둘인데, 후방 참여는 우리 수출품에 들어온 외국 부가가치를 거슬러 보고 전방 참여는 우리 중간재가 다른 나라 수출 속으로 들어간 길을 따라간다.</p>
          <p className="leading-8">공급망 재편은 공급자·지역·재고·운송·기술을 바꿔 비용과 위험이 놓이는 자리를 다시 정하는 과정이다. 국내화와 우호국 조달과 다변화는 서로 다른 선택이며, 어느 이름을 붙였다고 회복탄력성이 보장되지는 않는다.</p>
        </div>
        <TermBreakdown title="가치사슬의 실제 몫을 읽는 세 도구" items={[
          { term: "무역의 부가가치", description: "총수출액을 각 나라·업종이 생산 과정에서 새로 더한 가치로 나눈 값이다.", example: "수출 100을 국내 60과 외국 40으로 나눈다.", boundary: "세관의 총수출 통계가 틀렸으니 버리자는 개념은 아니다." },
          { term: "후방 참여", description: "자국 수출 안에 들어간 외국 원료·부품·서비스의 부가가치 연결이다.", example: "외국 부품 40이 국내 완제품 수출 100에 들어간다.", boundary: "의존이 곧 취약성이라는 뜻은 아니며 대체 가능성과 집중도를 봐야 한다." },
          { term: "공급망 재편", description: "공급자·장소·재고·기술을 바꿔 비용과 위험의 배치를 다시 정하는 과정이다.", example: "외국 투입 10을 국내 공급으로 바꿔 국내 몫을 70으로 높인다.", boundary: "국내화 하나만 가리키지 않고, 비용 없이 안전해지는 과정도 아니다." },
        ]} />
        <p data-stage-bridge="names" className={bridgeClass}>세 이름은 통관 장부와 생산망을 이어 읽는 도구다.</p>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 외국 부품 40이 세관을 지나 국내 60과 합쳐져 다른 나라 수요가 되기까지</h2>
        <ExportPathViz />
        <div className={proseClass}>
          <p className="leading-8">기업이 외국 부품 40과 국내 공급 40을 사서 조립 단계에서 20을 더하면 완제품 100이 된다. 이것을 내보낼 때 세관이 적는 값은 100이고, 투입산출표는 앞단 거래를 거슬러 올라가 그 100을 외국 40과 국내 60으로 갈라 낸다.</p>
          <p className="leading-8">구매국이 완제품을 소비하면 가치는 최종수요에 닿는다. 구매국이 다시 가공해 제3국에 수출한다면 국내 60도 다음 나라의 수출 안에 실려 간다. 충격을 분석할 때는 어느 단계가 멈추는지, 대체 공급자가 품질·규격을 얼마나 빨리 맞출 수 있는지를 본다.</p>
        </div>
        <p data-stage-bridge="mechanism" className={bridgeClass}>한 수출품의 앞단과 국경, 뒷단이 끊기지 않고 이어졌다.</p>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. OECD TiVA가 총수출을 국내·외국 부가가치로 나누는 법</h2>
        <ShortExplainer spec={SOURCE_SPEC} />
        <div className={proseClass}>
          <p className="leading-8">OECD의 TiVA 지표는 국가 간 투입산출표를 써서 수출 업종별 국내·외국 부가가치, 서비스 기여, 최종수요 목적지를 계산한다. 2025년 8월 말에 처음 공개하고 10월 중순에 수정한 현행 2025년 판은 81개 경제·50개 업종·1995~2022년을 다룬다. 76개 경제·1995~2020년이라는 범위는 보관된 이전 판, 곧 2023년 판의 것이다.</p>
          <p className="leading-8">지표 이름을 알아 두면 같은 장부를 자료에서 바로 찾을 수 있다. OECD가 2025년 펴낸 『TiVA 지표 안내서 2025년 판』은 총수출을 EXGR로 적는다. 총수출의 국내 부가가치 EXGR_DVA는 '수출 업종만이 아니라 국내 경제 어디에서든 만들어져 수출된 부가가치'로 정의한 뒤 셋으로 나눈다.</p>
        </div>
        <TivaTreeViz />
        <div className={proseClass}>
          <p className="leading-8">수출 업종 자신이 더한 가치는 직접 국내 부가가치 EXGR_DDC, 그 업종의 수출에 들어간 다른 국내 상류 업종의 가치는 간접 국내 부가가치 EXGR_IDC다. 셋째인 재수입 국내 부가가치 EXGR_RIM은 한 번 수출돼 외국 중간재에 들어갔다가 수입품으로 돌아와 다시 수출에 쓰인 국내 가치를 말한다.</p>
          <p className="leading-8">외국 부가가치 EXGR_FVA는 수출에 들어간 수입 중간재의 가치인데, 상류의 어느 외국 업종에서 왔든 모두 포함한다. 이 글의 장부로 읽으면 EXGR 100, EXGR_DVA 60(EXGR_DDC 20+EXGR_IDC 40, EXGR_RIM 0), EXGR_FVA 40이다.</p>
          <p className="leading-8">다만 안내서는 재수입분이 0이라는 가정을 두지 않으므로 실제 자료에서는 EXGR_RIM도 따로 확인해야 한다(확인일 2026-10-10).</p>
          <p className="leading-8">투입산출표에는 업종 안의 기업들이 비슷한 투입 구조를 가진다고 보는 것 같은 모형 가정이 깔려 있다. 최신 충격이나 개별 기업의 공급망을 실시간으로 보여 주지도 않는다. 판이 수정되면 이전 결과와 함께 버전을 적어 두어야 한다.</p>
        </div>
        <SourceApplication source="OECD · Trade in Value-Added" excerpt="domestic and foreign value added content of gross exports" application="총수출 100을 국내 직접·간접 가치와 외국 투입으로 나누는 통계 구조를 확인하게 된다." />
        <CitationBlock source="OECD, Trade in value-added, 2025 edition" citeKey={1} href="https://www.oecd.org/en/topics/sub-issues/trade-in-value-added.html">현행 2025년 판은 81개 경제·50개 업종·1995~2022년 범위이고, 76개 경제·1995~2020년은 보관된 2023년 판의 범위다. 원 페이지는 자동 조회가 403이라 2025·2026년 사본과 OECD 국가별 노트 사본으로 확인했다(확인일 2026-10-09). 본문의 60·40과 재편 10은 설명용 가정이다.</CitationBlock>
        <p data-stage-bridge="source" className={bridgeClass}>설명용으로 세운 60·40 장부를 실제 국제 통계가 작성되는 범위와 맞대어 보았다.</p>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. WTO 2025 보고서는 효율 중심에서 회복력·녹색전환·지정학으로 재편 기준이 넓어졌다고 본다</h2>
        <ShortExplainer spec={COMPARISON_SPEC} />
        <div className={proseClass}>
          <p className="leading-8">WTO의 2025 가치사슬 보고서는 기술 변화와 녹색전환, 지정학 조건 속에서 생산, 무역, 투자가 새 지역 허브와 기업망으로 다시 짜이는 과정을 다룬다. 전기차, 서비스, 외국인투자, 무역금융과 산업정책도 함께 살핀다.</p>
          <p className="leading-8">이 재편을 세계화가 뒷걸음친 것으로만 읽기는 어렵다. 어떤 단계는 지역 안으로 모이는 한편, 다른 서비스와 데이터 흐름은 더 멀리 이어질 수 있기 때문이다. 국내 부가가치가 올랐더라도 생산성·임금·배출·공급 안정이 나아졌는지는 증거를 따로 대야 한다.</p>
        </div>
        <SourceApplication source="WTO · Global Value Chain Development Report 2025" excerpt="technological change · green transition · geopolitical conditions" application="비용 효율을 따진 다음에 회복력·녹색전환·산업정책과 새 지역 허브라는 재편의 질문을 덧붙이게 된다." />
        <CitationBlock source="WTO et al., Global Value Chain Development Report 2025" citeKey={2} href="https://www.wto.org/english/res_e/publications_e/gvcreport2025_e.htm">여러 기관이 함께 펴낸 세계 가치사슬 보고서다. 특정 기업·제품의 2026년 공급망을 실시간으로 보여 주지는 않는다.</CitationBlock>
        <p data-stage-bridge="comparison" className={bridgeClass}>국내 몫을 계산했다면 그 뒤에는 기술·환경·산업정책의 새 선택이 놓인다.</p>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 2022년까지의 업종 평균으로는 2026년 개별 제품의 원산지와 위험을 단정하지 않는다</h2>
        <ShortExplainer spec={LIMITS_SPEC} />
        <div className={proseClass}>
          <p className="leading-8">같은 전자 업종이라도 기업마다 부품·계약·재고와 기술이 다르다. 환율과 원자재 가격이 오르면 물량은 그대로인데 명목 부가가치 비중이 바뀔 수 있고, 비공식 생산이나 데이터·지식재산이 어디에 있는지는 재기가 어렵다.</p>
          <p className="leading-8">100·60·40과 국내화 10은 계산 구조를 보이려고 세운 가정이다. 실제 정책을 세울 때는 제품별 병목, 대체에 걸리는 기간, 재고일수, 국내외 비용·임금·배출과 보조금, 우회 수입을 함께 재야 한다.</p>
        </div>
        <ReviewPrompts questions={[
          "외국 40·국내 직접 20·국내 간접 40을 더하면 총수출과 국내 부가가치 비중은 각각 얼마일까? (답: 3절)",
          "수입 투입 10을 국내가 대신하면 단순 계산한 국내·외국 몫은 어떻게 바뀔까? (답: 3·7절)",
          "국내 부가가치가 늘었다고 공급망 정책이 성공했다고 바로 말할 수 없는 까닭은 무엇일까? (답: 5·9·10절)",
        ]} />
        <p data-stage-bridge="limits" className={bridgeClass}>자료의 시차, 기업마다 다른 사정, 가격과 물량의 차이가 이 계산의 경계로 남는다.</p>
      </section>
    </div>
  );
}
