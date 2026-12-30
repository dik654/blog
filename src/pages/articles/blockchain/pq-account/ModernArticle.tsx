import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import FlowRail from "../../world-systems/FlowRail";
import SourceApplication from "../../world-systems/SourceApplication";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import { pinnedCodeRefs as codeRefs } from "./pinnedCodeRefs";
import LedgerSplitViz from "./viz/LedgerSplitViz";
import NonceLayoutViz from "./viz/NonceLayoutViz";
import HandleOpsBranchViz from "./viz/HandleOpsBranchViz";
import AuthorityPathsViz from "./viz/AuthorityPathsViz";
import DualSignaturePolicyViz from "./viz/DualSignaturePolicyViz";
import { EntryPointTraceViz, RequestOutcomeViz, TransferLedgerViz, TransferOverviewViz } from "./viz/AccountRecordsViz";

const SOURCE = "https://github.com/eth-infinitism/account-abstraction/tree/1c6b669d0eea734e09a87e095ba15e076151718a";
export default function ModernArticle() {
 const sidebar = useCodeSidebar();
 return <><article className="space-y-14 [overflow-wrap:anywhere]">
  <section id="overview" data-teach-level="S" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">1. 계정의 서명 방식을 바꿀 때 무엇을 확인할까?</h2>
   <TransferOverviewViz />
   <p>민지는 지갑에서 0.1 ETH 송금을 승인했다(가정). 지갑이 요청을 보낸 뒤 받는 사람의 잔액은 얼마나 늘었을까? 송금에 든 비용은 어디서 빠졌을까?</p>
   <p>계정이 어떤 요청을 받아들일지 프로그램으로 정하는 방식을 계정 추상화라고 한다. 서명 방식을 바꿀 때도 기존 계정에서 누가 송금을 승인하고 어떤 기록을 남겼는지부터 살펴야 한다.</p>
   <p>계정은 돈을 보내기 전에 요청자의 권한, 요청의 재사용 여부, 실행 비용을 확인합니다. 양자 공격에 대비한 새 서명을 붙일 때도 이 질문은 남습니다. 서명 하나를 바꾸는 동안 직접 송금·복구·업그레이드에 쓰는 다른 권한을 놓치면 기존 경로로 돈을 움직일 수 있습니다.</p>
   <p>기존 계정의 7번 요청을 따라가며 송금과 정산이 끝난 뒤의 기록을 확인한다. 이 사례에 인용한 공식 자료의 확인일은 2026-10-04다.</p>
   <p data-stage-bridge="overview" className="text-sm text-muted-foreground">송금 권한을 빠뜨리지 않고 옮기려면 먼저 요청을 전달하는 쪽과 돈을 보내는 쪽을 구별해야 한다.</p>
  </section>
  <section id="black-box" data-teach-level="B" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">2. 누가 송금을 요청하고 누가 돈을 보낼까?</h2>
   <FlowRail
    title="민지가 승인한 0.1 ETH 요청을 처리하는 순서"
    steps={[
     { actor: "지갑과 제출자", movement: "민지는 지갑에서 받는 주소와 수량, 비용 조건을 확인하고 서명한다. 제출자가 그 요청을 전달한다.", receives: "민지의 송금 지시" },
     { actor: "검사 계약과 계정", movement: "계정이 권한을 확인한다. 계약은 순번을 대조하고 예치금에서 비용을 예약한다.", receives: "민지가 서명한 송금 요청" },
     { actor: "계정과 수신자", movement: "계정이 0.1 ETH를 보낸다. 계약은 비용을 정산하고 요청별 결과를 남긴다.", receives: "검증을 통과한 요청" },
    ]}
   />
   <p>민지 대신 요청을 제출해도 민지의 서명 권한까지 얻지는 않는다. 여러 요청을 묶은 거래가 성공했어도 송금마다 결과가 다를 수 있다. 그래서 요청별 기록을 함께 읽는다.</p>
   <p>비용도 별도로 기록한다. 민지가 송금에 쓸 돈은 계정에 있고, 수수료를 내려고 미리 맡겨 둔 돈은 별도 계약이 관리한다. 이 돈을 비용 예치금이라고 한다.</p>
   <p data-stage-bridge="black-box" className="text-sm text-muted-foreground">민지가 0.1 ETH를 보내면 계정과 예치금에서 각각 얼마가 줄어들까?</p>
  </section>
  <section id="case" data-teach-level="0" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">3. 0.1 ETH를 보낸 뒤의 세 잔액</h2>
   <TransferLedgerViz />
   <p>민지의 기존 계정을 A, 수신자를 B라고 하자. A의 송금 잔액은 1 ETH, 별도로 맡긴 비용 예치금은 0.02 ETH다. B의 잔액은 0 ETH이고 A가 쓸 다음 순번은 7이다.</p>
   <p>민지가 직접 서명한 요청 한 건을 처리한다(가정). 새 계정을 만들지 않고 비용도 다른 사람에게 맡기지 않는다. B에게 보낼 0.1 ETH와 별도로 예치금에서 최대 0.003 ETH를 예약한다.</p>
   <p>검사부터 실행과 정산까지 모두 마친 뒤 실제 청구액을 0.001 ETH로 가정한다. 설명용 금액이며, 7절에서 이 비용을 계산하는 과정을 살펴본다.</p>
   <p>송금이 성공하면 A에는 1 ETH에서 0.1 ETH를 뺀 0.9 ETH가 남는다. B는 0.1 ETH를 받는다. 예치금에서는 실제 비용 0.001 ETH만 빠져 0.019 ETH가 남고 다음 순번은 8이 된다.</p>
   <p data-stage-bridge="case" className="text-sm text-muted-foreground">예약액에서 쓰지 않은 0.002 ETH는 예치금으로 돌아간다. A의 송금 잔액에 이 돈을 더하지 않는 이유는 정산 순서를 보면 알 수 있다.</p>
  </section>
  <section id="picture" data-teach-level="1" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">4. 비용을 예약하고 남은 돈을 돌려주는 순서</h2>
   <LedgerSplitViz />
   <p>송금 장부의 막대 하나는 1 ETH, 비용 장부의 막대 하나는 0.02 ETH다. 막대 길이는 같아도 송금액은 0.1 ETH이고 실제 비용은 0.001 ETH다.</p>
   <dl className="divide-y text-sm tabular-nums">
    {[
      ["시작", "1", "0.020", "0", "7"],
      ["검증과 비용 예약", "1", "0.017 + 예약 0.003", "0", "8 (잠정)"],
      ["송금과 정산 완료", "0.9", "0.019", "0.1", "8"],
    ].map(([step, a, deposit, b, next]) => (
      <div key={step} className="grid gap-2 py-3 sm:grid-cols-[1fr_2fr]">
       <dt className="font-bold">{step}</dt>
       <dd className="space-y-1">
        <p>A 송금 잔액 <strong>{a} ETH</strong></p>
        <p>A 비용 예치금 <strong>{deposit} ETH</strong></p>
        <p>B 잔액 <strong>{b} ETH</strong></p>
        <p>다음 순번 <strong>{next}</strong></p>
       </dd>
      </div>
    ))}
   </dl>
   <p>검증 단계에서 0.003 ETH를 예약하면 당장 쓸 수 있는 예치금은 0.017 ETH다. 이때 다음 순번도 8로 바뀐다. 다만 요청을 담은 거래 전체를 취소하면 두 값이 모두 원래대로 돌아간다.</p>
   <p>거래가 성공하면 예약한 0.003 ETH 중 0.001 ETH를 내고 0.002 ETH를 돌려받는다. 예치금 0.017 ETH에 환급액을 더하면 0.019 ETH다.</p>
   <p>이제 A와 B의 송금 잔액에 예치금을 더하면 1.019 ETH다. 이미 낸 비용 0.001 ETH까지 합치면 처음의 1.02 ETH와 맞는다.</p>
   <p data-stage-bridge="picture" className="text-sm text-muted-foreground">장부 합계가 맞더라도 B가 돈을 받았다고 단정할 수 있을까? 7번 요청의 실행 결과도 확인해야 한다.</p>
  </section>
  <section id="need" data-teach-level="2" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">5. 다음 순번이 8이면 송금도 성공했을까?</h2>
   <RequestOutcomeViz />
   <p>민지가 서명한 것은 0.1 ETH를 보내는 7번 요청 한 건이다. 이미 순번 7을 썼다면 서명이 맞더라도 같은 요청을 다시 받아들이지 않는다. 다른 체인이나 다른 검사 계약에서도 이 서명을 같은 송금 권한으로 인정하지 않아야 한다.</p>
   <p>서명과 순번이 맞아도 수신 계약이 송금을 거절할 수 있다. 이 경우 B가 돈을 받지 못한다. 실행에 필요한 자원(gas)이 부족해도 마찬가지다. 검사하고 실행을 시도하는 데 든 비용은 청구될 수 있다.</p>
   <p>체인에 제출하기 전에도 권한과 비용 조건을 미리 시험할 수 있다. 그 뒤 블록에 기록될 때까지 계정 상태가 그대로일지, 송금이 성공할지는 이 시험만으로 알 수 없다.</p>
   <p data-stage-bridge="need" className="text-sm text-muted-foreground">7번을 이미 썼는지, 실제로 돈을 보냈는지, 비용을 얼마나 냈는지 구별하려면 각 기록의 이름을 알아야 한다.</p>
  </section>
  <section id="names" data-teach-level="3" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">6. 요청에 적힌 순번과 비용을 읽는 법</h2>
   <NonceLayoutViz />
   <p>같은 요청을 다시 쓰지 못하도록 요청에 넣는 값이 <code>nonce</code>다. 이 구현에서는 상위 192비트에 순번을 구분하는 값인 <code>key</code>를 넣는다. 하위 64비트에는 그 안에서 쓸 순번인 <code>sequence</code>를 넣는다.</p>
   <p>계정마다, 또 같은 계정 안에서도 key마다 순번을 따로 센다. 민지의 7번 요청은 <code>key=0</code>인 경우다. 이때는 sequence가 7에서 8로 올라가면 다음 nonce도 8이 된다.</p>
   <p>계정이 검증할 요청 한 건을 <code>UserOperation</code>이라고 한다. 제출자(bundler)는 여러 요청을 모아 공통 처리 계약인 <code>EntryPoint</code>로 보낸다. 이때 보내는 일반 체인 거래가 계약의 <code>handleOps</code>를 호출한다.</p>
   <p>계정은 <code>validateUserOp</code>로 권한을 확인한 결과를 돌려준다. 요청에 담은 호출 내용이 <code>callData</code>다. 민지의 요청이 검증을 통과하면 그 내용에 따라 계정의 <code>execute</code>가 송금을 처리한다.</p>
   <p>EntryPoint가 관리하는 예치금을 <code>deposit</code>이라 한다. 실행 전에 예약할 비용은 <code>prefund</code>다. 여기서는 예치금 0.02 ETH 중 0.003 ETH를 예약한다. B에게 보낼 0.1 ETH는 A의 송금 잔액에서 나간다.</p>
   <p>실행에 쓰는 자원은 gas 단위로 센다. 청구할 gas에 단위당 가격을 곱하면 비용이 나온다. 가격을 표시할 때 쓰는 1 Gwei는 10억분의 1 ETH다.</p>
   <p>민지의 계정은 이미 배포된 일반 계정이다. 이 사례에서는 서명을 모아서 검증하거나 비용을 후원하는 계약(paymaster)을 쓰지 않는다. EIP-7702에 따른 위임도 사용하지 않는다.</p>
   <p>양자내성 서명 중 ML-DSA는 NIST FIPS 204의 표준입니다. 계정 검증 코드를 바꿀 수 있다는 성질과 ML-DSA를 해당 체인에서 실행할 수 있다는 성질은 별개입니다. 서명 원리는 <Link className="underline" to="/cs/crypto/post-quantum-signatures">양자내성 서명</Link>, 위협의 원리는 <Link className="underline" to="/cs/crypto/quantum-computing-and-cryptographic-risk">양자 계산과 암호 위험</Link>으로 이어집니다. 타원곡선 서명을 깨는 데 드는 양자 자원의 추정 방식은 <Link className="underline" to="/cs/quantum/shor-algorithm-circuit-and-cost#dlog">Shor 알고리즘의 이산로그판</Link>에서 읽습니다(2026-12 기준).</p>
   <p data-stage-bridge="names" className="text-sm text-muted-foreground">7번 요청이 EntryPoint에 도착한 뒤 어떤 순서로 잔액과 순번이 바뀌는지 따라가 보자.</p>
  </section>
  <section id="account-abstraction-validation" data-teach-level="4" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">7. 7번 요청의 검증부터 비용 정산까지</h2>
   <HandleOpsBranchViz />
   <p>지갑은 요청의 발신자(sender)에 A를, nonce에 7을 넣는다. callData에는 B에게 0.1 ETH를 보내라는 내용을 담는다. 지갑은 gas와 비용 조건도 함께 정한다.</p>
   <p>이 구현은 요청 구조의 해시와 서명할 환경 정보인 EIP-712 도메인(domain)을 결합한다. 도메인에는 이름 <code>ERC4337</code>과 버전 <code>1</code>, 체인 식별자(<code>chainId</code>)와 검증 계약 주소가 들어간다.</p>
   <p>서명 자체는 요청 구조의 해시에 넣지 않는다. 계정 배포나 paymaster가 포함된 요청이라면 해당 버전의 추가 인코딩 규칙도 따라야 한다.</p>
   <p>bundler가 사전 검사를 마치고 요청을 제출하면 handleOps가 검증을 시작한다. 계정의 validateUserOp는 허용된 EntryPoint가 호출했는지 확인하고 서명을 검사한다. 예치금이 부족하면 계정이 그 차액을 보낸다. 이 사례에서는 예치금이 충분해 추가 입금액이 0 ETH다.</p>
   <p>EntryPoint는 예치금에서 0.003 ETH를 예약한 뒤 nonce를 확인하고 갱신한다. 이어서 계정이 돌려준 서명 검증 결과와 유효 기간 등을 확인한다.</p>
   <p><code>BaseAccount</code>의 <code>_validateNonce</code>는 계정별로 조건을 넣도록 비워 둔 함수다. 실제 순번을 비교하고 갱신하는 함수는 EntryPoint가 호출하는 <code>NonceManager._validateAndUpdateNonce</code>다.</p>
   <p>A의 key=0에서 현재 sequence는 7이다. 요청에 적힌 값과 같으므로 다음 값을 8로 올린다. 검증 실패로 handleOps 전체를 취소(revert)하면 순번과 예치금도 원래대로 돌아간다.</p>
   <p>모든 요청의 검증을 마치면 EntryPoint가 callData에 따라 A를 호출한다. 그제야 A의 execute가 송금 잔액에서 B에게 0.1 ETH를 보낸다.</p>
   <p>비용은 사전 처리와 검증, 실행과 정산에 든 gas를 합쳐 계산한다. 추가로 부과할 비용(penalty)까지 반영한 청구량은 100,000 gas로 잡는다. 단위당 가격은 10 Gwei로 둔다(가정).</p>
   <ol className="list-decimal space-y-2 pl-6">
    <li>100,000 gas에 gas당 10 Gwei를 곱하면 1,000,000 Gwei다.</li>
    <li>1 ETH가 10억 Gwei이므로 실제 비용은 0.001 ETH다.</li>
    <li>예약한 0.003 ETH에서 0.001 ETH를 빼면 예치금으로 돌아갈 금액은 0.002 ETH다.</li>
   </ol>
   <p>마지막으로 요청별 결과인 <code>UserOperationEvent</code>를 읽는다. <code>success</code>는 이 요청의 실행이 성공했는지, <code>actualGasCost</code>는 실제로 얼마를 청구했는지 알려 준다. 두 값을 송금 잔액과 예치금, 다음 순번에 맞춰 본다.</p>
   <dl className="divide-y text-sm leading-6">
    <div className="space-y-1 py-3">
     <dt className="font-bold">bundler가 사전 검사에서 거절한 경우</dt>
     <dd>아직 체인에 들어가지 않았다. 요청 영수증(receipt)이 생겼다거나 B가 0.1 ETH를 받았다고 표시하지 않는다.</dd>
    </div>
    <div className="space-y-1 py-3">
     <dt className="font-bold">검증에 실패해 거래 전체를 취소한 경우</dt>
     <dd>서명 오류(AA24), 잘못된 nonce(AA25), prefund 부족(AA21) 등 원인을 확인한다. 거래 전체를 취소하면 계정의 nonce와 deposit 변경도 취소한다.</dd>
    </div>
    <div className="space-y-1 py-3">
     <dt className="font-bold">검증한 뒤 수신자 호출만 실패한 경우</dt>
     <dd>거래 묶음(bundle)이 성공해도 이 요청에는 <code>success=false</code>가 찍힌다. 이때는 다음 nonce 8과 실행을 시도한 비용이 남을 수 있다.</dd>
    </div>
   </dl>
   <p>bundle 거래 전체를 취소해도 제출자가 체인 거래에 쓴 gas 비용은 생길 수 있다. 이 비용은 취소된 계정의 예치금 청구와 구분한다. 송금에 실패했다면 실제 수수료는 요청별 기록에서 읽어야 한다. 성공 사례에서 가정한 0.001 ETH와 같다고 볼 근거는 없다.</p>
   <p data-stage-bridge="account-abstraction-validation" className="text-sm text-muted-foreground">순번이 7로 돌아가는 경우와 8로 남는 경우가 어디서 갈리는지 코드에서 확인해 보자.</p>
  </section>
  <section id="source" data-teach-level="5" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">8. EntryPoint 코드에서 7번 요청을 찾는 법</h2>
   <EntryPointTraceViz />
   <p>코드는 <code>eth-infinitism/account-abstraction</code>에서 읽는다. 기준 커밋은 <code>1c6b669d0eea734e09a87e095ba15e076151718a</code>다. 이 버전의 <code>SimpleAccount</code>는 기존 ECDSA 서명을 쓰는 예제다.</p>
   <SourceApplication
    source="EntryPoint.sol · getUserOpHash, 고정 commit"
    excerpt="MessageHashUtils.toTypedDataHash(getDomainSeparatorV4(), userOp.hash(overrideInitCodeHash))"
    application="PackedUserOperation에는 nonce 7과 0.1 ETH 송금 호출이 들어간다. 이 버전의 타입 규칙에 따라 요청을 인코딩한다. 동적 길이의 바이트를 해시하는 방식과 도메인도 일치해야 한다. chainId나 EntryPoint가 다른 요청의 서명은 거절한다."
   />
   <p>코드에서 <code>getUserOpHash</code>를 찾으면 서명할 요청과 도메인을 어떻게 결합하는지 볼 수 있다. 이어서 계정이 어떤 권한을 확인하는지, 다음 순번은 어느 함수에서 8로 바뀌는지 살펴본다.</p>
   <div className="flex flex-wrap gap-3"><CodeViewButton label="EIP-712 userOpHash 원본" onClick={()=>sidebar.open("hash",codeRefs.hash)} /><CodeViewButton label="서명 대상 필드 인코딩" onClick={()=>sidebar.open("fields",codeRefs.fields)} /><CodeViewButton label="validateUserOp의 책임" onClick={()=>sidebar.open("validation",codeRefs.validation)} /><CodeViewButton label="nonce 7에서 8로" onClick={()=>sidebar.open("nonce",codeRefs.nonce)} /></div>
   <p><code>handleOps</code>는 검증을 모두 마치고 나서 각 요청을 실행한다. 7번 송금을 실행한 뒤에는 예약액에서 실제 비용을 뺀다. 남은 돈을 예치금으로 돌려주는 부분에서 환급액을 대조할 수 있다.</p>
   <div className="flex flex-wrap gap-3"><CodeViewButton label="검증 뒤 실행하는 handleOps" onClick={()=>sidebar.open("loops",codeRefs.loops)} /><CodeViewButton label="실행 실패 뒤 정산" onClick={()=>sidebar.open("execute",codeRefs.execute)} /><CodeViewButton label="prefund 차감과 환급" onClick={()=>sidebar.open("gas",codeRefs.gas)} /></div>
   <div id="paper-erc4337" className="scroll-mt-20 space-y-3">
    <p>ERC-4337은 계정마다 권한과 비용을 정하는 규칙이 달라도 공통 경로로 요청을 제출할 수 있게 한다. UserOperation을 bundler가 제출하고 EntryPoint가 검증한 뒤 실행하는 절차를 정한다. 어떤 양자내성 서명을 고를지, 검증에 얼마가 들지는 따로 확인해야 한다.</p>
    <p>코드 주석에 적힌 버전은 v0.9다. 특정 시점의 개발 코드이므로 네트워크에서 실제로 쓰는 배포 주소와 버전은 별도로 대조해야 한다.</p>
    <CitationBlock source="ERC-4337 · Final, EIP-712와 EntryPoint" citeKey={1} href="https://eips.ethereum.org/EIPS/eip-4337">2026-10-04에 원문의 EIP-712와 nonce 설명을 이 코드와 대조했다. 검증부터 실행과 환급까지의 순서도 확인했다.</CitationBlock>
   </div>
   <CitationBlock source="eth-infinitism/account-abstraction · pinned 1c6b669" citeKey={2} href={SOURCE}>Solidity 원문과 라이선스는 그대로 두었다. 코드 창의 해설은 원문과 따로 표시한다.</CitationBlock>
   <p data-stage-bridge="source" className="text-sm text-muted-foreground">SimpleAccount가 서명을 확인하는 위치를 찾았다. 같은 자리에 ML-DSA를 쓰려면 체인과 제출자가 어떤 형식을 지원해야 할까?</p>
  </section>
  <section id="ml-dsa-signature-boundary" data-teach-level="6" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">9. 서명 형식과 계정의 실행 권한</h2>
   <AuthorityPathsViz />
   <div id="paper-fips204" className="scroll-mt-20 space-y-3">
    <p>7번 요청을 새 서명으로 처리하려면 먼저 계정의 검증 코드가 그 형식을 읽을 수 있어야 한다. FIPS 204는 ML-DSA의 키 생성과 서명, 검증과 인코딩 방법을 정한다.</p>
    <p>ML-DSA-44의 공개키는 1,312바이트이고 서명은 2,420바이트다. 비교할 ECDSA 서명을 65바이트로 두면 서명만 2,355바이트 늘어난다. 이 차이로는 검증에 드는 gas나 시간을 알 수 없다.</p>
    <p>서명하는 쪽과 검증하는 쪽이 같은 표준과 매개변수 묶음을 쓰는지도 확인한다. 키와 context, 원문과 사전 해시 중 어느 쪽을 쓰는지(pure/prehash)도 맞춘다. 실제 검증기(verifier)가 이 규칙대로 바이트를 읽어야 한다.</p>
    <CitationBlock source="NIST FIPS 204 · 최종 표준과 Table 2" citeKey={3} href="https://nvlpubs.nist.gov/nistpubs/fips/nist.fips.204.pdf">표 2(Table 2)에서 ML-DSA-44의 공개키와 서명 크기를 확인했다. 이 수치가 EVM 배포 비용이나 보안 인증을 뜻하지는 않는다.</CitationBlock>
   </div>
   <div id="paper-erc7562" className="scroll-mt-20 space-y-3">
    <p>그다음은 제출자가 이 검증 코드를 받아들이는지 살펴볼 차례다. ERC-7562는 검증 코드가 실행 환경에 의존하거나 저장소에 접근할 수 있는 범위를 정한다. bundler가 과도한 자원 사용을 제한하는 규칙도 다룬다.</p>
    <p>서명 필드인 <code>signature</code>의 형식이 <code>bytes</code>여도 bundler마다 지원하는 검증기는 다를 수 있다. 체인에 맞는 바이트코드(bytecode)나 허용된 사전 컴파일 계약(precompile)이 있는지 확인한다. 호출 데이터(calldata)의 한도와 검증 gas, 사전 검사 지원 여부도 대조한다. 이 글에서는 ML-DSA의 EVM gas를 측정하지 않았다.</p>
    <CitationBlock source="ERC-7562 · Account Abstraction Validation Scope Rules" citeKey={4} href="https://eips.ethereum.org/EIPS/eip-7562">2026-10-04에 실행 환경 명령어(opcode)와 저장소, precompile 접근 규칙을 확인했다. 특정 검증기의 호환성은 별도로 확인해야 한다.</CitationBlock>
   </div>
   <p>공개 SimpleAccount의 _validateSignature는 ECDSA.recover를 사용합니다. 더구나 owner가 execute를 직접 호출할 수 있고 업그레이드도 owner 권한에 연결됩니다. 이 함수를 ML-DSA로 바꾸더라도 옛 owner 직접 실행·업그레이드 경로가 남으면 계정 전체가 양자내성으로 바뀐 것이 아닙니다.</p>
   <CodeViewButton label="ECDSA와 owner 직접 실행 경로" onClick={()=>sidebar.open("owner",codeRefs.owner)} />
   <SourceApplication source="NIST CSWP 39upd1 · Crypto agility의 정의" excerpt="while preserving security and ongoing operations" application="0.1 ETH 요청의 검증자를 교체할 때 기존 순번 7의 연속성, 예치금 0.02와 새 verifier 비용, 잃어버린 키를 복구하는 권한까지 함께 유지해야 합니다. 새 알고리즘 이름만 기록해서는 송금의 보안과 운영을 보존했다고 할 수 없습니다." />
   <div id="paper-crypto-agility" className="scroll-mt-20 space-y-3"><p>이 문서는 교체 능력을 알고리즘 목록보다 넓게 다루며 운영·호환성의 절충을 설명합니다. 2025년판은 2026-06-29의 upd1로 교체됐습니다. 여러 방식을 지원하는 과정의 downgrade 위험도 다루지만 특정 계정의 전환이 안전하다는 증명은 제공하지 않습니다.</p><CitationBlock source="NIST CSWP 39upd1 · 2026-06-29 업데이트" citeKey={5} href="https://csrc.nist.gov/pubs/cswp/39/upd1/considerations-for-achieving-crypto-agility/final">현재 최종판의 정의와 운영 범위를 확인했습니다. 구판의 철회·대체 이력도 구분합니다.</CitationBlock></div>
   <p data-stage-bridge="ml-dsa-signature-boundary" className="text-sm text-muted-foreground">표준에 맞춘 서명을 계정에서 처리할 수 있다면 이번에는 이전 전후의 송금 기록과 권한을 대조할 차례다.</p>
  </section>
  <section id="migration-release" data-teach-level="7" className="scroll-mt-20 space-y-5">
   <h2 className="text-2xl font-bold">10. 계정을 옮긴 뒤 대조할 기록과 복구 권한</h2>
   <DualSignaturePolicyViz />
   <p>전환 중 두 서명을 모두 요구하는 AND 정책을 가정합시다. 같은 nonce 7·0.1 ETH 요청에서 ECDSA=1, ML-DSA=0이면 결과는 0이므로 실행을 허용하지 않습니다. 어느 하나만 통과하면 되는 OR 정책과 결과가 다릅니다. AND는 한 검증의 실패에도 송금이 막히므로 키 백업과 복구 가능성도 함께 시험해야 합니다.</p>
   <p>계정을 옮길 때는 서명 형식을 확인하는 단계에서 시작해 실제 송금 결과까지 확인한다. 각 단계에서 어떤 조건을 시험했는지 기록한다.</p>
   <ol className="list-decimal space-y-3 pl-6 leading-8">
    <li>서명 알고리즘은 공식 시험 자료인 테스트 벡터로 확인한다. 서명이 잘렸거나 인코딩이 잘못된 입력은 거절해야 한다.</li>
    <li>계정에서는 체인과 EntryPoint, nonce와 callData를 한 항목씩 바꿔 확인한다. 허용하지 않은 키와 정책(policy)의 세대, 만료 조건도 따로 시험한다.</li>
    <li>bundler의 사전 검사 결과와 체인에 남은 요청별 기록을 비교한다. 송금 잔액과 예치금, 다음 순번도 실제 실행 결과와 일치해야 한다.</li>
   </ol>
   <p>민지의 기존 계정에서 7번 송금이 성공했다면 다음 순번은 8이다. 이전 내역에서 A의 잔액 0.9 ETH와 B의 잔액 0.1 ETH를 확인한다. 비용 예치금 0.019 ETH는 7번 요청에 실제로 청구한 0.001 ETH와 맞아야 한다.</p>
   <p>다른 운영자도 확인할 수 있도록 체인과 EntryPoint, 계정과 검증기의 주소를 기록한다. 배포한 코드의 해시(hash)와 서명 표준, 매개변수와 키 식별자도 적는다. 운영자가 쓸 수 있는 비용 한도와 계정을 복구할 권한은 따로 기록한다.</p>
   <p>오류가 났다고 자동으로 ECDSA-only를 허용하면 공격자가 그 전환을 유도할 수 있습니다. 특히 기존 서명이 더 이상 안전하지 않은 상황에는 그 키만으로 실행·업그레이드·복구하는 모든 경로를 다시 판단해야 합니다.</p>
   <p>비밀키를 분실했는데 복구 권한도 없다면 알고리즘을 교체할 수 있다는 코드만으로 자산을 되찾을 수 없습니다. 반대로 복구자를 너무 넓게 허용하면 그 주체가 송금 권한이 됩니다. 전환은 표준 선택·실행 가능성·키 보관·복구·운영 지원을 함께 결정하는 일입니다.</p>
   <p>키를 합의하는 <Link className="underline" to="/cs/crypto/ml-kem-and-noisy-equations">ML-KEM</Link>이나 통신 중 키를 만드는 <Link className="underline" to="/cs/crypto/quantum-key-distribution">QKD</Link>는 송금을 승인하는 서명을 대신하지 않는다. 각각 어떤 일을 맡고 누구를 신뢰해야 하는지도 구별한다.</p>
   <p data-stage-bridge="migration-release" className="text-sm text-muted-foreground">계정을 옮긴 뒤에는 0.1 ETH 송금에 쓴 순번과 비용 내역, 복구 권한을 함께 대조한다.</p>
   <ReviewPrompts questions={[
    "0.003 ETH를 예약하고 실제로 0.001 ETH를 냈다면 A와 B의 잔액, 예치금과 다음 순번은 얼마일까? (답: 3·4절)",
    "수신자 호출이 실패해도 nonce 8과 수수료가 남는 경우는 언제일까? (답: 7절)",
    "SimpleAccount의 서명 함수만 ML-DSA로 바꾸면 어떤 기존 권한이 남을까? (답: 9·10절)",
   ]} />
  </section>
 </article><CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={{}} projectMetas={{"account-abstraction":{id:"account-abstraction",label:"공식 Solidity · 1c6b669",badgeClass:"border-sky-500 text-sky-700"}}} /></>;
}
