import ShortExplainer from "@/components/viz/ShortExplainer";
import { COVER_NAV, COVER_SALE, COVER_DOWN, COVER_SPEND, COVER_GIVE, COVER_MAX, COVER_HALF } from "./covered-calls-and-income-funds/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import CoveredCallPayoffChart from "./CoveredCallPayoffChart";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import ExplainedFormula from "@/components/ui/explained-formula";
import CoveredCallPayoffViz from "./covered-calls-and-income-funds/viz/CoveredCallPayoffViz";
import DistributionSourceViz from "./covered-calls-and-income-funds/viz/DistributionSourceViz";
import NavDecayDistributionViz from "./covered-calls-and-income-funds/viz/NavDecayDistributionViz";
import NetCashFxViz from "./covered-calls-and-income-funds/viz/NetCashFxViz";
import SellRatioViz from "./covered-calls-and-income-funds/viz/SellRatioViz";
import StrikePositionViz from "./covered-calls-and-income-funds/viz/StrikePositionViz";

/** 공식 자료 확인: 2026-10-04. 별도 표시한 숫자 사례는 설명용 가정이다. */
export default function Article() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 분배금을 받고도 재산이 줄어드는 이유</h2>
        <ShortExplainer spec={COVER_NAV} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">매달 현금을 지급한다는 펀드가 있다. 보유한 주식에서 나오는 배당으로는 그 금액을 채울 수 없다면 나머지 돈은 어디서 왔을까? 나중에 주가가 오를 때 챙길 이익의 일부를 다른 사람에게 넘기고 미리 돈을 받았을 수도 있다.</p>
