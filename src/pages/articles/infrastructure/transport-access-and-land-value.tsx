import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { STATION, BUS, SCHEDULE, CITY } from "./transport-access-and-land-value/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import AccessReachViz from "./transport-access-and-land-value/viz/AccessReachViz";
import BenefitFlowViz from "./transport-access-and-land-value/viz/BenefitFlowViz";
import CommuteLedgerViz from "./transport-access-and-land-value/viz/CommuteLedgerViz";
import DoorToDoorViz from "./transport-access-and-land-value/viz/DoorToDoorViz";
import OverlapViz from "./transport-access-and-land-value/viz/OverlapViz";
import PeakDemandViz from "./transport-access-and-land-value/viz/PeakDemandViz";

/** teach-system S→B→0…7. 공식 문서 확인 2026-10-04, 사례 수치는 가정. */
export default function TransportAccessAndLandValueArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teaching-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">S · 길이 빨라지면 누구에게 어떤 기회가 생길까?</h2>
        <ShortExplainer spec={STATION} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">새 역이나 도로가 생기면 이동 속도 외에도 달라지는 것이 있다. 오가기 쉬워지면 지원할 일자리와 이용할 병원이 달라지고 그 근처에 살려는 사람도 늘어난다.</p>
          <p className="leading-8">한 사람의 통근 시간이 줄었을 때 그 이익이 승객과 집주인, 정부 사이에서 어떻게 나뉘는지 따라가 보자. 시설을 짓는 데 든 돈과 시설을 이용하며 아낀 시간을 한 장부에 적기 전에 각각 무엇을 셌는지 확인한다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">길을 짓는 사람에서 그 길을 따라 일자리에 닿는 사람까지 누가 어떤 역할을 맡을까?</p>
      </section>
      <section id="black-box" data-teaching-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">B · 길을 짓고 차를 운행하고 요금을 내는 사람들</h2>
        <ShortExplainer spec={BUS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">정부나 사업자가 길과 정류장을 만들면 운영자는 차량과 인력을 투입한다. 승객은 요금을 내고 목적지로 간다. 처음 공사비를 댄 사람과 계속 운행비를 내는 사람은 다를 수 있다.</p>
          <p className="leading-8">주변 집과 가게는 그대로 있어도 그 자리에 있으면 누리는 이익은 달라진다. 그 이익을 얻는 사람이 공사비를 직접 냈으리라는 보장도 없다.</p>
        </div>
        <NumericPath title="큰 흐름부터 읽기" steps={[{"label": "짓기", "value": "1"}, {"label": "운행하기", "value": "2"}, {"label": "기회에 닿기", "value": "3"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">길이 생긴 뒤 한 통근자가 한 달 동안 얼마나 시간을 아끼는지 계산해 보자.</p>
      </section>
      <section id="case" data-teaching-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">0 · 편도 25분씩 아끼면 한 달 왕복으로 1,000분이 남는다</h2>
        <CommuteLedgerViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">통근 시간이 편도 60분에서 35분으로 줄고 한 달에 20일 출근한다고 하자(가정). 편도 한 번에 25분을 아끼니 한 달 동안 출근길에만 500분을 아낀다. 퇴근길도 같은 조건이면 왕복 합계는 1,000분, 약 16시간 40분이다.</p>
          <p className="leading-8">한 달 왕복 교통비가 2만 원 늘고 주변 월세도 10만 원 올랐다고 하자(가정). 이동 시간은 줄었지만 이 가구의 현금 지출은 월 12만 원 늘어난다.</p>
        </div>
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">아낀 시간 1,000분과 늘어난 지출 12만 원은 따로 적었다. 그런데 35분은 어디서부터 어디까지 잰 시간일까?</p>
      </section>
      <section id="picture" data-teaching-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1 · 집에서 회사까지 걷고 기다리고 차를 타는 시간을 합한다</h2>
        <DoorToDoorViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">앞에서 말한 35분은 집 문을 나서서 회사에 도착할 때까지 걸리는 시간이다(가정). 차에 탄 시간만 35분이라면 어떨까? 걷는 데 10분, 환승을 기다리는 데 10분이 더 걸리면 실제로는 55분이다. 노선에서 차가 달리는 속도와 생활에서 아끼는 시간은 구분해야 한다.</p>
        </div>
        <NumericPath title="(가정) 문 앞에서 문 앞까지 왕복 통근시간" steps={[{"label": "편도 감소", "value": "60−35=25분"}, {"label": "하루 왕복", "value": "50분"}, {"label": "20일의 절약", "value": "1,000분"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">출발지와 도착지를 정해 놓고 보면 운행 간격과 걸어가는 길도 중요해진다. 왜 그럴까?</p>
      </section>
      <section id="need" data-teaching-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2 · 열차가 빨라도 자주 오지 않으면 선택지가 줄어든다</h2>
        <ShortExplainer spec={SCHEDULE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">배차 간격이 길면 빠른 열차라도 한번 놓쳤을 때 오래 기다린다. 정류장까지 안전하게 걸어가기 어렵거나 막차가 이르면 그 노선을 이용하지 못하는 사람도 있다. 시설을 다 짓고 나서도 운영비가 드는 이유다.</p>
          <p className="leading-8">혼잡한 길에 차 한 대가 더 들어오면 다른 사람의 이동도 늦어질 수 있다. 한 이용자가 낸 요금과 쓴 시간만 따지면 다른 사람에게 끼친 지연 비용을 놓친다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">갈 수 있는 길이 생긴 것과 그 길을 이용해 일자리까지 닿을 수 있는 것은 어떻게 다를까?</p>
      </section>
      <section id="names" data-teaching-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3 · 교통 접근성과 지대 이동, 편익의 중복 계산</h2>
        <AccessReachViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">주어진 시간과 비용 안에서 갈 수 있는 일자리와 서비스의 범위를 교통 접근성이라고 한다. 차량 속도는 같아도 주변 일자리와 환승망이 다르면 접근성도 달라진다.</p>
          <p className="leading-8">오가기 편해진 위치의 이익이 임대료에 반영되는 과정을 교통 이익의 지대 이동이라고 한다. 여기서 지대는 토지의 위치와 이용권에서 얻는 수입을 뜻한다.</p>
          <p className="leading-8">시간 절약의 가치가 이미 집값에도 반영됐다면 두 금액을 서로 독립된 이익으로 더할 때 중복 계산이 생긴다. 실제로 사업을 평가할 때는 어떤 항목이 다른 항목에 이미 들어 있는지 살핀다.</p>
        </div>
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">한 달 동안 시간을 아낀 가구와 월세를 더 받은 집주인의 장부를 나란히 놓아 보자.</p>
      </section>
      <section id="mechanism" data-teaching-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4 · 통근자는 시간을 아끼고 집주인은 월세를 더 받는다</h2>
        <BenefitFlowViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">한 달 왕복 1,000분을 아끼고 교통비 2만 원과 월세 10만 원을 더 내는 경우를 다시 보자. 아낀 시간에 쉴지 더 일할지는 통근자가 고른다. 16시간 40분에 시급을 곱한 금액이 저절로 통장에 들어오지는 않는다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">더 낸 월세는 집주인의 수입이 되고 요금은 교통 운영자에게 간다. 정부는 공사비와 운영 지원금을 댈 수 있다. 통근자가 얻은 이익에 월세 인상액을 사회 전체의 새 이익으로 더하면 같은 접근성의 가치를 두 번 셀 수 있다.</p>
          <p className="leading-8">접근성이 좋아져도 주민마다 얻는 이익은 다르다. 살던 집의 월세를 감당하지 못해 더 먼 곳으로 이사한 임차인은 처음에 기대한 만큼 시간을 아끼지 못할 수 있다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">어느 집에서 출발해 어디에 닿는지 확인할 때 공식 자료에서는 무엇을 물을까?</p>
      </section>
      <section id="source" data-teaching-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5 · 세계은행의 접근성 질문을 출퇴근길에 적용하는 법</h2>
        <ShortExplainer spec={CITY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">세계은행의 도시 교통 교육에서는 도시마다 어떤 접근성이 필요한지 먼저 조사하도록 한다. 우리 사례에서는 차량 이동이 25분 빨라졌다는 설명만으로는 부족하다. 집에서 회사까지 걸리는 시간이 60분에서 35분으로 줄었는지 확인한다.</p>
          <p className="leading-8">학교와 병원에 갈 때도 그 노선이 도움이 될까? 장애인과 야간 노동자도 이용할 수 있을까? 평균 시간 하나로 모든 사람의 이동을 설명하지 않도록 이런 질문을 덧붙인다.</p>
        </div>
        <SourceApplication source="World Bank · Leaders in Urban Transport Planning" excerpt="assess the accessibility needs and challenges facing their own cities" application="통근자의 실제 집과 회사 사이에서 편도 시간이 60→35분으로 줄었는지 측정한다. 20일 동안 왕복하면 1,000분을 아끼지만 이 값이 모든 주민의 절약을 대표하지는 않는다." />
        <CitationBlock source="World Bank · Leaders in Urban Transport Planning" citeKey={1} href="https://academy.worldbank.org/en/infrastructure/transport/leaders-in-urban-transport-planning">도시별 접근성과 교통 계획의 연결을 다루는 세계은행 자료.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">측정할 출발지와 목적을 정했다. 이제 시간 절약의 가치를 두 번 세지 않으려면 무엇을 확인해야 할까?</p>
      </section>
      <section id="comparison" data-teaching-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6 · 잉글랜드의 사업 평가 지침은 같은 편익을 두 번 세지 않도록 한다</h2>
        <OverlapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">MHCLG의 사업 평가 안내는 토지가치 변화와 다른 편익을 합칠 때 겹치는 몫을 확인하도록 한다. 머리말에 &ldquo;Applies to England&rdquo;라고 적힌 잉글랜드의 주택·재생 사업 평가 지침이다(2026-02-18 갱신). 월세와 토지가치는 서로 다른 값이다. 다만 이 사례에서는 3절의 지대 이동처럼 위치가 좋아진 가치를 월세 인상분에 반영했다고 가정한다. 이 원칙을 적용하면 1,000분 절약의 가치와 월세 상승 10만 원이 같은 접근성 개선을 반영하는지부터 살핀다.</p>
          <p className="leading-8">교통 사업에는 교통부(DfT)의 평가 지침 TAG가 따로 있다. TAG Unit A2.2(2025년 5월판)에 따르면 토지가치 상승분에는 토지에 자본화된 모든 영향이 담긴다. 광역 경제 효과와 함께 시행한 다른 사업의 효과도 섞일 수 있다. 지침은 이 때문에 같은 편익을 두 번 세거나 다른 사업의 편익을 해당 사업의 성과로 잘못 돌릴 수 있다고 경고한다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">그래서 경제 서술(Economic Narrative)에서 토지가치 상승분과 직접 교통 편익, 그 밖의 광역 경제 효과가 얼마나 겹치는지 따지도록 한다. 우리 사례라면 월세 인상분 10만 원 안에 통근 시간 1,000분을 아낀 가치가 이미 들어 있는지부터 묻는 셈이다(2026-10-09 확인).</p>
          <p className="leading-8">서울과 런던, 뭄바이의 교통 사업에서 시간을 똑같은 금액으로 환산할 수는 없다. 소득과 대체 교통수단, 요금과 일자리 분포, 토지 규칙이 달라 현지 평가 지침과 자료가 필요하다.</p>
          <p className="leading-8">국가별 비교는 2026-10-04에 확인한 내용을 기준으로 한다. 잉글랜드 지침이 다른 나라에도 같은 법적 의무를 부과하는 것은 아니다.</p>
        </div>
        <SourceApplication source="UK MHCLG Appraisal Guide · 4.39" excerpt="it is essential that there is no double counting of impacts" application="시간 절약 1,000분의 가치를 계산했다면 같은 개선이 월세 인상분 10만 원에도 반영됐는지 확인한다. 두 금액이 겹칠 때는 독립된 편익으로 바로 더하지 않는다." />
        <CitationBlock source="UK MHCLG Appraisal Guide · 4.39" citeKey={2} href="https://www.gov.uk/government/publications/the-mhclg-appraisal-guide/the-mhclg-appraisal-guide">잉글랜드 주택·재생 사업 평가 지침(&ldquo;Applies to England&rdquo;, 2026-02-18 갱신)이 중복 계산을 경계하는 대목이다. 2026-10-04에 확인했고 적용 범위는 2026-10-09에 다시 확인했다. 교통 사업은 <a className="text-sky-700 underline dark:text-sky-300" href="https://assets.publishing.service.gov.uk/media/6899eafbe7be62b4f0643223/tag-unit-a2-2-induced-investment-unit-may-25.pdf">DfT TAG Unit A2.2(2025년 5월)</a>을 근거로 삼았다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">시간 절약과 토지가치 상승을 합치기 전에는 둘이 겹치는지 본다. 혼잡이 늘거나 개통이 늦어진다면 처음 예측은 또 어떻게 달라질까?</p>
      </section>
      <section id="limits" data-teaching-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7 · 새 수요와 지연 비용을 빼놓으면 사업의 이익을 크게 잡을 수 있다</h2>
        <PeakDemandViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">노선이 좋아진 뒤 이용자가 더 몰려 혼잡과 대기 시간이 늘어날 수 있다. 다른 상권에서 하던 소비가 새 역 주변으로 옮겨 왔다면 한 지역에서 늘어난 매출을 나라 전체의 새 매출로 세기도 어렵다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">예상보다 더 든 공사비와 개통 지연, 유지비, 소음과 이주 부담도 지역별로 나눠 확인한다. 특히 평균 이용자 수를 맞혔어도 출근 시간에 한 방향으로 수요가 몰리면 필요한 차량과 설비가 달라진다.</p>
          <p className="leading-8">교통 편익을 계산할 때는 시간과 소득, 땅값이 각각 무엇을 나타내는지 확인한다. 실제로 1,000분을 아꼈는지부터 확인한 뒤 누가 얼마나 이익을 얻었고 어떤 비용이 더 들었는지 계산한다.</p>
        </div>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">한 사람이 아낀 시간과 사회 전체의 이익을 구분했다. 경로와 돈을 내는 조건을 바꿔 계산해 보자.</p>
        <ReviewPrompts questions={["편도 25분씩 아끼고 20일 출근하면 왕복으로 몇 시간을 아낄까? (답: 0절)", "시간 절약과 월세 상승을 합쳐 전체 편익으로 쓰기 전에 무엇을 확인해야 할까? (답: 6절)"]} />
      </section>
    </div>
  );
}
