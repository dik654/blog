import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_1, SECTION_5 } from "./viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../../world-systems/FlowRail";
import SourceApplication from "../../world-systems/SourceApplication";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import NavUnitsViz from "./viz/NavUnitsViz";
import LedgerMismatchViz from "./viz/LedgerMismatchViz";
import TwoExitsViz from "./viz/TwoExitsViz";
import SwapTraceViz from "./viz/SwapTraceViz";
import CollateralPathViz from "./viz/CollateralPathViz";
import BuidlNestViz from "./viz/BuidlNestViz";
import ExitRoutesViz from "./viz/ExitRoutesViz";
import FailureChainViz from "./viz/FailureChainViz";
export default function ModernRwaCompositionArticle() { return <article className="space-y-14">
<section id="overview" data-teach-level="S" className="scroll-mt-20 space-y-5">
<h2 className="text-2xl font-bold">1. 지갑에 표시된 토큰은 어떤 권리를 나타낼까?</h2>
<ShortExplainer spec={SECTION_1} />
<p>지갑에 든 펀드 지분을 다른 사람에게 보냈다. 은행 계좌로 현금을 받으려면 무엇이 더 필요할까? 국채나 펀드 지분을 토큰으로 표시하면 지갑 사이에 보내거나 스마트 계약에 연결하기 쉽다. 돈을 청구할 권리는 발행 조건과 등록부, 자산을 맡은 기관과 지급 절차에 달려 있다.</p>
<p>작은 가상 펀드의 지분 가치를 계산한 뒤 블랙록(BlackRock)의 BUIDL과 비교해 보자. 가상 펀드의 평가액은 개당 1.02달러다. BUIDL은 출시 당시 1달러를 목표로 삼았다. 원고에서 자료를 확인한 날은 2026-10-04다. 출시 조건이 지금 모든 종류의 지분에 똑같이 적용된다고 볼 수 없다.</p>
<p data-stage-bridge="overview" className="text-sm text-muted-foreground">발행 조건을 읽을 때는 자산을 맡은 곳과 내 이름을 기록하는 곳부터 구분하자.</p>
</section>
<section id="black-box" data-teach-level="B" className="scroll-mt-20 space-y-5">
<h2 className="text-2xl font-bold">2. 자산 운용과 보관, 지분 등록은 누가 맡을까?</h2>
<FlowRail title="기관 자산의 권리와 지급을 연결하는 역할" steps={[{actor:"자산 운용·보관",movement:"운용사가 투자할 자산을 정하고 수탁자가 현금과 증권을 맡는다.",receives:"평가한 순자산"},{actor:"발행·등록",movement:"보유 자격을 확인하고 지분 수를 기록한다.",receives:"이전 가능한 권리"},{actor:"매매·상환",movement:"다른 사람에게 팔거나 조건을 갖춰 환매한다.",receives:"대금 또는 은행 입금"}]} />
<p>운용사가 투자할 자산을 정하면 수탁자가 그 자산을 보관한다. 명의개서 기관은 누가 지분을 보유하는지 기록하는 곳이다. 내 지분을 사는 상대방은 펀드와 별개의 투자자일 수 있다. 이 역할을 모두 블록체인이 보장한다고 설명하면 돈이나 기록이 어느 단계에서 멈췄는지 찾기 어렵다.</p>
<p data-stage-bridge="black-box" className="text-sm text-muted-foreground">자산 장부와 지분 장부를 받았다면 한 지분의 가치를 어떻게 계산할까?</p>
</section>
<section id="case" data-teach-level="0" className="scroll-mt-20 space-y-5">
<h2 className="text-2xl font-bold">3. 순자산 102를 지분 100개로 나누면 개당 1.02다</h2>
<NavUnitsViz />
<p>가상 펀드의 금액 단위는 달러다. 자산 평가액 105에서 지급할 비용과 부채 3을 빼면 순자산은 102다. 이를 발행한 지분 100개로 나누면 개당 1.02가 된다. 같은 시각에 보유자 A의 지분 10개를 평가한 금액은 10.20이다. 별도로 대출 기관이 100개 전부를 담보로 보고 20% 할인하면 담보 평가액은 102×0.8=81.60이다.</p>
<p>실제로 81.60까지 빌릴 수 있을까? 추가 담보 비율이나 집중도 제한 같은 조건이 없다고 가정해야 담보 평가액을 대출 한도로 볼 수 있다. A의 평가액 10.20도 그 가격에 바로 팔 수 있다는 약속은 아니다. 언제 평가한 금액인지, 실제로 사겠다는 상대방이 있는지 확인해야 한다.</p>
<p data-stage-bridge="case" className="text-sm text-muted-foreground">먼저 순자산과 발행 지분 수를 같은 시점에 맞춰 보자.</p>
</section>
<section id="picture" data-teach-level="1" className="scroll-mt-20 space-y-5">
<h2 className="text-2xl font-bold">4. 자산 장부의 105−3과 지분 장부의 100개를 맞추는 법</h2>
<LedgerMismatchViz />
<div className="grid gap-4 md:grid-cols-2"><div className="rounded-xl border p-5"><h3 className="font-bold">기초 자산 장부</h3>
<p className="mt-3">자산 105 − 부채·비용 3 = 순자산 102</p>
<p className="mt-2 text-sm">수탁 명세와 가격, 아직 지급하지 않은 비용과 평가 시각을 확인한다.</p></div><div className="rounded-xl border p-5"><h3 className="font-bold">보유 권리 장부</h3>
<p className="mt-3">발행 100개 × 개당 1.02 = 순자산 102</p>
<p className="mt-2 text-sm">발행과 소각 내역, 등록된 보유자별 수량을 토큰 공급량과 대조한다.</p></div></div>

<p>새로 받은 돈만 자산에 더하고 발행할 지분을 빠뜨리면 개당 가치가 실제보다 높게 나온다. 지분을 소각하고 상환할 현금을 자산에서 빼지 않아도 같은 문제가 생긴다. A가 10개를 옮겼다면 어느 등록부에 언제 반영했는지도 확인해야 한다.</p>
<p data-stage-bridge="picture" className="text-sm text-muted-foreground">두 장부의 시점을 맞춘 뒤에도 남는 질문이 있다. 장부 가격에 매수할 사람이 지금 있을까?</p>
</section>
<section id="need" data-teach-level="2" className="scroll-mt-20 space-y-5">
<h2 className="text-2xl font-bold">5. 24시간 옮길 수 있는 지분도 24시간 같은 가격에 팔기는 어렵다</h2>
<ShortExplainer spec={SECTION_5} />
<p>계약이 허용하면 A는 주말에도 지분 10개를 보낼 수 있다. 하지만 자산 시장이 닫혔거나 환매 창구가 쉬는 동안에는 10.20을 현금으로 받기 어려울 수 있다. 거래 상대방은 예상하는 지연과 가격 변동 위험을 견적에 반영한다.</p>
<p>보유 자격이 필요한 지분은 받는 주소나 담보 계약도 조건을 충족해야 한다. 계약에 이전 기능(transfer)이 있어도 누구나 합법적으로 취득하거나 다른 프로토콜에 담보로 맡길 수 있는 것은 아니다. 이전을 중지하고 주소를 동결하거나 잘못된 발행을 정정할 권한도 살펴야 한다.</p>
<p data-stage-bridge="need" className="text-sm text-muted-foreground">가격을 정하는 절차와 보유자가 바뀌는 절차, 현금을 받는 절차에는 각각 다른 이름이 있다.</p>
</section>
<section id="claim-asset-map" data-teach-level="3" className="scroll-mt-20 space-y-5">
<h2 className="text-2xl font-bold">6. 지분을 매도할 때와 환매할 때 달라지는 기록</h2>
<TwoExitsViz />
<p>105−3으로 구한 102는 순자산이다. 이를 지분 수로 나눈 102/100의 결과인 1.02를 지분당 순자산 가치(NAV)라고 한다. 자산과 거래를 어디까지 반영할지는 평가 기준 시각과 마감 조건이 정한다. 담보를 평가할 때 적용한 20% 할인(haircut)은 회수할 수 있는 금액이 불확실해서 둔 여유다.</p>

<p>명의개서 기관(transfer agent)은 보유자와 지분 이전을 등록한다. 기존 보유자가 지분 10개를 다른 투자자에게 팔면 유통 시장 거래다. 펀드에 지분을 돌려주고 정해진 절차에 따라 지분을 없애면서 대가를 받으면 환매 또는 상환에 해당한다. 매매와 환매는 가격을 정하는 방법과 지급 시각이 다를 수 있다.</p>
<p data-stage-bridge="claim-asset-map" className="text-sm text-muted-foreground">A가 이 10개를 팔면 누구의 장부에서 무엇이 바뀔까?</p>
</section>
<section id="token-cashflow-control" data-teach-level="4" className="scroll-mt-20 space-y-5">
<h2 className="text-2xl font-bold">7. 자격 확인에서 대금 수령까지 지분 10개가 거치는 절차</h2>
<SwapTraceViz />
<p>A가 지분 10개를 팔기 전에 상품의 거래 자격과 받을 주소를 확인했다. 평가 시각과 가격, 견적이 유효한 기간도 살펴야 한다. 상대방 B가 10.15를 지급하겠다고 제시해 A가 동의했다고 하자. 교환에 성공하면 A는 지분 10개를 넘기고 10.15에 해당하는 결제 토큰을 받는다. 장부 평가액 10.20과 매매 대금 10.15의 차이는 0.05다.</p>
<p>결제 토큰을 은행의 달러로 바꾸려면 발행자에게 상환을 신청할 자격과 수수료, 송금 시각을 확인해야 한다. 두 자산의 이전이 한 체인 거래에서 함께 성공하거나 함께 취소되는 성질을 원자성이라고 한다. 원자적 교환이 체인 밖의 자산이 건전한지까지 검사해 주지는 않는다.</p>
<CollateralPathViz />
<p>지분 100개 전부를 담보로 맡기는 경우도 보자. 개당 가격 1.02의 출처와 최근 갱신 시각, 20% 할인, 허용한 주소와 청산 때 인수할 상대방을 차례로 확인한다. 대출 계약이 토큰을 압류해도 발행자의 이전 제한으로 팔 수 없다면 평가액 81.60을 실제로 회수한다고 볼 수 없다.</p>
<p data-stage-bridge="token-cashflow-control" className="text-sm text-muted-foreground">실제 펀드의 발행 문서에는 보유자와 이전 상대방의 조건이 어떻게 적혀 있을까?</p>
</section>
<section id="source" data-teach-level="5" className="scroll-mt-20 space-y-5">
<h2 className="text-2xl font-bold">8. BUIDL 투자자가 갖는 권리는 펀드 지분이다</h2>
<BuidlNestViz />
<SourceApplication source="Securitize · BlackRock BUIDL 출시 발표, 2024-03-20" excerpt="a stable value of $1 per token" application="가상 펀드에서 계산한 102/100=1.02를 BUIDL의 현재 가격으로 볼 수 없다. 발표는 1달러를 안정적으로 유지한다는 목표와 매일 쌓이는 수익을 매달 추가 토큰으로 분배하는 방식을 설명한다. 목표가 있어도 원금이 보장되지는 않는다." />

<p>출시 발표에 따르면 펀드는 현금과 미국 단기 국채, 환매조건부 거래에 투자한다. BlackRock Financial Management가 운용을 맡았고 BNY Mellon은 수탁과 관리, Securitize는 토큰화와 명의개서를 담당했다. 투자자가 가진 지분에는 어떤 권리가 따르는지 발행 문서로 확인해야 한다. 지분을 보유해도 개별 국채를 직접 소유하는 것은 아니다.</p>
<p>발표에는 사전 승인을 받은 투자자 간 이전과 미국 증권법 Rule 506(c), 투자회사법(Investment Company Act) 3(c)(7)에 따른 발행 구조가 나온다. 최소 투자액 500만 달러는 출시 당시의 조건이다. 이를 지금 모든 지분에 적용되는 최소액이나 일반 개인의 투자 자격으로 해석하면 안 된다.</p>
<CitationBlock source="Securitize · BlackRock BUIDL launch" citeKey={1} href="https://investors.securitize.io/news/news-details/2024/BlackRock-Launches-Its-First-Tokenized-Fund-BUIDL-on-the-Ethereum-Network-03-20-2024/default.aspx">출시 발표에서 투자 대상과 기관별 역할, 지급 방식과 당시 자격 조건을 확인할 수 있다. 현재 청약 조건은 최신 발행 문서를 봐야 한다.</CitationBlock>
<p data-stage-bridge="source" className="text-sm text-muted-foreground">펀드에 환매를 요청하지 않고 다른 상대방에게 지분을 팔 수도 있다.</p>
</section>
<section id="permissioned-market-stack" data-teach-level="6" className="scroll-mt-20 space-y-5">
<h2 className="text-2xl font-bold">9. Circle과 UniswapX를 통해 지분을 파는 두 경로</h2>
<ExitRoutesViz />
<SourceApplication source="Uniswap Labs · BUIDL 연동 발표, 2026-02-11" excerpt="pre-qualified and whitelisted through Securitize" application="A가 지분 10개를 10.15에 팔려면 참여 자격과 유효한 견적이 필요하다. 원자적으로 교환하더라도 모든 지갑에 거래가 열리거나 NAV 기준 10.20에 항상 매수자가 나타나지는 않는다." />

<p>2024년 Circle은 BUIDL 지분을 Circle에 넘기고 USDC를 받는 유통 시장 거래를 발표했다. 이 거래에서 지분을 사는 주체는 펀드가 아닌 Circle이다. 2026년 발표한 UniswapX 연동에서는 Securitize가 참여 자격을 확인하고 허용된 상대방이 견적을 낸다. 누구나 참여할 수 있는 공개 풀과는 다른 절차다.</p>
<p>가상 사례의 A가 받은 결제 토큰을 10.15 USDC로 가정해 보자. 은행에서 달러를 받으려면 USDC 상환 절차가 남는다. Circle은 상환 요청에 따라 토큰을 소각하고 수수료가 있으면 뺀 뒤 등록한 은행 계좌로 송금한다고 안내한다. 지분과 USDC를 24시간 내내 교환할 수 있어도 은행에서 언제든 즉시 지급한다는 뜻은 아니다.</p>
<CitationBlock source="Circle · BUIDL USDC transfer contract, 2024-04-11" citeKey={2} href="https://www.circle.com/pressroom/circle-announces-usdc-smart-contract-for-transfers-by-blackrocks-buidl-fund-investors">지분을 Circle에 넘기고 USDC를 받는 거래의 구조를 설명한다.</CitationBlock>
<CitationBlock source="Uniswap Labs · BUIDL liquidity, 2026-02-11" citeKey={3} href="https://blog.uniswap.org/unlocking-defi-liquidity-for-buidl">거래 자격과 허용 목록, 견적 요청(RFQ)에 응하는 상대방과 원자적 결제를 설명한다.</CitationBlock>
<CitationBlock source="Circle · Tokenizing and redeeming USDC" citeKey={4} href="https://help.circle.com/support/en/tokenizing-and-redeeming-usdc?id=kb_article_view&amp;sysparm_article=KB0010781">USDC 소각과 은행 송금을 거치는 별도의 상환 절차를 설명한다.</CitationBlock>
<p data-stage-bridge="permissioned-market-stack" className="text-sm text-muted-foreground">지분과 USDC, 은행 입금 기록 가운데 어느 하나라도 맞지 않으면 무엇부터 다시 확인해야 할까?</p>
</section>
<section id="rwa-release" data-teach-level="7" className="scroll-mt-20 space-y-5">
<h2 className="text-2xl font-bold">10. 결제가 빨라도 평가액과 회수 조건을 따로 살펴야 하는 이유</h2>
<FailureChainViz />
<p>평가 시점이 오래됐거나 부채 3을 빠뜨리면 개당 1.02부터 다시 계산해야 한다. 받는 주소가 자격을 잃거나 이전이 중지되면 원자적 거래도 성립하지 않을 수 있다. 체인 기록이 정확해도 수탁과 발행, 등록의 법적 관계에 따라 청구할 상대와 권리의 범위가 달라진다.</p>
<p>서비스를 연동할 때는 같은 시점의 공급량과 자산, 부채를 맞춰 본다. 정상 이전과 거절, 정지와 환매 지연도 나눠 확인한다. 위탁 기관과 발행 문서는 국가와 상품에 따라 다르다. 미국 사모 펀드의 조건을 다른 나라의 예금과 공모 펀드, 부동산에 대한 권리에 그대로 적용할 수 없다.</p>
<p>실물자산(RWA)을 토큰으로 표시하면 권리 이전과 결제 절차를 프로그램으로 연결하기 쉽다. 그래도 순자산 102의 근거, 지분 100개의 등록, 개당 1.02를 평가한 시각, 담보 평가액 81.60의 가정과 10.15를 실제로 받았는지를 따로 확인해야 한다. 토큰 이름이나 총발행액으로 이 다섯 기록을 대신할 수 없다.</p>
<p data-stage-bridge="rwa-release" className="text-sm text-muted-foreground">같은 지분의 평가, 이전, 담보, 회수 기록을 이어 보면 돈이 어디에서 멈췄는지 설명할 수 있다.</p>
<ReviewPrompts questions={["순자산 102, 발행 지분 100개에 20% 할인을 적용하면 담보 평가액은 얼마일까? (3·6절)", "10개를 10.15 USDC에 팔고도 은행 계좌에서 10.15달러를 확인하지 못하는 이유는 무엇일까? (7·9절)"]} />
</section>
</article>; }
