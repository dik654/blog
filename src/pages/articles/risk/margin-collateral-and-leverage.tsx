import ShortExplainer from "@/components/viz/ShortExplainer";
import { COLLAT_TODAY, COLLAT_DAILY, COLLAT_LIMIT, COLLAT_TERMS, COLLAT_US } from "./margin-collateral-and-leverage/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import CaseLedgerViz from "./margin-collateral-and-leverage/viz/CaseLedgerViz";
import CureOptionsViz from "./margin-collateral-and-leverage/viz/CureOptionsViz";
import FundingLoopViz from "./margin-collateral-and-leverage/viz/FundingLoopViz";
import FuturesRestoreViz from "./margin-collateral-and-leverage/viz/FuturesRestoreViz";
import RatioCutViz from "./margin-collateral-and-leverage/viz/RatioCutViz";

/** 공식 자료 확인: 2026-10-04. 별도 표시한 숫자 사례는 설명용 가정이다. */
export default function Article() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 가격이 회복되기 전에 오늘 갚을 돈부터 마련해야 한다</h2>
        <ShortExplainer spec={COLLAT_TODAY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">빚을 내서 산 자산의 가격이 언젠가 회복되더라도 그때까지 자산을 보유할 수 있을까? 돈을 빌려준 쪽이 오늘 일부를 갚으라고 하면 지금 쓸 돈이 필요하다. 나중에 볼 손익과 오늘 돈을 낼 능력은 따로 살펴야 한다.</p>
<p className="leading-8">가격이 내려가면 누구의 몫이 먼저 줄고 계약을 유지하려면 얼마를 더 내야 하는지 계산해 보자. 여러 사람이 동시에 자산을 팔 때 담보가 더 부족해지는 과정도 살핀다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">먼저 대출자가 무엇을 보고 돈을 더 내라고 하는지 살펴보자.</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 대출자는 매일 자산 가치와 빚을 비교한다</h2>
        <ShortExplainer spec={COLLAT_DAILY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">투자자는 자기 돈에 빌린 돈을 더해 자산을 산다. 대출자는 담보로 잡은 자산을 팔아 빌려준 돈을 받을 수 있을지 따진다. 가격이 내려 계약에서 정한 여유가 부족해지면 투자자가 돈이나 자산을 더 넣어야 한다.</p>
<p className="leading-8">추가할 돈이 없으면 자산을 팔아 빚부터 줄인다. 급한 매물이 많아지면 팔 가격이 더 나빠질 수 있고, 다른 투자자의 장부에도 같은 부담이 생긴다.</p>
        </div>
<FlowRail title="가격이 내릴 때 현금이 필요한 이유" steps={[{"actor": "투자자", "movement": "자기 돈과 빌린 돈으로 자산을 산다.", "receives": "가격 변화에 따른 자기 몫"}, {"actor": "대출자", "movement": "처분 가치와 빚을 비교한다.", "receives": "부족하면 추가 지급 요구"}, {"actor": "매수자들", "movement": "급한 매물을 현재 가격에 산다.", "receives": "새 가격이 다른 장부로 전달"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">100억 원에 산 자산이 하락했을 때 추가 납입과 매도가 어떻게 이어지는지 계산해 보자.</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 자산이 100억 원에서 90억 원으로 줄면 자기 몫은 절반이 된다</h2>
        <CaseLedgerViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">자기 돈 20억 원과 빌린 돈 80억 원으로 100억 원짜리 자산을 산 사례다. 계약상 대출 잔액이 자산 가치의 80%를 넘을 수 없다고 가정한다. 특정 국가의 주식 신용거래에 실제 적용하는 비율은 아니다.</p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">자산이 90억 원으로 내려도 빚은 80억 원이다. 남는 자기 몫은 10억 원으로 줄어든다. 계약상 대출 허용액은 90×80%=72억 원이므로 8억 원을 갚거나 그에 맞는 추가 자산을 넣어야 한다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">자기 몫은 10억 원인데도 왜 8억 원을 갚아야 할까?</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 자기 몫이 남아 있어도 담보는 부족할 수 있다</h2>
        <ShortExplainer spec={COLLAT_LIMIT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">손익 장부에서는 자산에서 빚을 빼 투자자 몫을 구한다. 계약을 유지할 수 있는지 확인할 때는 대출자가 인정한 자산 가치에 허용 비율을 곱해 한도를 구하고 빚과 비교한다. 자기 몫이 남았어도 빚이 한도를 넘을 수 있다.</p>
<p className="leading-8">90억 원에서 80억 원을 빼면 10억 원이 남는다. 이 계약에서 자산이 90억 원이면 대출자는 72억 원까지만 빌려준다. 나머지 8억 원을 언제까지 갚아야 하느냐에 따라 투자자가 자금을 마련할 시간도 달라진다.</p>
        </div>
<FlowRail title="두 장부에서 묻는 질문" steps={[{"actor": "내 몫은 얼마인가?", "movement": "자산 90에서 빚 80을 뺀다.", "receives": "10억 원"}, {"actor": "얼마까지 빌려주나?", "movement": "인정 가치 90의 80%를 계산한다.", "receives": "72억 원"}, {"actor": "오늘 얼마가 부족한가?", "movement": "빚 80과 한도 72를 비교한다.", "receives": "8억 원"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">대출자는 왜 담보 가치 전액을 빌려주지 않을까?</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 담보를 팔기까지 가격이 더 내릴 수 있어 대출 한도를 둔다</h2>
        <RatioCutViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">투자자가 빚을 못 갚더라도 대출자가 그 자리에서 담보를 현재 가격에 팔 수 있다는 보장은 없다. 채무불이행을 확인하고 담보를 파는 사이에 가격이 더 떨어지거나 수수료가 들 수 있다. 이 비용에 대비해 대출자는 담보 가치의 일부를 남겨 둔다.</p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">그 여유가 시장 불안 때 커지면 가격이 그대로여도 대출 한도가 줄어든다. 90억 원 자산의 허용 비율을 80%에서 70%로 낮춘다고 가정한다. 한도가 72억 원에서 63억 원으로 줄어 추가 부담이 더 커진다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">가격이 그대로여도 대출 조건이 달라지면 추가 납입이 필요할 수 있다. 이때 담보와 증거금은 어떤 역할을 할까?</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 레버리지와 담보 여력은 무엇을 나타낼까?</h2>
        <ShortExplainer spec={COLLAT_TERMS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">빚을 내서 자기 돈보다 큰 규모의 자산을 보유하는 것이 레버리지다. <Link to="/finance/markets/equity-claims-and-valuation#leverage">주식의 자본구조</Link>에서 본 것처럼 손실도 커질 수 있다. 빚을 갚지 못할 때 대출자가 처분해 돈을 회수할 수 있는 자산이 담보다.</p>
<p className="leading-8">담보 가치 중 대출자가 인정하지 않는 비율을 헤어컷이라고 한다. 담보 여력은 인정받은 담보 가치에서 계약이 요구하는 금액을 뺀 여유다. 계약 이행을 위해 미리 맡긴 돈은 증거금이다. 선물의 가격 변화로 날마다 주고받는 정산액과 처음 맡긴 증거금은 역할이 다르다.</p>
<p className="leading-8">현금이나 담보를 더 넣으라는 요구가 마진콜이다. 빌리거나 다른 방법으로 자금을 마련하는 능력을 자금 유동성이라 부른다. 큰 가격 충격 없이 거래할 수 있는 정도는 시장 유동성이다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">대출 한도를 8억 원 넘었을 때 쓸 수 있는 세 방법을 비교해 보자.</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 빚을 갚거나 담보를 더 맡기거나 보유 자산을 팔 때 각각 얼마가 필요할까?</h2>
        <CureOptionsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">자산은 90억 원이고 빚은 80억 원이다. 외부 현금 8억 원을 갚으면 빚이 72억 원이 되어 80% 기준에 맞는다. 빚을 그대로 두고 같은 인정률의 담보를 더 맡긴다면 10억 원이 필요하다. 총담보 100억 원의 80%가 80억 원이기 때문이다.</p>
<p className="leading-8">보유 자산을 팔아 빚을 갚는다면 8억 원어치만 팔아서는 부족하다. 담보도 줄기 때문이다. x억 원어치를 팔면 빚은 80−x, 자산은 90−x다. 한도에 맞춰 80−x=0.8×(90−x)를 풀면 x=40이다. 매각 뒤 자산은 50억 원, 빚은 40억 원이다.</p>
<p className="leading-8">허용 비율까지 70%로 낮아지면 외부 현금 상환액은 17억 원이다. 내부 매각만으로 맞출 때는 80−x=0.7×(90−x)이므로 약 56.67억 원을 팔아야 한다. 수수료와 가격 충격은 생략했으므로 실제 필요액은 더 클 수 있다.</p>
        </div>

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 부족액이라도 처리 방법에 따라 필요한 금액은 다르다. 투자자가 돈을 마련하는 동안 증권사는 언제까지 기다려야 할까?</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 미국 증권사는 신용계좌의 자산을 사전 연락 없이 팔 수 있다</h2>
        <ShortExplainer spec={COLLAT_US} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">미국 금융산업규제기구(FINRA)의 증권 신용계좌 위험 공시를 보면 증권사가 고객에게 연락하지 않고 자산을 처분할 수 있다. 이 사례에서 투자자가 납부 기한을 마음대로 정할 수는 없다. 다른 나라의 대출에는 해당 지역의 법과 계약을 확인해야 한다.</p>
<p className="leading-8">앞의 40억 원 매각 계산은 가격이 90에 고정되고 계약이 80% 기준을 유지한다는 가정이다. 실제 계약은 더 높은 내부 유지 기준과 처분 권한을 둘 수 있다.</p>
        </div>
<SourceApplication source="FINRA · Guidance on Margin, risks" excerpt="The firm can sell your securities or other assets without contacting you." application="90억 원 자산·80억 원 빚을 가정한 80% 한도에 맞추려면 내부 매각만으로 40억 원이 필요하다. 투자자가 회복을 기다리고 싶어도 약관의 처분 권한이 앞설 수 있다." />
<CitationBlock source="FINRA · Guidance on Margin, risks" citeKey={1} href="https://www.finra.org/sites/default/files/InvestorDocument/p005895.pdf">FINRA · Guidance on Margin, risks 본문을 2026-10-04에 확인했다. 금액은 설명용 가정이다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">보유 자산을 40억 원어치 팔아야 하는 예와 달리 선물에서는 정산 직후 잔액부터 확인한다.</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 선물은 기초자산을 사지 않아도 정산할 현금이 필요하다</h2>
        <FuturesRestoreViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">CME에 따르면 선물 가격이 바뀔 때 증거금을 맡긴 계좌에서 정산액을 빼거나 더한다. 담보대출과 선물은 계약 구조가 다르지만 둘 다 최종 손익을 알기 전에 현금이 필요할 수 있다.</p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">선물 증거금으로 처음에 10억 원을 맡기고 손실 4억 원을 정산해 잔액이 6억 원이 됐다. 잔액이 유지 기준 7억 원 아래로 떨어지면 처음 요구액 10억 원까지 채워야 한다고 가정한다. 유지 기준까지 차이는 1억 원이지만 추가로 낼 돈은 4억 원이다. 비교를 위한 가정으로 CME의 특정 상품에 적용하는 실제 요율과 구별한다.</p>
<p className="leading-8">한국·미국·EU의 고객 계좌는 담보 인정 자산과 매각·상계 규칙이 다르다. 국제 원칙은 공통 위험 관리 방향을 제시하지만 개별 고객의 납부 시간과 재산 보호는 해당 법과 계약이 정한다.</p>
        </div>
<SourceApplication source="CME · Performance Bonds/Margins FAQ" excerpt="debited and credited accordingly" application="자산 가치가 100→90억 원으로 하락한 예에서는 담보 가치 대비 빚의 비율을 구한다. 선물에서는 정산 후 계좌 잔액을 검사하므로 같은 가격 하락이라도 추가액 계산식이 다르다." />
<CitationBlock source="CME · Performance Bonds/Margins FAQ" citeKey={2} href="https://www.cmegroup.com/solutions/risk-management/performance-bonds-margins/faq-performance-bonds-margins.html">CME · Performance Bonds/Margins FAQ 본문을 2026-10-04에 확인했다. 금액은 설명용 가정이다.</CitationBlock><CitationBlock source="CPMI-IOSCO · Principles for Financial Market Infrastructures" citeKey={3} href="https://www.iosco.org/library/pubdocs/pdf/ioscopd377-pfmi.pdf">CPMI-IOSCO · Principles for Financial Market Infrastructures</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">한도나 잔액이 부족한 사람이 한꺼번에 자산을 팔면 시장에서는 어떤 일이 일어날까?</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 매도가 몰리면 다른 투자자도 담보가 부족해질 수 있다</h2>
        <FundingLoopViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">여러 사람이 40억 원씩 팔려 하면 그 물량을 받아 줄 매수자가 부족해 가격이 더 내려갈 수 있다. 그러면 아직 팔지 않은 투자자도 담보 가치 하락으로 추가 지급을 요구받는다. 자금 부족과 거래 가격 하락이 서로를 키우는 고리이다.</p>
<p className="leading-8">납부할 시점과 통화에 맞춰 현금이 있으면 강제 매각을 피할 시간을 벌 수 있다. 장부에 이익이 잡히거나 집과 장기채가 있어도 오늘 쓸 현금이 모자랄 수 있다. 스트레스 상황을 계산할 때는 가격과 담보 인정 비율이 동시에 내려가는 경우도 살핀다.</p>
        </div>
<CitationBlock source="BIS · Market and funding liquidity, overview" citeKey={4} href="https://www.bis.org/speeches/20160502-market-and-funding-liquidity-overview">BIS · Market and funding liquidity, overview</CitationBlock>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">아래 사례에서 오늘까지 낼 금액과 자금을 마련하는 방법을 비교해 보자.</p>
        <ReviewPrompts questions={["자산 90억 원과 빚 80억 원을 80% 한도에 맞추려면 현금 상환액과 추가 담보는 각각 얼마일까? (답은 7절에서 확인한다.)", "보유 자산으로 빚을 갚으려면 왜 8억 원어치로는 부족하고 40억 원어치를 팔아야 할까? (답은 7절에서 확인한다.)", "증거금 잔액이 6억 원, 유지 기준이 7억 원, 복원 목표가 10억 원이면 추가 납입액은 얼마일까? (답은 9절에서 확인한다.)"]} />
      </section>
    </div>
  );
}
