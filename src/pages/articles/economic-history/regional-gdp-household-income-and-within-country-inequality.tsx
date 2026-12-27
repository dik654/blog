import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import CityLedgerFlowViz from "./regional-gdp-household-income-and-within-country-inequality/viz/CityLedgerFlowViz";
import { COMPARISON_SPEC, LIMITS_SPEC, NAMES_SPEC, NEED_SPEC, OVERVIEW_SPEC, PICTURE_SPEC, SOURCE_SPEC } from "./regional-gdp-household-income-and-within-country-inequality/viz/sections.shorts";
import TwoRegionSplitViz from "./regional-gdp-household-income-and-within-country-inequality/viz/TwoRegionSplitViz";

export default function RegionalGdpHouseholdIncomeAndWithinCountryInequalityArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 수도권의 1인당 생산 1.8, 주민소득 1.2</h2>
        <ShortExplainer spec={OVERVIEW_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">주민 100명인 도시 지역이 생산 180을 만들면 1인당 지역 GDP는 1.8이고, 주민 200명에 생산 120인 나머지 지역은 0.6이다. 생산 격차는 세 배인데, 도시에서 일하는 통근자와 기업 소유자가 모두 그곳 주민인 것은 아니다.</p>
          <p className="leading-8">주민이 처분할 수 있는 소득을 도시 120, 나머지 지역 180으로 놓아 보면 1인당 1.2와 0.9가 되어 격차는 약 1.33배에 그친다. 국가 평균 생산 300÷300=1만 들여다보면 두 지역의 차이도, 생산이 가계로 돌아오는 경로도 사라진다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          국가 평균 밑에 깔린 생산 장소, 거주자, 통근, 이전을 사례 하나로 열어 봤다.
        </p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 생산 장소, 사는 곳, 기업 소유, 세금과 이전</h2>
        <FlowRail title="생산 장소의 부가가치가 거주자의 생활소득으로 바뀌는 길" steps={[
          { actor: "지역 사업장", movement: "노동과 자본으로 부가가치를 만든다.", receives: "GDP 180" },
          { actor: "노동자·소유자", movement: "통근 임금과 재산소득을 거주 지역으로 가져간다.", receives: "1차소득" },
          { actor: "정부·가계", movement: "세금과 이전을 거쳐 처분가능소득을 만든다.", receives: "소득 120" },
        ]} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">지역 GDP가 세는 것은 그 지역에 있는 생산 단위가 만든 부가가치다. 통근자가 다른 지역에 살아도 일한 장소의 생산에 들어가고, 다국적기업의 자산과 이익이 특정 지역에 잡히면 값이 크게 뛰기도 한다.</p>
          <p className="leading-8">가계소득은 셈의 출발점부터 다르다. 주민이 받은 임금·사업·재산소득에서 세금과 사회보험료를 빼고 연금·급여 같은 이전을 더하는데, 주거비와 지역 물가, 공공서비스·무급 돌봄까지 보려면 자료가 또 따로 있어야 한다.</p>
        </div>
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          지역 GDP가 곧 그 지역 주민의 생활비라는 오해를 풀었다.
        </p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. GDP 격차 3배, 가계 처분가능소득 격차 약 1.33배</h2>
        <TwoRegionSplitViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">도시의 GDP 180을 주민 100으로 나누면 1.8, 나머지 지역은 120÷200=0.6이므로 1인당 생산의 지역 비율은 1.8÷0.6=3이다. 그런데 국가 전체로는 300÷300=1이어서 내부 격차가 보이지 않는다.</p>
          <p className="leading-8">설명용 처분가능소득으로 다시 계산하면 도시 120÷100=1.2, 나머지 180÷200=0.9이고 비율은 약 1.33이다. 통근 임금·재산소득과 세금·이전 때문에, 생산 장소에서 벌어졌던 차이가 거주자 소득에서는 다른 크기로 바뀐 것이다.</p>
        </div>
        <NumericPath title="국가 평균 아래의 두 지역 장부" steps={[
          { label: "도시 GDP", value: "180÷100=1.8", detail: "생산 장소 기준이다." },
          { label: "나머지 GDP", value: "120÷200=0.6", detail: "GDP 격차는 3배다." },
          { label: "도시 가계소득", value: "120÷100=1.2", detail: "거주자 기준이다." },
          { label: "나머지 가계소득", value: "180÷200=0.9", detail: "소득 격차는 약 1.33배다." },
        ]} />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          총량, 인구, 분배 단계를 같은 단위에 놓고 계산했다.
        </p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 국가 총량에서 분포계정까지, 측정이 늘어난 순서</h2>
        <ShortExplainer spec={PICTURE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">전쟁과 대공황을 겪은 뒤 국민계정이 나라 전체의 생산·소득·지출을 일관된 장부로 만들었다. 지방정책과 도시화가 중요해지자 생산과 고용을 지역에 배분하는 지역계정도 발전했다.</p>
          <p className="leading-8">소득·소비와 사람의 특성은 가계조사로 볼 수 있었지만 표본과 누락 문제가 따랐다. 세금·사회보험 행정자료를 인구총조사와 결합하면 작은 지역과 상위소득이 더 잘 보인다.</p>
          <p className="leading-8">최근의 분포계정은 국민계정 총량을 소득·부·지역 집단에 맞춰 나누려는 작업이다. OECD와 Eurostat은 2011년 국민계정 틀 안의 격차 전문가그룹(EG DNA)을 만들었고, 미시자료를 바탕으로 국민계정 총량에 맞춘 가구 소득·소비 분포를 실험 통계로 냈다(Eurostat 통계 작업문서 KS-TC-21-010, 2022).</p>
          <p className="leading-8">세계불평등연구소의 분배국민계정(DINA) 지침은 국가 통계청의 거시 총량과 일치하는 소득·부 분포를 만들어 국민계정의 분배적 확장으로 삼겠다고 밝힌다(2025년 10월판).</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          평균 아래의 차이를 재는 도구가 어떻게 늘었는지 시간순으로 훑었다.
        </p>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 나라가 성장하면 누구의 형편이 나아졌을까</h2>
        <ShortExplainer spec={NEED_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">공장·본사·대학이 모인 지역은 생산이 빠르게 늘 수 있다. 그러나 통근자가 벌어 간 임금과 외부 주주의 이익, 높은 주거비를 빼고 나면 주민이 누리는 몫은 다르게 보인다. 쇠퇴 지역에서는 거꾸로 연금과 이전소득 덕분에 생활소득이 생산보다 덜 줄기도 한다.</p>
          <p className="leading-8">평균 가계소득 안에도 지역의 상위와 하위, 세입자와 집주인, 도시와 농촌의 차이가 숨어 있다. 게다가 지역 단위와 경계가 바뀌면 같은 장소의 시계열도 끊기니 지도·분위·가구 유형을 함께 확인해야 한다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          지역 격차는 지도 색깔 하나로 끝낼 수 있는 문제가 아니다.
        </p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 지역 GDP·지역 가계 처분가능소득·경계 효과</h2>
        <ShortExplainer spec={NAMES_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">한 지역의 생산 활동에서 생긴 부가가치가 지역 GDP이고, 그 지역 주민이 세금과 이전 뒤 소비·저축에 쓸 수 있는 소득을 모은 값이 지역 가계 처분가능소득이다.</p>
          <p className="leading-8">통근·본사·자산 소재와 행정구역 설정 때문에 지표가 주민의 실제 생활권과 다르게 보이면 경계 효과라고 부른다. NUTS는 EU가 통계용으로 각 나라를 세 단계로 나눈 지역 분류인데, 1단계는 큰 사회경제 지역, 2단계는 지역정책의 기본 지역, 3단계는 진단용 작은 지역이다.</p>
          <p className="leading-8">2024년판에는 각각 92·244·1,165개 지역이 있다(Eurostat NUTS 개관, 확인일 2026-10-09). 같은 NUTS 단계라도 지역의 크기와 기능은 제각각이라 단순 순위는 조심해서 읽어야 한다.</p>
        </div>
        <TermBreakdown title="지역 내부 격차를 읽는 세 도구" items={[
          { term: "지역 GDP", description: "지역 안의 생산 단위가 만든 부가가치를 해당 지역 인구와 비교한 지표다.", example: "도시 180을 주민 100으로 나눠 1.8을 구한다.", boundary: "그 생산이 모두 지역 주민의 소득으로 남는다는 뜻은 아니다." },
          { term: "지역 가계 처분가능소득", description: "거주 가계가 세금과 이전 뒤 소비·저축에 쓸 수 있는 소득이다.", example: "나머지 지역 180을 주민 200으로 나눠 0.9를 구한다.", boundary: "지역 물가·주거비와 가구 내부 분배까지 보여 주지는 않는다." },
          { term: "경계 효과", description: "통근·본사·자산 소재와 행정구역 때문에 지표가 생활권과 다르게 보이는 현상이다.", example: "도시에서 일하지만 밖에 사는 통근자는 GDP와 인구의 지역이 갈린다.", boundary: "통계 오류 하나가 아니라 측정 질문과 공간 단위의 차이다." },
        ]} />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          생산과 생활을 가르는 측정 도구 세 가지를 정리했다.
        </p>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 도시 생산 180이 주민소득 120이 되는 길</h2>
        <CityLedgerFlowViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">도시에서 부가가치를 만든 기업은 노동자에게 임금을, 소유자에게 이익을, 정부에 세금을 지급한다. 이때 외부 통근자의 임금과 외부 소유자의 재산소득은 생산 지역 밖의 가계로 빠져나가고, 반대로 도시 주민이 다른 지역과 해외에서 소득을 받기도 한다.</p>
          <p className="leading-8">정부는 소득세와 사회보험료를 걷고 연금·실업·가족 급여를 지급한다. 여기까지 거친 주민소득을 인구로 나눈 뒤에도, 생활수준 비교에 가까워지려면 지역 물가·주거비와 가구 규모를 마저 반영해야 한다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          생산 장부에서 가계 장부로 넘어갈 때 빠지고 더해지는 항목을 따라갔다.
        </p>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 생산 장소를 세는 Eurostat 지역계정과 지역 PPP의 한계</h2>
        <ShortExplainer spec={SOURCE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">Eurostat은 지역 GDP를 지역 생산 단위의 부가가치와 상품세·보조금으로 계산한다. 지역 사이의 상품·서비스 흐름 자료가 모자라 지출 접근으로는 작성하지 않는다. 비교할 때 쓰는 값은 유로와 PPS, 1인당 값과 EU 평균 대비 값이다.</p>
          <p className="leading-8">그런데 PPS 변환에 쓰는 것은 지역별 물가가 아니라 국가 PPP다. 지역 생활비가 크게 다르면 1인당 GDP의 구매력 비교에도 한계가 남으며, 시계열에서는 자료 수정과 NUTS 경계 변화까지 확인해야 한다.</p>
          <p className="leading-8">주민 소득은 다른 표에 있다. 같은 메타데이터에 따르면 지역계정 가운데 가계 부문만 따로 작성해 그 거래를 소득의 분배와 재분배로 한정하고, 모든 값은 ESA 2010(유럽 국민·지역계정 체계) 개념을 따른다.</p>
          <p className="leading-8">데이터셋 nama_10r_2hhinc(&apos;NUTS 2 지역별 가계소득&apos;)에는 피용자 보수, 재산소득, 순1차소득, 소득세, 사회부담금, 사회급여, 순처분가능소득이 나란히 있다. 덕분에 7절에서 본, 1차소득에서 처분가능소득으로 가는 단계를 지역마다 따라갈 수 있다.</p>
        </div>
        <SourceApplication source="Eurostat · Regional Economic Accounts" excerpt="regional GDP data ... harmonized methodology" application="생산·소득 접근과 지역 자료의 출처, 국가 PPP 사용과 지출 접근의 한계를 구분해 읽게 된다." />
        <CitationBlock source="Eurostat, Regional economic accounts metadata" citeKey={1} href="https://ec.europa.eu/eurostat/cache/metadata/EN/reg_eco10_esms.htm">2026년 6월 갱신된 EU 지역계정 메타데이터다. 본문의 두 지역 숫자는 설명용 가정이다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          설명용 두 지역을 실제 통계를 작성하는 규칙과 맞대어 봤다.
        </p>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. Eurostat 2026의 경고: 다국적기업과 국경 통근이 1인당 GDP를 키울 수 있다</h2>
        <ShortExplainer spec={COMPARISON_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">Eurostat의 2026 지역 개관은 아일랜드 일부 지역의 높은 1인당 GDP가 다국적기업 자산 소재와 관련될 수 있다고 설명한다. 룩셈부르크의 경우 국경 통근자가 생산에는 들어가지만 거주 인구에는 들어가지 않는다.</p>
          <p className="leading-8">그래서 생산 거점을 물을 때는 지역 GDP를, 거주자의 소득을 물을 때는 가계소득을 쓴다. 어느 지표가 더 참인지 가리자는 것이 아니라, 정책 질문에 맞는 분모·장소·소득 단계를 고르자는 것이다.</p>
        </div>
        <SourceApplication source="Eurostat · Regions in Europe 2026" excerpt="multinational enterprises · cross-border commuters" application="높은 1인당 GDP가 주민의 처분가능소득과 달라지는 실제 측정 원인 두 가지를 확인할 수 있다." />
        <CitationBlock source="Eurostat, Regions in Europe – 2026 edition, Economy" citeKey={2} href="https://ec.europa.eu/eurostat/web/interactive-publications/regions-2026">EU 지역 개관이며 다른 대륙의 행정구역·비공식 경제·지역 물가를 대표하지 않는다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          높은 생산 순위와 주민의 생활은 같은 결론으로 읽을 수 없다.
        </p>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 유럽 NUTS 지표를 다른 지역에 그대로 옮길 수 있을까</h2>
        <ShortExplainer spec={LIMITS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">유럽 NUTS 지표를 세계 모든 도시·농촌에 같은 해상도로 적용하지는 않는다. 비공식 고용·자가생산·송금이 큰 나라에서는 사업·세금 기록이 생활을 덜 포착할 수 있고, 행정구역이 넓거나 표본이 작으면 지역 내부 격차와 소수 집단을 따로 볼 수 없다.</p>
          <p className="leading-8">1.8·0.6·1.2·0.9는 측정 차이를 보여 주려고 놓은 가정이다. 실제로 비교할 때는 같은 연도·가격기준·지역단계인지, 통근과 소유, 세후소득·주거비, 표본오차와 경계 개편은 어떤지 확인해야 한다.</p>
        </div>
        <ReviewPrompts questions={[
          "도시 180÷100과 나머지 120÷200으로 1인당 GDP와 격차 비율을 계산하면 얼마일까? (답: 3절)",
          "가계 처분가능소득의 지역 격차는 어떤 경로를 거쳐 약 1.33배로 줄어들까? (답: 3·7절)",
          "국경 통근과 다국적기업 자산은 왜 지역 GDP의 해석을 바꿀까? (답: 6·9절)",
        ]} />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          통계 기반과 생활 조건이 다른 지역으로 옮길 때 어디서 멈춰야 하는지를 남긴다.
        </p>
      </section>
    </div>
  );
}
