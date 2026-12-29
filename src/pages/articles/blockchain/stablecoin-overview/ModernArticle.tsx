import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_1, SECTION_2, SECTION_3, SECTION_4, SECTION_6, SECTION_8, SECTION_9, SECTION_11 } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import StablecoinSystemViz from "./viz/StablecoinSystemViz";
import ReserveLiquidityViz from "./viz/ReserveLiquidityViz";
import CollateralRatioViz from "./viz/CollateralRatioViz";
import AlgoMintLoopViz from "./viz/AlgoMintLoopViz";
import BridgePathViz from "./viz/BridgePathViz";
export default function ModernStablecoinOverviewArticle(){return <article className="space-y-14 [&_section]:space-y-5 [&_h2]:text-2xl [&_h2]:font-bold [&_p]:leading-8">
<section id="overview" data-teach-level="S">
<h2>1. 1달러를 목표로 하는 토큰을 받으면 어디서 바꿀까?</h2>
<ShortExplainer spec={SECTION_1} />
<p>화면에 1달러라고 적힌 토큰을 받았다. 은행에 1달러를 예금했을 때와 같은 권리가 생길까? 시장에서 누가 얼마에 사 주는지, 발행자는 무엇으로 갚는지, 내가 직접 그 돈을 받을 수 있는지부터 따져 보자.</p>
<p>스테이블코인은 특정 통화나 자산에 가까운 가치를 유지하려는 토큰이다. 시장 가격이 목표에서 벗어났을 때 토큰을 발행하거나 돌려주는 사람이 늘면 가격이 다시 목표에 가까워질 수 있다. 어떤 조건에서 그 힘이 약해지는지 발행과 거래, 상환을 차례로 따라가 보자.</p>
</section>
<section id="black-box" data-teach-level="B">
<h2>2. 발행한 토큰이 상환 창구로 돌아오는 과정</h2>
<ShortExplainer spec={SECTION_2} />
<ol className="list-decimal space-y-3 pl-6">
<li>발행자는 돈이나 담보를 받고 정해진 수량만큼 토큰을 만든다.</li>
<li>보유자는 토큰을 다른 사람에게 보내거나 시장에서 판다.</li>
<li>상환 조건을 충족한 보유자는 토큰을 돌려주고 약속한 자산을 받는다.</li>
<li>시장 가격과 발행·상환 가격의 차이에 따라 참여자가 거래할 유인이 바뀐다.</li></ol>
<p>한 회사가 이 과정을 모두 맡기도 하고 은행과 거래소, 스마트 계약이 나눠 맡기도 한다. 지급이 막혔을 때 돈을 돌려받는 길은 누구에게 어떤 자산을 맡겼는지에 따라 달라진다.</p>
</section>
<section id="case" data-teach-level="0">
<h2>3. 0.97달러에 산 토큰을 1달러에 상환한다면</h2>
<ShortExplainer spec={SECTION_3} />
<p>목표 가격이 1달러인 가상의 토큰 S가 시장에서 0.97달러에 거래된다고 하자. 상환 자격이 있는 참여자가 10000 S를 9700달러에 사서 발행자에게 돌려주고 10000달러를 받았다. 매매와 송금, 상환에 든 비용이 모두 100달러라면 남은 금액은 10000−9700−100=200달러다.</p>
<p>싸게 사려는 사람이 늘고 상환으로 유통량이 줄면 가격이 목표에 가까워질 수 있다. 여기서는 10000개를 같은 가격에 샀고 상환 창구가 열려 있어 지급까지 마쳤다고 가정했다. 지급이 늦어지면 가격과 비용이 달라질 수 있으므로 200달러의 수익이 보장되지는 않는다.</p>
<p>S의 가격과 준비금은 설명을 위해 정한 값이다. 특정 발행자의 현재 상황과 구별해 두자. 우선 위 조건을 모두 충족한 거래를 따라가고 뒤에서 조건을 하나씩 바꿔 보자.</p>
</section>
<section id="parts" data-teach-level="1">
<h2>4. 누가 토큰을 세고 누가 돈을 지급할까?</h2>
<ShortExplainer spec={SECTION_4} />
<p>발행자는 S의 상환 요청을 처리한다. 보관 기관이 준비금으로 맡은 현금과 자산을 관리하고 지급 은행이 달러를 보낸다. 토큰 계약에 수량과 이전 내역이 남는다. 사용자는 거래소와 지갑으로 토큰을 주고받고 시장 참여자는 두 가격의 차이와 비용을 비교한다.</p>
<p>최초 발행 때 10000달러를 받고 10000 S를 만들었다고 하자. 발행자는 상환에 쓸 자산 10000달러와 토큰 10000개를 상환할 의무를 함께 기록한다. 한쪽 장부만 보면 자산이 의무를 감당할 수 있는지 알 수 없다. 이 예에서는 다른 부채와 비용은 생략했다.</p>
</section>
<section id="why-parts" data-teach-level="2">
<h2>5. 준비금이 충분해도 당장 현금이 모자라는 이유</h2>
<ReserveLiquidityViz/>
<p>준비금 장부에 적힌 10000달러 가운데 현금이 2000달러이고 나머지 8000달러는 나중에 현금화할 자산이라고 하자. 오늘 6000달러를 상환하려면 현금이 4000달러 더 필요하다. 자산을 제값에 팔 수 있을까? 지급 은행이 지금 송금을 처리할 수 있을까?</p>
<p>장부가 4000달러인 자산을 급히 팔아 3800달러를 받았다. 기존 현금까지 합쳐도 5800달러라서 요청액보다 200달러가 모자란다. 만기까지 보유하면 갚을 수 있어도 오늘은 전액을 지급하지 못한 셈이다. 급매 손실만큼 남은 상환을 뒷받침할 자산도 줄어든다.</p>
<p>지급 순서를 걱정하는 보유자들이 한꺼번에 상환을 요청하면 당장 마련해야 할 현금이 더 많아진다. 시장 가격과 함께 준비금의 구성과 지급 경로를 살펴야 하는 이유다.</p>
</section>
<section id="names" data-teach-level="3">
<h2>6. 목표 가격, 시장 가격, 상환 청구권은 어떻게 다를까?</h2>
<ShortExplainer spec={SECTION_6} />
<dl className="space-y-4"><div><dt className="font-semibold">유지하려는 기준 → 목표 가격, peg</dt><dd>S가 목표로 삼은 값은 1달러다. 시장에서 항상 이 가격에 거래된다는 보장은 없다.</dd></div><div><dt className="font-semibold">다른 참여자가 실제 거래하는 값 → 시장 가격</dt><dd>이 사례에서는 0.97달러다. 시장과 시각, 거래 수량에 따라 달라진다.</dd></div><div><dt className="font-semibold">정해진 자산을 돌려달라고 할 권리 → 상환 청구권</dt><dd>누구에게 무엇을 청구할 수 있는지, 어떤 자격과 기한, 비용이 따르는지 약정으로 확인한다.</dd></div><div><dt className="font-semibold">상환을 뒷받침하는 자산 → 준비금·담보</dt><dd>어디에 보관하는지, 누가 법적 권리를 갖는지, 얼마에 언제 현금화할 수 있는지를 살핀다.</dd></div><div><dt className="font-semibold">목표에서 벗어남·동시 상환 → depeg·run</dt><dd>각각 가격 이탈과 대규모 동시 상환 요청을 뜻한다. 가격 이탈만으로 준비금 손실 규모를 알 수는 없다.</dd></div></dl><ContentBoundary article="stablecoin-overview"/>
<p>예금자는 은행에 돈을 돌려달라고 청구할 수 있고 머니마켓펀드의 투자자는 펀드 지분을 가진다. 중앙은행 디지털화폐는 해당 설계에 따른 중앙은행 화폐다. S를 보유한다고 해서 이런 법적 지위가 자동으로 생기지는 않는다. 달러 가치가 안정돼도 원화 등 다른 통화와의 환율이 바뀌면 손익이 달라질 수 있다.</p>
</section>
<section id="redemption-trace" data-teach-level="4">
<h2>7. 시장에 낸 9700달러와 은행에 들어온 10000달러</h2>
<StablecoinSystemViz/>
<p>참여자가 S의 체인과 계약 주소, 거래 시장을 확인하고 10000개를 확보했다. 적용 약관과 자신의 상환 자격을 확인한 뒤 발행자에게 토큰을 보냈다. 계약과 운영 절차에 따라 토큰을 회수하거나 소각하고 지급 요청을 처리한다. 토큰 전송에 성공한 시점에는 은행에 아직 달러가 들어오지 않았을 수 있다.</p>
<p>전량 상환이 끝나면 유통량은 10000 S만큼 줄고 준비금도 지급한 금액인 10000달러만큼 줄어든다. 대기 중인 지급을 완료로 기록하거나 같은 요청에 두 번 지급하면 두 장부가 어긋난다. 요청 식별자별로 처리 상태와 은행 입금 기록을 대조해야 한다.</p>

<p>직접 상환할 자격이 없는 보유자는 다른 매수자나 중개자에게 팔아야 할 수 있다. 시장 가격이 목표보다 낮아도 누구나 바로 1달러를 받을 수 있는 것은 아니다. 실제 약관이 이 자격을 어떻게 정하는지 살펴보자.</p>
</section>
<section id="source-terms" data-teach-level="5">
<h2>8. 약관으로 확인하는 직접 상환 자격</h2>
<ShortExplainer spec={SECTION_8} />
<div id="paper-circle-redemption"><CitationBlock source="Circle USDC Terms · 2025-12-12 개정, §2·§14 / 2026-10-04 확인" citeKey={3} href="https://www.circle.com/legal/usdc-terms">
<p>약관에 “Only Users Type A can redeem USDC directly with Circle.”이라고 적혀 있다. Type A는 Circle Mint 계정 보유자를 가리킨다. 직접 상환하려면 계정 상태와 약관, 법적 제한에 관한 조건도 충족해야 한다.</p></CitationBlock></div>
<p>이 약관은 유럽경제지역(EEA) 밖의 보유자에게 적용된다. EEA에는 별도 문서가 있다. 가상 사례처럼 10000개를 돌려주려면 적용 지역과 계정 자격을 확인해야 한다. USDC 보유 자체가 Circle의 직접 상환 자격을 주거나 제3자 시장의 1달러 가격을 보장하지는 않는다. 위 출처의 날짜는 원고의 조회 기록이다. 링크의 약관은 이후 2026-10-15에 개정됐다.</p>
<div id="paper-fsb-stablecoin"><CitationBlock source="FSB · Global Stablecoin Recommendations, 2023 권고 9" citeKey={1} href="https://www.fsb.org/2023/07/high-level-recommendations-for-the-regulation-supervision-and-oversight-of-global-stablecoin-arrangements-final-report/">
<p>단일 법정화폐를 기준으로 삼는 경우에 대해 원문은 “redemption should be at par into fiat”라고 권고한다. 감독 당국이 기준 통화의 액면가로 상환하도록 요구해야 한다는 뜻이다.</p></CitationBlock></div>
<p>목표가 1달러인 S에 이 기준을 적용하면 10000 S의 상환 기준액은 10000달러다. 시장 거래 대금은 9700달러였다. FSB 권고 자체가 개별 토큰 보유자에게 당장 행사할 권리를 주거나 모든 나라에서 같은 법으로 시행되지는 않는다. 발행자의 약관과 적용 국가의 법, 감독 체계를 따로 확인해야 한다.</p>
</section>
<section id="stabilization-mechanisms" data-teach-level="6">
<h2>9. 같은 3% 이탈에도 가격이 회복되는 조건은 다르다</h2>
<ShortExplainer spec={SECTION_9} />
<ExplainedFormula question="0.97달러는 1달러에서 얼마나 벗어났을까?" idea="가격 차이 0.03달러를 기준 1달러로 나누면 서로 다른 기준 가격도 같은 비율로 비교할 수 있다." formula={String.raw`d=\frac{|P_m-P_t|}{P_t}`}
            mobileFormula={String.raw`d=\frac{|P_m-P_t|}{P_t}`} annotatedFormula={String.raw`d=\frac{\underbrace{|P_m-P_t|}_{\text{가격 차이 크기}}}{\underbrace{P_t}_{\text{목표 가격}}}`} operations={[{expression:String.raw`P_m-P_t`,annotation:"0.97−1=−0.03이므로 목표보다 아래에 있다."},{expression:String.raw`|P_m-P_t|`,annotation:"방향을 제외한 이탈 크기 0.03달러를 구한다."},{expression:String.raw`|P_m-P_t|/P_t`,annotation:"목표 1달러당 이탈 비율을 구하면 0.03, 즉 3%다."}]} terms={[{symbol:"P_m",name:"시장 가격",description:"같은 시각과 표시 통화에서 관측한 거래 가격이다."},{symbol:"P_t",name:"목표 가격",description:"토큰이 유지하려는 양의 기준 가격이다."},{symbol:"d",name:"상대 이탈률",description:"목표 대비 차이의 크기로 단위가 없는 비율이다."}]} assumptions={["같은 가격 출처·시각·통화를 기록하며 실제 거래 가능한 수량과 호가 깊이도 확인한다.","절댓값은 위아래 방향을 지우므로 방향은 별도로 남긴다."]} interpretation="가격이 3% 이탈해도 준비금이 3% 부족하다고 해석할 수 없다. 직접 상환을 받을 수 있는지도 따로 확인해야 한다."/>
<p><strong>법정화폐 준비금형</strong>에서는 현금과 증권을 어디에 맡겼고 그 돈이 어떤 경로로 지급되는지가 중요하다. 5절의 6000달러 상환 요청을 처리하려면 총자산과 오늘 쓸 수 있는 현금을 함께 봐야 한다. 준비금에서 생긴 이자가 토큰 보유자에게 돌아가는지는 약정에 달려 있다.</p>
<CollateralRatioViz/>
<p><strong>암호자산 담보형</strong>에서는 가격이 변하는 자산을 맡기고 토큰을 발행한다. 담보는 150달러, 부채는 100달러, 최소 담보비율은 130%라고 하자. 담보가 120달러로 떨어지면 비율이 120%가 돼 처분 조건에 걸린다. 가격을 전달하는 오라클(oracle)이 이전 값 150을 계속 알리거나 매각 거래가 밀리면 대응이 늦어질 수 있다. 그러면 얼마를 회수할 수 있을까? 90까지 떨어져서야 팔면 비용을 빼기 전에도 10달러가 모자란다.</p>
<AlgoMintLoopViz/>
<p><strong>알고리즘형</strong> 중에는 상환을 유도하려고 다른 토큰을 새로 발행해 주는 설계가 있다. 10달러짜리 토큰으로 1달러어치를 주려면 0.1개면 되지만 가격이 1달러로 떨어지면 1개가 필요하다. 더 발행한 토큰이 시장에 쏟아져 가격이 더 떨어지면 다음 상환은 어떻게 될까? 갚는 데 필요한 토큰이 더 많아진다. 다만 실제 자산과 교환 규칙은 설계에 따라 달라질 수 있다. 여러 방식을 섞은 <strong>혼합형(hybrid)</strong>도 경로마다 위험을 따져야 한다.</p>
</section>
<section id="failure-boundaries" data-teach-level="7">
<h2>10. 0.97달러라는 가격만으로 알 수 없는 것</h2>
<BridgePathViz/>
<p>지급 은행의 처리 지연과 준비금 손실, 담보 가격 갱신 지연은 모두 같은 가격 이탈로 나타날 수 있다. 가격 출처와 관측 시각, 유통량, 상환 자격을 가진 보유자, 시점별 준비금과 담보 가치, 지급 대기량과 실제 입금을 기록해 원인을 좁혀 간다. 누가 거래를 중지하거나 자산을 동결할 수 있는지도 살펴본다.</p>

<p>브리지(bridge)가 원본 토큰을 맡아 두고 다른 체인에서 대체 토큰을 발행하면 상환 경로가 한 단계 늘어난다. 원본 S의 준비금이 충분해도 브리지가 잠긴 S를 돌려주지 못하면 대체 토큰 보유자는 상환을 받기 어렵다. 원본 계약과 브리지 보관 주소, 메시지 확인과 확정 규칙, 체인별 발행량을 구분해 기록한다.</p>
<div id="paper-bis-stablecoin"><CitationBlock source="BIS Working Paper 905 · Arner, Auer, Frost, 2020" citeKey={2} href="https://www.bis.org/publ/work905.htm">
<p>이 연구는 2020년 당시 스테이블코인의 설계와 지급 기능, 감독상의 쟁점을 살펴봤다. 지금 특정 토큰의 준비금이나 규제 지위를 판단하려면 별도의 최신 자료가 필요하다.</p></CitationBlock></div>
<p>가격이 1달러로 돌아와도 아직 지급하지 못한 돈과 손실이 남아 있을 수 있다. 누가 얼마를 받았고 남은 청구를 무엇으로 갚을 수 있는지까지 살펴야 한다.</p>
</section>
<section id="stablecoin-release" data-teach-level="7">
<h2>11. 발행에서 지급 완료까지 두 장부를 맞추는 법</h2>
<ShortExplainer spec={SECTION_11} />
<p>서비스에 연결하기 전에는 토큰 계약과 약관의 버전을 적어 둔다. 정상 발행과 상환에 이어 가격이 3% 이탈하거나 준비금 공시가 늦어지는 상황을 따로 시험한다. 담보 가격이 오래된 경우, 담보 처분이 밀린 경우, 브리지가 멈춘 경우에도 토큰 수량과 요청 상태, 실제 지급액, 손실을 부담하는 주체를 대조해야 한다.</p>
<p>복구한 뒤 미처리 요청과 중복 지급이 있는지, 사용자가 자산을 돌려받을 길이 남았는지 살핀다. 스마트 계약을 멈추거나 이전 버전으로 돌려도 이미 확정된 거래와 외부 은행 지급은 그대로 남는다. 여기서는 가정에 따라 금액을 계산했다. 실제 발행자를 상대로 상환을 시험한 기록은 없다.</p>
<ul className="list-disc space-y-3 pl-6">
<li>시장 가격이 0.97달러면 준비금도 정확히 97%만 남았다고 말할 수 있을까? (9절)</li>
<li>준비금 장부에 10000달러가 있으면 오늘 6000달러를 반드시 지급할 수 있을까? (5절)</li>
<li>원본 S의 준비금이 충분하면 브리지의 대체 토큰도 곧바로 직접 상환할 수 있을까? (10절)</li></ul>
</section>
</article>}
