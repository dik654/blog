import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import IslandIncomeShockViz from "./oceania-indigenous-land-settler-exports-and-island-economies/viz/IslandIncomeShockViz";
import { COMPARISON_SPEC, LIMITS_SPEC, MECHANISM_SPEC, NAMES_SPEC, NEED_SPEC, OVERVIEW_SPEC, PICTURE_SPEC, SOURCE_SPEC } from "./oceania-indigenous-land-settler-exports-and-island-economies/viz/sections.shorts";
import VesselDayViz from "./oceania-indigenous-land-settler-exports-and-island-economies/viz/VesselDayViz";

export default function OceaniaIndigenousLandSettlerExportsAndIslandEconomiesArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 섬 가구의 소득 100, 생산과 송금, 관광, 지원금이라는 서로 다른 약속</h2>
        <ShortExplainer spec={OVERVIEW_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">작은 태평양 섬의 가구와 지역경제가 쓰는 자원 100을 현지 생산 35, 해외 송금 25, 관광 30, 정부·공여 지원 10으로 단순하게 나눠 보자. 항공과 관광에 충격이 와서 관광이 10, 송금이 20으로 줄고 나머지는 그대로라면 총액은 75가 된다.</p>
          <p className="leading-8">이 수치는 특정 나라의 통계가 아니다. 오세아니아의 경제가 토지와 해양의 권리, 그리고 외부 이동·관광·공공재원에 어떻게 이어지는지 보려고 만든 설명용 장부다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          대륙의 정착민 경제와 작은 섬의 경제는 한 평균으로 묶지 않고 따로 읽는다.
        </p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 원주민의 토지·친족 교환, 정착민 소유권, 수출과 외부소득 나누기</h2>
        <FlowRail title="토지·해양 권리가 정착민 수출과 섬 외부소득으로 이어지는 길" steps={[
          { actor: "원주민 공동체", movement: "토지·바다·친족 관계로 생산·교환·돌봄과 의무를 조직한다.", receives: "식량·권리·관계" },
          { actor: "정착민 정부·기업", movement: "토지를 목장·광산·농장으로 바꾸고 항구를 통해 수출한다.", receives: "지가·양모·광물" },
          { actor: "섬 가구·정부", movement: "생산·송금·관광·어업권·지원금을 조합한다.", receives: "소득 100과 외부 충격" },
        ]} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">호주 원주민과 마오리, 멜라네시아·미크로네시아·폴리네시아 공동체는 토지와 해양, 친족과 의례가 맞물린 생산·분배·장거리 교환망을 운영했다. 이 관계를 유럽 법의 개인 소유와 가격으로만 재면 그 안의 권리와 의무를 놓친다.</p>
          <p className="leading-8">정착민 식민지는 토지를 왕령지와 목장, 농장, 광산으로 바꾸고, 죄수와 이주민, 원주민의 노동을 써서 양모와 금, 육류, 광물을 수출했다. 반면 작은 섬의 경제는 어업권과 관광, 송금, 지원금, 공공부문, 그리고 높은 운송비에 더 크게 좌우될 수 있다.</p>
        </div>
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          현금 거래가 생기기 전에는 경제가 없었다는 오해를 걷어 냈으니, 이제 숫자를 넣어 볼 차례다.
        </p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 외부 충격 전 100과 뒤 75의 계산</h2>
        <IslandIncomeShockViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">기준 장부는 35+25+30+10=100이다. 관광이 30에서 10으로 20 줄고 송금이 25에서 20으로 5 줄면 35+20+10+10=75가 된다. 현지 생산과 지원금이 그대로여도 가구와 정부의 소비·세수는 함께 줄 수 있다.</p>
          <p className="leading-8">실제 경제에서는 위기 때 송금이 오히려 늘어 완충 역할을 하기도 하고, 관광 일을 하던 사람이 농업으로 옮기거나 정부가 지원금을 늘리기도 한다. 그래서 항공 좌석·환율·재난·이주 규정과 어업권 수입을 함께 봐야 한다.</p>
        </div>
        <NumericPath title="관광과 송금 충격 전후의 설명용 소득 조합" steps={[
          { label: "기준", value: "35+25+30+10=100", detail: "생산·송금·관광·지원금이다." },
          { label: "관광 충격", value: "30→10", detail: "항공·재난·수요 감소를 합친 가정이다." },
          { label: "송금 감소", value: "25→20", detail: "해외 고용 충격을 가정한다." },
          { label: "새 총액", value: "35+20+10+10=75", detail: "세수와 수입 능력도 다시 본다." },
        ]} />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          줄어든 25가 어느 계약에서 왔는지 갈라 보았다. 그 계약들은 어떤 시간을 거쳐 생겼을까?
        </p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 원주민 교환망과 토지 전환, 양모와 금에서 자치·아시아 무역·섬 경제까지</h2>
        <ShortExplainer spec={PICTURE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">유럽인이 정착하기 전에도 대륙과 섬 사이에는 식량과 도구, 원료와 함께 지식과 노래, 의무가 오가는 망이 있었다. 정착민 정부는 토지를 나눠 주고 철도와 항구를 지어 영국 자본과 양모, 금, 농산물 수출을 이었는데, 그러면서 원주민의 토지와 생계를 빼앗았다.</p>
          <p className="leading-8">20세기의 호주·뉴질랜드는 보호와 임금규제, 복지를 넓혔다가 아시아 시장과 서비스·광물 수출 쪽으로 경제를 다시 짰다. 독립한 태평양 섬 국가들은 관광과 송금, 어업권, 원조, 공공부문을 조합해 살림을 꾸리며 기후재난과 큰 운송비를 감당한다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          호주와 뉴질랜드의 부유한 평균이 태평양 전체를 가리지 않게 해야 한다.
        </p>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 토지 수출의 성장과 원주민 경제의 손실은 한 국부 증가가 아니다</h2>
        <ShortExplainer spec={NEED_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">목장·광산·도시의 시장가치가 늘어나는 동안에도 사냥과 채집, 어업, 의례, 돌봄, 그리고 공동체의 자치권은 사라질 수 있다. 보상 없는 토지 전환은 새 소유자의 자산을 늘리는 일과 이전 권리자의 손실을 한꺼번에 만든다.</p>
          <p className="leading-8">이 권리 문제는 법의 연표에도 남았다. 뉴질랜드에서는 1840년 2월 6일 와이탕이에서 영국 측 윌리엄 홉슨 대령과 마오리 족장들이 와이탕이 조약에 서명했다. 영어본 2조는 마오리의 토지·숲·어장 소유를 보장하면서 왕실만 마오리 토지를 살 수 있는 &apos;독점 선매권&apos;을 두었는데, 마오리어본과는 해석이 달랐다(와이탕이 재판소 안내).</p>
          <p className="leading-8">호주에서는 1992년 6월 3일 고등법원이 마보 판결(Mabo v Queensland (No 2))을 내렸다. 1993년 12월 24일 재가된 원주민 권원법(Native Title Act 1993, No. 110)의 전문은, 고등법원이 유럽 정착 당시 호주가 무주지(terra nullius)였다는 이론을 거부하고 원주민의 관습에 따른 권원을 보통법이 인정한다고 판시했다고 적는다. 같은 전문은 원주민의 토지 상실이 대부분 보상 없이 이뤄졌다고도 밝힌다.</p>
          <p className="leading-8">작은 섬에서 관광과 송금은 현금과 일자리를 주지만 항공과 호텔, 해외 노동시장의 충격도 함께 들여온다. 외부소득이 크다는 이유만으로 취약하다고 단정하기보다는, 완충 자산과 이주권, 재정지원, 지역 식량·에너지로 대신할 능력을 살펴야 한다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          소유권이 바뀌기 전과 뒤의 생산과 권리를 두 장부로 남겨 두면, 서로 다른 구조에 이름을 붙일 수 있다.
        </p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 원주민 친족경제, 정착민 수출 토지 전환, 섬 외부소득 조합이라는 이름</h2>
        <ShortExplainer spec={NAMES_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">원주민 친족경제란 생산·교환·토지 관리가 가족, 언어집단, 의례, 세대의 책임과 이어진 구조를 말한다. 정착민 수출 토지 전환은 공동체의 영토를 왕령지, 개인 임대, 목장, 광산으로 바꿔 외부 시장에 팔 상품을 생산한 과정을 가리킨다.</p>
          <p className="leading-8">섬 외부소득 조합은 현지 생산에 송금, 관광, 어업권, 지원금, 공공임금을 더해 가계와 국가의 장부를 지탱하는 구조다.</p>
          <p className="leading-8">이 생각은 버트럼과 워터스가 「남태평양 소국의 MIRAB 경제」(Pacific Viewpoint 26(3), 1985)에서 이주(Migration), 송금(Remittances), 원조(Aid), 관료제(Bureaucracy)의 머리글자로 이름 붙인 MIRAB 모형에서 왔고, 이 글은 여기에 관광과 어업권을 더해 넓혀 쓴다. 흐름마다 충격이 오는 시점과 사용할 권리가 달라서 총액만 보고는 안정성을 알 수 없다.</p>
        </div>
        <TermBreakdown title="오세아니아 경제사를 읽는 세 도구" items={[
          { term: "원주민 친족경제", description: "생산·교환·토지 관리가 친족·언어·의례·세대 책임과 연결된 구조다.", example: "식량·도구와 지식·노래가 같은 교환망을 따라간다.", boundary: "현금가격이 없다고 생산과 분배의 규칙이 없었다는 뜻은 아니다." },
          { term: "정착민 수출 토지 전환", description: "공동체 영토를 왕령지·임대·목장·광산으로 바꿔 외부 시장 상품을 생산한 과정이다.", example: "양모를 수출하려고 토지와 철도를 묶는다.", boundary: "새 시장가치가 이전 권리자의 손실을 상쇄한다는 뜻은 아니다." },
          { term: "섬 외부소득 조합", description: "현지 생산에 송금·관광·어업권·지원금·공공임금을 더하는 가계·국가 구조다.", example: "35+25+30+10으로 자원 100을 만든다.", boundary: "외부소득이 많으면 언제나 취약하거나 자립하지 못한다는 뜻은 아니다." },
        ]} />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          이 이름들은 현금시장 밖의 권리와 외부 연결을 함께 읽는 도구다. 그 권리는 어떻게 돈의 흐름이 될까?
        </p>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 토지와 바다의 권리가 수출과 송금, 관광, 재정으로 바뀌는 길</h2>
        <ShortExplainer spec={MECHANISM_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">호주·뉴질랜드에서는 토지 임대와 소유권이 목장, 농장, 광산을 담보이자 수출 기반으로 만들었다. 가격은 항구와 철도, 은행, 그리고 영국·아시아의 수요가 정했고, 그 몫은 임금과 세금, 기업 이익, 그리고 원주민의 토지 상실로 서로 다르게 나뉘었다.</p>
          <p className="leading-8">태평양 섬에서는 배타적경제수역의 어업권, 해외 이주자의 송금, 관광객의 지출과 공여 자금이 정부 서비스와 수입 식품·연료를 댄다. 그런데 사이클론·화산·해수면·항공 중단은 이 흐름 여럿을 한꺼번에 흔들 수 있다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          대륙과 섬은 규모가 달라도 권리와 현금흐름이라는 같은 물음으로 견줄 수 있다. 기록은 식민 이전을 어떻게 적었을까?
        </p>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. NSW 정부 기록이 보여 주는 식민 이전의 교환·지식·토지 관리</h2>
        <ShortExplainer spec={SOURCE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">NSW Treasury의 원주민 경제사에 따르면 식량이나 원료 같은 물건뿐 아니라 지식과 노래, 혼인 상대까지 넓은 교환망을 따라 움직였고, 친족과 의례가 경제 관계를 조직했다. 식민지 확장은 토지와 자원을 빼앗았지만, 원주민은 어업, 관광, 임대, 목축 등으로 적응하면서 자율성을 지키려 했다.</p>
          <p className="leading-8">다만 이 정부 개관에도 NSW라는 사례의 범위와 기록 보존의 범위가 있다. 대륙 전체나 마오리·태평양 섬 공동체의 제도를 대신하지 못하므로 지역별 당사자 자료를 더해야 한다.</p>
        </div>
        <SourceApplication source="NSW Treasury · Aboriginal economies" excerpt="traded food and resources and shared culture" application="원주민 경제를 정착 이전의 생산·교환·지식·친족 관계에서부터 읽게 된다." />
        <CitationBlock source="NSW Treasury, Walking a Tightrope: Aboriginal economies" citeKey={1} href="https://www.nsw.gov.au/departments-and-agencies/nsw-treasury/about-us/nsw-treasury-bicentenary/walking-a-tightrope/milestones/aboriginal-economies">NSW를 중심으로 한 공식 역사 개관이며, 호주 대륙과 오세아니아의 모든 공동체를 대표하지 않는다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          정착 이후만을 경제사의 시작으로 삼지 않아야 한다. 지금의 섬 경제는 보고서에서 어떻게 나뉠까?
        </p>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 세계은행 태평양 보고서가 가른 섬마다 다른 경제 기반</h2>
        <ShortExplainer spec={COMPARISON_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">World Bank Pacific Economic Update는 관광·송금 중심 국가(팔라우, 사모아, 통가, 바누아투)와, 어업 허가 수입이나 신탁기금 수입, 공여 지원 같은 주권 수입 중심 국가(미크로네시아연방, 마셜제도, 키리바시, 나우루, 투발루)를 구분하고 피지, 솔로몬제도 같은 나라는 따로 다룬다. 항공과 수요, 재난, 지원금 조건은 성장, 세입, 고용에 저마다 다르게 닿는다.</p>
          <p className="leading-8">어업 허가 수입의 실제 단위는 &apos;하루&apos;다. 나우루협정 당사국(PNA, Parties to the Nauru Agreement) 사무국 안내를 보면, 선박조업일제도(Vessel Day Scheme, VDS)는 선망 어선이 PNA 회원국의 배타적경제수역에서 한 해에 조업 허가를 받을 수 있는 날 수에 총허용노력(Total Allowable Effort, TAE)이라는 상한을 둔다.</p>
          <p className="leading-8">각 나라는 그 상한의 몫을 배분받아 자기 수역에서 쓰며, 한 나라가 몫을 다 썼는데 다른 나라에 남은 날이 있으면 나라 사이에 날을 거래할 수 있다.</p>
        </div>
        <VesselDayViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">2020년 5월 제25차 연례회의에서 당사국은 2021년 TAE를 44,033일로 정했고, 여기에 토켈라우 몫 1,000일을 더한 전체 VDS TAE는 45,033일이다. 2012년 4월 개정 관리요강은 &apos;조업일&apos;을 선망 어선이 당사국 수역 안에서 항구 밖에 머문 달력상의 하루 또는 그 일부로 정의한다.</p>
          <p className="leading-8">사무국은 마셜제도, 나우루, 팔라우, 솔로몬제도, 투발루 다섯 나라가 함께 내놓은 2027년 공동(pool) 조업일의 공개 입찰도 공고한다(마감 2026년 10월 15일).</p>
          <p className="leading-8">설명용 장부의 100에는 이 수입이 따로 들어 있지 않다. 어획량이 아니라 조업 허가일을 파는 수입이라 참치 가격·어군 이동·입찰 경쟁에 따라 해마다 달라지므로, 지원금 10과 같은 칸에 넣을 수 없다. 하루당 가격과 나라별 배분 기준은 이 글에서 확인하지 않았다(확인일 2026-10-10).</p>
          <p className="leading-8">이 분류는 현재의 정책 분석이지 오세아니아 전체의 역사 모형이 아니다. 장기 자료를 볼 때는 식민 행정·독립·이주권, 토지와 해양 권리의 변화에 지금의 현금흐름을 연결해야 한다.</p>
        </div>
        <SourceApplication source="World Bank · Pacific Economic Update 2026" excerpt="tourism- and remittances-led economies" application="관광·송금 중심 섬 경제와 어업권·협약 수입 중심 섬 경제가 충격을 받는 서로 다른 경로를 비교할 수 있다." />
        <CitationBlock source="World Bank, Pacific Economic Update: Pacific Jobs Pathway, May 2026" citeKey={2} href="https://thedocs.worldbank.org/en/doc/a04d2954d291f783c8a729d0a7342f51-0070062026/original/Pacific-Economic-Update-May-2026-Full-report.pdf">2026년 현재의 정책 보고서이며, 설명용 100 장부나 식민 이전의 역사 자료를 제공하지는 않는다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          섬 경제는 작고 고립됐다는 한 문장으로 끝나지 않는다. 그럼 오세아니아라는 평균은 무엇을 가릴까?
        </p>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 호주·뉴질랜드와 수천 개 섬은 평균 하나로 묶이지 않는다</h2>
        <ShortExplainer spec={LIMITS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">호주의 광물과 대도시 서비스, 뉴질랜드의 농식품과 관광, 파푸아뉴기니의 자원과 농촌, 작은 섬 국가의 외부소득은 규모도 제도도 다르다. 한 나라 안에서조차 원주민, 정착민, 최근 이주자의 토지·임금·건강 결과는 같지 않다.</p>
          <p className="leading-8">100에서 75로 줄어드는 장부는 충격이 지나는 경로를 보려는 가정일 뿐이다. 실제로 분석할 때는 비공식 돌봄·자급 생산·해양 자원, 환율·부채·재난 피해와 지원금의 조건까지 함께 기록해야 한다.</p>
        </div>
        <ReviewPrompts questions={[
          "35+25+30+10과 35+20+10+10을 계산해 충격 전후의 차이를 구해 보자. (답: 3절)",
          "정착민 수출이 늘어도 국부 증가만으로 판단하면 안 되는 까닭은 무엇일까? (답: 5절)",
          "관광·송금·어업권·지원금을 하나의 외부소득으로 합치면 어떤 차이를 놓치는지 설명해 보자. (답: 6·9절)",
        ]} />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          나라와 섬, 도시, 원주민 공동체와 디아스포라(흩어져 사는 공동체)의 차이는 그대로 남는다.
        </p>
      </section>
    </div>
  );
}
