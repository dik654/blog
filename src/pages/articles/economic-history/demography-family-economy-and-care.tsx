import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import KoreaRatesViz from "./demography-family-economy-and-care/viz/KoreaRatesViz";
import { BLACK_BOX_SPEC, COMPARISON_SPEC, LIMITS_SPEC, MECHANISM_SPEC, NAMES_SPEC, NEED_SPEC, PICTURE_SPEC } from "./demography-family-economy-and-care/viz/sections.shorts";
import TransitionStagesViz from "./demography-family-economy-and-care/viz/TransitionStagesViz";

export default function DemographyFamilyEconomyAndCareArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 출생이 줄어도 한동안 인구는 더 빨리 늘 수 있다</h2>
        <TransitionStagesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">1,000명당 한 해에 40명이 태어나고 35명이 사망하는 곳이라면 자연증가는 5명에 그친다. 그런데 보건과 식량 사정이 먼저 좋아져서 출생은 40 그대로인데 사망만 15로 내려가면, 증가는 25명으로 껑충 뛴다.</p>
          <p className="text-lg leading-8">출생이 18까지 내려가고 사망이 8이 된 뒤에도 증가는 10명이다. 그러니 출생률이 낮아졌다는 사실만 보고 당장 인구가 줄었다고 할 수는 없고, 연령 구성과 이주를 함께 살펴야 한다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          1,000명이 사는 마을의 출생·사망 장부에서 인구 전환을 시작한다.
        </p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 출생·사망·이주, 그리고 집 안의 무급 노동</h2>
        <ShortExplainer spec={BLACK_BOX_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">인구가 얼마나 변했는지는 출생에서 사망을 뺀 자연증가에 순이주를 더해 구한다. 총인구가 같더라도 어린이와 일할 나이의 성인, 노인이 차지하는 비중이 다르면 학교·돌봄·연금은 물론 노동 공급까지 달라진다.</p>
          <p className="leading-8">가구도 임금만 벌어 오는 곳은 아니다. 식사를 차리고 청소하고 돌보고 건강을 챙기며 아이를 가르치는 데 시간이 드는데, 이 일이 주로 누구에게 돌아가느냐에 따라 시장 노동과 출산·학업 선택이 바뀐다.</p>
        </div>
        <FlowRail title="출생·사망의 시차가 가구 시간과 국가 제도를 바꾸는 길" steps={[
          { actor: "보건과 생활환경", movement: "영아·아동과 성인의 사망 위험을 먼저 낮춘다.", receives: "증가 5→25" },
          { actor: "가구", movement: "출산 수·교육·유급 노동과 돌봄 시간을 다시 나눈다.", receives: "출생 40→18" },
          { actor: "사회 제도", movement: "학교·일자리·연금·의료를 연령 구조에 맞춘다.", receives: "세대별 부담" },
        ]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          인구 숫자 하나에 섞여 있던 사람과 시간을 네 칸으로 나눠 놓았다.
        </p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 증가 폭 5가 25로, 다시 10으로</h2>
        <NumericPath title="1,000명당 출생과 사망의 차이 계산하기" steps={[
          { label: "높은 출생·사망", value: "40−35=5", detail: "자연증가는 작다." },
          { label: "사망이 먼저 감소", value: "40−15=25", detail: "출생이 같아도 증가가 커진다." },
          { label: "출생도 감소", value: "18−8=10", detail: "낮은 출생·사망 상태로 옮겨 간다." },
          { label: "남은 변수", value: "+순이주", detail: "실제 인구 변화에는 이주를 더해야 한다." },
        ]} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">첫 단계는 40−35=5명, 둘째 단계는 40−15=25명, 셋째 단계는 18−8=10명이다. 셋째 단계에 오면 출생 수가 첫 단계의 절반에도 못 미치지만 자연증가는 여전히 첫 단계보다 크다.</p>
          <p className="leading-8">세 비율은 특정 나라의 실제 통계가 아니다. 인구 전환의 순서를 보려고 이주를 0으로, 기준 인구를 같게 둔 설명용 수치다.</p>
        </div>
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          사망이 먼저 줄고 출생이 뒤따라 줄 때의 순서를 계산해 두었다.
        </p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 건강 전환에서 출산 감소, 고령화까지</h2>
        <ShortExplainer spec={PICTURE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">전근대 사회에는 감염병과 기근, 영아 사망이 많았고, 가구는 일손과 노후의 안전을 위해 아이를 많이 낳는 쪽을 택하기도 했다. 여기에 상하수도·영양·백신·기초 보건이 사망부터 낮추면 어린 세대가 빠르게 불어날 수 있다.</p>
          <p className="leading-8">출산도 여성 교육과 도시 주거비, 피임 접근, 자녀가 살아남을 가능성과 교육비가 달라지면 줄 수 있다. 낮은 출생이 오래 이어지면 인구의 나이 구조가 바뀌면서 돌봄·연금·이민 정책의 무게가 커진다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          인구 곡선은 정책 하나의 결과로 읽을 수 없어, 가구의 선택과 제도를 함께 본다.
        </p>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 가구를 소비자 한 명으로 보면 놓치는 것</h2>
        <ShortExplainer spec={NEED_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">가구 소득이 100이라고 해서 모든 구성원에게 똑같이 쓰인다는 보장은 없다. 누가 돈을 벌고 재산을 가지며 누가 시간을 마음대로 쓰는지에 따라 영양·교육·의료와 여가의 몫이 갈린다.</p>
          <p className="leading-8">여성과 아이가 시장에서 더 일하면 가구의 현금소득은 늘 수 있지만, 공부와 건강, 무급 돌봄에는 빈자리가 생길 수 있다. 그래서 유급 노동 시간만 세면 산업화 시기에 실제로 치른 생활비를 작게 잡게 된다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          가족이 같은 목표와 자원을 가진다는 가정은 여기서 내려놓는다.
        </p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 인구 전환·가구 생산·부양 구조</h2>
        <ShortExplainer spec={NAMES_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">높은 출생·사망 상태에서 사망률이 먼저 낮아지고 출생률이 뒤따라 낮아지는 장기 변화를 인구 전환이라고 부른다. 가구 생산은 시장에서 사는 대신 집 안의 시간과 물건으로 식사·돌봄·학습 같은 생활 서비스를 만드는 일이다.</p>
          <p className="leading-8">연령 부양 구조는 일할 나이 인구에 견줘 어린이와 노인이 얼마나 되는지를 보는 관계다. 다만 실제 취업과 건강, 돌봄 부담은 나이만으로 정해지지 않으니 고용률과 제도를 함께 봐야 한다.</p>
        </div>
        <TermBreakdown title="인구와 가족경제를 읽는 세 도구" items={[
          { term: "인구 전환", description: "사망률이 먼저 낮아지고 출생률이 뒤따라 낮아지는 장기 변화다.", example: "증가가 5에서 25로 커졌다가 10으로 내려온다.", boundary: "모든 나라가 같은 속도와 정책으로 움직인다는 뜻은 아니다." },
          { term: "가구 생산", description: "집 안의 시간과 물건을 써서 식사·돌봄·학습 같은 생활 서비스를 만드는 일이다.", example: "유급 노동 8시간 밖의 돌봄 시간을 별도 장부에 적는다.", boundary: "임금이 없다고 가치와 부담이 없는 일은 아니다." },
          { term: "연령 부양 구조", description: "일할 나이 인구와 어린이·노인 인구의 상대적 크기를 보는 관계다.", example: "큰 청년 세대가 취업한 뒤 같은 세대가 노년층으로 옮겨 간다.", boundary: "나이만으로 실제 취업과 돌봄 필요를 확정하지 않는다." },
        ]} />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          사람 수, 집 안의 일, 세대 사이 부담은 서로 다른 도구로 정리한다.
        </p>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 사망이 줄면 교육과 저축, 여성의 시간은?</h2>
        <ShortExplainer spec={MECHANISM_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">자녀가 살아남을 가능성이 높아지면 가구는 몇 명을 낳을지, 한 아이의 교육과 건강에 얼마를 들일지 다시 정할 수 있다. 학교에 다니고 일자리를 얻기가 쉬워지면 결혼과 출산의 시기, 여성이 임금 노동을 할지의 선택도 달라진다.</p>
          <p className="leading-8">어린 인구가 많을 때는 학교와 첫 일자리가 필요하고, 그 큰 세대가 노동시장에 들어오면 저축과 생산이 늘 여지가 생긴다. 같은 세대가 늙고 나면 연금·의료·돌봄을 누가 어떻게 맡을지가 다음 문제가 된다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          1,000명의 장부는 이렇게 가구를 거쳐 국가 예산까지 이어진다.
        </p>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. UN이 말하는 빠른 인구 증가의 이유</h2>
        <KoreaRatesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">UN 경제사회국은 오늘날 세계 인구가 빠르게 느는 것을 인구 전환, 곧 높은 사망·출생에서 낮은 사망·출생으로 옮겨 가는 과정의 결과로 설명한다. 사망이 낮아지고 나서 출생이 늦게 따라 내려오면 그 사이에 자연증가가 커진다.</p>
          <p className="leading-8">실제 추정치와 견줘 보면 순서가 드러난다. UN 『세계인구전망 2024(World Population Prospects 2024)』에 따르면 1960년 한국은 인구 1,000명당 출생이 42.1명, 사망이 13.0명이어서 자연증가가 29.1명이었다.</p>
          <p className="leading-8">1990년에는 출생 15.5명, 사망 5.7명으로 증가가 9.8명이 됐고, 2023년에는 출생 4.6명, 사망 6.7명으로 1,000명당 2.1명이 줄었다(확인일 2026-11-21).</p>
          <p className="leading-8">1960년과 1990년의 한국은 1절의 둘째 단계 40−15=25, 셋째 단계 18−8=10과 비슷한 모양이다. 2023년은 이 글의 세 단계를 벗어나, 태어나는 사람이 사망하는 사람보다 적어진 상태다.</p>
          <p className="leading-8">보고서는 인구를 빈곤·영양·건강·교육·성평등·일·환경에 잇는다. 총인구 전망 하나만으로 가구의 권리나 생활 수준을 판단하지 않는 까닭이 여기에 있다.</p>
        </div>
        <SourceApplication source="UN DESA · Global Population Growth and Sustainable Development" excerpt="transition from high to low levels of mortality and fertility" application="사망 감소와 출생 감소의 시차로 세 숫자 단계를 해석한다." />
        <CitationBlock source="United Nations DESA, Global Population Growth and Sustainable Development" citeKey={1} href="https://desapublications.un.org/publications/global-population-growth-and-sustainable-development">세계 인구와 지속가능발전의 연결을 확인했으며 40·35·15·18·8은 설명용 가정이다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          세 단계의 설명용 수치를 세계 인구 연구의 기본 순서에 맞춰 보았다.
        </p>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. LSE 가족경제 과정이 성장 설명에 넣는 것</h2>
        <ShortExplainer spec={COMPARISON_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">LSE의 가족경제 과정은 결혼 선택과 가구 형성, 여성과 아동의 시장 참여, 임금, 교육과 보건 서비스가 산업화의 경로에 어떤 영향을 줬는지를 다룬다. 영국의 경험을 중심에 두되 유럽·아시아·북아메리카와 비교한다.</p>
          <p className="leading-8">이 과정은 가구 형성의 한 변형에서 출발한다. 강의 안내에 따르면 결혼을 결정할 때 여성이 가진 주도권이, 흑사병의 참화 뒤 높은 생활 수준을 가능하게 한 가구 형성 방식을 낳았다. 이어 가구의 소비 욕구가 여성과 아동의 시장 참여를 늘려 근세의 '근면 혁명'을 만들었다고 본다.</p>
          <p className="leading-8">늦은 결혼과 독립 가구 형성이 특징인 이 유형을 경제사에서는 흔히 '유럽 결혼 유형'이라 부른다. 이름은 존 하이널의 「유럽 결혼 유형의 전망(European Marriage Patterns in Perspective)」에서 따왔다(D. V. 글래스·D. E. C. 에버슬리 엮음 『Population in History』, 1965; 2017년 재간본 기준 101~144쪽).</p>
          <p className="leading-8">가구의 소비 욕구가 노동 참여를 늘렸다는 설명은, 높은 임금과 아동 노동이 산업화에 준 효과를 말하는 설명과 서로 경쟁할 수 있다. 같은 자료에서 성인 남성의 임금만 뽑아 가족 전체의 생활을 대신해서는 안 된다.</p>
        </div>
        <SourceApplication source="LSE · The Family Economy in History" excerpt="individuals within families and the household" application="인구 변화를 결혼·여성 노동·아동 노동·교육과 가구 내부 배분에 잇는다." />
        <CitationBlock source="LSE EH209, The Family Economy in History: 1260 to the present day" citeKey={2} href="https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EH/2026_EH209.htm">2026/27 과정의 비교 범위와 경쟁 설명을 사용했으며 영국 가족사를 세계 공통 경로로 일반화하지 않는다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          국가 인구표 아래에서 실제로 시간을 나눠 쓴 사람들을 다시 보았다.
        </p>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 모든 나라가 밟는 단계표는 아니다</h2>
        <ShortExplainer spec={LIMITS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">사망과 출생이 줄어드는 속도는 의료와 교육만으로 정해지지 않는다. 전쟁, 강제 이주, 주거, 종교와 가족법, 국가의 출산 정책도 영향을 주며, 국가 평균 안에서도 계층과 지역에 따라 전환 시기가 다르다.</p>
          <p className="leading-8">연령 부양비가 높다고 경제가 저절로 약해지는 것은 아니다. 건강한 고령자의 노동, 생산성, 이민, 돌봄 기술과 연금 설계에 따라 같은 인구 구조에서도 결과가 달라질 수 있다.</p>
        </div>
        <ReviewPrompts questions={[
          "1,000명당 40−35, 40−15, 18−8의 자연증가는 각각 얼마일까? (답: 3절)",
          "산업화 시기의 가구 생활을 유급 노동 시간만으로 설명할 수 없는 까닭은 무엇일까? (답: 2·5절)",
          "출생률이 낮아지는데도 총인구가 한동안 늘 수 있는 까닭을 순서대로 설명해 보자. (답: 4·7절)",
        ]} />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          전쟁·이주·정책·젠더와 지역의 차이는 이 순서 밖에 남는다.
        </p>
      </section>
    </div>
  );
}
