import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_1, SECTION_5, SECTION_6, SECTION_10 } from "./hyperliquid/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import FlowRail from "../world-systems/FlowRail";
import SourceApplication from "../world-systems/SourceApplication";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import { HyperCoreEvmViz } from "./hyperliquid/viz/HyperliquidBoundaryViz";
import FillFeeViz from "./hyperliquid/viz/FillFeeViz";
import UnknownResponseViz from "./hyperliquid/viz/UnknownResponseViz";
import CctpDepositViz from "./hyperliquid/viz/CctpDepositViz";
import CancelFillOrderViz from "./hyperliquid/viz/CancelFillOrderViz";
import MarginLadderViz from "./hyperliquid/viz/MarginLadderViz";
import Hip3BoundaryViz from "./hyperliquid/viz/Hip3BoundaryViz";
import Hip4PayoffViz from "./hyperliquid/viz/Hip4PayoffViz";
import { codeRefs } from "./hyperliquid/codeRefs";

const DOCS = "https://hyperliquid.gitbook.io/hyperliquid-docs";
export default function HyperliquidArticle() {
 const sidebar = useCodeSidebar();
 return <><article className="space-y-14">
  <section id="overview" data-teach-level="S" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">1. 서명한 주문이 계정에 남기는 기록</h2>
   <ShortExplainer spec={SECTION_1} />
   <p>Hyperliquid는 사용자가 서명한 매매 요청을 받아 주문장과 담보 잔액을 바꾸는 블록체인이다. 화면에 주문이 올라온 순간과 일부가 체결된 순간에는 각각 다른 기록이 남는다. 손실 때문에 포지션을 강제로 정리할 때도 마찬가지다.</p>
   <p>계정에 1,000 USDC가 있고 BTC 0.1개에 해당하는 무기한 계약을 산다고 가정하자. 가격과 체결량, 손익은 모두 가정값이다. 2026-10-18에 확인한 공식 자료를 기준으로 요율의 적용 조건을 따로 짚는다.</p>
   <p data-stage-bridge="overview" className="text-sm text-muted-foreground">먼저 주문을 누가 받고 어떤 일을 처리하는지 살펴보자.</p>
  </section>
  <section id="black-box" data-teach-level="B" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">2. 주문 승인에서 거래 결과가 확정되기까지</h2>
   <FlowRail title="어느 단계까지 성공했는지 묻는 세 역할" steps={[{actor:"무엇을 승인했나",movement:"가격, 수량과 계정에 서명한다.",receives:"서명된 요청"},{actor:"무엇이 거래됐나",movement:"상대 주문과 담보를 확인한다.",receives:"체결·잔량·잔액"},{actor:"어떤 기록을 따르나",movement:"처리 순서와 결과가 같은지 확인한다.",receives:"합의된 거래 상태"}]} />
   <p>사용자는 원하는 수량과 가격을 승인한다. 거래를 처리하려면 상대 주문과 담보를 확인해야 한다. 참여 노드들은 어떤 순서로 처리한 결과를 공통 기록으로 삼을지 정하고 조회 화면은 이 결과를 보여 준다.</p>

   <p data-stage-bridge="black-box" className="text-sm text-muted-foreground">서명한 수량과 체결된 수량은 어떻게 달라질까?</p>
  </section>
  <section id="case" data-teach-level="0" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">3. 0.1개 주문 중 처음에 0.04개만 체결되면 얼마를 낼까?</h2>
   <FillFeeViz />
   <p>계정에 1,000 USDC가 있는 사용자가 BTC 가격 50,000달러 이하에서 0.1개를 사겠다고 요청한다. 팔려는 물량이 0.04개뿐이면 2,000달러어치가 체결되고 0.06개는 기다린다. 나머지 0.06개도 같은 가격에 체결되면 계약 금액은 총 5,000달러다. 모두 설명용 가정이다.</p>

   <p>확인일 기준 무기한 계약의 기본 0등급 요율은 상대 주문을 즉시 가져가면 0.045%, 대기하던 주문이 나중에 체결되면 0.015%다. 일반 시장에서 할인과 소개 혜택이 없고 주문을 전달한 외부 거래 화면 운영자(builder)도 추가비를 붙이지 않았다고 가정하자.</p><p>첫 수수료는 2,000×0.045%=0.90 USDC, 다음 수수료는 3,000×0.015%=0.45 USDC다. 합계 1.35 USDC를 빼면 가격 손익과 펀딩을 반영하기 전 잔액은 998.65 USDC다. 펀딩은 무기한 계약 가격이 현물 가격에 가까워지도록 매수자와 매도자가 주기적으로 주고받는 돈을 뜻한다.</p>
   <CitationBlock source="Hyperliquid · Fees, perps fee tiers" citeKey={1} href={`${DOCS}/trading/fees`}>2026-10-18의 기본 0등급 요율을 썼다. 계정 할인과 시장 종류, 실제 userFees와 builder 조건에 따라 달라질 수 있다.</CitationBlock>
   <p data-stage-bridge="case" className="text-sm text-muted-foreground">0.04와 0.06이 같은 0.1개 주문에서 나왔는지 확인하려면 어떤 기록이 필요할까?</p>
  </section>
  <section id="picture" data-teach-level="1" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">4. 주문 번호로 체결량과 잔량을 확인한다</h2>
   <UnknownResponseViz />
   <FlowRail title="(가정) 주문 0.1 → 체결 0.04 → 대기 0.06 → 전체 체결 0.1" steps={[{actor:"얼마를 요청했나",movement:"0.1개와 한도 50,000달러를 적는다.",receives:"주문 식별자"},{actor:"얼마가 남았나",movement:"0.04개가 체결되면 0.06개가 남는다.",receives:"체결 기록과 대기 주문"},{actor:"돈이 얼마나 달라졌나",movement:"남은 체결과 총수수료 1.35를 대조한다.",receives:"포지션 0.1, 잔액 998.65"}]} />

   <p>응답이 오지 않으면 0.1개를 새로 주문하기 전에 기존 주문 번호나 직접 붙인 식별자로 조회한다. 취소 요청을 보내는 동안에도 남은 0.06개 중 일부가 먼저 체결될 수 있다. 그래서 최종 체결량과 잔량을 다시 맞춘다.</p>
   <p data-stage-bridge="picture" className="text-sm text-muted-foreground">요청이 도착하기 전에도 거래가 이어진다면 주문 한 건에 여러 기록이 필요하다.</p>
  </section>
  <section id="need" data-teach-level="2" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">5. 승인한 주문도 거절되거나 두 번 체결될 수 있다</h2>
   <ShortExplainer spec={SECTION_5} />
   <p>서명이 맞아도 담보 부족이나 가격 단위 오류는 요청을 거절할 사유가 된다. 반대로 0.1개 주문을 보낸 뒤 연결이 끊겼을 때 같은 주문을 새 식별자로 다시 보내면 둘 다 체결될 수 있다. 중복 서명을 막는 장치만으로는 같은 의도로 보낸 두 요청을 알아낼 수 없다.</p>
   <p>1,000 USDC로 5,000달러 계약을 유지할 때 가격이 내려가면 손실로 담보가 빠르게 줄어든다. 거래소는 상대방에게 지급할 돈을 마련할 수 있는지 계속 확인해야 한다. 자금 이동이 끝났는지 알려면 출발 체인의 전송 기록과 도착 계정에서 쓸 수 있는 잔액을 함께 살핀다.</p>
   <p data-stage-bridge="need" className="text-sm text-muted-foreground">요청과 체결, 담보 위험과 자금 이동을 각각 어디서 처리하는지 알아보자.</p>
  </section>
  <section id="order-lifecycle" data-teach-level="3" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">6. 주문과 담보는 어디서 처리하고 누가 순서를 정할까?</h2>
   <ShortExplainer spec={SECTION_6} />
   <p>HyperCore는 주문장, 현물과 무기한 계약, 담보 상태를 처리한다. HyperBFT는 Hyperliquid의 노드들이 공통 처리 순서를 확정하는 합의 체계다. API는 요청을 보내고 결과를 조회하는 통로여서 화면만 보고 합의 과정 전체를 알 수는 없다.</p>
   <p>처음 0.04개처럼 상대의 대기 주문을 가져가는 체결을 테이커(taker), 내 주문이 기다렸다가 상대와 만나는 체결을 메이커(maker)라고 한다. Gtc는 취소하거나 체결될 때까지 기다릴 수 있는 지정가 주문 방식이다. 주문 번호(oid)와 체결 이력, 보유한 계약의 수량과 방향을 뜻하는 포지션은 따로 조회한다.</p>
   <p>교차 증거금(cross margin)은 계정의 해당 범위에서 담보를 공유한다. 격리 증거금(isolated margin)은 포지션에 배정한 담보를 구분한다. 손익과 청산 판단에 쓰는 평가가격(mark price)은 마지막 체결 가격이나 외부 기준가격 하나와 다를 수 있다.</p>
   <p>HyperEVM은 스마트 계약을 실행하며 가스비는 HYPE로 낸다. HyperCore와 같은 합의 체계를 써도 주문 수수료와 EVM 가스비는 별개다. 확인일 기준 체인 ID는 메인넷이 999, 테스트넷이 998이다.</p>
   <CitationBlock source="Hyperliquid · HyperEVM" citeKey={2} href={`${DOCS}/for-developers/hyperevm`}>HyperBFT와 EVM 실행, 가스비로 쓰는 HYPE와 네트워크 식별자를 확인했다.</CitationBlock>
   <p data-stage-bridge="order-lifecycle" className="text-sm text-muted-foreground">0.1개 주문을 예로 들어 담보가 들어온 뒤 손실이 났을 때까지 따라가 보자.</p>
  </section>
  <section id="mechanism" data-teach-level="4" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">7. 담보가 들어온 뒤 체결과 청산을 판단하는 과정</h2>
   <CctpDepositViz />
   <p>먼저 거래할 계정의 담보 구역에 1,000 USDC가 들어왔는지 확인한다. 확인일의 공식 USDC 문서는 CCTP를 권장하며 기존 Arbitrum Bridge2는 사용 중단 예정(deprecated)으로 표시했다. CCTP에서 출발지 소각, 발행자 인증, 도착지 발행, HyperCore 반영은 별도 단계다. 예전 브리지의 입금 시간과 최소액을 CCTP에 그대로 적용하지 않는다.</p>
   <p>지갑에서 BTC 가격 50,000 이하에 0.1개를 사는 Gtc 요청과 요청 식별용 값(nonce)을 승인한다고 하자. HyperCore가 형식과 위험 조건을 확인한 결과 0.04개는 체결되고 0.06개는 대기로 기록됐다. 나머지 0.06개가 체결되면 두 체결량의 합 0.1과 총수수료 1.35를 포지션과 잔액에 대조한다.</p>
   <CancelFillOrderViz />
   <div id="consensus" className="scroll-mt-20"><p>체결과 취소 중 무엇을 먼저 반영했는지는 HyperBFT가 정한 공통 순서로 알 수 있다. 이 순서가 전 세계 사용자의 실제 클릭 시각을 알려 주거나 모든 주문의 네트워크 지연이 같다고 보장하지는 않는다. 여기서는 핵심 거래 엔진의 소스가 모두 공개됐다고 가정하지 않는다.</p></div>
   <MarginLadderViz />
   <div id="margin-liquidation" className="scroll-mt-20"><p>포지션을 정리하지 않아 아직 확정되지 않은 손실이 700 USDC, 펀딩 순지급액이 20 USDC라고 하자. 포지션을 유지하는 데 필요한 최소 담보인 유지 요구액은 300 USDC로 가정한다. 계정 가치는 1,000−1.35−700−20=278.65여서 요구액보다 21.35 부족하다. 실제 요구액은 예시의 300과 달리 자산, 규모 구간, 평가가격에 따라 다시 계산한다.</p></div>
   <p>공식 청산 규칙에 따르면 먼저 주문장에서 포지션을 닫으려 한다. 주문장에서 정리하지 못하고 계정 가치가 유지 요구액의 2/3 아래로 떨어져야 별도 인수 절차(backstop)가 시작된다. 이 사례의 기준은 200이므로 278.65는 아직 그 아래에 있지 않다. 실제 주문장 가격과 평가가격은 다를 수 있고 큰 포지션에는 부분 청산 규칙도 있다.</p>
   <Hip3BoundaryViz />
   <p>HIP-3에서는 외부 운영자가 가격 자료, 계약 조건, 레버리지 한도와 시장 종료를 정한다. 운영자별 거래소(DEX)마다 기본 담보 계산, 주문장과 설정이 따로 있다. 다만 자격을 갖춘 자산에 운영자가 교차 증거금을 한 번 허용하면 되돌릴 수 없다. 운영자가 다른 DEX 사이에도 위험이 이어질 수 있어 담보가 독립적이라는 가정이 깨진다.</p><p>확인일 문서는 메인넷에 500k HYPE를 예치하고 DEX 배포 후 최소 183일 동안 요건을 유지하도록 명시했다. 운영자가 haltTrading으로 거래를 멈추면 주문이 취소되고 현재 평가가격으로 정산된다. 시장 이름만 보고 일반 BTC 시장과 책임이 같다고 단정할 수 없다. 운영 잘못으로 예치금을 삭감해도 사용자 손실을 보상한다는 뜻은 아니다.</p>
   <CitationBlock source="Hyperliquid · USDC" citeKey={3} href={`${DOCS}/for-developers/api/usdc`}>2026-10-18에 CCTP 권장 여부와 기존 브리지의 상태를 확인했다.</CitationBlock>
   <CitationBlock source="Hyperliquid · Liquidations" citeKey={4} href={`${DOCS}/trading/liquidations`}>주문장 청산, 유지 요구액의 2/3를 쓰는 별도 인수 기준과 교차·격리 증거금의 범위를 확인했다.</CitationBlock>
   <CitationBlock source="Hyperliquid · HIP-3" citeKey={5} href={`${DOCS}/hyperliquid-improvement-proposals-hips/hip-3-builder-deployed-perpetuals`}>확인일의 문서에서 운영자 책임과 시장별 담보, 예치, 종료와 삭감 조건을 확인했다.</CitationBlock>
   <p data-stage-bridge="mechanism" className="text-sm text-muted-foreground">1,000의 담보에서 비용과 손실이 빠졌다. 이 중 공개 코드에서 확인할 수 있는 과정은 어디까지일까?</p>
  </section>
  <section id="source" data-teach-level="5" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">8. 공개 SDK가 돌려준 응답으로 무엇을 알 수 있을까?</h2>
   <HyperCoreEvmViz />
   <p>공식 Python SDK의 커밋 <code className="[overflow-wrap:anywhere]">2fdb18f9517675ea03695a0962bd19eece9c83f0</code>을 기준으로 삼았다. order()가 요청을 만들고 bulk_orders()가 자산을 번호로 바꾼 뒤 서명해 전송한다. 가격 50000과 수량 0.1은 전송용 필드 p와 s에 들어간다. 이 파일에서는 거래 상대나 청산 가격을 계산하지 않는다.</p>
   <SourceApplication source="공식 SDK · exchange.py order()" excerpt="return self.bulk_orders([order], builder)" application="여기서 0.1개 주문을 묶음 처리 경로로 넘긴다. 응답에서 0.04 체결과 0.06 대기를 확인한 뒤 체결 이력과 잔액을 따로 조회해야 예시의 998.65와 대조할 수 있다." />
   <div className="flex flex-wrap gap-3"><CodeViewButton label="order → bulk_orders 원본" onClick={()=>sidebar.open("order",codeRefs.order)} /><CodeViewButton label="가격과 수량의 전송 형식" onClick={()=>sidebar.open("wire",codeRefs.wire)} /><CodeViewButton label="ok 응답 뒤 대기 여부와 주문 번호 확인" onClick={()=>sidebar.open("status",codeRefs.status)} /></div>
   <CitationBlock source="Hyperliquid Python SDK · pinned 2fdb18f" citeKey={6} href="https://github.com/hyperliquid-dex/hyperliquid-python-sdk/tree/2fdb18f9517675ea03695a0962bd19eece9c83f0">원본 파일과 MIT 라이선스를 보존했다. 예제의 ETH 0.2·1100 주문은 테스트넷 사례로 본문의 BTC 예시와 구분한다.</CitationBlock>
   <div id="hyperevm-bridge" className="scroll-mt-20 space-y-5"><p>EVM 계약의 주문은 CoreWriter를 거친다. 버전 1과 작업 ID 1이 주문임을 나타내며 자산, 매수 방향, 가격, 수량과 주문 방식을 ABI 형식으로 보낸다. 문서에 따라 가격과 수량에 10⁸을 곱하면 각각 5,000,000,000,000과 10,000,000이 된다.</p><p>EVM 영수증에 성공이라고 적혀도 주문 처리가 늦어질 수 있다. BTC 0.1개가 모두 체결됐는지는 Core의 최종 기록에서 다시 확인한다.</p></div>

   <CitationBlock source="Hyperliquid · Interacting with HyperCore" citeKey={7} href={`${DOCS}/for-developers/hyperevm/interacting-with-hypercore`}>CoreWriter의 인코딩과 지연, 별도로 남는 Core 실행 기록을 확인했다. 조회용 사전 컴파일 계약의 설명에 testnet 문구가 남아 있어 실제 네트워크와 시스템 주소의 지원 범위는 따로 확인해야 한다.</CitationBlock>
   <p data-stage-bridge="source" className="text-sm text-muted-foreground">SDK에서 받은 응답과 Core의 실행 결과가 다를 수 있다. 같은 담보로 만기가 있는 상품을 거래하면 무엇이 달라질까?</p>
  </section>
  <section id="comparison" data-teach-level="6" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">9. HIP-4에서 결과에 따라 받는 금액이 달라진다</h2>
   <Hip4PayoffViz />
   <p>1,000 USDC 중 60으로 Yes 100개를 개당 0.60에 샀다고 가정한다. 결과가 Yes면 100, No면 0을 받아 수수료 전 손익은 +40 또는 −60이다. 나머지 940은 이 사례에서 쓰지 않았다. BTC 0.1개에 해당하는 무기한 계약으로 5,000달러어치의 가격 변동을 떠안는 앞의 사례와 지급 구조가 다르다.</p>
   <SourceApplication source="Hyperliquid · HIP-4, Overview" excerpt="does not involve leverage or liquidations" application="Yes 100개를 60에 샀을 때는 미리 정한 범위의 지급액을 전부 담보로 뒀다. 앞의 BTC 계약처럼 가격 손실로 유지 조건을 충족하지 못해 청산되는 구조와 다르다. 담보가 충분해도 Yes가 나올 가능성이나 60을 회수할 수 있는지는 보장하지 않는다." />
   <p>HIP-4에서는 Yes가 settleFraction, No가 1−settleFraction을 받는다. 양쪽을 한 주문장에 합치면 Yes를 0.60에 사는 주문은 No를 0.40에 파는 주문에 대응한다. 0·1로 나뉘는 이진 정산 외에 일정 범위 안에서 정산하는 계약도 있어 실제 상품 조건을 살펴야 한다.</p>
   <p>확인일 공식 개요에는 메인넷 초기 출시와 단계적 확대가 적혀 있었지만 별도 배포자 API에는 Testnet-only 표기가 남아 있었다. 초기 수수료를 0으로 소개한 개요와 후속 수수료 문서도 구분해야 한다. 모든 배포 기능이 메인넷에서 활성화됐거나 계속 무료라고 단정할 수 없다.</p>
   <CitationBlock source="Hyperliquid · HIP-4 Outcome markets" citeKey={8} href={`${DOCS}/hyperliquid-improvement-proposals-hips/hip-4-outcome-markets`}>2026-10-18 원문에서 전액 담보와 고정 범위 정산 방식, 초기 출시 범위를 확인했다.</CitationBlock>
   <CitationBlock source="Hyperliquid · HIP-4 deployer actions" citeKey={9} href={`${DOCS}/for-developers/api/hip-4-deployer-actions`}>확인일의 Testnet-only 표기를 유지했다. 문서의 기능이 모두 메인넷에서 활성화됐다고 해석하지 않는다.</CitationBlock>
   <p data-stage-bridge="comparison" className="text-sm text-muted-foreground">같은 1,000이라도 계약의 지급 구조에 따라 위험이 달라진다. 체결 뒤에도 남아 있는 위험을 살펴보자.</p>
  </section>
  <section id="risk-checklist" data-teach-level="7" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">10. 체결을 확인한 뒤에도 자금을 회수할 때까지 남는 위험</h2>
   <ShortExplainer spec={SECTION_10} />
   <p>HyperCore가 거래를 함께 기록하더라도 외부 가격 자료가 올바른지, 발행자가 자산을 상환할 능력이 있는지는 보장하지 않는다. HIP-3 운영자의 시장 종료 권한과 담보 토큰의 발행자, 회수 경로를 확인해야 한다. 계정에서 통합 모드나 포트폴리오 증거금(portfolio margin)을 쓰면 이 사례의 단순한 담보 구분을 그대로 적용할 수 없다.</p>
   <p>수수료는 거래 규모, 계정 등급, 할인, 시장 배율과 외부 거래 화면 운영자(builder)의 조건에 따라 달라진다. HIP-3의 추가 배율은 실제 설정과 userFees를 조회해 계산한다.</p>
   <p>주문을 체결하고 화면에 잔액이 표시돼도 현금을 회수한 것은 아니다. 출금을 요청한 뒤 발행자 인증과 도착지 처리가 끝났는지까지 확인해야 한다.</p>
   <p>공식 문서마다 기능 설명이 다르면 확인일과 네트워크, 실제 API 지원 범위를 각각 기록한다. 서로 다른 설명을 하나의 결론으로 합치지 않는다. 담보와 청산이 일반적으로 어떻게 작동하는지는 <Link className="underline" to="/finance/markets/forwards-and-futures">선물과 증거금</Link>에서 이어 읽을 수 있다.</p>
   <p data-stage-bridge="risk-checklist" className="text-sm text-muted-foreground">서명, 체결, 담보 위험, 자금 이동을 한 주문의 기록으로 연결하면 어느 절차가 남았는지 알 수 있다.</p>
   <ReviewPrompts questions={["같은 50,000에 0.04는 테이커, 0.06은 메이커로 체결됐다. 총수수료와 손익 전 잔액은 각각 얼마일까? (3절)","유지 요구액이 300일 때 계정 가치 278.65와 기준 200은 청산 과정에서 각각 어떤 의미일까? (7절)"]} />
  </section>
 </article><CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={{}} projectMetas={{"hyperliquid-python-sdk":{id:"hyperliquid-python-sdk",label:"공식 Python SDK · 2fdb18f",badgeClass:"border-sky-500 bg-sky-500/10 text-sky-700"}}} /></>;
}
