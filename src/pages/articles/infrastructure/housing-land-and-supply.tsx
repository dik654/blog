import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DEMAND, BUILD, PRICE, PERMIT, RICS, HOUSING } from "./housing-land-and-supply/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import DelayBranchViz from "./housing-land-and-supply/viz/DelayBranchViz";
import ResidualStackViz from "./housing-land-and-supply/viz/ResidualStackViz";
import SaleLeverageViz from "./housing-land-and-supply/viz/SaleLeverageViz";
import SupplyPipelineViz from "./housing-land-and-supply/viz/SupplyPipelineViz";
import TenureTimelineViz from "./housing-land-and-supply/viz/TenureTimelineViz";

/** teach-system S→B→0…7. 공식 문서 확인 2026-10-04, 사례 수치는 가정. */
export default function HousingLandAndSupplyArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teaching-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">S · 집을 원하는 사람이 늘어도 바로 입주할 집이 늘지 않는 까닭</h2>
        <ShortExplainer spec={DEMAND} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">주거비가 오르면 집을 더 지으면 되지 않느냐는 질문이 나온다. 한 채를 완성하려 해도 지을 권리와 돈, 공사와 기반 시설이 모두 필요하다. 어느 하나가 늦으면 집을 찾는 사람이 늘어도 바로 입주할 집은 늘지 않는다.</p>
          <p className="leading-8">한 사업에서 집을 팔아 받을 돈 중 얼마를 땅에 쓸 수 있을까? 허가 시점이나 대출 조건이 바뀌면 그 금액이 어떻게 달라질지 따라가 보자.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">땅을 확보하는 일부터 집을 넘겨주기까지 어떤 준비가 필요할까?</p>
      </section>
      <section id="black-box" data-teaching-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">B · 땅에 지을 권리를 확인하고 공사를 마쳐야 입주할 수 있다</h2>
        <ShortExplainer spec={BUILD} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">땅을 쓸 사람이 먼저 어디까지 지을 수 있는지 확인한다. 자금을 빌리거나 모아 공사하고 입주 조건을 충족하면 집을 넘긴다. 구매자가 낸 돈은 앞서 들어간 비용을 메우고 자금을 댄 사람에게 돌아간다.</p>
          <p className="leading-8">집을 완성해도 일자리와 교통수단이 멀고 물과 전기를 끌어오기 어렵다면 사람들이 원하는 주거를 충분히 공급했다고 보기 어렵다. 건물 수와 그곳에서 살아갈 조건을 함께 본다.</p>
        </div>
        <NumericPath title="큰 흐름부터 읽기" steps={[{"label": "지을 권리 확인", "value": "1"}, {"label": "자금·공사 준비", "value": "2"}, {"label": "입주하기", "value": "3"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">집을 팔아 받을 돈에서 공사에 쓸 돈과 사업자가 요구하는 이익을 빼면 땅에 얼마를 쓸 수 있을까?</p>
      </section>
      <section id="case" data-teaching-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">0 · 집을 팔아 받을 10억 원 중 7억 원을 빼면 3억 원이 남는다</h2>
        <ResidualStackViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">집을 다 지어 팔면 10억 원을 받는다고 하자(가정). 공사에 5억 원, 금융과 허가 등에 1억 원이 든다. 사업자가 정상 이익으로 1억 원을 요구하면 토지에 쓸 수 있는 금액은 3억 원이다. 계산을 단순하게 하려고 세금과 시간 차이는 이미 합계에 반영했다고 가정한다.</p>
          <p className="leading-8">3억 원은 예상 판매가와 비용을 전제로 사업자가 감당할 수 있는 최대 토지비다. 실제로 거래된 토지 시세가 이 계산에 맞춰 바뀌는 것은 아니다.</p>
        </div>
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">사업자는 10−7=3으로 토지에 쓸 수 있는 돈을 계산했다. 땅 주인이 더 높은 값을 부르면 어떻게 될까?</p>
      </section>
      <section id="picture" data-teaching-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1 · 땅값을 제안하기 전에 비용과 필요한 이익부터 뺀다</h2>
        <ShortExplainer spec={PRICE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">사업자는 예상 수입에서 공사비와 자금 조달 비용, 요구 이익을 먼저 뺀다. 토지 소유자가 4억 원을 요구하면 앞에서 계산한 3억 원과 1억 원 차이가 난다. 공사비를 낮추거나 판매가 전망을 바꾸지 못하면 거래가 성립하기 어렵다.</p>
        </div>
        <NumericPath title="(가정) 판매대금에서 토지에 남길 금액 계산" steps={[{"label": "예상 판매", "value": "10억 원"}, {"label": "비용·정상 이익", "value": "−7억 원"}, {"label": "토지에 남는 금액", "value": "3억 원"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">사업자가 낼 수 있는 돈은 허가 조건과 공사 기간에 따라 어떻게 달라질까?</p>
      </section>
      <section id="need" data-teaching-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2 · 허용하는 세대 수와 허가를 기다리는 기간이 비용을 바꾼다</h2>
        <ShortExplainer spec={PERMIT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">같은 땅에서도 허용하는 높이와 세대 수에 따라 팔 수 있는 집의 수가 달라진다. 더 지을 수 있게 되면 도로와 상하수도를 보강하거나 학교와 공원에 쓸 돈도 더 필요해질 수 있다.</p>
          <p className="leading-8">빌려 둔 돈이 있다면 허가를 기다리는 동안에도 이자와 관리비를 계속 낸다. 공급을 늘리려 규칙을 바꿨다면 언제 입주할 수 있는지까지 확인해야 한다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">사업자가 땅에 쓸 수 있는 돈과 가구가 살 집에 드는 비용을 어떤 기준으로 나눠 볼까?</p>
      </section>
      <section id="names" data-teaching-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3 · 토지 잔여가치와 입주까지 걸리는 시간, 가구의 주거비 부담</h2>
        <SupplyPipelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">주택 판매가치에서 사업 비용과 정상 이익을 빼고 토지에 남는 금액을 주택 토지 잔여가치라고 한다. 앞에서 구한 3억 원이 여기에 해당한다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">수요가 늘고 나서 실제 입주까지 걸리는 시간을 여기서는 공급의 허가 시간이라고 부른다. 이름에 허가가 들어가지만 권리를 확인하고 인허가를 받는 일부터 기반 시설을 갖추고 공사를 마치는 기간까지 포함한다. 그래서 허가 건수가 늘어도 같은 양의 집이 완공됐다고 볼 수 없다.</p>
          <p className="leading-8">가구가 실제로 부담할 주거비에는 매매가나 월세 외에도 대출 이자와 관리비, 교통비가 들어간다. 가구별로 얼마나 부담하는지 비교하려면 소득과 거주 권리도 함께 살핀다.</p>
        </div>
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">사업자가 집을 10억 원에 판다는 가정은 그대로 두고 사업이 늦어져 비용만 늘어난 경우를 보자.</p>
      </section>
      <section id="mechanism" data-teaching-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4 · 지연 비용이 5천만 원 늘면 땅에 쓸 돈은 얼마나 줄어들까?</h2>
        <DelayBranchViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">예상 판매대금 10억 원과 토지 외 비용 및 정상 이익 7억 원을 기준으로 삼는다. 허가나 공사가 늦어져 금융·관리 비용이 5천만 원 더 들면 토지에 남는 금액은 2억5천만 원이다(가정). 아직 땅을 사지 않았다면 제안할 가격을 낮출 수 있다.</p>
          <p className="leading-8">이미 땅에 3억 원을 냈다면 과거에 지급한 가격을 소급해 줄일 수 없다. 판매가와 다른 비용이 그대로라면 사업자가 요구한 이익 1억 원 중 5천만 원이 줄어든다. 토지를 사기 전과 산 뒤에 내릴 수 있는 결정은 다르다.</p>
        </div>
        <SaleLeverageViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">지연이 없어도 예상 판매대금이 10억 원에서 9억 원으로 줄면 토지 잔여가치는 원래 조건에서 2억 원이 된다. 가격이나 비용이 조금만 바뀌어도 마지막에 남는 토지 금액은 더 큰 비율로 달라진다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">지연으로 땅에 남는 돈이 3억 원에서 2억5천만 원으로 줄었다. 처음에 빼 둔 정상 이익은 평가 기준에서도 비용에 포함할까?</p>
      </section>
      <section id="source" data-teaching-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5 · 개발 부동산을 평가할 때는 정상 이익도 비용에 넣는다</h2>
        <ShortExplainer spec={RICS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">RICS의 개발 부동산 평가 전문 표준(professional standard)은 완성 가치에서 개발 비용을 뺄 때 사업자의 이익도 비용에 포함한다. 사례의 7억 원에는 공사비 5억 원, 금융과 허가 등 관련 비용 1억 원, 정상 이익 1억 원이 이미 들어 있다.</p>
          <p className="leading-8">토지 잔여가치 3억 원은 예상 수입과 비용을 전제로 계산한 금액이다. 이것만으로 기존 주민에게 돌아갈 편익이나 나라 전체의 순이익을 확정할 수는 없다.</p>
        </div>
        <SourceApplication source="RICS Valuation of development property · 6.1.1, p.24" excerpt="including profit" application="10억 원에서 정상 이익 1억 원을 포함한 7억 원을 빼면 3억 원이다. 정상 이익은 다시 빼지 않는다. 일반 개발사업에서는 어떻게 계산하는지 토지개발 글에서 이어서 살핀다." />
        <CitationBlock source="RICS Valuation of development property · 6.1.1, p.24" citeKey={1} href="https://www.rics.org/content/dam/ricsglobal/documents/to-be-sorted/valuation-of-development-property---first-edition.pdf">RICS가 잔여 평가에서 개발 비용에 정상 이익을 포함한다고 설명한 대목이다. 인용문과 24쪽이라는 표시는 링크한 PDF의 2019년 10월 guidance note 1판(2020-02-01 발효)을 기준으로 했다. 2026-10-09에 확인한 <a className="text-sky-700 underline dark:text-sky-300" href="https://www.rics.org/profession-standards/rics-standards-and-guidance/sector-standards/valuation-standards/valuation-of-development-property">RICS 현행 페이지</a>는 내용이 같은 이 문서를 Professional Standard로 분류한다.</CitationBlock>
        <p className="mt-4 leading-8"><Link className="text-sky-700 underline dark:text-sky-300" to="/economics/property/land-development-residual#mechanism">토지개발의 잔여가치 계산</Link>에서는 같은 원리로 여러 자금 제공자와 인허가 비용을 더 자세히 살핀다.</p>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">사업자의 계산과 사회 전체의 편익을 나눠 봤다. 가격이 같은 주택이라도 소유할 수 있는 기간이 다르면 어떨까?</p>
      </section>
      <section id="comparison" data-teaching-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6 · 싱가포르에서 주택을 99년 소유하면 어떤 권리가 있을까?</h2>
        <TenureTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">싱가포르 정부에 따르면 일반적인 새 HDB 주택을 산 사람은 그 주택의 권리를 99년 동안 소유한다. 거주하는 동안 임대료를 내는 단순 임차와도 다르고 기간을 정하지 않은 소유권과도 다르다.</p>
          <p className="leading-8">두 집의 판매대금이 같은 10억 원이라도 남은 기간과 처분 조건이 다르면 산 권리도 다르다. 여기서 가정한 10억 원은 HDB의 실제 가격이나 거래 자격을 적용한 값이 아니다.</p>
          <p className="leading-8">똑같은 99년 권리라도 처분 조건은 달라질 수 있다. 앞의 정부 설명은 &ldquo;2023년 3월 기준&rdquo;으로 쓴 자료다. 이후 HDB는 2024년 10월 분양분부터 새 주택을 입지에 따라 Standard·Plus·Prime으로 구분했다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">집을 팔기 전에 직접 살아야 하는 기간을 최소 거주 기간(MOP)이라고 한다. HDB의 주택 안내 사이트 <a className="text-sky-700 underline dark:text-sky-300" href="https://www.mynicehome.gov.sg/hdb-how-to/buy-your-flat/what-are-standard-prime-and-plus-hdb-flats/">MyNiceHome</a>에 따르면 Standard는 MOP가 5년이다. 그 뒤에는 집 전체를 임대할 수 있고 되팔 때 보조금을 환수하지 않는다. Plus·Prime은 MOP가 10년이며 집 전체를 임대할 수 없고 되팔 때 보조금을 환수한다.</p>
          <p className="leading-8">Standard는 5년, Plus·Prime은 10년을 살아야 팔 수 있다. Plus·Prime은 매각할 때 이미 받은 추가 보조금을 반영해 매각가의 일정 비율을 낸다. 같은 값에 99년 권리를 사도 그 내용이 달라지는 이유다. 같은 안내 페이지는 2024년 10월 분양 이전에 공급한 주택에는 이 구분을 적용하지 않는다고 밝힌다.</p>
          <p className="leading-8">99년 권리에 관한 정부 설명은 2026-10-04에 다시 확인했다. Standard·Plus·Prime 구분과 MOP는 같은 정부 도메인의 MyNiceHome 안내(2026-06-24 갱신)에서 확인했다. hdb.gov.sg 원 페이지가 2026-10-09에도 자동 조회를 막았기(403) 때문이다.</p>
          <p className="leading-8">다른 나라의 주택을 비교할 때도 등기와 토지 임차권, 용도 규정과 대출 계약을 각각 확인해야 한다. 한 나라의 평균 자가보유율만 보고 모든 가구가 같은 권리를 가졌다고 판단하기 어렵다.</p>
        </div>
        <SourceApplication source="Singapore Government · Do HDB flat buyers own their flat?" excerpt="own the rights to their flats for 99 years" application="같은 10억 원이라도 기간이 정해진 권리인지 먼저 살핀다. 사례에서도 토지에 3억 원을 쓸 수 있다고 계산하기 전에 파는 권리의 기간과 조건을 반영해야 한다." />
        <CitationBlock source="Singapore Government · Do HDB flat buyers own their flat?" citeKey={2} href="https://www.gov.sg/explainers/do-hdb-flat-buyers-own-their-flat/">싱가포르 정부의 HDB 권리 기간 설명이다. 페이지에 &ldquo;accurate as of March 2023&rdquo;라고 적힌 설명을 2026-10-04에 다시 확인했다. 2024년 10월 Standard·Plus·Prime 구분을 도입하기 전의 자료다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">주택의 가격과 소유 기간을 구분했다. 집을 더 짓고도 지금 사는 주민의 형편이 나아지지 않는 경우는 언제일까?</p>
      </section>
      <section id="limits" data-teaching-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7 · 새집이 늘어도 기존 가구가 계속 살 수 있는지는 따로 살핀다</h2>
        <ShortExplainer spec={HOUSING} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">새집이 늘어도 소득이 낮은 가구는 보증금을 마련하지 못하거나 대출 조건을 충족하기 어려울 수 있다. 기존 임차인이 이사하는 비용과 일자리에서 멀어져 치르는 비용도 남는다.</p>
          <p className="leading-8">반대로 공급을 제한한 채 구매 보조만 늘리면 단기간에 지을 수 있는 양이 늘지 않아 보조금 일부가 가격에 반영될 수 있다. 얼마나 반영되는지는 지역의 수요와 공급 조건을 따로 확인해야 한다.</p>
          <p className="leading-8">실제로 판단할 때는 거래 가격과 신규 허가·착공·입주, 공실과 월세, 가구 소득과 대출 부담을 시간순으로 살핀다. 10억 원짜리 사업 하나의 계산으로 모든 가구의 살림을 판단할 수는 없다.</p>
        </div>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">땅을 산 시점과 집을 소유하는 조건을 바꿔 보면 어떻게 달라질까?</p>
        <ReviewPrompts questions={["땅을 이미 3억 원에 샀는데 지연 비용이 5천만 원 늘면 누구의 몫이 줄어들까? (답: 4절)", "집 두 채의 가격이 같아도 남은 소유 기간이 다르면 같은 자산으로 비교해도 될까? (답: 6절)"]} />
      </section>
    </div>
  );
}
