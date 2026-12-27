import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import ClaimVsGoodsViz from "./trade-credit-and-long-distance-networks/viz/ClaimVsGoodsViz";
import FourFlowsViz from "./trade-credit-and-long-distance-networks/viz/FourFlowsViz";
import RepaymentDelayViz from "./trade-credit-and-long-distance-networks/viz/RepaymentDelayViz";
import SilkRelayViz from "./trade-credit-and-long-distance-networks/viz/SilkRelayViz";
import { TC_OVERVIEW } from "./trade-credit-and-long-distance-networks/viz/overview.shorts";
import { TC_PATH } from "./trade-credit-and-long-distance-networks/viz/path.shorts";
import { TC_NEED } from "./trade-credit-and-long-distance-networks/viz/need.shorts";
import { TC_NAMES } from "./trade-credit-and-long-distance-networks/viz/names.shorts";
import { TC_SOURCE } from "./trade-credit-and-long-distance-networks/viz/source.shorts";
import { TC_LIMITS } from "./trade-credit-and-long-distance-networks/viz/limits.shorts";

export default function TradeCreditAndLongDistanceNetworksArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 한 상인이 끝까지 걷는 길이 아니다</h2>
        <ShortExplainer spec={TC_OVERVIEW} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">기원전 2천년기의 아시리아 상인은 당나귀 대상에 주석과 직물을 싣고 아나톨리아로 갔다. 그런데 거래는 물건을 가져가 은을 받는 한 장면으로 끝나지 않았는데, 가족과 동업자가 자금을 대고 현지 대리인이 물건을 파는 동안 점토판에는 빚과 상환일이 남았다.</p>
          <p className="leading-8">먼 거리의 교역이 커지려면 물건과 함께 대금, 정보, 위험도 저마다 다른 길과 시간으로 움직여야 한다. 은 6미나를 빌려준 실제 기록에서 시작하면 신용과 중개가 왜 필요했는지 보이고, 훗날 ‘실크로드’라고 부른 여러 육상·해상 망과도 견줄 수 있다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          교역은 물건 한 꾸러미의 여행보다 넓은 일이다. 그 안을 네 흐름으로 갈라 보자.
        </p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 물건·대금·정보·위험, 네 갈래 흐름</h2>
        <FourFlowsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">주석과 직물은 대상과 배를 타고 움직이고, 은과 금은 반대편으로 돌아오거나 다른 거래의 대금으로 쓰이는데, 가격이나 분쟁, 통행 상황을 전하는 편지와 소문은 그보다 늦게 닿곤 한다. 도난·질병·전쟁·환율 변화로 손실이 나면 투자자와 운송인, 상인이 나눠 진다.</p>
          <p className="leading-8">네 흐름은 시점이 다르기 때문에 그 자리에서 현금으로 맞바꾸는 거래만으로는 긴 거리를 버티기 어렵다. 물건을 먼저 넘기고 나중에 갚는 신용, 다른 도시에서 대신 움직이는 대리인, 무게와 순도를 비교하는 표준이 그래서 필요해진다.</p>
        </div>
        <FlowRail title="먼 거래의 네 흐름" steps={[
          { actor: "출발지의 가족·투자자", movement: "직물·주석과 자금을 맡기고 편지를 보낸다.", receives: "미래의 은 청구권" },
          { actor: "대상과 중개 도시", movement: "물건을 나눠 옮기며 통행료와 위험을 감당한다.", receives: "운송료와 정보" },
          { actor: "현지 상인·구매자", movement: "물건을 팔고, 은으로 결제하거나 빚을 적어 둔다.", receives: "상품과 상환 일정" },
        ]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          한 번의 거래 안에서도 네 흐름은 속도가 다르다. 그 차이가 가장 또렷한 곳이 은 6미나를 갚기로 한 약속이다.
        </p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 은 6미나, 두 번에 갚는 빚</h2>
        <NumericPath title="6미나를 시간으로 나눈 약속" steps={[
          { label: "전체 채무", value: "6미나", detail: "약 3kg의 은" },
          { label: "다음 수확", value: "2미나", detail: "전체의 3분의 1" },
          { label: "나중 상환", value: "4미나", detail: "남은 3분의 2" },
        ]} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">카네시에서 나온 것으로 추정되는 기원전 20~19세기 무렵의 점토판 하나에는 두 사람이 상인 아슈르이디에게 은 6미나, 약 3kg을 빚졌다고 적혀 있다. 그중 3분의 1은 다음 수확 때, 나머지는 뒤에 갚기로 했으니 6미나를 그대로 나누면 첫 상환이 2미나, 뒤 상환이 4미나다.</p>
          <p className="leading-8">오늘날의 은행 대출 계약과 같은 것은 아니다. 그래도 누가 누구에게 얼마를 언제 갚는지, 한 번에 갚을 수 없는 시간을 어떻게 약속으로 바꿨는지는 충분히 읽을 수 있다. 기한까지 갚지 못하면 달마다 이자가 붙는다는 조항과 증인 명단도 이미 들어 있었고(8절), 수확 시점은 채무자의 현금 흐름을 상환일에 이어 준다.</p>
        </div>
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          빚은 양과 시점이 다른 두 칸으로 나뉜다. 그사이 물건과 청구권은 어떻게 따로 움직일까?
        </p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 물건은 떠나도 약속은 남는다</h2>
        <ClaimVsGoodsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">구매자는 직물을 이미 다시 팔았을 수 있고 주석도 가공했을 수 있다. 그래도 점토판에는 은 6미나의 의무가 남는데, 실물의 위치와 소유가 바뀌어도 장부의 청구권(나중에 은을 받을 권리)은 상환일까지 이어지기 때문이다.</p>
          <p className="leading-8">이렇게 떼어 놓으면 거래는 늘지만 다툼거리도 생긴다. 빚진 사람이 죽거나 수확이 실패하거나 점토판 봉인이 깨졌을 때 손실을 누가 지는지 정해 두어야 한다. 물건을 눈앞에 두지 않고도 약속을 집행하게 해 주는 것이 기록과 증인, 법정, 평판이다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          물건이 이미 소비된 뒤에도 청구권은 남는다. 이런 약속이 왜 굳이 있어야 했는지는 거리와 시간에서 나온다.
        </p>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 거리가 멀면 왜 신용과 중개가 필요할까</h2>
        <ShortExplainer spec={TC_NEED} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">왕복에 여러 달이 걸리면 출발지의 투자자는 결과를 기다리는 동안에도 다른 지출을 해야 하고, 현지 상인 역시 상품이 팔리기 전에 운송비와 세금을 낸다. 신용은 미래의 대금을 지금의 이동과 생산에 이어 주는 장치다.</p>
          <p className="leading-8">중개인을 값만 올려 받는 사람으로 볼 수는 없다. 언어와 품질, 통행권, 현지 구매자를 알고 묶음의 크기도 바꾼다. 다만 정보에서 앞선다는 점을 이용해 거래 조건을 숨기거나, 정치 권력과 손잡고 독점할 수도 있다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          신용과 중개는 현금이 도착할 때까지 생산과 이동이 멈추지 않게 해 주는 장치다. 여기에 결제와 표준을 더해 이름을 정리해 두자.
        </p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 중개·신용·결제·표준화</h2>
        <ShortExplainer spec={TC_NAMES} />
        <TermBreakdown title="장거리 교역을 잇는 네 장치" items={[
          { term: "상업 중개", description: "서로 직접 만나기 어려운 생산자·운송인·구매자의 거래를 이어 주는 일이다.", example: "아슈르와 카네시 사이에서 물건과 편지를 맡는다.", boundary: "중개가 언제나 경쟁적이거나 공정하다는 뜻은 아니다." },
          { term: "상업 신용", description: "상품이나 자금을 먼저 넘기고 정한 때에 대금을 받기로 하는 약속이다.", example: "은 6미나를 두 시점에 갚는다.", boundary: "현대 은행의 예금 창출과 같은 제도라고 볼 수 없다." },
          { term: "결제", description: "거래에서 생긴 지급 의무를 실제 자산 이전으로 끝내는 과정이다.", example: "점토판의 은 청구권을 실제 은으로 갚는다.", boundary: "판매 계약이 생긴 순간과 최종 지급이 끝난 순간은 다를 수 있다." },
          { term: "표준화", description: "낯선 거래자도 양·무게·순도·단위를 비교할 수 있게 기준을 맞추는 일이다.", example: "미나라는 무게 단위로 은 채무를 적는다.", boundary: "같은 이름의 단위도 시대와 지역에 따라 값이 달라질 수 있다." },
        ]} />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          이름을 나눠 두었으니 6미나가 상품과 약속을 거쳐 돌아오는 길에 대 볼 수 있다.
        </p>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 직물과 주석이 6미나의 은이 되기까지</h2>
        <ShortExplainer spec={TC_PATH} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">출발지의 가족이 직물과 주석을 대면 상인이 카네시에서 판다. 점토판의 6미나 채무는 이런 판매에서 구매자가 은을 바로 다 내지 못해 생겼다고 보고 따라가 보자(가정). 그러면 다음 수확에 2미나가 들어오고, 남은 4미나는 뒤의 거래나 수확에서 결제된다.</p>
        </div>
        <RepaymentDelayViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">첫 상환이 늦어지면 상인은 귀환 대금(상인이 돌아갈 때 가져갈 대금)을 마련하지 못하고, 투자자도 다음 대상을 꾸리기 어려워진다. 그래서 수익률만큼 상환 순서와 현금이 들어오는 때가 중요하며, 한 채무자의 실패가 동업자와 다음 거래로 번질 수도 있다.</p>
          <p className="leading-8">거꾸로 상인과 도시를 여럿 쓰면 길 하나가 닫혀도 돌아갈 수 있다. 그렇다고 교역망이 위험을 없애 주는 것은 아니다. 누구에게, 어느 시점에 남길지를 바꿀 뿐이다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          상품에서 남는 이익에 앞서 자금과 시간, 위험이 어떻게 나뉘는지가 걸려 있다. 그렇다면 실제 점토판에는 무엇이 적혀 있을까?
        </p>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 기원전 20~19세기의 은 대출 점토판</h2>
        <ShortExplainer spec={TC_SOURCE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">메트로폴리탄 미술관의 점토판은 카네시(오늘날 튀르키예의 퀼테페) 출토로 추정된다. 발굴 기록 없이 1966년에 기증된 유물이어서 미술관도 출토지를 'probably'로만 적는다. 점토판에는 은 채무의 양과 두 상환 시점이 있고, 그때까지 갚지 못하면 월 단위 이자가 붙는다고 정해져 있다.</p>
          <p className="leading-8">증인 이름은 본문에 적혔고, 증인들의 인장은 점토판을 감쌌던 점토 봉투(접근번호 66.245.17b)에 찍혀 있다. 4절의 집행 장치 가운데 기록·증인·평판이 이 유물 한 점에 함께 들어 있는 셈이다. 같은 지역의 편지와 계약을 보면 아슈르 상인들은 당나귀 대상으로 주석과 직물을 가져와 금·은과 바꾸고 가족·동업자와 거래를 관리했다.</p>
          <p className="leading-8">다만 이자 조항이 있다는 것과 이자율이 얼마였는지는 다른 문제다. 점토판 하나로는 당시 모든 거래의 평균 이자율도, 사회 전체가 신용에 얼마나 닿을 수 있었는지도 알 수 없다. 특정 상인 관계가 실재했고 어떻게 기록했는지를 보여 주는 1차 물증으로 쓰되, 시장 규모는 여러 문서와 발굴 맥락에서 확인해야 한다.</p>
        </div>
        <SourceApplication source="The Met · Cuneiform tablet: loan of silver" excerpt="6 minas ... one third ... by the next harvest" application="전체 6미나를 2미나와 4미나로 나누는 것만으로 상품 판매와 수확의 시간에 맞춘 단계 상환이 눈에 들어온다." />
        <CitationBlock source="The Metropolitan Museum of Art, Cuneiform tablet: loan of silver" citeKey={1} href="https://www.metmuseum.org/art/collection/search/325858">점토판의 연대와 추정 출토지, 채무량, 상환 일정, 연체 이자 조항, 증인 봉투(66.245.17b), 아시리아 상인망의 배경을 담은 소장품 기록이다. 미술관 기록의 출토지는 'probably from Kültepe (Karum Kanesh)'이고 1966년 기증품이다(확인일 2026-10-09, 원 페이지는 자동 조회가 차단돼 Met Collection API와 2025-01-21 사본으로 대조).</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          한 계약이 장거리 교역의 신용과 가족망을 보여 주는 데에는 범위가 있다. 시야를 더 넓은 교역망으로 옮겨 견줘 보자.
        </p>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 실크로드는 갈아타는 여러 망이었다</h2>
        <SilkRelayViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">오늘날 실크로드라고 부르는 것은 1,500년 넘게 이어진 육상 길과 해상 항로의 묶음이다. 비단 말고도 면직물, 향신료, 말, 유리, 도자기, 종교, 기술이 여러 중개 도시와 제국의 경계를 넘어 다녔다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">대부분의 상인이 중국에서 지중해까지 전 구간을 직접 간 것은 아니다. 물건은 구간마다 주인과 운송 수단을 바꿨고 언어와 통화도 달라졌다. 그러니 어느 한 제국의 흥망이나 통행세, 전쟁, 항구의 변화가 망 전체의 경로와 가격을 바꿀 수 있었다.</p>
        </div>
        <SourceApplication source="Xinru Liu · The Silk Roads: A Brief History with Documents" excerpt="overland trails and sea lanes" application="한 직선 도로 대신, 여러 구간의 상인·도시·해상 항로가 물건과 정보를 넘기는 연결망으로 읽게 된다." />
        <CitationBlock source="Xinru Liu, The Silk Roads: A Brief History with Documents (Bedford/St. Martin's, 2012)" citeKey={2} href="https://web.archive.org/web/20241223184033/https://en.unesco.org/silkroad/publications/silk-roads-brief-history-documents">UNESCO 실크로드 프로그램 사이트가 소개한 단행본이며 UNESCO 간행물은 아니다. 발췌문은 그 소개 페이지에 실린 출판사 소개 글이다. 원 주소는 unesco.org/en/silkroads로 301 리다이렉트돼 2024-12-23 사본을 연결했다(확인일 2026-10-09).</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          긴 거리의 교역은 출발지 하나와 목적지 하나를 잇는 직통 거래가 아니었다. 남은 문제는 이득과 위험이 고르게 돌아가지 않는다는 점이다.
        </p>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 교역이 늘면 모두가 잘살게 될까</h2>
        <ShortExplainer spec={TC_LIMITS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">교역은 새 상품과 지식을 퍼뜨리지만 전염병과 전쟁 자금, 약탈과 노예 거래도 함께 이을 수 있다. 통행료를 걷는 국가와 큰 상인이 이익을 얻는 동안 운송 노동자와 생산자가 위험을 더 많이 지기도 한다.</p>
          <p className="leading-8">동전이 퍼졌다고 물물교환이 갑자기 사라진 것도 아니다. 계정 단위와 은괴, 외상, 동전이 함께 쓰였고 지역마다 조합이 달랐다. 그래서 경제사를 읽을 때는 새 수단이 언제 등장했는지, 실제로 얼마나 퍼졌는지, 누가 쓸 수 있었는지를 나눠 봐야 한다.</p>
        </div>
        <ReviewPrompts questions={[
          "은 6미나의 상환 일정에서 실물의 시간과 청구권의 시간은 어떻게 갈릴까? (답: 3·4절)",
          "장거리 교역의 중개인은 어떤 일을 해 주고, 어떤 권력을 가질 수 있을까? (답: 5·6절)",
          "실크로드를 직통 도로 한 줄로 그리면 어떤 역사적 경로를 놓칠까? (답: 9절)",
        ]} />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          상품·대금·정보·위험은 서로 다른 경로로 움직인다. 아래 질문으로 신용과 교역망이 어디까지 설명하는지 다시 짚어 보자.
        </p>
      </section>
    </div>
  );
}
