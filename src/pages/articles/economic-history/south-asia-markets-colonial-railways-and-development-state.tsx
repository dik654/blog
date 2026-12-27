import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import PriceGapLadderViz from "./south-asia-markets-colonial-railways-and-development-state/viz/PriceGapLadderViz";
import { COMPARISON_SPEC, LIMITS_SPEC, MECHANISM_SPEC, NAMES_SPEC, NEED_SPEC, OVERVIEW_SPEC } from "./south-asia-markets-colonial-railways-and-development-state/viz/sections.shorts";
import SouthAsiaTimelineViz from "./south-asia-markets-colonial-railways-and-development-state/viz/SouthAsiaTimelineViz";
import UnbuiltLinePlaceboViz from "./south-asia-markets-colonial-railways-and-development-state/viz/UnbuiltLinePlaceboViz";

export default function SouthAsiaMarketsStatesArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 곡물값 차이 6, 철도가 놓여도 다 사라지지는 않는다</h2>
        <ShortExplainer spec={OVERVIEW_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">내륙 A시장의 곡물값이 10이고 항구 B시장이 16이라고 하자. 철도 운송비가 2라면 상인은 A에서 사서 B로 보낼 수 있다. 그래도 세금과 손실, 독점이 남아 있으면 두 곳의 가격 차이가 정확히 2로 좁혀지지는 않는다.</p>
          <p className="leading-8">남아시아에는 유럽 회사가 오기 전에도 직물과 금융, 해상 교역망이 발달해 있었다. 식민 통치는 그 망을 없애기만 한 것이 아니라 조세·독점·철도·법을 제국의 목적에 맞게 다시 짰는데, 독립 뒤의 국가는 또 다른 발전 경로를 만들었다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          1600년 무렵의 수공업·교역에서 1991년 개혁까지 이어지는 긴 이야기를 이 가격 차이 하나에서 시작해 보자.
        </p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 생산자 가격과 운송비, 세금, 상인 권력 나누기</h2>
        <FlowRail title="지역 시장에서 식민 교통망과 독립 뒤 정책으로 이어지는 길" steps={[
          { actor: "생산자", movement: "곡물·직물을 현지 가격에 만든다.", receives: "가격 10" },
          { actor: "교통·통치", movement: "운송비·세금·독점 규칙을 더한다.", receives: "도착 비용 14" },
          { actor: "독립국가", movement: "계획·허가·외환과 자유화의 범위를 정한다.", receives: "새 산업 구조" },
        ]} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">가격 차이를 만드는 것은 길의 거리만이 아니다. 보관하다가 잃는 양, 통행세, 시장 정보, 구매자의 협상력에서도 차이가 생긴다. 철도가 운송비를 줄이더라도 누가 노선을 정하고 누가 운임과 수익을 가져가는지는 별개의 문제로 남는다.</p>
          <p className="leading-8">독립 뒤에는 관세와 산업 허가, 국영 금융, 농업 정책이 생산과 수입을 조정했다. 그러다 1991년에 외화 위기가 닥치자, 뒤이은 자유화가 환율·무역·기업·금융 규칙을 다시 바꿨다.</p>
        </div>
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          가격 차이 안에 섞인 원인을 갈라 놓았으니, 이제 작은 숫자를 하나씩 넣어 볼 차례다.
        </p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 10과 16 사이에 놓는 운송비 2·세금 1·손실 1</h2>
        <PriceGapLadderViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">A에서 곡물을 10에 사고 운송비 2, 세금 1, 손실 1을 부담하면 B에 닿을 때의 비용은 14다. B 가격이 16이므로 단순 매매 여지는 2가 남는다.</p>
          <p className="leading-8">다른 조건은 그대로 두고 철도로 운송비만 2에서 1로 줄인다면 도착 비용은 13이 되고 여지는 3으로 넓어진다. 철도 자료가 가리키는 방향을 설명하려고 둔 가정일 뿐, 실제 지역·연도별 가격과 운임은 아니다.</p>
        </div>
        <NumericPath title="가격 차이 6을 운송·세금·손실로 나누기" steps={[
          { label: "A시장", value: "10", detail: "생산지의 설명용 가격이다." },
          { label: "이동 비용", value: "2+1+1=4", detail: "운송·세금·손실을 더한다." },
          { label: "B 도착", value: "10+4=14", detail: "B시장 가격 16과 견준다." },
          { label: "매매 여지", value: "16−14=2", detail: "경쟁과 신용비용을 따지기 전의 값이다." },
        ]} />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          손으로 계산해 보면 철도의 편익과 그 뒤에도 남는 격차가 함께 보인다. 이런 거래는 어떤 시간 위에 놓여 있었을까?
        </p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 무굴 시장·회사 지배에서 철도와 계획경제, 1991년 전환까지</h2>
        <SouthAsiaTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">1600년 무렵의 면직물·농업·해상 상업에는 이미 현지 상인과 금융업자, 국가의 조세가 얽혀 있었다. 여기에 들어온 동인도회사는 무역 회사로 시작해 조세와 군사 권력을 쥔 통치자로 변해 갔다.</p>
          <p className="leading-8">경제사가 티르탄카르 로이(Tirthankar Roy)에 따르면 17세기의 농업·상업 확대는 지주층과 상인·은행가, 국가 서기층의 힘을 키웠고, 유럽 회사의 교역 거점은 인도 전역의 상인과 은행가를 끌어들였다.</p>
          <p className="leading-8">회사가 통치자로 바뀐 과정에는 두 시점이 있다. 1757년 플라시 전투는 회사와 지방 군대가 처음 크게 맞붙은 싸움이었고, 1765년에는 회사가 무굴 황제에게서 벵골의 조세권, 곧 세금을 걷는 권한(디와니)을 받았다(LSE 경제사 워킹페이퍼 142/10, 2010, 확인일 2026-10-09).</p>
          <p className="leading-8">교역의 크기를 보여 주는 수치도 있다. 1700년 무렵 네덜란드·영국 동인도회사가 아시아에서 유럽으로 보낸 화물의 40%까지가 벵골에서 나왔는데, 그 대부분은 직물과 생사였다.</p>
          <p className="leading-8">또 조르조 리엘로와 로이는 공동 편저 『인도는 어떻게 세계를 입혔나(How India Clothed the World)』(Brill, 2009) 서론에서, 18세기 후반 남아시아가 세계 직물 생산량의 약 4분의 1을 차지했고 바다로 거래된 직물에서는 그보다 큰 몫을 가졌을 것이라고 추정한다.</p>
          <p className="leading-8">같은 책에서 경제사가 옴 프라카시(Om Prakash)는 1700년 후글리의 네덜란드 상관 기록을 들어, 직조 중심지에는 구매자가 많아 직공을 강제할 수 없었다고 쓴다. 반면 1757년 플라시 전투 뒤에는 중개 상인과 직공이 회사하고만, 그것도 시장보다 훨씬 낮은 조건으로 거래하도록 강제됐다고 본다(오픈액세스판, 확인일 2026-10-10). 다만 앞의 수치들은 연구자의 추정이며, 식민 이전 해상 교역의 총액이나 물량은 이 글에서 따로 확인하지 않았다.</p>
          <p className="leading-8">철도와 항만은 지역 가격을 이어 주는 한편 원료 수출과 군사 이동에도 쓰였다. 1947년 인도·파키스탄 분할, 1948년 실론(오늘날 스리랑카) 독립, 1971년 방글라데시의 파키스탄 분리 독립을 거치며 각국은 토지·산업·무역 정책을 서로 다르게 골랐다. 실론은 1947년 분할로 생긴 나라가 아니라 1948년에 따로 독립한 나라다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          식민 이전과 이후는 단절 하나로만 갈리지 않는다. 그 가운데 놓인 철도는 어떻게 평가해야 할까?
        </p>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 기반시설의 편익과 식민 통치의 목적은 한 점수가 아니다</h2>
        <ShortExplainer spec={NEED_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">철도는 운송비와 지역 가격 차이를 줄이고, 교역과 일부 실질소득을 늘릴 수 있다. 그런데 바로 그 철도의 노선·요금·조달·보증 수익이 제국의 군사·수출 목적과 투자자에게 유리하게 설계됐을 수도 있다.</p>
          <p className="leading-8">하지만 한쪽 효과가 다른 쪽을 취소하지는 않는다. 따라서 지역별 생산자·소비자·납세자·노동자에게 생긴 이익과 비용을 따로따로 추적해야 한다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          소득을 높였다는 결과와 권력 관계를 나란히 놓았으니, 길·국가 계획·1991년 뒤의 규칙에 각각 이름을 붙일 수 있다.
        </p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 식민 시장 통합·개발국가·외환 자유화라는 이름</h2>
        <ShortExplainer spec={NAMES_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">식민 시장 통합은 제국 통치 아래 교통과 법, 무역이 지역 시장을 잇되 수익과 권력은 불균등하게 나뉜 과정을 가리킨다. 개발국가는 독립 뒤 공공 투자·허가·금융·무역 정책을 써서 산업 구조를 바꾸려 한 국가를 말한다.</p>
          <p className="leading-8">외환 자유화는 공식 배분과 고정된 거래 경로를 줄이고, 시장 가격과 경상 거래의 교환을 넓히는 과정이다. 그렇다고 자본 이동까지 한 번에 완전히 연다는 뜻은 아니다.</p>
        </div>
        <TermBreakdown title="남아시아의 시장과 국가를 읽는 세 도구" items={[
          { term: "식민 시장 통합", description: "식민 권력 아래 교통·법·무역이 지역 시장을 잇고 수익과 통제를 다시 나눈 과정이다.", example: "철도가 가격 차이와 운송비를 줄인다.", boundary: "시장 통합의 편익이 식민 지배 전체를 정당화하지는 않는다." },
          { term: "개발국가", description: "공공 투자·허가·금융·무역 정책으로 산업 구조를 바꾸려 한 국가 역할이다.", example: "희소한 외화를 골라 둔 기계 수입에 배정한다.", boundary: "국가 소유의 크기만으로 성과를 판정하지 않는다." },
          { term: "외환 자유화", description: "공식 배분을 줄이고 시장 환율과 경상 거래의 교환 범위를 넓히는 전환이다.", example: "인도는 1992년 이중 환율을 거쳐 1993년 단일화했다.", boundary: "모든 자본 이동을 제한 없이 여는 것과는 다르다." },
        ]} />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          이름을 서로 다른 전환에 붙였다. 그럼 철도 거래 한 건은 독립 뒤 정책의 선택까지 어떻게 이어질까?
        </p>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 가격 차이 6이 생산과 세입, 산업 허가, 외화 장부로 이어지는 길</h2>
        <ShortExplainer spec={MECHANISM_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">도착 비용이 14라면 생산자는 더 넓은 시장을 얻고 소비자는 늘어난 공급의 혜택을 볼 수 있다. 세금 1은 국가 수입이 되지만, 상인 여지 2가 어떻게 될지는 경쟁·독점·신용 조건에 달려 있다.</p>
          <p className="leading-8">독립 뒤 정부가 수입 기계에 외화를 먼저 배정하면 선택받은 산업은 자랄 수 있어도 다른 기업은 투입을 구하기 어려워진다. 1991년 뒤 환율과 수입 규칙이 바뀌자 가격 신호와 외화 위험도 함께 달라졌다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          여기까지는 가정한 가격표를 따라간 설명이다. 실제 역사 자료는 철도의 효과를 어떻게 재었을까?
        </p>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 철도 연구가 비교한 실제 노선과 건설되지 않은 노선</h2>
        <UnbuiltLinePlaceboViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">Donaldson의 연구는 식민지 인도의 지역별 가격·교역·소득 자료를 실제 철도망과 결합했고, 승인됐지만 건설되지 않은 4만 km가 넘는 노선을 위약 비교에 썼다. 추정에 따르면 철도는 교역비용과 지역 가격 차이를 줄였고, 철도망이 평균적인 디스트릭트에 닿으면 그곳의 실질 농업소득이 약 16% 올랐다.</p>
          <p className="leading-8">논문의 무역 모형에는 교역비용 감소가 실질소득에 미치는 효과를 요약하는 통계량이 하나 있다. 이 통계량이 관측된 실질소득 효과의 거의 전부를 설명한다는 것까지가 세 번째·네 번째 결과다(NBER WP 16487, 2010, 초록과 결론, 확인일 2026-10-10).</p>
          <p className="leading-8">그러나 식민 통치 전체가 주민에게 이로웠다는 판정은 아니다. 철도라는 기반시설 하나의 특정 경로를 다른 수탈·기근·정치 권리와 갈라서 측정한 결과다.</p>
        </div>
        <SourceApplication source="NBER · Railroads of the Raj" excerpt="decreased trade costs and interregional price gaps" application="가격 10과 16 사이에서 철도가 운송비를 줄이는 경로를 실제 지역 자료의 추정과 견줘 볼 수 있다." />
        <CitationBlock source="Donaldson, Railroads of the Raj, NBER Working Paper 16487 (2010); 출판본 'Railroads of the Raj: Estimating the Impact of Transportation Infrastructure', American Economic Review 108(4-5), 2018, pp. 899–934" citeKey={1} href="https://www.nber.org/papers/w16487">철도의 특정 인과 경로를 확인하는 자료이며, 식민 통치 전체의 순효과로 넓혀 읽지 않는다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          설명용 가격표를 역사 자료와 인과 추정에 대어 보았다. 식민기가 끝난 뒤 인도의 정책은 어떤 시기를 거쳤을까?
        </p>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. RBI 연표는 계획·은행 확대·1991년 위기를 어떻게 나눌까</h2>
        <ShortExplainer spec={COMPARISON_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">인도준비은행의 역사 자료는 1950년대 계획경제, 1968~1985년 은행 국유화와 지점 확대, 1985~1991년 초기 자유화, 1991년 외환 위기와 개혁을 서로 나눈다. 정책 목적과 금융 통제의 모습이 시기마다 달랐기 때문이다. 같은 은행의 외환시장 개관에는 1992년 3월 이중 환율을 쓰는 자유화 환율관리제도(LERMS)가 도입됐고, 1993년 3월 1일부터는 시장 수급으로 정해지는 단일 환율이 이를 대체했다고 적혀 있다.</p>
          <p className="leading-8">인도의 경로를 남아시아 전체의 것처럼 부르면 파키스탄, 방글라데시, 스리랑카, 네팔, 부탄, 몰디브의 전쟁과 이주, 수출 구조와 제도가 사라진다. 여기서 다룬 것은 지역으로 들어가는 입구일 뿐이어서, 나라별 글이 더 필요하다.</p>
        </div>
        <SourceApplication source="Reserve Bank of India · RBI History" excerpt="Crisis and Reforms 1991 to 2000" application="독립 뒤의 계획·은행 확대·초기 자유화·1991년 위기를 서로 다른 제도 시기로 나눠 읽게 된다." />
        <CitationBlock source="Reserve Bank of India, History Project" citeKey={2} href="https://www.rbi.org.in/scripts/His_Choronological.aspx">인도의 공식 금융 연표이며 남아시아 다른 나라의 경로를 대신하지 않는다. 연표 페이지는 시기 제목만 주므로 1992~1993년 환율 단일화는 RBI 외환시장 개관(rbi.org.in/scripts/FS_Overview.aspx?fn=5)으로 확인했다(확인일 2026-10-09).</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          식민기의 시장 통합 뒤에 독립국가가 한 선택은 한 덩어리가 아니었다. 그 연표와 가격표가 끝내 말하지 못하는 것은 무엇일까?
        </p>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 성장률 하나로는 닫히지 않는 제국과 분할, 카스트, 젠더의 분배</h2>
        <ShortExplainer spec={LIMITS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">지역 평균 소득이 늘어도 토지 없는 노동자, 여성의 무급 노동, 카스트와 종교에 따른 직업 접근, 분할 난민의 손실은 다르게 움직일 수 있다. 게다가 공식 시장 밖의 생산은 자료에서 빠진다.</p>
          <p className="leading-8">철도·계획·자유화는 저마다 편익과 비용을 낳았다. 어느 시기를 통째로 성공이나 실패라고 부르려면 먼저 비교할 지역과 기간, 행위자, 반사실(그 일이 없었다면 어땠을지의 비교 기준)을 밝혀야 한다.</p>
        </div>
        <ReviewPrompts questions={[
          "가격 10에 운송 2·세금 1·손실 1을 더하고 B가격 16과의 차이를 계산해 보자. (답: 3절)",
          "철도의 소득 효과가 식민 통치 전체의 평가가 아닌 까닭은 무엇일까? (답: 5·8절)",
          "인도의 정책 연표를 남아시아 전체에 그대로 적용할 수 없는 까닭을 말해 보자. (답: 9·10절)",
        ]} />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          가격과 소득 자료가 말하지 못하는 생활 조건은 그대로 남는다. 위의 물음으로 계산과 한계를 다시 확인해 보자.
        </p>
      </section>
    </div>
  );
}
