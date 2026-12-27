import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import DebtCrisisTimelineViz from "./decolonization-oil-shocks-and-debt/viz/DebtCrisisTimelineViz";
import DebtInterestAreaViz from "./decolonization-oil-shocks-and-debt/viz/DebtInterestAreaViz";
import MismatchViz from "./decolonization-oil-shocks-and-debt/viz/MismatchViz";
import OilLedgerViz from "./decolonization-oil-shocks-and-debt/viz/OilLedgerViz";
import PetrodollarLoopViz from "./decolonization-oil-shocks-and-debt/viz/PetrodollarLoopViz";
import { COMPARISON_SPEC, LIMITS_SPEC, NAMES_SPEC, OVERVIEW_SPEC, PICTURE_SPEC } from "./decolonization-oil-shocks-and-debt/viz/sections.shorts";

export default function DecolonizationOilShocksAndDebtArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 국기를 바꾼 날과 경제의 선택지가 바뀐 날은 같지 않다</h2>
        <ShortExplainer spec={OVERVIEW_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">식민지에서 벗어난 나라는 법과 예산을 스스로 정할 권한을 얻는다. 그런데 수출은 커피·구리 한두 품목에 몰려 있고 기계·석유·의약품은 외화로 사 와야 한다면 어떨까? 새 정부의 선택은 세계 가격과 대출 조건 때문에 계속 좁아진다.</p>
          <p className="leading-8">1945년 이후의 탈식민과 개발 투자, 1970년대의 석유 충격과 페트로달러 대출, 1980년대의 부채 위기는 외화 장부 하나에 이어 적을 수 있다. 그렇다고 모든 신생국이 같은 길을 간 것은 아니어서, 산유국과 비산유국, 지역마다 달랐던 정책을 함께 봐야 한다.</p>
        </div>
  <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          정치적 독립과 생산 구조의 변화는 시간표가 서로 다르다. 그 둘이 만나는 자리가 외화 장부다.
        </p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 원자재 수출·수입·유가·대출·금리를 한 장부에 잇기</h2>
        <FlowRail title="독립 뒤 외화 제약이 움직이는 경로" steps={[
          { actor: "수출 구조", movement: "원자재 가격과 물량이 외화 수입을 정한다.", receives: "달러 수입" },
          { actor: "수입과 개발 투자", movement: "석유·기계·의약품에 외화를 지급한다.", receives: "생산 능력과 생활 재화" },
          { actor: "국제 대출", movement: "당장의 부족을 메우고 미래 이자·환율 위험을 남긴다.", receives: "현재 자금과 미래 의무" },
        ]} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">외화는 수출로 들어오고 수입과 외채 원리금으로 나간다. 원자재 가격이 떨어지거나 석유 가격이 오르면 같은 양을 팔아도 기계와 연료를 사기가 어려워진다. 모자란 몫을 빌리면 어떨까? 당장은 생산과 소비를 지탱해도 나중에 낼 돈이 늘어나는 셈이다.</p>
          <p className="leading-8">어느 통화로 빌렸는지도 중요하다. 달러로 빌린 뒤 자국 통화 가치가 떨어지면 국내 세금으로 마련해야 할 금액이 커진다. 변동금리 대출이라면 국내 정책과 상관없이 미국 금리가 오르는 것만으로 이자 부담이 늘 수 있다.</p>
        </div>

  <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          국내 생산은 외화 지급이라는 제약에 묶여 있다. 수출이 100인 작은 나라에 충격을 넣어 계산해 보자.
        </p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 수출 100, 석유 수입 40인 나라의 외화 장부</h2>
        <OilLedgerViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">원자재를 수출해 외화 100을 벌고 석유 40과 다른 물품 50을 수입하는 나라가 있다고 하자. 처음 무역수지는 100-(40+50)=10, 흑자다. 여기 쓴 숫자는 작동 원리를 보려고 정한 가정이다.</p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">석유 가격이 두 배가 되어 같은 양에 80을 내면 총수입은 130이 되고 무역수지는 -30으로 돌아선다. 정부는 석유 사용을 줄이거나, 수입을 줄이거나, 환율을 바꾸거나, 30을 빌려야 한다. 어느 쪽을 골라도 단기 비용은 피하지 못한다.</p>
        </div>
        <NumericPath title="석유 가격 충격에 뒤집히는 외화 장부" steps={[
          { label: "처음 외화", value: "+10", detail: "수출 100 - 수입 90" },
          { label: "석유 두 배", value: "+40 비용", detail: "석유 40 → 80" },
          { label: "새 부족", value: "-30", detail: "수출 100 - 수입 130" },
        ]} />
  <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          가격 충격 하나에 흑자 10이 적자 30이 됐다. 그렇다면 정치적 권한과 지급 능력은 어떻게 다를까?
        </p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 정치적 주권과 외화 지급 능력은 서로 다른 축</h2>
        <ShortExplainer spec={PICTURE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">30이 모자랄 때 어디서 줄일지는 독립 정부가 스스로 정할 수 있고, 이 점은 식민 통치 때와 견줘 중요한 변화다. 하지만 세계 시장의 유가와 수출 가격, 외화 대출 계약까지 혼자 정할 수 있는 것은 아니다.</p>
          <p className="leading-8">주권을 얻었다고 제약이 없어지지 않고, 제약이 남았다고 독립의 의미가 사라지지도 않는다. 누구에게 세금을 걷고 무엇을 보호하며 어떤 산업을 키울지 고르는 권한이 있고, 그 선택을 가능하게 하는 자원 조건이 따로 있으니 둘을 함께 봐야 한다.</p>
        </div>
  <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          스스로 결정할 권리가 있어도 어떤 선택에 드는 비용은 따로 정해진다. 그러면 개발 대출은 왜 필요했고 무엇이 위험했을까?
        </p>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 개발 투자에는 돈이 필요했는데, 빌린 통화와 금리는 왜 위험이었나</h2>
        <MismatchViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">전력망·학교·항만·공장은 오늘 큰돈이 드는 데 비해 효과가 나중에 난다. 국내 저축과 세수만으로 모자랄 때 외채를 쓰면 시간을 당겨 쓸 수 있다. 투자가 수출과 생산성을 키워 주면 훗날 갚을 재원도 생긴다.</p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">문제는 어긋남이다. 수익은 자국 통화로 나는데 빚은 달러로 갚거나, 장기 시설을 단기 변동금리 대출로 지으면 통화와 만기가 맞지 않는다. 그러면 유익한 사업이라도 세계 금리와 환율이 급변할 때 현금이 모자라 멈출 수 있다.</p>
        </div>
  <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          대출을 생산에 쓰는 일과 만기·통화의 위험은 나눠서 봐야 한다. 이제 여기 나온 것들에 이름을 붙일 차례다.
        </p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 탈식민·교역조건·페트로달러 재순환·외채라는 네 이름</h2>
        <ShortExplainer spec={NAMES_SPEC} />
        <PetrodollarLoopViz />
        <TermBreakdown title="독립 뒤 세계 경제를 읽는 네 이름" items={[
          { term: "탈식민", description: "식민 지배를 끝내고 정치적 자결과 독립 국가를 세우는 과정.", example: "1945년 뒤 아시아·아프리카의 많은 영토가 독립한다.", boundary: "식민 경제 구조와 불평등이 독립일에 모두 사라진다는 뜻은 아니다." },
          { term: "교역조건", description: "수출 가격과 수입 가격의 비율. 같은 수출로 살 수 있는 수입량을 보여 준다.", example: "원자재 가격은 그대로인데 석유 가격이 두 배가 된다.", boundary: "수출입 물량과 국내 분배까지 이것만으로 보이지는 않는다." },
          { term: "페트로달러 재순환", description: "산유국의 늘어난 달러 수입이 국제 은행 예금과 다른 나라 대출로 다시 흐르는 과정.", example: "석유 수입국이 30의 부족을 은행 대출로 메운다.", boundary: "공식 원조·직접 투자·채권 투자까지 모두 같은 흐름이라고 부르지는 않는다." },
          { term: "외채", description: "정부와 국내 조직이 국외 채권자에게 미래 외화 지급을 약속한 빚.", example: "달러 130에 변동 이자를 낸다.", boundary: "외채가 있다는 것만으로 위기는 아니며 용도·만기·통화·금리가 중요하다." },
        ]} />
  <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          정치 변화, 가격 비율, 자금 흐름, 미래 의무는 서로 다른 것이다. 싸던 대출이 위기가 되는 과정은 숫자로 따라갈 수 있다.
        </p>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 싼 대출은 금리가 오른 뒤 어떻게 부채 위기가 됐나</h2>
        <DebtInterestAreaViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">외채가 100이고 금리가 5%라면 연 이자는 5다. 석유 때문에 모자란 30을 빌리면 외채는 130이 되고 같은 금리의 이자는 6.5다. 수출 100으로 감당할 만하다고 볼 수 있는 크기다.</p>
          <p className="leading-8">그 뒤 국제 금리가 12%(가정)로 오르면 이자는 15.6이 된다. 같은 때 원자재 수출액까지 100에서 80으로 줄면 이자/수출 비율은 6.5%에서 19.5%로 세 배가 된다. 원금은 아직 갚지도 않았는데 모자라는 외화가 커지는 것이다.</p>
          <p className="leading-8">정부가 지출과 수입을 급히 줄이면 국내 경기와 고용이 나빠지고, 새로 빌려 이자를 내면 만기 위험이 커진다. 채권자도 빌려준 돈을 돌려받지 못하게 되니 채무 재조정·긴급 금융·정책 조건이 국제 협상에 오른다.</p>
          <p className="leading-8">5%와 12%는 설명하려고 둔 가정이다. 실제 금리가 어디까지 올랐고 협상이 어떤 이름으로 진행됐는지는 8절의 연표에 있다.</p>
        </div>
  <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          빚 130의 이자가 6.5에서 15.6으로 뛰는 경로였다. 탈식민과 석유 충격은 실제로 어떤 순서로 일어났을까?
        </p>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 1945년 탈식민에서 1990년대 채무 대응까지</h2>
        <DebtCrisisTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">유엔이 창설된 1945년에는 약 7억5천만 명이 식민 통치에 의존한 영토에 살고 있었고, 1960년 유엔 총회는 결의 1514로 식민지 민족의 자결과 독립을 선언했다. 정치적 독립이 빠르게 늘던 때는 새 국가들이 산업·교육·보건 투자를 넓히려던 때이기도 하다.</p>
          <p className="leading-8">1973~74년에 석유 가격이 급등하자 비산유 개발도상국의 외화 부족이 커졌다. 산유국의 달러는 국제 은행을 거쳐 대출로 재순환했는데, 당장의 조정은 늦춰졌지만 외채가 쌓였다. 1979년 뒤에는 두 번째 석유 충격과 높은 세계 금리, 수출 수요 둔화가 겹쳐 상환 조건을 바꾼 것이다.</p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">7절에서 가정한 '금리 5%→12%'를 실제 사건에 대 보자. IMF의 1980년대 부채위기 장에 따르면 국제 은행의 순대출은 1977년 680억 달러에서 1980년 1,600억 달러로 늘었고, 1980년의 1,600억 달러 가운데 490억 달러, 3분의 1 가까이가 비산유 개발도상국으로 갔다.</p>
          <p className="leading-8">1979년 10월 6일 폴 볼커 의장의 연방준비제도가 통화 긴축으로 방향을 틀었고, 연방기금금리는 1980년 말 사상 최고인 20%에 이르렀다. 금리는 잠시 내렸다가 다시 올랐는데 IMF 장은 1981년 6월을 20% 정점으로 적는다. 두 날짜는 20% 안팎의 고점이 두 번 나타났다는 뜻이다.</p>
          <p className="leading-8">위기는 1982년 8월 멕시코 재무장관 헤수스 실바 에르소그가 당시 800억 달러에 이른 외채를 더는 갚을 수 없다고 통보하면서 본격화했다. 채권국의 대응은 1985년 제임스 베이커 미 재무장관의 '베이커 플랜', 1989년 3월 니컬러스 브래디 재무장관의 '브래디 플랜'으로 이어졌다.</p>
          <p className="leading-8">1996년에는 IMF와 세계은행이 최빈 채무국을 대상으로 한 과다채무빈곤국(HIPC) 이니셔티브를 시작했다. 연도와 금리는 연방준비제도 역사 자료(Fed History의 'Anti-Inflation Measures'·'Latin American Debt Crisis')와 IMF HIPC 안내에서 확인했다(확인일 2026-10-09).</p>
        </div>
        <SourceApplication source="United Nations · Decolonization" excerpt="some 750 million people" application="1945년은 정치적 출발점일 뿐이고, 독립한 여러 국가의 경제 구조가 같았다고 볼 근거는 아니다." />
        <CitationBlock source="United Nations, Decolonization" citeKey={1} href="https://www.un.org/en/global-issues/decolonization/">1945년 비자치 영토 인구, 1960년 독립 부여 선언과 이후 제도 경로를 정리한 공식 자료.</CitationBlock>
  <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          독립한 나라가 늘어난 시기 위에 세계 가격과 금융의 충격이 겹쳤다. 다만 나라마다 겪은 일은 달랐다.
        </p>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 산유국과 비산유국, 지역마다 달랐던 선택과 결과</h2>
        <ShortExplainer spec={COMPARISON_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">석유 수출국은 가격이 오르며 큰 외화 흑자를 얻었지만, 투자 결과는 국내에서 그 돈을 소화할 능력과 인구, 정치 제도에 따라 달랐다. 비산유국에는 수입비 부담이 떨어졌는데, 다른 원자재 가격이 함께 오른 나라는 충격의 일부를 상쇄했다.</p>
          <p className="leading-8">동아시아의 몇몇 나라는 제조업 수출을 토지·교육 정책과 결합했고, 라틴아메리카의 여러 나라는 국제 은행 대출에 크게 노출돼 있었다. 아프리카 안에서도 석유가 나는지, 전쟁과 식민 유산, 시장 크기가 어떤지에 따라 사정은 제각각이었던 셈이다. 그러니 ‘개발도상국’이라는 평균만 봐서는 이 차이가 가려지기 쉽다.</p>
          <p className="leading-8">아래 세 번째 자료의 결론도 같은 쪽을 가리킨다. 첫 석유 충격(1974)은 표본 국가 가운데 인도네시아와 나이지리아를 뺀 모든 나라의 교역조건을 악화시켰다. 그런데도 저자들은 충격의 크기와 이후 위기의 규모 사이에 직접 관계가 없었다고 본다.</p>
          <p className="leading-8">부채위기를 두 석유 충격의 악영향에 곧바로 돌릴 수 없다는 것이 저자들의 결론이다. 멕시코와 나이지리아처럼 석유를 수출하는 나라도 부진했고, 1970년대의 과도하고 생산성 낮은 투자를 줄이는 일부 투자 삭감은 필요했다고 본다.</p>
        </div>
        <SourceApplication source="IMF · The 1980s Debt Crisis" excerpt="Petro-dollars were ‘recycled’ in the form of loans" application="30의 부족을 대출로 메우는 선택은 1970년대에 유동성을 주었지만, 금리·수출 조건이 바뀌자 같은 계약이 위기를 전하는 통로가 된다." />
        <CitationBlock source="IMF, Chapter 1: The 1980s Debt Crisis" citeKey={2} href="https://www.elibrary.imf.org/display/book/9781484371329/ch001.xml">브레턴우즈 붕괴, 석유 충격, 국제 은행 대출이 1980년대 위기로 이어진 과정을 기관 역사에서 설명한다.</CitationBlock>
        <CitationBlock source="I. M. D. Little, Richard Cooper, W. Max Corden & Sarath Rajapatirana, Macroeconomic Crisis and Adjustment, Finance & Development 32(1), 1995" citeKey={3} href="https://www.elibrary.imf.org/view/journals/022/0032/001/article-A014-en.xml">IMF 잡지에 실렸지만 내용은 세계은행 비교연구 프로젝트의 요약이다. 첫 석유 충격의 교역조건 효과, 1970년대 석유 수입의 은행 재순환, 1979년 뒤 변동금리 부담, 그리고 충격 크기와 위기 규모 사이에 직접 관계가 없었다는 결론을 확인했다(확인일 2026-10-09).</CitationBlock>
  <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          충격은 함께 맞았어도 자원과 정책, 제도의 조건은 나라마다 달랐다. 원인 하나로 설명하면 무엇이 빠질까?
        </p>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 국내 실책 하나로도, 외부 충격 하나로도 설명되지 않는 부채 위기</h2>
        <ShortExplainer spec={LIMITS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">부실 사업, 부패, 환율 방어 같은 국내 선택은 실제로 영향을 줬다. 식민지 시기에 굳은 수출 특화, 국제 은행의 느슨한 대출, 유가, 선진국 금리, 세계 경기, 채무 조정 규칙도 결과를 바꿨다. 책임을 한 주체에게만 지우면 막을 수단도 그만큼 좁아진다.</p>
          <p className="leading-8">외채 130이라는 숫자만 보고 지속 가능한지를 가릴 수도 없다. 수출과 세수, 만기, 고정·변동금리, 빌린 통화, 투자 수익, 채권자 구성, 재조정 제도를 함께 봐야 한다. 같은 크기의 빚도 충격을 흡수할 장치가 어떠냐에 따라 다른 길을 간다.</p>
        </div>
        <ReviewPrompts questions={[
          "석유 가격이 두 배가 될 때 처음의 외화 흑자 10은 왜 적자 30으로 바뀔까? (답: 3절)",
          "외채 130의 금리가 5%에서 12%로 오를 때 이자/수출 비율이 세 배가 되려면 어떤 조건이 필요할까? (답: 7절)",
          "정치적 독립이 중요한데도 경제 선택의 제약이 바로 사라지지 않는 이유는 무엇일까? (답: 4·8절)",
        ]} />
  <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          정치적 권한과 세계 가격·통화·채권 관계가 한 경로 위에 놓였다. 아래 질문으로 외화 장부를 다시 계산해 보자.
        </p>
      </section>
    </div>
  );
}
