import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_1, SECTION_3, SECTION_4, SECTION_6 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../../world-systems/FlowRail";
import SourceApplication from "../../world-systems/SourceApplication";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import DepositRetryViz from "./viz/DepositRetryViz";
import FastBridgeViz from "./viz/FastBridgeViz";
import FinalityClocksViz from "./viz/FinalityClocksViz";
import SdkStatusViz from "./viz/SdkStatusViz";
import StockTokenRightsViz from "./viz/StockTokenRightsViz";
import WithdrawalPathViz from "./viz/WithdrawalPathViz";
export default function RobinhoodChainSettlementArticle() { const sidebar=useCodeSidebar(); return <><article className="space-y-14">
<section id="overview" data-teach-level="S" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">1. 보낸 자산은 언제 도착하고 어떤 권리가 생길까?</h2>
      <ShortExplainer spec={SECTION_1} />
      <p>로빈후드 체인(Robinhood Chain)에서 자산을 보내면 지갑에 곧 성공 표시가 뜰 수 있다. 거래 순서를 정한 뒤 자료를 이더리움에 게시하고, 자산을 다른 체인으로 옮기려면 브리지에서 인출을 처리한다. 지갑에 나타난 성공은 그중 어디까지를 뜻할까?</p><p>2026-10-18에 확인한 공식 문서에서 체인 ID는 메인넷이 4663, 테스트넷이 46630이다. 예전에 테스트넷용으로 쓰던 주소에 메인넷 설명이 남은 경우도 있어 URL의 testnet 표기만으로 네트워크를 정하기 어렵다. 여기서는 일반 토큰을 옮기는 예를 따라간 뒤 주식 토큰(Stock Token)의 권리를 따로 살핀다.</p><CitationBlock source="Robinhood Chain · Connecting" citeKey={1} href="https://docs.robinhood.com/chain/connecting/">공식 문서에서 네트워크 식별자와 접속점(RPC), ETH 가스비와 이더리움 블롭 사용을 확인했다.</CitationBlock>
<p data-stage-bridge="overview" className="text-sm text-muted-foreground">먼저 누가 거래를 받고 누가 자산을 내주는지 보자.</p>
</section>
<section id="black-box" data-teach-level="B" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">2. 전송 승인부터 지급까지 누가 무엇을 기록할까?</h2>
      <FlowRail title="한 전송이 통과하는 네 역할" steps={[{actor:"지갑",movement:"체인·받는 곳·수량을 서명한다.",receives:"승인한 거래"},{actor:"L2 실행",movement:"순서를 정하고 계약을 실행한다.",receives:"실행 영수증"},{actor:"이더리움 게시",movement:"묶음 자료를 올리고 확정한다.",receives:"L1에 고정된 순서"},{actor:"인출 계약",movement:"인출 조건과 증거를 검사한다.",receives:"L1에서 실행한 지급"}]} />
      <p>사용자는 지갑으로 전송을 승인한다. 로빈후드 체인(L2)에서 계약을 실행하면 잔액이 바뀐다. 브리지는 L2의 기록과 이더리움(L1)의 지급을 잇는다. 토큰 발행자가 지급이나 상환 의무를 질 수도 있다. 화면에 같은 회사 이름이 보이더라도 각 단계의 담당자와 실패 조건은 구분해야 한다.</p>
<p data-stage-bridge="black-box" className="text-sm text-muted-foreground">한 사람이 10개를 보내고 받은 사람이 5개만 꺼낸다면 어느 기록부터 달라질까?</p>
</section>
<section id="case" data-teach-level="0" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">3. A가 100개 중 10개를 보내고 B가 5개를 인출한다</h2>
      <ShortExplainer spec={SECTION_3} />
      <p>공식 브리지(canonical bridge)가 지원한다고 가정한 가상 ERC-20 토큰 TOK를 A가 L2에 100개 갖고 있다. A가 B에게 10개를 보내면 전송 뒤 잔액은 A 90개, B 10개다. B가 5개를 이더리움으로 인출하기 시작하면 B의 L2 잔액은 5개가 되고 다른 5개는 인출 중이다. L1 지급이 성공해야 B의 L1 수령란에 5개를 적는다.</p><p>이 수량과 브리지 지원 여부는 연습용 가정이다. 실제 주식 토큰도 이 경로를 쓸 수 있다고 전제하지 않는다. TOK의 소수 자릿수를 18로 놓으면 10개를 서명할 때 쓰는 정수 수량은 10×10¹⁸이다. 가스비(gas)를 내는 ETH는 TOK 100개와 따로 계산하며 위 수량에서 빼지 않는다.</p>
<p data-stage-bridge="case" className="text-sm text-muted-foreground">처리 중인 5개를 이미 받은 잔액에 넣으면 어떤 차이가 생길까?</p>
</section>
<section id="picture" data-teach-level="1" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">4. B의 10개 중 인출한 5개를 두 번 세지 않는다</h2>
      <ShortExplainer spec={SECTION_4} />
      <div className="overflow-x-auto"><table className="w-full text-xs sm:text-sm"><caption className="mb-3 text-left">가상 TOK의 이동과 잔액. 수수료로 쓰는 ETH는 따로 계산한다.</caption><thead><tr><th className="p-1 sm:p-3 text-left">사건</th><th className="p-1 sm:p-3">A L2</th><th className="p-1 sm:p-3">B L2</th><th className="p-1 sm:p-3">인출 중</th><th className="p-1 sm:p-3">B L1</th></tr></thead><tbody>{[["시작",100,0,0,0],["10 전송 성공",90,10,0,0],["5 인출 시작",90,5,5,0],["L1 지급 성공",90,5,0,5]].map(r=><tr key={r[0]} className="border-t">{r.map((c,i)=><td key={i} className="p-1 sm:p-3 text-center">{c}</td>)}</tr>)}</tbody></table></div><p>인출 중인 5개는 아직 지급되지 않은 수량이다. 이 수량을 B의 L1 잔액에도 넣으면 합계가 원래 100개보다 커진다. L2의 인출 거래 해시와 인출 메시지 식별자, L1의 지급 거래 해시를 연결해야 중복 지급이나 누락을 찾을 수 있다.</p>
<p data-stage-bridge="picture" className="text-sm text-muted-foreground">총수량은 그대로인데 왜 B가 5개를 다시 쓰려면 기다려야 할까?</p>
</section>
<section id="need" data-teach-level="2" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">5. 빠른 영수증을 받고도 L1 인출을 기다리는 이유</h2>
      <FinalityClocksViz />
      <p>첫 실행 영수증은 거래 순서를 정하는 쪽이 거래를 처리했다는 빠른 확인이다. 아직 이더리움에 게시하기 전이라 이 단계에서는 그쪽이 정한 순서에 의존한다. 게시한 L1 블록이 확정되면 순서를 되돌리기가 훨씬 어려워진다. 그러나 공식 인출 메시지를 실행하려면 이의를 제기할 기간을 더 기다려야 한다.</p><p>공식 문서가 안내하는 시간은 빠른 확인까지 1초 미만, 게시까지 수분, 게시한 뒤 이더리움 블록 확정까지 약 13분이다. 혼잡이나 장애에 따라 달라질 수 있다. 인출할 때 기다리는 약 7일은 13분짜리 확인을 계속 반복하는 시간이 아니다.</p><CitationBlock source="Robinhood Chain · Transaction finality" citeKey={2} href="https://docs.robinhood.com/chain/transaction-finality/">거래 확정 단계와 공식 브리지의 인출 대기 약 7일을 구분한다. 혼잡과 장애에 따라 실제 지연은 달라질 수 있다.</CitationBlock>
<p data-stage-bridge="need" className="text-sm text-muted-foreground">어느 절차를 기다리는지는 거래 기록의 이름으로도 구분할 수 있다.</p>
</section>
<section id="names" data-teach-level="3" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">6. 전송 확인과 L1 블록 확정, 인출을 구분한다</h2>
      <ShortExplainer spec={SECTION_6} />
      <p>거래를 받아 순서를 정하는 주체가 시퀀서(sequencer)다. 시퀀서가 돌려주는 빠른 확인을 소프트 확인(soft confirmation)이라고 한다. 여러 거래를 한데 모은 묶음(batch)은 이더리움의 수신함(inbox)에 게시한다. 그 자료를 담은 이더리움 블록의 확정이 L1 최종 확정(L1 finality)이다.</p><p>인출(withdrawal)은 L2에서 L1으로 자산이나 메시지를 보내는 절차다. 결과에 이의를 제기할 기간(challenge period)이 지나고 다른 조건도 충족하면 L1 발신함(outbox)에서 메시지를 실행해 지급을 마친다. 출발지 영수증과 메시지 상태, 도착지 영수증을 한 종류의 확인 횟수로 더하면 안 된다.</p>
<p data-stage-bridge="names" className="text-sm text-muted-foreground">A가 보낸 10개와 B가 인출하는 5개는 어떤 기록으로 연결될까?</p>
</section>
<section id="mechanism" data-teach-level="4" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">7. A의 전송 기록에서 B의 L1 수령 기록까지</h2>
      <WithdrawalPathViz />
      <p>예시에서 A는 체인 4663, TOK 계약 주소, B 주소와 10개를 확인한 거래에 서명한다. 이더리움과 L2의 토큰 계약 주소는 다를 수 있어 공식 목록과 게이트웨이(gateway)의 주소 대응을 살핀다. 거래 해시만 있다면 어떨까? 영수증의 실행 상태(status)와 전송(transfer) 결과를 확인한 뒤 잔액 A 90개와 B 10개를 대조해야 한다.</p><p>그 거래를 담은 묶음이 이더리움에 게시됐는지, 해당 L1 블록이 확정됐는지 추적한다. B가 5개를 인출하면 별도 L2 인출 기록에 메시지가 남는다. 공식 안내의 약 7일을 거쳐 메시지를 실행할 수 있게 되면 L1 지급 청구(claim) 거래의 영수증과 수령한 5개를 확인한다. 이 거래에는 L1 가스비가 든다.</p><DepositRetryViz /><p>반대 방향인 입금에는 재실행할 수 있는 메시지(retryable ticket)를 쓰기도 한다. L1에서 처리한 뒤 가스 부족 등으로 L2 실행이 실패하면 공식 안내에 따라 7일 안에 재실행하는 경로가 있다. 입금 재실행 기한과 인출 이의 제기 기간에는 모두 7일이라는 숫자가 나오지만 목적이 다르다.</p><CitationBlock source="Robinhood Chain · Bridging" citeKey={3} href="https://docs.robinhood.com/chain/bridging/">입금 재실행과 인출 시작부터 L1 지급 청구까지의 순서, 두 체인의 토큰 주소 차이를 확인했다.</CitationBlock><CitationBlock source="Robinhood Chain · Protocol contracts" citeKey={4} href="https://docs.robinhood.com/chain/protocol-contracts/">메인넷과 테스트넷, L1과 L2별로 수신함과 발신함, 게이트웨이 목록을 구분해 제시한다.</CitationBlock>
<p data-stage-bridge="mechanism" className="text-sm text-muted-foreground">인출할 수 있게 됐다는 표시만으로 B의 잔액을 바꿔도 될까? 공개 개발 도구(SDK)의 상태값에서 답을 찾아보자.</p>
</section>
<section id="source" data-teach-level="5" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">8. SDK의 CONFIRMED 뒤에 남은 지급 절차</h2>
      <SdkStatusViz />
      <SourceApplication source="Arbitrum SDK · ChildToParentMessageNitro.status()" excerpt="ChildToParentMessageStatus.CONFIRMED" application="B의 5개를 보낼 메시지가 CONFIRMED여도 아직 실행 전이면 표의 인출 중 5개에 남긴다. execute()로 증명과 메시지를 발신함에 보내고 L1 거래가 성공해 B가 5개를 받아야 B의 L1 잔액에 적는다." /><p>아비트럼(Arbitrum) 공식 SDK의 커밋 <code className="break-all">cbb96c6f7f84d71bdef65d0fd9d3d7275a236711</code>에서 status()는 인출 메시지를 요약한 루트(send root)가 미확정이면 UNCONFIRMED를 돌려준다. 루트가 확정됐을 때는 어떨까? 이미 실행한 메시지면 EXECUTED, 아직 실행하지 않아 실행할 수 있으면 CONFIRMED다.</p><p>이 루트는 L2의 인출 메시지를 머클 트리로 요약한 값이다. 결과에 대한 주장(assertion)이 확정되면 L1 발신함에 올라간다. execute()는 먼저 상태를 검사한 뒤 증명과 메시지 위치, 수신처와 금액 등을 L1 발신함으로 전달한다.</p><div className="flex flex-wrap gap-3"><CodeViewButton label="CONFIRMED와 EXECUTED 원본" onClick={()=>sidebar.open("status",codeRefs.status)} /><CodeViewButton label="증명을 붙여 발신함에서 실행" onClick={()=>sidebar.open("execute",codeRefs.execute)} /></div><p>공개 SDK는 아비트럼 계열의 메시지 처리 절차를 보여 준다. 이 코드만으로 운영 중인 로빈후드 계약과 바이트코드가 같다고 볼 수는 없다. 실제 네트워크의 공식 주소와 구성, 배포 버전을 따로 대조해야 한다.</p><CitationBlock source="OffchainLabs · Arbitrum SDK, pinned cbb96c6" citeKey={5} href="https://github.com/OffchainLabs/arbitrum-sdk/blob/cbb96c6f7f84d71bdef65d0fd9d3d7275a236711/packages/sdk/src/lib/message/ChildToParentMessageNitro.ts">원본과 라이선스를 보존했다. 상태 조회와 지급 거래 실행이 어느 부분에서 갈리는지 볼 수 있다.</CitationBlock>
<p data-stage-bridge="source" className="text-sm text-muted-foreground">이제 B가 받은 수량은 10개로 두고 토큰의 종류만 바꿔 보자. 주식 토큰이면 어떤 권리가 생길까?</p>
</section>
<section id="comparison" data-teach-level="6" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">9. 주식 토큰 10개로 어떤 권리를 얻을까?</h2>
      <StockTokenRightsViz />
      <SourceApplication source="Robinhood Chain · Stock Tokens" excerpt="tokenised debt securities" application="주식 토큰 10개를 받았다고 기초 회사 주식 10주의 법적 소유권까지 기록할 수는 없다. RHJ가 발행한 채무증권의 조건과 경제적 노출을 확인한다. 앞에서 본 5개 인출도 이 상품이 공식 브리지를 지원한다고 가정한 예는 아니다." /><p>공식 설명에 따르면 발행자는 Robinhood Assets (Jersey) Limited(RHJ)다. 이 상품의 손익은 기초 주식이나 상장지수펀드(ETF)의 가격에 영향을 받는다. 이를 경제적 노출이라고 한다. 보유자는 기초 증권이나 그 발행자에 대해 직접적인 법적 권리나 수익적 권리를 얻지 않는다. 누구나 네트워크 기록을 열람할 수 있어도 판매 대상 투자자와 국가는 상품 조건에 따라 달라진다.</p><p>문서에서 주식 토큰은 소수점 아래 18자리를 쓰는 ERC-20이다. ERC-8056(Scaled UI Amount Extension)의 uiMultiplier는 토큰 한 개당 주식 환산 비율을 나타낸다. 이 비율은 18자리 고정소수로 기록하며 1e18은 1.0을 뜻한다.</p><p>표시 수량은 자릿수를 반영한 토큰 잔액(raw balance)에 단위를 맞춘 표시 배율(uiMultiplier)을 곱해 구한다. 잔액 10을 그대로 둔 채 배당이나 분할 처리로 배율이 바뀔 수 있다. 10토큰이 언제나 10주에 해당한다고 볼 수 있을까? 계약 잔액과 표시 배율을 함께 봐야 한다.</p><p>발행자에게 직접 청약할 수 있는 쪽은 자격을 갖춘 지정 참여자(Authorised Participant)다. 일반 앱에서 토큰 전송을 지원하는지와 구별해야 한다.</p><p>공식 문서의 발행과 소각 시간은 월요일 02:00부터 토요일 02:00까지다(CET/CEST). 종목별 거래 가능 시간은 별도 API로 확인한다. 이 시간 밖에 체인에서 거래할 수 있어도 신규 발행을 요청할 수 있다는 뜻은 아니다. 조건이 바뀔 수 있어 최신 기본 투자설명서와 상품별 최종 조건을 확인해야 한다.</p><CitationBlock source="Robinhood Chain · Stock Tokens" citeKey={6} href="https://docs.robinhood.com/chain/stock-tokens/">권리와 발행자, 토큰 잔액과 표시 배율, 직접 청약 자격과 발행 시간을 확인했다.</CitationBlock><CitationBlock source="Robinhood Assets Jersey · Product documents" citeKey={7} href="https://docs.robinhood.com/rhj">상품별 권리와 국가별 제한에는 투자설명서와 추가 문서, 최종 조건이 적용된다.</CitationBlock>
<p data-stage-bridge="comparison" className="text-sm text-muted-foreground">지급 시점을 앞당기는 서비스라면 기존 확인 절차에 어떤 조건이 더 붙을까?</p>
</section>
<section id="limits" data-teach-level="7" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">10. 먼저 지급하는 브리지에는 어떤 조건이 붙을까?</h2>
      <FastBridgeViz />
      <p>별도의 브리지가 B에게 5개를 먼저 지급하는 경우도 있다. 이때는 자금을 먼저 내는 유동성 제공자와 메시지 검증 방식, 별도 계약의 조건을 확인한다. 공식 브리지의 이의 제기 절차는 남아 있을 수 있다. 빠른 지급에 드는 대가와 지급에 실패했을 때 누구에게 청구할지도 살핀다.</p><p>시퀀서 장애와 게시 지연, 스마트 계약 오류와 관리자 권한, 발행자의 상환 조건은 각기 다른 위험이다. 같은 브랜드의 문서라도 확인한 날짜와 네트워크를 맞춰야 한다. 공식 안내의 약 13분과 7일은 모든 상황에서 지급 기한을 보장하는 수치가 아니다.</p><p>로빈후드 체인이 이더리움의 자료 수요에 기여한 몫은 <Link className="underline" to="/cs/blockchain/robinhood-chain-blob-demand">블롭 수요 글</Link>에서 따로 계산한다. 기관 상품의 토큰과 자산, 현금의 관계는 <Link className="underline" to="/cs/blockchain/rwa-composition">실물 자산의 권리와 회수</Link>에서 이어진다.</p>
<p data-stage-bridge="limits" className="text-sm text-muted-foreground">A의 90개와 B의 L2 잔액 5개, B의 L1 수령 5개까지 추적했다. 지갑의 빠른 확인과 지급 완료는 각각의 영수증에서 읽고 상품의 권리는 발행 조건에서 읽는다.</p>
<ReviewPrompts questions={["B의 인출 메시지가 CONFIRMED이면 5개를 L1에서 이미 받은 걸까? (4절과 8절)", "주식 토큰의 잔액 10이 기초 주식 10주의 직접 소유권과 다른 이유는 무엇일까? (9절)"]} />
</section>
</article><CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={{}} projectMetas={{"arbitrum-sdk": {"id": "arbitrum-sdk", "label": "공식 SDK · cbb96c6", "badgeClass": "border-sky-500 text-sky-700"}}} /></>; }
