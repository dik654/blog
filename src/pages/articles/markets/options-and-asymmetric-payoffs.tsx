import ShortExplainer from "@/components/viz/ShortExplainer";
import { CALL_CHOICE, CALL_DUTY, CALL_COST, CALL_UNIT, CALL_DATE, CALL_PUT, CALL_LIMIT, CALL_MONEY } from "./options-and-asymmetric-payoffs/viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import ExplainedFormula from "@/components/ui/explained-formula";
import OptionPayoffChart from "./OptionPayoffChart";
import ProtectivePutViz from "./options-and-asymmetric-payoffs/viz/ProtectivePutViz";
import RepeatedPremiumViz from "./options-and-asymmetric-payoffs/viz/RepeatedPremiumViz";

/** 공식 자료 확인: 2026-10-04. 별도 표시한 숫자 사례는 설명용 가정이다. */
export default function Article() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 불리할 때 거래하지 않아도 된다면 그 권리의 값은 얼마일까?</h2>
        <ShortExplainer spec={CALL_CHOICE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">선도 계약을 맺은 구매자는 약속한 날짜에 값이 내려도 정해 둔 가격을 내야 한다. 불리할 때 사지 않아도 되는 계약이라면 어떨까? 그런 선택권을 주는 사람은 상대에게 유리할 때 거래에 응해야 하므로 미리 대가를 요구한다.</p>
<p className="leading-8">선택할 수 있는 쪽과 약속을 지켜야 하는 쪽의 손익을 함께 계산해 보자. 예상한 방향으로 가격이 움직여도 처음에 낸 비용을 다 회수하지 못할 수 있다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">먼저 돈을 내는 쪽과 나중에 약속을 지킬 의무가 있는 쪽은 각각 누구일까?</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 매수자는 선택권을 얻고 매도자는 이행 의무를 진다</h2>
        <ShortExplainer spec={CALL_DUTY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">사는 사람은 선택권의 대가를 먼저 낸다. 파는 사람은 그 대가를 받고 매수자가 권리를 행사하면 약속한 값에 거래해야 한다. 계약을 관리하는 쪽은 매도자가 약속을 지킬 능력이 있는지 확인한다.</p>
<p className="leading-8">불리하면 거절할 수 있는 쪽과 거절할 수 없는 쪽은 손실 모양이 다르다. 이 차이를 보려면 처음 지급한 돈을 마지막 계산까지 가져가야 한다.</p>
        </div>
<FlowRail title="선택권이 만들어지는 경로" steps={[{"actor": "권리를 사는 사람", "movement": "처음에 대가를 낸다.", "receives": "나중에 거래를 선택"}, {"actor": "권리를 파는 사람", "movement": "대가를 받고 약속한다.", "receives": "요청받으면 이행"}, {"actor": "이행 관리자", "movement": "팔았던 사람의 지급 능력을 본다.", "receives": "담보와 결제 확인"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">주식을 100에 살 권리에 8을 지불하면 얼마부터 이익이 날까?</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 100에 살 권리를 8에 샀다면 어디서 본전을 찾을까?</h2>
        <ShortExplainer spec={CALL_COST} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">만기에 주식 한 단위를 100에 살 권리를 8에 샀다. 만기 주가가 90·100·108·120·200인 다섯 경우를 비교해 보자. 금액 단위는 같고 거래비용과 세금, 이자는 생략한 가정이다.</p>
<p className="leading-8">만기 주가가 120일 때 100에 주식을 사면 120짜리 주식을 손에 넣으니 행사 가치는 20이다. 처음에 낸 8을 빼면 순이익은 12가 된다. 주가가 90이면 권리를 쓰지 않고 처음 낸 8만 잃는다. 108이면 차액이 8이어서 본전이다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">주가가 올라도 비용을 회수하려면 넘어야 할 금액이 있다. 지급액을 결정하는 계약 조건을 살펴보자.</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 계약 단위가 바뀌면 받을 돈도 달라진다</h2>
        <ShortExplainer spec={CALL_UNIT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">계약에는 무엇을 얼마나 살 수 있는지, 얼마에 살지, 언제까지 선택할 수 있는지를 적는다. 마지막에 주식이 실제로 이동하는지 차액만 지급하는지도 정해야 한다.</p>
<p className="leading-8">한 주에 20의 차액이 생겼다면 100주짜리 계약의 차액은 2000이다. 지수 포인트로 표시한 가격에는 계약에서 정한 금액을 곱한다. 화면에 8이라고 적혀 있어도 곧바로 현금 8원으로 읽을 수는 없다.</p>
        </div>
<FlowRail title="선택권을 여는 세 질문" steps={[{"actor": "얼마에 바꾸나?", "movement": "약정가격 100을 적는다.", "receives": "유리한지 판단"}, {"actor": "언제까지인가?", "movement": "행사 가능한 날을 정한다.", "receives": "권리의 마지막 날"}, {"actor": "몇 단위인가?", "movement": "주식 수 또는 금액 승수를 정한다.", "receives": "전체 지급액 계산"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">계약 단위로 지급액을 계산했다면 만기까지 남은 시간과 매도자가 마련할 담보도 따져야 한다.</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 남은 기간이 매수자와 매도자에게 중요한 이유</h2>
        <ShortExplainer spec={CALL_DATE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">오늘 주가가 90이면 굳이 100에 살 이유가 없다. 그래도 만기까지 주가가 120으로 오를 가능성이 있다면 선택권에는 값이 붙을 수 있다. 만기가 지나면 더 기다릴 기회도 사라진다.</p>
<p className="leading-8">판매자는 8을 받아도 주가가 200이면 100의 차액을 감당해야 한다. 관리자가 이 사람의 자금과 보유 주식을 확인하는 이유다. 여러 번 작은 돈을 받았다고 이 의무가 사라지지는 않는다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">기다릴 기회와 거래에 응할 의무에는 각각 값이 따른다. 계약서에서는 이 조건을 어떻게 부를까?</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 살 권리는 콜, 팔 권리는 풋이다</h2>
        <ShortExplainer spec={CALL_PUT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">정한 가격에 살 권리를 콜(call), 팔 권리를 풋(put)이라고 한다. 권리를 살 때 내는 돈은 프리미엄이다. 계약에서 정한 거래가격을 행사가격, 마지막 날을 만기라고 부른다.</p>
<p className="leading-8">지금 행사할 수 있다고 보고 계산한 값이 내재가치다. 만기 전 프리미엄에서 이를 뺀 나머지를 시간가치라고 부른다. 만기까지 기다려야 행사할 수 있으면 유럽형, 그 전에 허용된 기간에도 행사할 수 있으면 미국형이라 한다. 명칭이 실제 거래 국가를 뜻하지는 않는다.</p>
<p className="leading-8">주가가 변할 때 옵션 가격이 얼마나 민감하게 움직이는지 나타내는 값을 델타라고 한다. 주가에 대한 델타의 민감도는 감마, 예상 변동성에 대한 옵션 가격의 민감도는 베가다. 오늘의 가격 변화와 만기 손익을 구분할 때 쓰는 용어다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">100에 사고팔기로 하고 권리 가격을 8로 정한 예에서 두 사람의 손익을 대조해 보자.</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 행사 가치 20에서 처음 낸 8을 빼야 순이익이 보인다</h2>
        <OptionPayoffChart />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">콜 매수자는 만기에 주가가 100보다 높아야 차액을 얻는다. 그 이하면 행사 가치는 0이다. 어느 경우든 처음 낸 8을 빼야 한다. 그래서 주가가 90이나 100이면 −8, 108이면 0, 120이면 12, 200이면 92가 남는다.</p>
<p className="leading-8">매도자는 정확히 반대다. 120일 때 받은 8에서 차액 20을 빼면 −12가 된다. 주식을 보유하지 않은 콜 매도자는 주가 상승에 따라 손실이 계속 커진다. 이미 주식을 가진 매도자는 주가 상승 이익과 옵션 손실을 합쳐야 하므로 위험 모양이 달라진다.</p>
        </div>
<ProtectivePutViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">행사가격 100인 풋을 8에 산 별도 사례에서 주가 90이면 행사 가치 10, 순이익 2이다. 100에 산 주식과 이 풋을 함께 보유하려면 총 108이 든다. 만기 자산 가치는 최소 100이므로 만기 순손익은 −8 아래로 떨어지지 않는다. 실제 비용과 행사 방식은 추가해야 한다.</p>
        </div>
<ExplainedFormula question="콜 매수자의 만기 순손익은 얼마일까?" idea="100보다 비싸질 때만 차액을 선택하고, 어느 경우든 먼저 낸 8을 뺀다." formula={String.raw`\Pi=\max(S_T-K,0)-c`} annotatedFormula={String.raw`\Pi=\max(S_T-K,0)-c`} operations={[{"expression": "\\max(S_T-K,0)", "annotation": "유리할 때만 행사한 차액"}, {"expression": "c", "annotation": "처음 낸 권리 가격"}]} terms={[{"symbol": "S_T", "name": "만기 가격", "description": "같은 단위의 90·108·120 등"}, {"symbol": "K", "name": "행사가격", "description": "사례의 100"}, {"symbol": "c", "name": "프리미엄", "description": "사례의 8"}]} interpretation="120을 넣으면 20−8=12이며 손익분기점은 108이다." assumptions={["만기까지 보유", "단위 1", "이자·세금·수수료 제외"]} />
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">매수자의 손실에 한도가 생기는 이유를 표준 주식옵션 설명에서 찾아보자.</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 옵션을 사면 불리한 가격에 거래하지 않아도 된다</h2>
        <ShortExplainer spec={CALL_LIMIT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">미국 옵션산업협의회(OIC)의 표준 주식옵션 설명에 따르면 매수자는 권리를 쓸지 선택할 수 있다. 시장에서 90에 살 수 있는 주식을 굳이 100에 사지 않아도 되므로 순손익은 −8 아래로 내려가지 않는다.</p>
<p className="leading-8">이 한도는 옵션 매수 자체의 손익이다. 행사 이후 생기는 주식 보유나 대출까지 무한히 보호해 주는 것은 아니다.</p>
        </div>
<SourceApplication source="OIC · Options Basics, Describing Equity Options" excerpt="the right, but not the obligation, to buy" application="90에서는 행사하지 않고 구입비 8만 잃는다. 120에서는 100에 살 권리의 차액 20을 얻어 구입비 차감 후 12가 남는다." />
<CitationBlock source="OIC · Options Basics, Describing Equity Options" citeKey={1} href="https://www.optionseducation.org/optionsoverview/options-basics">원문 위치: OIC · Options Basics, Describing Equity Options · 2026-10-04 확인. 예시의 금액은 별도 가정이다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">주가가 90일 때와 120일 때 행사 여부가 갈렸다. 이제 100주 단위 계약과 현금결제 계약의 차이를 비교한다.</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 같은 차액 20이 미국 주식옵션과 한국 지수옵션에서 얼마일까?</h2>
        <ShortExplainer spec={CALL_MONEY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">OIC가 설명하는 표준 미국 주식옵션은 보통 100주를 한 계약으로 묶는다. 사례의 수치를 달러로 읽으면 프리미엄 800달러를 내고, 120일 때 행사 가치 2000달러에서 이를 빼 1200달러를 얻는다. 조정된 계약은 단위가 다를 수 있다.</p>
<p className="leading-8">한국 KRX의 KOSPI 200 옵션은 유럽형 현금결제이며 공시된 승수는 포인트당 25만 원이다. 같은 차액 20포인트와 프리미엄 8포인트를 가정하면 500만−200만=300만 원이다. 실제 KOSPI 수준이나 호가로 해석하면 안 된다.</p>
<p className="leading-8">만기 전에 주가가 올라도 예상 변동성이 크게 내리면 옵션 가격이 떨어질 수 있다. 남은 시간도 짧아진다. 만기 손익 그래프로 오늘의 가격을 예측하기 어려운 이유다.</p>
        </div>
<SourceApplication source="KRX · KOSPI 200 Options, Final Settlement / Exercise Style" excerpt="European(exercisable only at expiration)" application="가정한 20포인트 행사 가치에 25만 원을 곱하면 500만 원이다. 프리미엄 8포인트의 200만 원을 빼 순손익은 300만 원이며 만기 전 임의 행사는 허용되지 않는 유형이다." />
<CitationBlock source="KRX · KOSPI 200 Options, Final Settlement / Exercise Style" citeKey={2} href="https://global.krx.co.kr/contents/GLB/02/0201/0201040202/GLB0201040202.jsp">원문 위치: KRX · KOSPI 200 Options, Final Settlement / Exercise Style · 2026-10-04 확인. 예시의 금액은 별도 가정이다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">계약 단위와 행사 시점을 반영하면 한 번의 손익을 계산할 수 있다. 이런 거래를 여러 번 되풀이하면 어떤 결과가 남을까?</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 작은 이익을 여러 번 내고도 한 번에 모두 잃을 수 있다</h2>
        <RepeatedPremiumViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">콜 매도자가 8씩 10번 벌어 80을 모았다. 그래도 만기 주가가 200인 거래에서 한 번 92를 잃으면 합계는 −12다. 매수자 역시 매번 8씩 내다 보면 큰 상승이 한 번 찾아와도 누적 비용을 회수하지 못할 수 있다. 이익과 손실이 날 확률과 금액을 함께 봐야 한다.</p>
<p className="leading-8">만기 전에도 매도자는 담보를 추가로 내거나 조기 행사에 따른 배정을 받을 수 있다. 실제 계약 승수·행사 방식·결제 시점과 다른 보유 자산을 합쳐 판단해야 한다. 옵션의 의미는 손익을 원하는 모양으로 바꾸는 데 있고, 위험을 공짜로 지우는 데 있지 않다.</p>
        </div>

        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">아래 사례에서 한 번 주가 방향을 맞힌 결과와 거래를 반복한 뒤의 손익을 구별해 보자.</p>
        <ReviewPrompts questions={["100에 살 권리를 8에 샀다면 주가 105에서 주가 방향을 맞히고도 왜 손실을 볼까? (답: 7절)", "같은 차액 20이 미국 주식옵션과 KRX 지수옵션에서 왜 다른 현금이 될까? (답: 9절)", "8을 열 번 받은 뒤 한 번 92를 잃으면 합계는 얼마일까? (답: 10절)"]} />
      </section>
    </div>
  );
}
