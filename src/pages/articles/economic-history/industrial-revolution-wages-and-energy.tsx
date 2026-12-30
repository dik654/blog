import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import DivergenceForkViz from "./industrial-revolution-wages-and-energy/viz/DivergenceForkViz";
import GainToLivingPathViz from "./industrial-revolution-wages-and-energy/viz/GainToLivingPathViz";
import HouseholdIncomeViz from "./industrial-revolution-wages-and-energy/viz/HouseholdIncomeViz";
import IndexGapViz from "./industrial-revolution-wages-and-energy/viz/IndexGapViz";
import MachineSavingMapViz from "./industrial-revolution-wages-and-energy/viz/MachineSavingMapViz";
import PaybackViz from "./industrial-revolution-wages-and-energy/viz/PaybackViz";
import RegionCostStackViz from "./industrial-revolution-wages-and-energy/viz/RegionCostStackViz";
import MachineThresholdViz from "./industrial-revolution-wages-and-energy/viz/MachineThresholdViz";
import WeeklyCostCellsViz from "./industrial-revolution-wages-and-energy/viz/WeeklyCostCellsViz";
import { LIMITS_SPEC, NAMES_SPEC, OVERVIEW_SPEC, SOURCE_SPEC } from "./industrial-revolution-wages-and-energy/viz/sections.shorts";