<p className="leading-8">주식만 보유한 경우와 주식을 보유하면서 나중에 팔 가격을 약속하고 돈을 받은 경우를 비교해 보자. 받은 현금과 남은 재산을 합쳐야 실제 이익을 알 수 있다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">주식을 가진 사람이 지금 돈을 받으면 나중에는 어떤 의무를 질까?</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 주식을 가진 사람이 판 권리는 무엇일까?</h2>
        <ShortExplainer spec={COVER_SALE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">주식을 가진 사람이 미리 정한 값에 주식을 팔겠다고 약속한다. 상대는 그 값에 살지 스스로 고를 수 있어 대가를 먼저 낸다. 주가가 크게 오르면 시장보다 싼 약정가격에 살 이유가 생긴다.</p>
<p className="leading-8">주식을 가진 쪽은 가격이 떨어져도 하락분을 대신 갚아 달라고 할 수 없다. 미리 받은 돈만큼은 버틸 수 있지만 그 이상 내려가면 자기 재산이 줄어든다.</p>
        </div>
<FlowRail title="현재 현금과 미래 판매 의무의 교환" steps={[{"actor": "주식을 가진 사람", "movement": "주식을 보유하고 정한 값의 판매를 약속한다.", "receives": "미리 받은 현금"}, {"actor": "선택권을 사는 사람", "movement": "대가를 먼저 내고 나중에 구매 여부를 고른다.", "receives": "약정가격으로 살 권리"}, {"actor": "만기의 주가", "movement": "실제 가격과 약속한 값을 비교한다.", "receives": "주식 유지 또는 약속 이행"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">주가가 내리면 먼저 받은 돈으로 손실을 얼마나 메울 수 있을까?</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 100달러에 산 주식 100주를 105달러에 넘기기로 했다</h2>
        <ShortExplainer spec={COVER_DOWN} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">주당 100달러인 주식 100주를 1만 달러에 샀다. 이 주식을 한 달 뒤 주당 105달러에 100주 살 수 있는 권리를 상대에게 팔아 주당 3달러, 총 300달러를 받았다. 주식 수에 맞춘 계약 하나를 만기까지 보유한다고 하자. 가격은 모두 설명용 가정이며 세금과 배당, 비용, 이자는 뺐다.</p>
<p className="leading-8">한 달 뒤 주가가 90달러라면 상대는 시장에서 더 싸게 살 수 있다. 권리를 쓰지 않으면 내 주식 가치는 9000달러이고 받은 현금은 300달러다. 합계 9300달러이므로 처음 낸 1만 달러보다 700달러 적는다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">현금 300달러를 받고도 전체로는 700달러를 잃었다. 반대로 주가가 오를 때는 얼마를 벌 수 있을까?</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 주식과 콜 매도의 손익을 따로 계산한다</h2>
        <CoveredCallPayoffViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">주식 한 주의 손익은 만기 주가에서 매수가 100달러를 뺀 값이다. 콜을 팔아 주당 3달러를 받았다. 만기 주가가 105달러보다 높으면 초과분을 상대에게 넘긴다. 두 거래의 손익을 더한 뒤 100주를 곱하면 전체 손익이 나온다.</p>
<p className="leading-8">주가 120달러에서 주식만 보면 주당 20달러 이익이다. 그러나 105달러에 넘기기로 했으므로 주당 15달러의 상승분은 상대에게 간다. 받은 3달러까지 더해 내 몫은 주당 8달러다.</p>
        </div>
<FlowRail title="100주 손익을 계산하는 순서" steps={[{"actor": "주식 장부", "movement": "120−100=20달러다.", "receives": "주당 주가 변화"}, {"actor": "판매 약속 장부", "movement": "3−(120−105)=−12달러다.", "receives": "받은 돈에서 넘긴 상승분 차감"}, {"actor": "두 장부 합산", "movement": "(20−12)×100=800달러다.", "receives": "전체 손익"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">주식에서 번 20달러 가운데 15달러를 넘기기로 한 이유는 무엇일까?</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 지금 받는 현금과 나중에 포기할 주가 상승분</h2>
        <ShortExplainer spec={COVER_SPEND} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">주가가 한동안 100달러 부근에 머문다면 주식만 보유했을 때보다 먼저 받은 300달러만큼 유리하다. 애초에 105달러에 팔 의향이 있었던 사람이라면 이런 조건을 받아들일 수 있다. 다만 그 가격에 다음 달에도 만족할지는 모른다.</p>
<p className="leading-8">300달러를 받자마자 모두 생활비로 쓰면 계좌에는 주가 하락을 메울 현금이 남지 않는다. 현금이 필요하다는 목적과 원금을 지키려는 목적은 각각 확인해야 한다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">현금이 들어오는 이유와 그 대가로 포기한 상승분을 확인했다. 이 전략의 이름에서 무엇을 알 수 있을까?</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 커버드콜로 주가 하락을 얼마나 만회할 수 있을까?</h2>
        <ShortExplainer spec={COVER_GIVE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">정해진 가격에 살 권리가 콜옵션이다. 그 권리를 판 사람을 콜 매도자라고 한다. 보유한 주식 수에 맞춰 콜을 파는 전략이 커버드콜이다. 여기서 covered는 주식을 넘겨줄 준비가 돼 있다는 뜻이다. 주가 하락에 따른 손실을 전부 막아 주지는 않는다.</p>
<p className="leading-8">105달러는 행사가격이고 먼저 받은 3달러는 프리미엄이다. 옵션 한 계약이 주식 몇 주에 해당하는지를 계약 승수로 확인한다. 미국의 표준 개별주식 옵션은 보통 100주지만 기업행사로 조정된 계약과 지수 옵션은 명세가 다르다.</p>
<p className="leading-8">커버드콜을 운용하는 펀드도 있다. 펀드가 투자자에게 나눠 주는 돈을 분배금이라고 한다. 남은 자산에서 부채를 뺀 값이 순자산가치(NAV)다. 펀드 지분과 거래가격의 차이는 <Link to="/finance/markets/funds-etfs-and-etns">ETF와 ETN을 비교한 글</Link>에서 살펴볼 수 있다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">콜과 주식의 수량을 맞췄으니 같은 100주를 세 가지 만기 가격으로 계산해 보자.</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 주가 90·103·120달러에서 손익이 −700·600·800달러로 갈린다</h2>
        <CoveredCallPayoffChart />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">주가가 90달러로 내리면 주식 손실 1000달러에서 프리미엄 300달러를 만회해 손익은 −700달러다. 103달러에서 만기를 맞아 상대가 권리를 행사하지 않는다고 가정하자. 주식 이익 300달러와 프리미엄 300달러를 합쳐 600달러를 번다.</p>
<p className="leading-8">120달러에서는 주식 100주를 105달러에 넘겨 1만500달러를 받고 이미 받은 300달러를 더한다. 최초 1만 달러를 빼면 이익은 800달러다. 주식만 보유했다면 2000달러 이익이므로 커버드콜은 1200달러 적는다.</p>
<p className="leading-8">손익이 0인 주가는 97달러다. 최대 이익은 800달러지만 주가가 0이면 받은 300달러만 남아 9700달러를 잃는다. 처음 주식대금 1만 달러를 분모로 한 수익률은 −7%·6%·8%이다. 순현금 투입 9700달러를 분모로 쓰는 표와 혼동하지 않아야 한다.</p>
<p className="leading-8">같은 기간 펀드 한 좌의 처음 NAV는 100이고 마지막 NAV는 88이라고 하자. 중간에 받은 분배금은 12이다. 재투자하지 않은 단순 총수익률은 (88+12−100)÷100=0%이다. 분배금 12만 보고 12%를 벌었다고 할 수 없다. 다른 변화 없이 NAV 100에서 3을 지급해도 마찬가지이다. 지급 후 NAV 97과 현금 3이 남는다.</p>
        </div>
<ExplainedFormula question="105달러 위로 올라가도 왜 이익이 더 늘지 않을까?" idea="주식 가격 변화에 먼저 받은 돈을 더하고 상대에게 넘길 상승분을 뺀다." formula={String.raw`\Pi(S)=100\left[S-100+3-\max(S-105,0)\right]`}
            mobileFormula={String.raw`\begin{aligned}\Pi(S)&=100\big[S-100+3\\&\quad-\max(S-105,0)\big]\end{aligned}`} annotatedFormula={String.raw`\Pi(S)=100\left[S-100+3-\max(S-105,0)\right]`} operations={[{"expression": "S-100", "annotation": "주당 주식 손익"}, {"expression": "\\max(S-105,0)", "annotation": "주당 상대에게 넘기는 상승분"}, {"expression": "100", "annotation": "같은 손익을 받는 주식 수"}]} terms={[{"symbol": "S", "name": "만기 주가", "description": "달러/주"}, {"symbol": "\\Pi", "name": "전체 순손익", "description": "달러, 초기 주식대금 대비"}]} interpretation="S=120이면 100×(20+3−15)=800달러다. S=90이면 100×(−10+3)=−700달러다." assumptions={["한 달 만기까지 100주와 대응하는 콜을 그대로 보유한다.", "세금·보수·배당·차입비용을 제외한다.", "실물 인도와 같은 경제적 손익을 계산하며 만기 전 시가를 나타내지 않는다."]} />

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">주식과 현금을 더해 구한 이익의 한도를 옵션산업협의회의 공식 설명과 비교해 보자.</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 최대 이익을 구하는 식에 105·100·3을 넣는다</h2>
        <ShortExplainer spec={COVER_MAX} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">OCC가 운영하는 OIC는 최대 이익을 구할 때 행사가격에서 매수가격을 빼고 프리미엄을 더한다. 주당 105−100+3=8달러이고 100주라면 800달러다. 보유한 주식과 콜이 가리키는 종목과 수량이 일치한다는 전제다.</p>
<p className="leading-8">개별주식의 미국형 옵션은 만기 전에도 행사될 수 있다. 특히 배당락 전 조기 배정으로 주식을 넘기면 기대한 배당을 못 받을 수 있다. 콜을 먼저 되사는 비용도 만기 손익과 다르므로 300달러를 받았다는 사실만으로 거래가 끝난 것은 아니다. 기존 콜을 되사고 새 콜을 파는 경우에도 앞 계약의 손익은 남는다. Fidelity가 공개한 OIC 강사의 강의록도 계약 교체를 기존 포지션의 종료와 새 포지션의 개시로 나누어 설명한다.</p>
        </div>
<SourceApplication source="OIC · Covered Call, Maximum Gain" excerpt="Strike price - stock purchase price + premium received" application="105−100+3=8달러/주, 100주이면 800달러다. 주가가 120이 되어도 같은 상한에 걸린다." />
<CitationBlock source="OIC · Covered Call, Maximum Gain" citeKey={1} href="https://www.optionseducation.org/strategies/all-strategies/covered-call-buy-write">원문 위치: OIC · Covered Call, Maximum Gain · 2026-10-04 확인. 예시의 금액은 별도 가정이다.</CitationBlock>
<CitationBlock source="Fidelity/OIC · Exercise and Assignment, transcript pp.6–7, 17" citeKey={9} href="https://www.fidelity.com/bin-public/060_www_fidelity_com/documents/learning-center/Exercise_an_%20assignment_TRANSCRIPT.pdf">공식 강의록에서 조기 행사와 기존 계약 종료·새 계약 개시를 확인한다.</CitationBlock>
<CitationBlock source="OIC · The Covered Call Options Strategy, YouTube" citeKey={10} href="https://www.youtube.com/watch?v=5fRa78w8f0k">영상 설명의 장 구분: 4:31 기본 사례, 35:33 주가 하락, 40:38 주가 상승, 48:15 흔한 오해. 이 글의 계약 판단은 위 공식 문서와 공개 강의록으로 대조했다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">주식 수와 콜의 수량이 맞으면 최대 이익은 800달러다. 실제 펀드가 어떤 조건으로 옵션을 파는지도 살펴보자.</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 실제 ETF에서 콜 매도 비율과 만기, 분배 재원을 찾는다</h2>
        <ShortExplainer spec={COVER_HALF} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">미국 QYLD의 2026년 3월 1일 요약설명서에 따르면 이 펀드는 여러 주식과 한 달 만기 지수 콜을 결합한다. 콜 행사가격은 대개 현재 지수와 같거나 그보다 높다(“generally at or above the prevailing market price”). 만기 하루 전에는 거래량가중평균가격으로 콜 거래를 끝낸다. 옵션의 결제 방식은 현금결제이며 행사일은 만기일이다.</p>
<p className="leading-8">따라서 예시의 개별주식 100주가 조기 배정되는 경로를 그대로 옮길 수 없다. 아래 만기 정산 문구에 예시를 경제적으로 대응시키면 120에서 지수 콜 정산 부담은 단위당 15이다.</p>
<StrikePositionViz />
<p className="leading-8">행사가를 현재 가격 부근에 놓는 방식은 등가격(ATM)이다. 행사가를 더 위에 놓는 방식은 외가격(OTM)이다. 같은 만기·변동성 등 조건에서 105보다 높은 행사가를 고른다고 하자. 보통 받은 프리미엄은 줄고 보유자가 남길 상승 구간은 늘어난다. 만기까지 남은 날이 0인 옵션을 쓰는 0DTE 방식은 하루마다 이 경계를 다시 정한다. 짧은 만기에는 작은 가격 변화로 의무가 빠르게 변하고 거래비용도 누적된다.</p>
<SellRatioViz />
<p className="leading-8">매도 비율도 손익을 바꾼다. 200주에 100주분 콜 하나만 팔면 50%이다. 예시를 주당으로 환산하면 받은 돈은 1.5달러이고 주가 120에서 전체 주식 한 주당 20−7.5+1.5=14달러가 남는다. 100% 매도의 8달러보다 상승 참여가 크다. 보유량보다 더 많이 팔면 초과 수량은 주식으로 덮이지 않는다. 서로 다른 주식과 지수를 결합하면 가격 차이도 남는다.</p>
<p className="leading-8">펀드 설명서에 나온 비율은 무엇을 기준으로 했을까? QYLD 요약설명서(2026-03-01)의 “at least 80%”는 총자산 중 기초지수인 Cboe NASDAQ-100 BuyWrite V2 지수 구성 증권에 투자하는 비율의 하한이다. 이 80% 정책은 주주에게 60일 전에 서면으로 통지하면 바꿀 수 있다.</p>
<p className="leading-8">펀드가 주식을 직접 보유하는 대신 스왑이나 주가연계 채무인 ELN을 이용할 수도 있다. JEPI(JPMorgan Equity Premium Income ETF)의 2026년 8월 31일 팩트시트는 ELN의 유동성 위험과 신용·상대방 위험을 적는다. 기초지수가 올라도 채무를 갚을 상대가 지급하지 못하면 약정 성과를 다 받지 못할 수 있다. 같은 QYLD 이름의 유럽 UCITS 상품은 공식 페이지에서 합성 운용을 명시하므로 미국판의 법적 구조와 구별한다.</p>
<DistributionSourceViz />
<p className="leading-8">QYLD의 2026년 9월 24일 19a 공시를 당시 확인한 기록에 따르면 주당 분배금 0.1767달러는 순투자소득 0.0022달러와 자본환급 추정액 0.1745달러로 나뉜다. 잠정 분류이므로 최종 세무 신고 자료로 쓸 수 없다. 자본환급이라는 이름만으로 투자 손실을 알 수도 없다. 7절의 NAV 100→88과 분배금 12 사례처럼 남은 자산과 받은 돈을 합쳐 실제 성과를 계산한다.</p>
        </div>
<SourceApplication source="QYLD · 2026 Summary Prospectus, Principal Investment Strategies" excerpt="be settled in cash" application="같은 100 단위·행사가105·만기120 가정에서는 초과15×100=1500달러를 현금으로 정산한다. 실제 QYLD는 지수 계약 승수와 만기 전 청산 규칙을 쓴다." />
<CitationBlock source="QYLD · 2026 Summary Prospectus, Principal Investment Strategies" citeKey={2} href="https://www.sec.gov/Archives/edgar/data/1432353/000143235326000239/a497knasdaq100coveredcall.htm">원문 위치: QYLD · 2026 Summary Prospectus, Principal Investment Strategies · 2026-10-04 확인. 예시의 금액은 별도 가정이다.</CitationBlock><SourceApplication source="QYLD · 19a Notice, 2026-09-24" excerpt="only estimates" application="당시 공시 기록의 0.0022+0.1745=0.1767은 분배 재원의 추정 분류이다. NAV100→88·분배12의 가정에서는 분류와 별도로 총수익0%를 계산한다." />
<CitationBlock source="QYLD · 19a Notice, 2026-09-24" citeKey={3} href="https://assets.globalxetfs.com/funds/tax_supplements/QYLD_Form-19a_09242026.docx">원문 위치: QYLD · 19a Notice, 2026-09-24 · 2026-10-04에 확인한 기록을 인용했다. 현재 같은 주소의 파일에는 다른 달의 지급분이 실려 있어 당시 수치를 다시 확인할 수 없다. 별도 계산 예시는 가정이다.</CitationBlock><CitationBlock source="J.P. Morgan · JPMorgan Equity Premium Income ETF (JEPI) Fact Sheet, 2026-08-31, Risk Summary" citeKey={4} href="https://am.jpmorgan.com/content/dam/jpm-am-aem/americas/us/en/literature/fact-sheet/etfs/FS-JEPI.PDF">“Investments in Equity-Linked Notes (ELNs) are subject to liquidity risk, which may make ELNs difficult to sell and value. … Since ELNs are in note form, they are subject to certain debt securities risks, such as credit or counterparty risk.” · 2026-10-09 원문 확인. 이전 링크(fs-epi-c.pdf)는 같은 전략의 뮤추얼펀드(JEPAX 등) 팩트시트라 ETF 팩트시트로 바꿨다.</CitationBlock><CitationBlock source="Global X Europe · QYLD UCITS, synthetic strategy" citeKey={5} href="https://globalxetfs.eu/funds/qyld">Global X Europe · QYLD UCITS, synthetic strategy</CitationBlock><CitationBlock source="Global X · QYLD 펀드 페이지(미국 상장)" citeKey={6} href="https://www.globalxetfs.com/funds/qyld">펀드 페이지에는 분배율(Distribution Rate)·30일 SEC 수익률 등 수치만 있고 정의 문구는 없다. 정의가 실릴 팩트시트 PDF는 자동 조회가 막혀(403) 2026-10-09 현재 대조하지 못했다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">펀드가 공시한 분배금의 재원을 확인했으니 세금과 환율을 반영해 투자자에게 남는 돈을 계산할 차례다.</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 분배금에 세금과 환율을 반영하면 얼마가 남을까?</h2>
        <NetCashFxViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">주가가 90달러까지 내린 뒤 낮아진 주가에 맞춰 콜을 새로 팔았다고 하자. 반등하더라도 낮은 가격부터 상승분을 넘겨야 할 수 있다. 매달 받은 프리미엄을 더하면 예전 고점까지 손실을 회복한다고 단정할 수는 없다. 같은 분배정책에서도 변동성과 남은 기간에 따라 프리미엄은 달라진다.</p>

<p className="leading-8">세전 분배금 300달러에 설명용 세금 45달러와 거래비용 5달러를 가정하면 현금은 250달러다. 이 세금은 특정 국가의 실제 적용세율이 아니다. 펀드 NAV와 공시 성과에 이미 반영된 운용보수를 투자자 계산에서 다시 빼면 비용을 중복 집계한다. 원화 총수익은 환율도 곱해야 한다. 달러 자산 총수익이 8%이고 달러당 원화가 10% 하락하면 비용 전 원화 수익은 1.08×0.90−1=−2.8%이다.</p>
<p className="leading-8">미국 원천소득의 외국인 원천징수는 소득 분류와 조세조약, W-8BEN 등 서류에 따라 달라진다. 미국의 자본환급 분류를 한국 거주자의 비과세 판정으로 복사해서는 안 된다. 한국에서는 해외상장 상품 직접 보유와 국내 설정 펀드, 일반계좌와 연금계좌의 과세를 구분한다. 국세청의 국내 펀드 외국납부세액공제 안내도 적용 대상을 국내 설정 펀드 등으로 정하고 있다.</p>
<NavDecayDistributionViz />
<p className="leading-8">한국에서는 종목명에 붙은 숫자를 같은 방식으로 다시 계산해야 한다. 1만 원짜리 커버드콜 ETF가 매달 그달 NAV의 1%를 분배하고 NAV는 매달 5%씩 내린다고 가정하자. 분배금은 1월 100원, 2월 95원, 12월 57원으로 함께 줄고, 열두 달 합계는 연 12%로 보이는 1,200원이 아니라 919원이다.</p>
<p className="leading-8">이 표는 금융감독원이 2024년 7월 26일 배포한 소비자경보(주의 등급, 2024-26호)에 실린 사례다. 경보는 종목명의 분배율을 운용사가 제시하는 목표로 보고, 사전에 약정된 확정적 수익이 아니라고 적었다.</p>
<p className="leading-8">같은 경보는 분배율이 분배기준일 NAV 대비 분배금이라 투자원금과 무관하다고 덧붙였다. 종목명의 “프리미엄”은 콜옵션을 팔고 받는 옵션 프리미엄일 뿐 우수한 상품이라는 뜻이 아니라는 점도 밝혔다.</p>
<p className="leading-8">두 달 뒤에는 어떤 이름으로 바뀌었을까? 2024년 9월 25일부터 ‘TIGER 미국배당+3%프리미엄다우존스’는 ‘TIGER 미국배당다우존스타겟커버드콜1호’가 되었고, ‘Kodex 미국30년국채+12%프리미엄(합성 H)’는 ‘Kodex 미국30년국채타겟커버드콜(합성 H)’가 되었다. 미래에셋자산운용은 9종, 삼성자산운용은 5종의 상장명에서 ‘+N%프리미엄’을 빼고 그 자리에 ‘타겟커버드콜’을 넣었다.</p>
<p className="leading-8">미래에셋자산운용의 2024년 9월 19일 공지는 변경 사유를 “커버드콜 ETF 목표분배수익률, 수익구조 등 투자에 있어 투자자 오인발생 가능성을 고려, 상장명 명칭 변경을 통해 투자자 보호를 강화하고자 함”이라 적었다. 기존 운용 전략과 타겟 분배율은 변함이 없다고도 덧붙였다.</p>
<p className="leading-8">이름에서 숫자만 사라졌고 분배 목표는 남았으므로 위 919원 계산은 새 이름에도 그대로 적용된다. 감독당국이 운용사에 보낸 요구 문서 자체는 확인하지 못했고, 여기서는 두 운용사의 공지(한국 관할, 2026-10-10 확인)를 기준으로 적었다.</p>
<p className="leading-8">상품 두 개의 성과를 비교한다면 보유 기간과 분배금 재투자 여부를 같게 두고 NAV나 체결가격이 어떻게 변했는지 확인한다. 콜을 얼마나 팔았는지, 행사가격은 얼마이며 계약 상대가 누구인지까지 살펴야 매달 받은 돈의 출처를 알 수 있다.</p>
        </div>
<CitationBlock source="IRS · Publication 515 (2026), Withholding on Specific Income" citeKey={7} href="https://www.irs.gov/publications/p515">IRS · Publication 515 (2026), Withholding on Specific Income</CitationBlock><CitationBlock source="국세청 · 2026 펀드 외국납부세액공제 안내" citeKey={8} href="https://s.nts.go.kr/nts/na/ntt/selectNttInfo.do?mi=2201&nttSn=1350542">국세청 · 2026 펀드 외국납부세액공제 안내</CitationBlock><CitationBlock source="금융감독원 · 커버드콜 ETF 명칭 및 수익구조에 대한 소비자 경보(주의) 발령 (소비자경보 2024-26호, 2024-07-26 배포)" citeKey={11} href="https://www.fss.or.kr/fss/bbs/B0000188/view.do?nttId=137396&menuNo=200218">“커버드콜 ETF 종목명에 기재된 분배율은 운용사가 제시하는 목표 분배율을 의미할 뿐, 사전에 약정된 확정분배율이 아님에 유의”, “커버드콜 ETF 종목명의 ‘프리미엄’은 옵션 프리미엄을 의미할 뿐, 사전적 의미의 ‘고급스럽고, 좋은’ 상품을 의미하는 것이 아님”(‘3. 투자자 유의사항’ ①·②). 919원 표도 같은 ①의 사례(매월 NAV 5% 하락·매월 NAV 1% 분배 가정). 한국 관할. 2026-10-12 금감원 보도자료 게시물과 첨부 HWP 본문으로 대조했다(보도 2024-07-29 조간, 배포 2024-07-26).</CitationBlock><CitationBlock source="미래에셋자산운용 · 커버드콜 월배당 ETF 9종 명칭 변경 사전 안내의 건 (TIGER ETF 공지사항, 2024-09-19)" citeKey={12} href="https://investments.miraeasset.com/tigeretf/ko/customer/notice/view.do?detailsKey=557">“2. 효력 발생일 : 2024년 9월 25일”, “3. 변경 사유 : 커버드콜 ETF 목표분배수익률, 수익구조 등 투자에 있어 투자자 오인발생 가능성을 고려, 상장명 명칭 변경을 통해 투자자 보호를 강화하고자 함”, “기존의 ETF 운용 전략 및 타겟 분배율은 변함이 없는 점 참고 부탁 드리며”. 변경 전·후 9종 표(예: TIGER 미국배당+3%프리미엄다우존스 → TIGER 미국배당다우존스타겟커버드콜1호). 한국 관할, 2026-10-10 원문 확인. 운용사 공지이며 감독당국의 요구 문서 자체는 확인하지 못했다.</CitationBlock><CitationBlock source="삼성자산운용 · Kodex ETF 5종 명칭 변경 안내 (Kodex 공지사항, 2024-09-23)" citeKey={13} href="https://www.samsungfund.com/etf/lounge/notice-view.do?no=62474">“2024년 9월 25일부로 Kodex ETF 5종의 펀드명 변경 사항이 있어 아래와 같이 공지드립니다.”, 사유 “투자전략 인지 제고를 위한 종목명 변경”, 표 2번 “481060 Kodex 미국30년국채+12%프리미엄(합성 H) → Kodex 미국30년국채타겟커버드콜(합성 H)” 등 5종. 같은 운용사의 규약 변경 공시(2024-09-25, 효력발생일 2024-09-25)도 같은 명칭 변경을 적는다. 한국 관할, 2026-10-10 원문 확인.</CitationBlock>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">매달 현금을 받는 것과 재산이 늘어나는 것은 어떻게 다를까? 아래에서 주식 100주의 손익을 다시 계산해 보자.</p>
        <ReviewPrompts questions={["100주를 주당 100에 사고 행사가 105인 콜을 팔아 프리미엄 3을 받았다. 만기 주가가 90·103·120이면 손익은 각각 얼마일까? (답: 7절)", "NAV가 100에서 88이 되고 분배금 12를 받았다면 왜 총수익은 12%가 아닐까? (답: 7절)", "200주에 100주분 콜 하나를 팔면 주가 120에서 주당 손익이 왜 14달러일까? (답: 9절)"]} />
      </section>
    </div>
  );
}
