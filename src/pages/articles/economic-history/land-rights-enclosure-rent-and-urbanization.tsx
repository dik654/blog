import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import HouseholdShareSplitViz from "./land-rights-enclosure-rent-and-urbanization/viz/HouseholdShareSplitViz";
import RicardoRentLadderViz from "./land-rights-enclosure-rent-and-urbanization/viz/RicardoRentLadderViz";
import {
  COSTS_SPEC,
  COURSE_SPEC,
  LIMITS_SPEC,
  NAMES_SPEC,
  OVERVIEW_SPEC,
  PATH_SPEC,
  RIGHTS_SPEC,
  SOURCE_SPEC,
  TIMELINE_SPEC,
} from "./land-rights-enclosure-rent-and-urbanization/viz/sections.shorts";

export default function LandRightsEnclosureRentAndUrbanizationArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 수확이 20 늘어도 가구의 생활 몫은 20 줄 수 있다</h2>
        <ShortExplainer spec={OVERVIEW_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">한 가구가 빌린 밭에서 100을 생산해 임대료 25를 내고, 공동 목초지에서는 땔감과 방목으로 20만큼의 가치를 얻는다고 해 보자. 이 가구가 실제로 쓸 수 있는 자원은 100−25+20=95다.</p>
          <p className="leading-8">밭을 합치고 울타리를 치면 생산은 120으로 늘 수 있다. 그런데 임대료가 35, 경계와 배수로 부담이 10이 되고 공동 이용권 20까지 잃으면 가구에 남는 몫은 75다. 전체 생산, 토지 소유자의 수입, 가구의 생활은 서로 다른 숫자다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          울타리를 친 밭 하나를 두고 생산성과 임대료, 공동 이용권을 따로 셈해 본다.
        </p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 소유권·임차권·공동 이용권·개발 이익</h2>
        <ShortExplainer spec={RIGHTS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">‘땅을 가졌다’는 말에는 서로 다른 권리가 섞여 있다. 토지 소유자는 팔지, 담보로 잡힐지, 빌려줄지를 정하며 임차인은 정해진 기간에 경작이나 영업을 한다. 마을 주민은 땅을 소유하지 않아도 방목·채취·통행 같은 공동 이용권을 가질 수 있다.</p>
          <p className="leading-8">여기에 도로와 철도, 상점과 공장이 들어오면 위치의 가치까지 달라진다. 새 가치가 토지 가격과 임대료에 들어가면 기반시설 편익의 일부는 소유자에게 돌아가고, 세입자와 새 입주자는 더 높은 비용을 낸다.</p>
        </div>
        <FlowRail title="토지 경계가 생산·생계·도시 임대료로 이어지는 길" steps={[
          { actor: "마을 가구", movement: "밭과 공동지에서 식량·연료·방목 가치를 얻는다.", receives: "생활 몫 95" },
          { actor: "소유자·행정", movement: "측량·경계·임차료와 개발 규칙을 다시 정한다.", receives: "생산 120·임대료 35" },
          { actor: "도시 노동시장", movement: "이주·교통·일자리 수요가 위치 가격에 반영된다.", receives: "임금과 지대" },
        ]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          ‘땅을 가졌다’는 한 문장은 이렇게 네 장부로 열린다.
        </p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 95였던 가구 몫이 울타리 뒤 75가 되는 장부</h2>
        <HouseholdShareSplitViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">변경 전 장부는 생산 100에서 임대료 25를 빼고 공동 이용 가치 20을 더한 95다. 변경 뒤에는 생산 120에서 임대료 35와 울타리·배수 부담 10을 빼는데, 공동 이용 가치가 사라졌으므로 75만 남는다.</p>
          <p className="leading-8">생산이 20 늘었는데도 가구 장부는 20 줄었다. 실제 역사 통계가 아닌 설명용 가정이지만, 권리와 비용을 빠뜨리면 같은 변화가 누구에게 이익인지를 거꾸로 읽을 수 있음을 보여 준다.</p>
        </div>
        <NumericPath title="생산량과 가구가 실제로 쓸 몫을 따로 계산하기" steps={[
          { label: "변경 전", value: "100−25+20=95", detail: "생산에서 임대료를 빼고 공동 이용 가치를 더한다." },
          { label: "변경 뒤 생산", value: "120", detail: "구획을 합친 뒤 생산이 20 늘었다고 가정한다." },
          { label: "새 부담", value: "−35−10", detail: "임대료와 울타리·배수 부담이다." },
          { label: "가구 잔여", value: "75", detail: "공동 이용 가치 20은 사라졌다." },
        ]} />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          생산이 늘었다는 사실과 누가 얼마를 가져가는지는 한 줄에 나란히 적어 봐야 보인다.
        </p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 공동 경작지에서 도시 임대료까지, 시간순으로</h2>
        <ShortExplainer spec={TIMELINE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">중세와 근세 잉글랜드의 열린 경작지에는 가구별 띠 모양 밭 위에 공동 방목과 채취가 겹쳐 있었다. 합의로 경계를 정리한 곳도 있었고, 17세기부터는 의회의 개별 법률을 이용한 인클로저가 늘어 18세기 중엽 이후에는 널리 쓰였다.</p>
          <p className="leading-8">19세기에 들어서면 철도와 공장, 상하수도와 도로가 토지를 도시의 일자리와 시장에 이어 주었다. 통근 시간이 줄고 고객이 늘어난 편익은 건물 수익과 지가에 들어갔고, 어느 땅을 개발할 수 있는지는 구획·용도·세금 규칙이 정했다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          토지의 경계가 바뀔 때는 생산과 함께 이동의 선택지도 달라졌다.
        </p>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 땅의 효율을 말할 때 함께 셀 것은?</h2>
        <ShortExplainer spec={COSTS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">밭을 모으면 윤작과 배수, 가축 관리, 기계 사용이 쉬워질 수 있다. 하지만 작은 경작지와 공동 이용권을 잃은 사람은 임금 노동을 찾거나 이주해야 하고, 새 집과 교통, 돌봄 비용까지 떠안을 수 있다.</p>
          <p className="leading-8">도시도 마찬가지다. 재개발로 건물 가치와 세수는 늘 수 있어도 기존 세입자의 보증금·영업권·이사비와 지역 관계가 저절로 보전되지는 않는다. 땅값이 가장 높아지는 쓰임과 사회 전체에 가장 좋은 쓰임은 따로 판단해야 한다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          그래서 농업 생산성만으로는 토지 제도의 결과를 닫을 수 없다.
        </p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 공동 이용권·법정 인클로저·위치 이익의 지대화</h2>
        <ShortExplainer spec={NAMES_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">공동 토지 이용권은 남의 땅이나 공동 관리지에서 방목·연료 채취·통행처럼 정해진 쓰임을 누릴 권리다. 법정 인클로저는 흩어진 밭과 공동지를 측량해 개인 소유·임차 구획으로 다시 나누고 경계를 세운 제도 변화를 가리킨다.</p>
          <p className="leading-8">위치 이익의 지대화는 도로·철도·시장 접근이 좋아져 생긴 이익이 토지 가격과 임대료에 반영되는 과정이다. 새 생산이 아니라 더 좋은 위치를 차지할 권리에 값이 붙는 몫은 따로 봐야 한다.</p>
        </div>
        <RicardoRentLadderViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">임대료 25 가운데 땅의 질이나 위치 차이에서 오는 몫에는 따로 이름이 있다. 리카도(David Ricardo)는 『정치경제학과 과세의 원리』(1817년 초판, 1821년 3판) 2장 '지대에 관하여'에서 지대를 '토지의 본래적이고 파괴되지 않는 힘을 쓰는 대가로 지주에게 지급되는 토지 생산물의 몫'이라고 정의하고, 건물·배수·울타리처럼 자본을 들인 개량의 대가는 지대에서 뺀다.</p>
          <p className="leading-8">그의 숫자 사례에서는 같은 자본과 노동으로 1·2·3등급 땅이 각각 100·90·80쿼터의 곡물을 낸다. 인구가 늘어 2등급 땅까지 경작하면 1등급 땅에 10쿼터의 지대가 생기고, 3등급 땅까지 경작하면 2등급 땅의 지대는 10쿼터, 1등급 땅의 지대는 20쿼터가 된다.</p>
          <p className="leading-8">마지막에 경작한 땅은 지대를 내지 않으며, 지대는 언제나 같은 양의 자본과 노동을 들여 얻는 생산물의 차이다. 비옥도나 위치의 차이에서 생기는 이 지대가 차액지대다.</p>
          <p className="leading-8">리카도는 지대 때문에 곡물이 비싼 것이 아니라 곡물이 비싸서 지대가 생긴다고 덧붙인다. 이 글의 위치 이익의 지대화는 같은 생각을 비옥도 대신 교통과 시장 접근의 차이에 적용한 것이다(econlib 전문, 확인일 2026-10-10).</p>
        </div>
        <TermBreakdown title="토지 변화의 승자와 비용을 읽는 세 도구" items={[
          { term: "공동 토지 이용권", description: "소유자가 아니어도 공동지에서 방목·채취·통행 같은 정해진 쓰임을 누릴 권리다.", example: "가구 장부에는 시장에서 사지 않아도 얻던 가치 20으로 적는다.", boundary: "누구나 제한 없이 쓰는 땅이라는 뜻은 아니다." },
          { term: "법정 인클로저", description: "흩어진 밭과 공동지를 측량해 개인 구획으로 다시 배분하고 경계를 세운 제도 변화다.", example: "생산 120과 임대료 35가 생긴 경계 변경이 여기에 해당한다.", boundary: "모든 인클로저가 같은 절차·보상·효과를 가졌다고 보지 않는다." },
          { term: "위치 이익의 지대화", description: "교통·시장 접근이 나아진 가치가 토지 가격과 임대료에 들어가는 과정이다.", example: "역이 생기면 점포 매출뿐 아니라 월세도 오를 수 있다.", boundary: "지가 상승 전체가 새 생산이나 소유자의 노력에서 생겼다는 뜻은 아니다." },
        ]} />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          울타리 전후에 움직인 권리와 가격은 이 세 이름으로 갈라 읽는다.
        </p>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 울타리에서 임금 노동과 도시 지대까지</h2>
        <ShortExplainer spec={PATH_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">구획이 커지고 공동 이용권이 줄면 일부 농가는 생산을 늘리지만, 일부 가구는 생계를 보태던 수단을 잃는다. 토지 밖에서 현금을 벌어야 하는 사람이 늘어나는 만큼 계절 노동과 도시 이주의 공급도 달라진다.</p>
          <p className="leading-8">사람이 도시에 모이면 상점과 주택의 수요가 늘고, 교통과 기반시설이 좋은 곳은 임대료가 오를 수 있다. 상승분은 소유자에게 자산 가치로 쌓이지만, 세입자는 같은 장소를 계속 쓰려고 더 많은 소득을 내야 한다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          한 가구의 장부가 노동시장과 도시의 가격까지 이어지는 중간 고리가 여기에 있다.
        </p>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 1604~1914년 영국 의회 기록이 남긴 법률과 논쟁</h2>
        <ShortExplainer spec={SOURCE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">영국 의회의 정리에 따르면 1604~1914년에 5,200건이 넘는 인클로저 법안이 법률이 됐고, 관련된 땅은 잉글랜드 면적의 5분의 1이 조금 넘는 약 680만 에이커다. 의회 법률로 처리하는 방식은 1750년대부터 일반적이 됐다.</p>
          <p className="leading-8">같은 자료는 18세기 말 이후 농업 생산성이 올랐다는 데에는 의심이 적지만, 농업 노동자를 도시로 얼마나 내몰았는지를 두고는 역사학자들의 견해가 갈린다고 밝힌다. 생산이 늘었다는 사실에서 이주의 원인을 곧바로 확정하지 않는 까닭이다.</p>
          <p className="leading-8">절차는 1801년 7월 2일 제정된 인클로저(통합)법(41 Geo. 3 c. 109)에 모여 있다. 이 법의 제목은 '인클로저 법률에 통상 삽입되는 조항을 한 법률로 통합하고, 그런 법률의 통과에 통상 요구되는 사실의 증명 방식을 쉽게 하기 위한 법'이며, 전문은 인클로저 법률의 통과 비용을 줄이려는 목적을 밝힌다.</p>
          <p className="leading-8">첫 조항에 따르면 토지를 '분할·배분·인클로저'하는 법률의 권한을 집행할 위원(commissioner)은 정해진 선서를 하기 전까지 첫 회의 통지와 선서 집행 말고는 권한을 쓸 수 없다. 이어지는 조항들은 선서와 위원 임명서를 최종 '배분 결정서(award)'와 함께 등록하게 하고, 위원에게 해당 토지를 측량·측정·평가할 권한을 준다.</p>
          <p className="leading-8">곧 개별 법률, 선서한 위원, 측량·평가, 등록된 배분 결정서가 한 묶음이었다. 설명용 장부의 울타리·배수 부담 10은 이 절차 뒤 새 구획의 소유자가 떠안는 비용을 단순화한 것이다.</p>
          <p className="leading-8">원문은 legislation.gov.uk의 제정 당시 인쇄본 스캔(PDF)으로 읽었고, 이의 제기와 비용 분담 조항의 세부는 옮기지 않았다(확인일 2026-10-10).</p>
        </div>
        <SourceApplication source="UK Parliament · Enclosing the land" excerpt="over 5,200 enclosure Bills" application="법률의 규모를 확인하고, 생산성 향상과 농업 노동자 이주를 둘러싼 논쟁을 함께 살피게 된다." />
        <CitationBlock source="UK Parliament, Enclosing the land" citeKey={1} href="https://www.parliament.uk/about/living-heritage/transformingsociety/towncountry/landscape/overview/enclosingland/">1604~1914년 법률과 약 680만 에이커의 범위를 확인했다. 95와 75는 설명용 가정이다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          설명용으로 세운 95와 75는 이 기록이 말하는 실제 제도 변화의 범위와 대조해 읽는다.
        </p>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. LSE 과정이 같은 토지 위에서 묻는 것</h2>
        <ShortExplainer spec={COURSE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">LSE의 역사경제지리 과정은 산업화 이후 경제 활동의 위치가 왜 바뀌었는지를 도시의 성장, 국가 시장의 형성, 제조업 집적, 지역 불평등으로 나눠 묻는다. 토지는 움직이지 않지만 사람과 기업, 교통망이 이어지는 모양이 위치의 수익을 계속 바꾼다.</p>
          <p className="leading-8">인클로저와 도시 재개발은 시대도 법도 다르다. 다만 경계를 다시 긋고 사용권을 바꿀 때 늘어난 생산과 기존 이용자의 손실을 따로 적어야 한다는 질문은 두 곳에 함께 쓸 수 있다.</p>
        </div>
        <SourceApplication source="LSE · Historical Economic Geography" excerpt="cities, national markets, manufacturing agglomeration" application="토지 경계의 문제가 도시·시장·집적·지역 불평등이라는 장기 질문으로 넓어진다." />
        <CitationBlock source="LSE EH308, Historical Economic Geography: Cities, Markets and Regions" citeKey={2} href="https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EH/2026_EH308.htm">2026/27 과정의 주제 범위를 누락 검사에 썼다. 개별 도시의 인과 증거를 대신하지는 않는다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          농촌의 울타리와 현대 도시의 자리 문제는 이렇게 이어지지만, 같은 사건은 아니다.
        </p>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 잉글랜드 인클로저가 모형이 되지 못하는 곳</h2>
        <ShortExplainer spec={LIMITS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">공동 토지에 겹친 권리는 나라마다 달라서 마을, 씨족, 국가, 종교기관이 서로 다르게 얽혀 있다. 식민 토지조사나 강제 수용, 토지개혁, 원주민의 집단권은 잉글랜드 의회 법률의 절차와 같지 않다.</p>
          <p className="leading-8">설명용 가구가 잃은 20도 시장가격만으로는 다 잡히지 않는다. 생계 안전망과 돌봄, 통행, 공동체 관계처럼 거래되지 않은 사용 가치까지 조사해야 분배가 어떻게 바뀌었는지 판단할 수 있다.</p>
        </div>
        <ReviewPrompts questions={[
          "변경 전 가구 몫 100−25+20과 변경 뒤 120−35−10은 각각 얼마일까? (답: 3절)",
          "생산량이 늘었는데도 기존 가구가 손해를 볼 수 있는 까닭은 무엇일까? 권리와 비용으로 설명해 보자. (답: 2·5절)",
          "철도의 편익이 임대료로 옮겨 가면 소유자와 세입자의 장부는 어떻게 달라질까? (답: 6·7절)",
        ]} />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          관습권, 토지조사, 식민 지배, 도시계획의 차이는 이 장부 밖에 남아 있다.
        </p>
      </section>
    </div>
  );
}