export default function IndustrialRevolutionWagesAndEnergyArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 발명 목록보다 기계를 살 이유와 그 결과</h2>
        <ShortExplainer spec={OVERVIEW_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">증기기관과 방적기를 차례로 늘어놓으면 무엇이 새로 나왔는지는 알 수 있다. 그런데 왜 하필 그 지역, 그 시기에 사람들이 돈을 주고 그 기계를 샀는지는 잘 보이지 않는다. 기계가 사람의 일을 줄여 주더라도 노동이 싸고 연료가 비싼 곳에서는 기업이 손해를 볼 수 있기 때문이다.</p>
          <p className="leading-8">그래서 18세기 후반부터 19세기 전반까지 영국의 산업화를 임금과 에너지 가격에서 시작해 투자, 생산성, 생활 수준 차례로 따라가 본다. 영국은 임금이 높고 에너지가 쌌다는 설명을 중요한 가설로 다루지만, 그것 하나로 제국과 교역, 기술 지식, 제도, 지역과 성별의 차이까지 지워 버리지는 않는다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          기술 이름을 잠시 내려놓고 가격과 선택에서 출발하니, 기업의 결정이 생활로 번지는 고리 전체가 다음 물음이 된다.
        </p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 가격에서 생활까지 이어지는 고리</h2>
        <FlowRail title="기계 선택에서 생활 변화까지" steps={[
          { actor: "가격과 시장", movement: "임금·석탄·자본·상품 수요가 기계의 절감액을 정한다.", receives: "투자 유인" },
          { actor: "공장과 기술", movement: "사람·기계·에너지를 새 조합으로 바꾼다.", receives: "생산량과 이윤" },
          { actor: "가구와 도시", movement: "임금·시간·물가·건강·가족 노동으로 결과를 겪는다.", receives: "서로 다른 생활 수준" },
        ]} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">같은 양을 만들 때 기업이 견주는 것은 노동비와 연료비, 기계 구입비, 그리고 고장 위험이다. 기계를 고르면 생산 방식과 필요한 기술이 바뀌고, 시간이 지나면서 생산량과 생산성도 달라진다. 다만 늘어난 생산의 몫이 임금으로 갈지 이윤과 투자로 갈지는 제도와 힘이 따로 정하는 문제다.</p>
          <p className="leading-8">바뀐 것은 공장 안의 기계만이 아니었다. 도시의 주거와 노동 시간, 아동 노동, 식품 가격, 공기와 물의 질이 함께 달라졌는데, 평균 실질임금이라는 값 하나로는 이 경험을 다 담지 못한다.</p>
        </div>
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          기업이 기계를 고르는 일과 노동자가 살아가는 일은 같은 속도로 움직이지 않는다. 그 차이를 작은 비용표로 확인할 차례다.
        </p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 사람 10명과 석탄 기계, 어느 쪽이 쌀까</h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <RegionCostStackViz />
          <p className="leading-8">한 주의 생산을 노동자 10명이 맡고 한 사람의 주급이 10이라면 노동비는 100이다. 같은 생산을 기계 한 대와 노동자 4명으로도 할 수 있는데, 기계에 드는 주당 상각·이자·수리비가 35이고 석탄비가 15라고 하면 총비용은 35+15+40=90이 된다. 모두 설명을 위한 가정이다.</p>
          <p className="leading-8">주급이 6인 지역으로 옮기면 사정이 뒤집힌다. 사람 10명의 비용은 60인데 기계 방식은 35+15+24=74가 들기 때문이다. 같은 기계가 첫 지역에서는 주당 10을 아끼고 둘째 지역에서는 14를 더 쓰게 만드니, 기계를 발명할 수 있는가와 사서 쓸 이유가 있는가는 다른 물음인 셈이다.</p>
        </div>
        <NumericPath title="임금에 따라 뒤집히는 같은 기계의 손익" steps={[
          { label: "고임금 지역의 사람 방식", value: "100", detail: "10명 × 10" },
          { label: "고임금 지역의 기계 방식", value: "90", detail: "기계 35 + 석탄 15 + 노동 40" },
          { label: "저임금 지역의 기계 방식", value: "74", detail: "사람 방식 60보다 14 비쌈" },
        ]} />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          같은 생산을 하는 두 방법이 어디서 엇갈리는지는 숫자로 잡혔지만, 이 표에는 일하는 사람의 살림이 아직 없다.
        </p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 기업 장부와 노동자 생활 장부는 따로 적는다</h2>
        <WeeklyCostCellsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">기업 장부에 보이는 것은 주당 비용 100과 90의 차이다. 노동자 쪽 장부는 훨씬 길다. 남은 4명의 임금, 일자리를 잃거나 다른 일을 찾은 6명의 소득, 노동 시간, 식품과 집세, 가족 구성원이 하는 일, 사고와 오염까지 들어간다.</p>
          <p className="leading-8">기계가 총생산을 늘려도 처음에는 이윤과 설비 투자가 먼저 늘 수 있다. 임금이 뒤따르려면 새 직무에서 사람을 더 찾고 협상력도 달라져야 한다. 그러니 생산성 그래프와 생활 수준 그래프를 견줄 때는 시점과 단위부터 맞춰야 한다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          기계가 돈이 되는지와 사람이 더 잘 사는지를 다른 장부에 적었다. 두 결과는 왜 벌어질까?
        </p>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 생산이 늘면 생활도 같은 속도로 나아질까</h2>
        <GainToLivingPathViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">노동자 한 명이 한 시간에 만드는 양이 늘면 길게 보아 나눌 재화가 많아질 여지가 생긴다. 하지만 실제로 돌아가는 몫은 기계를 누가 소유하는지, 노동시장이 얼마나 팽팽한지에 따라 달라진다. 노동자가 뭉칠 수 있는지, 식품 가격과 주거비가 어떻게 움직이는지도 중요하다.</p>
          <p className="leading-8">명목임금, 곧 손에 쥔 돈의 액수가 올라도 빵값과 집세가 더 빨리 오르면 살 수 있는 양은 오히려 줄 수 있다. 성인 남성 한 사람의 임금만 들여다보면 여성과 아동이 일해서 지탱한 가구소득도 놓치게 된다. 산업화의 생활 수준 논쟁이 숫자 하나로 끝나지 않는 까닭이 여기 있다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          평균 생산이 가구의 경험이 되기까지 무엇이 끼어드는지 보았으니, 이제 가격과 기술과 임금에 이름을 붙일 수 있다.
        </p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 요소 가격·노동 절약 기술·실질임금이라는 이름</h2>
        <ShortExplainer spec={NAMES_SPEC} />
        <TermBreakdown title="산업화의 비용과 생활을 읽는 네 이름" items={[
          { term: "요소 가격", description: "생산에 쓰는 노동·에너지·자본·토지 한 단위의 값이다.", example: "주급 10, 석탄 15, 기계 비용 35가 여기에 든다.", boundary: "시장 가격이 이용 가능성·품질·권력까지 모두 말해 주지는 않는다." },
          { term: "노동 절약 기술", description: "같은 생산을 더 적은 노동 시간으로 하도록 바꾸는 방법이다.", example: "10명 대신 기계와 4명이 생산한다.", boundary: "전체 노동 수요가 반드시 줄어드는지는 상품 수요와 새 직무에 달려 있다." },
          { term: "생산성", description: "정해진 투입 한 단위가 만들어 내는 산출량이다.", example: "노동자 한 명당 생산량이 늘어나는 식이다.", boundary: "임금·복지·삶의 질과 같은 지표가 아니다." },
          { term: "실질임금", description: "받은 돈으로 실제 상품과 서비스를 얼마나 살 수 있는지 나타낸 임금이다.", example: "명목임금을 생활비 지수로 나눠 비교한다.", boundary: "가구 안의 분배, 노동 시간, 건강, 주거 환경은 따로 봐야 한다." },
        ]} />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          기업이 마주한 상대 가격과 가구가 살 수 있는 양은 다른 값이다. 그럼 같은 기계는 주급이 얼마일 때 갈릴까?
        </p>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 같은 기계가 두 지역에서 갈리는 문턱</h2>
        <MachineThresholdViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">주급을 w라고 두면 사람 방식은 10w이고 기계 방식은 35+15+4w, 곧 50+4w다. 기계가 더 싸려면 50+4w&lt;10w여야 하므로 w&gt;50/6≈8.33이 나온다. 다른 조건이 같다면 임금이 이 문턱을 넘는 곳에서 노동을 아끼는 투자를 할 이유가 생긴다.</p>
          <p className="leading-8">석탄비가 15에서 35로 오르면 임금과 무관한 기계 비용이 70이 되고 문턱도 70/6≈11.67로 올라간다. 높은 임금만으로는 모자라고 기계와 에너지가 상대적으로 싸야 한다는 뜻이다. 실제 기업은 여기에 생산량, 품질, 고장, 자금 조달, 시장 확대까지 함께 따진다.</p>
          <PaybackViz />
          <p className="leading-8">기계가 주당 10을 아끼더라도 처음에 치르는 구입비와 학습비가 크면 본전을 찾기까지 오래 걸린다. 특허라는 제도적 보호, 기술 인력, 신용, 넓은 시장은 이 계산에 걸리는 시간과 위험을 바꿔 놓는다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          가정한 조건에서는 주급이 8.33을 넘어야 기계가 싸다. 실제 역사 연구는 이 작동 방식을 어떻게 말할까?
        </p>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 고임금·저에너지 가격 설명을 원 논문에서 확인한다</h2>
        <ShortExplainer spec={SOURCE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">경제사가 로버트 앨런은 주로 남성 건축 노동자의 임금 계열에 기대어 설명한다. 18세기 영국은 국제적으로 임금이 높고 에너지가 쌌기 때문에, 노동을 자본과 에너지로 바꾸는 기술이 돈이 되었다는 것이다. 나아가 이런 가격 구조 자체가 국제 교역의 성공과 중상주의, 제국이 낳은 결과였다고 잇는다.</p>
          <MachineSavingMapViz />
          <p className="leading-8">앞에서 가정으로 구한 주급 8.33이라는 문턱은 그 논문의 실측값이 아니라, 논문이 말한 상대 가격의 작동 방식을 눈에 보이게 만든 작은 모델이다. 실제 역사 주장을 하려면 도시별 임금과 연료 가격, 기계의 성능, 기계가 쓰인 범위를 자료로 확인해야 한다.</p>
        </div>
        <SourceApplication source="Robert C. Allen · Economic History Review 64(2)" excerpt="wages were very high ... and energy was very cheap" application="주급 10과 석탄비 15인 가정에서는 기계 비용 90이 사람 비용 100보다 낮아지지만, 어느 값 하나만 바뀌어도 채택 문턱이 달라진다." />
        <CitationBlock source="Robert C. Allen, Why the Industrial Revolution was British, 2011" citeKey={1} href="https://doi.org/10.1111/j.1468-0289.2010.00532.x">고임금·저에너지 가격, 노동 절약 발명, 교역·제국과 가격 구조의 연결을 제안하는 연구다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          영국의 상대 가격이 노동 절약 기술을 끌어냈다는 것은 하나의 가설이다. 그 시절 생산성과 임금은 정말 함께 올랐을까?
        </p>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 1770~1840년 생산성과 임금의 다른 속도</h2>
        <IndexGapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">숫자부터 보자. 앨런의 2009년 논문 「엥겔스의 정체(Engels' pause)」는 크래프츠·할리의 영국 국내총생산 추정을 써서 1780~1840년 노동자당 산출이 46% 늘었고, 같은 기간 파인스타인의 실질임금 지수는 12%만 올랐다고 적는다. 1780년을 100으로 놓으면 1840년의 노동자당 산출은 146, 실질임금은 112다.</p>
          <p className="leading-8">앨런의 2024년 논문도 산업혁명기(1770~1840)에 노동자당 산출은 늘었지만 평균 실질임금은 거의 평평했다고 정리한다. 60년 사이에 생산성이 늘었어도 그 임금으로 소비할 수 있는 양은 훨씬 느리게 움직였다고 읽어야 한다.</p>
          <HouseholdIncomeViz />
          <p className="leading-8">평균 뒤의 가구는 어땠을까? 에마 그리핀의 생활 수준 연구를 보면 1830~1840년대에 농업 가구와 광업·제조 가구는 소득도 식단도 크게 달랐고, 산업 지역의 높은 가구소득 가운데 일부는 어린 자녀가 일해서 번 것이었다. 평균 실질임금이 올랐다고 해서 모두가 똑같이 나아졌다고 읽을 수는 없다.</p>
        </div>
        <SourceApplication source="Oxford Open Economics · Fig. 5" excerpt="the average wage level remained unchanged even as output per worker rose (Fig. 5)" application="1780=100일 때 1840년 노동자당 산출 146과 실질임금 112를 같은 기준년에서 비교하면 방향은 같아도 속도와 분배가 다르다는 것이 보인다." />
        <CitationBlock source="Robert C. Allen, Technical change, globalization, and the labour market, 2024" citeKey={2} href="https://academic.oup.com/ooec/article/3/Supplement_1/i178/7708096">1620년 이후 영국·미국의 생산성과 임금을 장기 구간으로 비교하며 1770~1840년의 느린 임금 성장을 다룬다. 1770~1840 구간은 그림 5(출처 Allen 2017)로만 제시되고 표 수치는 없다. 46%와 12%는 Allen, Engels' pause(2009, nuffield.ox.ac.uk 사본)에서 옮겼다(확인일 2026-10-09).</CitationBlock>
        <CitationBlock source="Emma Griffin, Diets, Hunger and Living Standards During the British Industrial Revolution, Past & Present 239(1), 2018, pp. 71–111" citeKey={3} href="https://academic.oup.com/past/article/239/1/71/4794719">19세기 가구 예산과 자서전을 함께 사용해 지역·성별·나이에 따른 식단과 생활 차이를 분석한다. 1830~40년대 농업 가구 주 소득 11실링 6펜스 대 광업 가구 29실링, 산업 지역 아동 소득 약 40% 비중이 이 논문에 있다(저자는 Crossref 10.1093/pastj/gtx061로 확인, 2026-10-09).</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          산업화 초기의 생산과 생활은 늦고 고르지 않게 바뀌었다. 이 영국 경험을 어디까지 넓혀 말할 수 있을까?
        </p>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 영국 한 사례는 산업화의 보편 법칙이 아니다</h2>
        <ShortExplainer spec={LIMITS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">산업화는 영국에서 한 번 완성된 뒤 다른 곳에 그대로 복사된 하나의 과정이 아니다. 중국, 인도, 일본, 유럽 대륙, 아메리카는 에너지와 노동, 국가 재정, 제국과 맺은 관계, 토지와 시장 조건이 저마다 달랐다. 그래서 기술을 바꿔 받아들인 지역도 있었고, 국가가 자본과 기반 시설을 몰아준 지역도 있었다.</p>
          <DivergenceForkViz />
          <p className="leading-8">중국과 견주는 자리에서는 이름난 논쟁 하나를 피해 갈 수 없다. 케네스 포머랜츠(Kenneth Pomeranz)는 『대분기(The Great Divergence)』(Princeton University Press, 2000) 서론에서, 산업화가 실제로 시작된 영국이 목재 공급과 토양 고갈 같은 생태 지표에서 중국 쪽 상대인 양쯔강 하류 삼각주보다 나을 것이 없었다고 쓴다. 그러고는 1750년까지도 두 지역이 놀랄 만큼 비슷했다는 발견에 기대어 '왜 양쯔강 삼각주는 잉글랜드가 되지 못했나'만큼 '왜 잉글랜드는 양쯔강 삼각주가 되지 못했나'를 묻는다. 그가 보기에 유럽도 동아시아처럼 노동 집약 경로로 갈 수 있었는데, 그러지 않은 것은 화석연료와 신대륙 자원 접근이라는 급격한 단절이 합쳐져 토지를 집약적으로 관리할 필요를 없앴기 때문이다(서론 12~13쪽, 출판사 미리보기로 확인, 2026-10-10). 앞의 앨런 설명에서 '싼 에너지'가 영국 안의 가격 구조였다면, 포머랜츠는 같은 석탄을 지리적 행운과 해외 자원의 결합으로 읽는다.</p>
          <p className="leading-8">값싼 면화와 원료, 노예제와 식민지 시장, 지식과 숙련, 특허와 신용을 가격표 바깥으로 밀어내면 영국의 비용 우위가 어디서 왔는지도 놓친다. 고임금·싼 에너지는 검증해 볼 설명 축 하나일 뿐, 모든 원인을 대신하는 결론이 아니다.</p>
          <p className="leading-8">그 설명 축이 딛고 선 임금 자료에도 반론이 있다. 존 스티븐슨의 「'실질' 임금? 런던 건축업의 도급업자·노동자와 임금, 1650~1800」(Economic History Review 71(1))은 기관 기록에 남은 임금이 17세기 이후 대형 건축 도급업자가 나타난 계약 구조를 반영한 값이라고 지적하면서, 런던 건축 노동자가 실제로 받은 임금은 현재 추정보다 상당히 낮았다고 본다.</p>
          <p className="leading-8">제인 험프리스와 벤저민 슈나이더의 「산업혁명을 잣다(Spinning the industrial revolution)」(Economic History Review 72(1))는 산업화를 앞서 이끈 부문이던 손방적에 '고임금 경제'가 없었다고 본다. 주로 여성과 아동이 맡은 방적은 생산성도 임금도 낮았고, 제니 방적기와 수력 방적기가 나오기 전에 임금이 크게 오른 일도 없었다는 것이다. 두 연구의 요지는 Crossref에 실린 초록으로 확인했다(확인일 2026-10-09).</p>
        </div>
        <ReviewPrompts questions={[
          "주급 w일 때 기계 방식이 사람 10명보다 싸지는 문턱은 어떻게 구할까? (답: 7절)",
          "1780~1840년 노동자당 산출과 실질임금은 같은 방향으로 움직이면서도 무엇이 달랐을까? (답: 9절)",
          "고임금·싼 에너지 설명만으로 영국 산업화를 다 설명할 수 없는 까닭은 무엇일까? (답: 10절)",
        ]} />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          가격에 기댄 기술 채택 가설과 지역마다 다른 생활 결과를 따로 쥐었다면, 아래 물음으로 손익 문턱과 역사적 한계를 다시 확인해 보자.
        </p>
      </section>
    </div>
  );
}
