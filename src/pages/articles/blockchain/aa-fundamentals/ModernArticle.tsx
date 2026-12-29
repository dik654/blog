import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_1, SECTION_2, SECTION_3, SECTION_6, SECTION_8, SECTION_9, SECTION_11, SECTION_12, SECTION_13 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ContentBoundary from "@/components/articles/content-boundary";
import FlowRail from "../../world-systems/FlowRail";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import SourceApplication from "../../world-systems/SourceApplication";
import { codeRefs, teachFileTree } from "./teachCodeRefs";
import CumulativeLimitViz from "./viz/CumulativeLimitViz";
import UserOpPathViz from "./viz/UserOpPathViz";
import Delegation7702Viz from "./viz/Delegation7702Viz";

export default function ModernAA() {
 const sidebar=useCodeSidebar();
 const code=(key:string,label:string)=><div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={()=>sidebar.open(key,codeRefs[key])}/><span className="text-sm text-muted-foreground">{label}</span></div>;
 return <article className="[overflow-wrap:anywhere] space-y-14">
  <section id="overview" data-teach-level="S" className="space-y-5">
   <h2 className="text-2xl font-bold">1. 임시 열쇠로 어디까지 보낼 수 있을까?</h2>
   <ShortExplainer spec={SECTION_1} />
   <p>앱을 쓸 때마다 지갑의 모든 돈을 움직일 수 있는 열쇠가 필요할까? 잠깐 쓸 열쇠를 따로 만들고 받을 사람과 금액을 정해 두면 어떨까? 시간이 지나면 그 권한은 끝난다. 앱을 처음 쓰는 사람의 거래 비용은 서비스가 대신 낼 수도 있다.</p>
   <p>계정에 넣은 프로그램이 이런 규칙에 따라 요청을 승인할지 결정한다. 이것이 계정 추상화의 핵심이다. 30분 동안 100개까지만 보낼 수 있는 열쇠로 40개를 보낸다고 하자. 누가 승인하고 요청을 전달하며 실제 비용을 내는지 따라가 보자.</p>
   <ContentBoundary article="aa-fundamentals" />
  </section>
  <section id="black-box" data-teach-level="B" className="space-y-5">
   <h2 className="text-2xl font-bold">2. 요청은 누가 전달하고, 누가 돈을 움직일까?</h2>
   <ShortExplainer spec={SECTION_2} />
   <p>사용자가 받을 사람과 수량을 정해 승인하면 전달자는 여러 사람의 요청을 모아 네트워크에 제출한다. 처리 창구에서 계정의 승인을 확인하고 비용을 확보해야 실행을 요청할 수 있다. 자산을 움직이는 쪽은 계정이다. 실행이 끝나면 처리 창구가 실제 비용을 정산한다.</p>
   <p>전달자가 요청을 받았다고 답하면 송금도 끝난 걸까? 접수할 때는 보낼 수 있었어도 실행할 때 잔액이 모자라거나 권한이 끝날 수 있다. 어느 단계까지 끝났는지를 알아야 비용을 계산하고 다시 요청할지 판단할 수 있다.</p>
  </section>
  <section id="case" data-teach-level="0" className="space-y-5">
   <h2 className="text-2xl font-bold">3. 200개 중 40개를 보내면 한도는 60개 남는다</h2>
   <ShortExplainer spec={SECTION_3} />
   <p>Alice에게 USDC 200개가 있고 Bob은 0개라고 가정한다. USDC는 미국 달러 가치에 맞추려는 토큰이다. 여기서는 가격 변동을 따지지 않고 수량만 센다. Alice가 미리 등록한 임시 열쇠로는 30분 동안 Bob에게만 누적 100개까지 보낼 수 있다.</p>
   <p>지금까지 쓴 한도는 0개다. 10분째에 다음 요청 번호인 7번으로 40개를 보내는 데 성공하면 Alice에게 160개, Bob에게 40개가 남는다. 누적 사용량은 40개, 남은 한도는 60개다. 다음 번호가 8번으로 바뀌므로 같은 서명 자료를 다시 보내도 중복 송금을 막을 수 있다.</p>
   <p>서비스가 처리 창구에 0.01 ETH를 예치하고 네트워크 비용을 대신 낸다고 가정하자. 최대 0.003 ETH를 미리 확보하고 실제로 0.001 ETH를 청구하면 예치금은 0.009 ETH가 된다. Alice가 보낸 USDC 40개와 서비스가 낸 0.001 ETH는 각각 다른 장부에 적힌다.</p>
  </section>
  <section id="picture" data-teach-level="1" className="space-y-5">
   <h2 className="text-2xl font-bold">4. 7번 요청으로 송금과 대납 장부가 함께 바뀐다</h2>
   <FlowRail title="같은 40개 송금의 두 장부" steps={[
    {actor:"Alice와 전달자",movement:"Bob에게 40개를 보낸다는 내용과 비용 조건을 7번 요청에 함께 담는다.",receives:"서명된 요청"},
    {actor:"처리 창구와 계정",movement:"임시 열쇠의 범위를 확인하고 서비스 예치금에서 최대 0.003 ETH를 확보한다.",receives:"실행할 수 있는 요청"},
    {actor:"송금과 정산",movement:"USDC 40개를 옮기고 0.001 ETH만 청구한다.",receives:"잔액 160개와 40개, 예치금 0.009 ETH, 다음 번호 8"},
   ]} />
   <p>계정이 보유한 자산은 Bob에게 보낼 USDC다. 비용을 대신 내는 대납자는 ETH를 별도로 예치한다. 전달자는 요청을 담은 거래를 네트워크에 제출하면서 비용을 먼저 낸 뒤 정산 때 보상받는다. 세 역할을 서로 다른 주소가 맡을 수 있다.</p>
  </section>
  <section id="need" data-teach-level="2" className="space-y-5">
   <h2 className="text-2xl font-bold">5. 서명이 맞아도 70개를 더 보낼 수 없는 이유</h2>
   <CumulativeLimitViz />
   <p>누가 서명했는지만 확인해서는 제삼자에게 200개를 보내는 요청까지 통과할 수 있다. 계정은 받을 사람이 Bob인지, 호출할 토큰 계약과 전송 동작이 맞는지 살핀다. 보낼 수량과 만료 시각도 임시 열쇠에 허용한 범위 안에 있어야 한다.</p>

   <p>40개를 보낸 뒤 70개를 더 보내겠다는 요청이 왔다. 70개만 보면 한도 100개 안에 든다. 하지만 누적 사용량은 40+70=110개가 되므로 거절해야 한다. 동시에 들어온 요청도 실행 순서에 따라 같은 장부에서 확인하고 누적 사용량을 갱신한다.</p>
   <p>송금 권한을 검사하지 않으면 자산을 잃을 수 있다. 비용을 확보하지 않고 제출하면 전달자가 다른 사람의 계산 비용을 떠안을 수도 있다. 보낼 권한과 비용을 부담할 약속을 따로 검증하는 까닭이다.</p>
  </section>
  <section id="names" data-teach-level="3" className="space-y-5">
   <h2 className="text-2xl font-bold">6. 요청과 전달자, 처리 계약의 이름을 구분한다</h2>
   <ShortExplainer spec={SECTION_6} />
   <p>사용자가 서명한 요청을 <strong>UserOperation</strong>이라고 부른다. 전달자(<strong>bundler</strong>)는 여러 요청을 묶어 하나의 거래로 제출한다. 이 바깥 거래를 받아 계정의 승인과 비용 부담을 확인하는 계약이 <strong>EntryPoint</strong>다. 세 역할의 연결을 정한 표준은 ERC-4337이다.</p>
   <p>계정의 규칙을 실행하는 프로그램을 갖춘 계정이 <strong>스마트 계정(smart account)</strong>이다. 네트워크 비용은 <strong>대납자(paymaster)</strong> 계약이 대신 부담한다. 같은 요청을 두 번 쓰지 못하게 막는 번호가 <strong>nonce</strong>다. 여기서 7은 key=0에 속한 순번으로, 다른 키의 순번과 별도로 센다.</p>
   <p>임시 열쇠(<strong>session key</strong>)에 줄 권한은 계정이 직접 구현한다. ERC-4337을 쓴다고 해서 모든 계정에 이런 정책이 생기지는 않는다. 일반적인 외부 소유 계정(EOA)은 기본 서명 규칙으로 거래를 시작한다. 10절에서 볼 코드 위임으로 이 주소에 프로그램을 연결할 수도 있다.</p>
  </section>
  <section id="erc4337" data-teach-level="4" className="space-y-5">
   <h2 className="text-2xl font-bold">7. 7번 요청이 접수된 뒤에도 한도가 바뀔 수 있다</h2>
   <UserOpPathViz />
   <p>Alice가 서명할 7번 요청에는 계정 주소와 nonce 7, USDC 계약에 Bob에게 40개를 보내라고 요청하는 호출과 비용 조건이 들어간다. 체인 ID와 EntryPoint 주소까지 함께 서명해야 다른 체인이나 처리 계약에서 같은 승인을 다시 쓰는 일을 막을 수 있다.</p>

   <p>전달자는 검증 과정을 모의 실행해 서명과 예치금, 검증 규칙을 지켰는지 확인한다. 통과한 요청을 대기 목록에 넣었다가 제출 직전에 다시 검사한다. 이 요청들을 담아 <code>handleOps</code>를 호출하는 바깥 거래와 그 안에 들어가는 UserOperation은 별개다.</p>
   <p>EntryPoint는 계정에 검증을 요청하고 nonce 7을 확인한다. 대납자의 예치금과 승인도 확인해야 계정의 실행 함수를 부를 수 있다. 계정이 USDC 계약에 전송을 요청해 성공하면 두 잔액은 160개와 40개가 된다. 마지막으로 정산 결과에서 성공 여부와 실제 비용을 확인한다.</p>
   <p>처음 모의할 때 한도가 100개 남았어도 다른 요청이 먼저 80개를 쓰면 40개를 보낼 수 없다. ERC-7562는 검증 중 읽을 수 있는 상태와 허용하는 연산을 제한해 여러 요청이 한꺼번에 무효가 될 위험을 줄인다. 어느 송금을 허용할지는 계정이 별도로 정한다.</p>
   <div id="paper-erc4337-spec" className="scroll-mt-20"><CitationBlock source="ERC-4337 · UserOperation, validation and execution" citeKey={1} href="https://eips.ethereum.org/EIPS/eip-4337">7번 요청을 어느 체인과 계약에서 승인했는지, 처리와 비용 정산 순서가 표준에 맞는지 대조했다. 2026-10-04 확인.</CitationBlock></div>
   <div id="paper-erc7562-validation" className="scroll-mt-20"><CitationBlock source="ERC-7562 · Account Abstraction Validation Scope Rules" citeKey={2} href="https://eips.ethereum.org/EIPS/eip-7562">전달자가 요청을 접수하고 다시 검증할 때 지키는 규칙이다. 계정의 송금 권한은 별도로 정한다.</CitationBlock></div>
  </section>
  <section id="prefund" data-teach-level="5" className="space-y-5">
   <h2 className="text-2xl font-bold">8. 미리 확보한 0.003 ETH 중 0.002 ETH를 돌려준다</h2>
   <ShortExplainer spec={SECTION_8} />
   <p>네트워크가 받는 가스(gas) 요금은 ETH로 낸다. 사용자가 서비스에 다른 토큰으로 요금을 내더라도 바깥 거래와 EntryPoint 정산에 쓸 ETH를 누가 먼저 댈지 정해야 한다. 예치금은 거래 비용에 쓴다. 일부 검증 규칙에 필요한 담보(stake)는 인출 대기 기간이 따로 있다.</p>
   <ExplainedFormula question="7번 요청을 처리할 때 대납자의 예치금에서 얼마를 미리 확보할까?" idea="계정의 검증과 실행, 대납자 검증과 후처리, 사전 처리에 드는 가스 한도를 더한다. 이 합계에 가스당 최대 가격을 곱한다." formula={String.raw`C_{max}=(G_v+G_c+G_{pv}+G_{po}+G_{pre})F_{max}`}
            mobileFormula={String.raw`\begin{aligned}G&=G_v+G_c+G_{pv}\\&\quad+G_{po}+G_{pre}\\C_{max}&=G F_{max}\end{aligned}`} annotatedFormula={String.raw`\begin{aligned}G&=\underbrace{G_v+G_c}_{\text{계정 검증과 실행}}\\&\quad+\underbrace{G_{pv}+G_{po}}_{\text{대납 검증과 후처리}}\\&\quad+\underbrace{G_{pre}}_{\text{사전 처리}}\\C_{max}&=\underbrace{G F_{max}}_{\text{총 가스 × 최대 가격}}\end{aligned}`} operations={[{expression:String.raw`\begin{gathered}G_v+G_c+G_{pv}\\+G_{po}+G_{pre}\end{gathered}`,annotation:["20,000+40,000+20,000", "+20,000+50,000", "=150,000 gas로 가정한다."]},{expression:String.raw`150000\times20`,annotation:["가스당 20 Gwei를 곱하면 3,000,000 Gwei다.", "따라서 0.003 ETH를 확보한다."]}]} terms={[{symbol:"G",name:"총 가스 한도",description:"아래 다섯 항을 더한 값이다."},{symbol:"G_v",name:"계정 검증 한도",description:"계정의 승인 검사에 쓸 가스다."},{symbol:"G_c",name:"호출 실행 한도",description:"USDC 40개 전송을 포함해 계정 실행에 쓸 수 있는 가스다."},{symbol:"G_{pv}",name:"대납자 검증 한도",description:"대납 승인을 검사할 때 쓸 가스다."},{symbol:"G_{po}",name:"대납자 후처리 한도",description:"실행 후 대납자의 정산 호출에 쓸 가스다."},{symbol:"G_{pre}",name:"사전 처리 비용",description:"자료 전송 등 요청 처리에 배분한 가스다."},{symbol:"F_{max}",name:"최대 가격",description:"요청이 허용한 가스당 최대 가격이다."}]} assumptions={["가스 한도와 가격은 설명을 위한 가정이며 실제로 측정한 값은 없다.","1 Gwei는 10⁻⁹ ETH다. 대납자가 없으면 대납자 전용 두 항을 0으로 둔다."]} interpretation="0.01 ETH에서 0.003 ETH를 확보하면 남은 예치금은 0.007 ETH다. 실제로 청구한 0.001 ETH를 빼고 0.002 ETH를 돌려주면 잔액은 0.009 ETH가 된다." />
   {code("prefund","공식 Solidity · 다섯 항을 더해 구한 가스 한도")}
   <p><code className="whitespace-normal [overflow-wrap:anywhere]">_getRequiredPrefund</code>가 다섯 항을 더하는 이유를 보자. 계정의 검증과 실행, 사전 처리 세 항만 더해도 되는 경우는 대납자 전용 두 항이 모두 0일 때다. 이 요청에는 대납자가 있으므로 검증과 후처리에 드는 가스까지 합친다.</p>
   {code("settlement","공식 Solidity · 실제 청구액과 남은 예치금 환급")}
   <p>실제 청구량을 100,000 gas, 적용 가격을 가스당 10 Gwei로 가정하면 비용은 0.001 ETH다. 청구량에는 처리 비용과 후처리, 해당할 경우 쓰지 않은 가스에 대한 벌칙까지 이미 포함했다고 두었다. 토큰 전송 함수가 쓴 가스만 세면 이 비용을 구할 수 없다.</p>
  </section>
  <section id="source" data-teach-level="6" className="space-y-5">
   <h2 className="text-2xl font-bold">9. 실제 코드에서 검증과 실행을 따로 호출한다</h2>
   <ShortExplainer spec={SECTION_9} />
   <p>기준은 eth-infinitism/account-abstraction의 커밋 <code className="whitespace-normal [overflow-wrap:anywhere]">1c6b669d0eea734e09a87e095ba15e076151718a</code>이다. <code>handleOps</code>는 먼저 묶음의 요청들을 검증한 뒤 하나씩 실행한다. <code className="whitespace-normal [overflow-wrap:anywhere]">BaseAccount.validateUserOp</code>는 호출자가 EntryPoint인지 확인하고 서명을 검사한 뒤 부족한 비용을 보충한다.</p>
   {code("validation","공식 Solidity · 계정의 승인 검사 호출")}
   {code("nonce","공식 Solidity · nonce 7 검사와 다음 값 8")}
   <p>NonceManager는 계정과 key별로 저장한 순번을 요청 번호와 비교하고 다음 값으로 올린다. 전체 검증을 되돌리면 순번 증가도 취소된다. 이 순번을 관리하는 쪽은 EntryPoint다. 계정의 기본 <code>_validateNonce</code>는 계정마다 필요한 검사를 추가할 수 있는 함수다.</p>
   {code("loops","공식 Solidity · 먼저 검증하고 나중에 실행")}
   {code("execute","공식 Solidity · 계정에서 자산 프로그램 호출")}
   <p><code className="whitespace-normal [overflow-wrap:anywhere]">BaseAccount.execute</code>에는 외부 계약 주소(target)와 보낼 ETH(value), 호출 내용(data)이 들어간다. 여기서는 USDC 계약에 ETH를 0만큼 보내고 data에 Bob과 USDC 40개를 담는다. 소수점 아래 6자리까지 쓰는 토큰이라면 40개를 정수 40,000,000으로 적는다. 인코딩하기 전에 토큰의 단위부터 확인해야 한다.</p>
   <p>원문의 <code>SimpleAccount</code>는 소유자(owner)의 ECDSA 서명을 확인하는 예시다. 30분 동안 100개라는 한도를 적용하려면 계정에 다음과 같은 정책을 별도로 추가해야 한다.</p>
   <AlgorithmBlock title="임시 열쇠로 한 번에 보낼 수 있는 수량" input={["서명한 요청 7, 현재 시각 10분, 만료 30분, 누적 사용량 0개, 한도 100개"]} steps={[
    {code:"체인과 EntryPoint, 계정, nonce, 호출, 비용 조건에 묶인 서명을 검증한다.",note:"다른 체인이나 처리 계약에 해당하는 요청은 거절한다."},
    {code:"한도 100개로 등록한 임시 열쇠인지, 현재 시각 ≤ 만료 시각인지 확인한다.",note:"시작 시각을 지난 뒤부터 30분까지 허용한다."},
    {code:"target=USDC, 동작=transfer, 받는 사람=Bob, ETH value=0인지 검사한다.",note:"data를 끝까지 해석하고 허용하지 않은 묶음이나 업그레이드 호출은 거절한다."},
    {code:"누적 사용량 + 요청 수량 ≤ 100인지 확인한다.",note:"0+40은 허용한다. 40개를 보낸 뒤에 70개를 더 보내지는 못한다."},
    {code:"누적 사용량을 40으로 올린 뒤 외부 계약을 호출한다.",note:"재진입 때 같은 한도를 다시 쓰지 않도록 호출 전에 갱신하고 실패했을 때의 복구 규칙도 정한다."},
   ]} output="성공하면 잔액은 160개와 40개, 누적 사용량은 40개다. 요청 번호는 EntryPoint의 순번을 따른다." />
   <p>공개 대기 목록의 검증 코드에는 현재 시각을 직접 읽는 TIMESTAMP 연산에 제한이 있다. 계정이 ERC-4337의 검증 결과에 시작과 종료 시각을 담으면 EntryPoint가 그 구간을 확인한다. 고정한 커밋에서 유효 시간은 시작 시각을 넘은 때부터 종료 시각까지다. 10분째는 허용하고 30분이 지난 요청은 거절한다.</p>
   {code("validity","공식 Solidity · 계정이 반환한 시간 구간 검사")}
   <p>계정이 실행 중에 사용량을 갱신하고 토큰 호출이 실패하면 사용량도 되돌린다고 가정한다. 그래도 바깥 묶음 거래가 성공하면 검증 때 올린 nonce와 이미 쓴 가스는 남을 수 있다. 검증 단계에서 묶음 전체가 실패하면 계정 상태는 원래대로 돌아가지만 제출자는 바깥 거래 비용을 낼 수 있다.</p>
   <CitationBlock source="Account Abstraction 공식 구현 · 1c6b669" citeKey={3} href="https://github.com/eth-infinitism/account-abstraction/tree/1c6b669d0eea734e09a87e095ba15e076151718a/contracts">원본 Solidity와 MIT 고지를 보존했다. 여기서 추가한 한도 정책은 교육용 설계이며 실제로 배포하거나 송금한 결과는 없다.</CitationBlock>
  </section>
  <section id="native-aa" data-teach-level="6" className="space-y-5">
   <h2 className="text-2xl font-bold">10. EIP-7702는 기존 주소에 실행할 코드를 연결한다</h2>
   <Delegation7702Viz />
   <p>ERC-4337은 요청을 묶어 계약에서 처리하는 방법을 정한다. EIP-7702는 기존 EOA 주소에서 어떤 코드를 실행할지 정하는 규칙이다. Alice가 주소를 유지하면서 요청을 묶어 처리하려면 두 규칙을 함께 쓸 수 있다. 위임할 코드에는 임시 열쇠 정책이나 ERC-4337을 지원하는 기능을 따로 구현해야 한다.</p>

   <p>2026-10-04 확인한 EIP-7702는 최종 표준(Final)으로 type-4 거래의 승인 목록을 규정한다. 승인 항목에는 체인 ID, 위임할 코드 주소, 승인 주체(authority)의 nonce와 서명이 들어간다.</p><p>서명 입력은 <code className="whitespace-normal [overflow-wrap:anywhere]">keccak256(0x05 || rlp([chain_id,address,nonce]))</code>이다. 0x05는 승인 용도를 구별하는 값이다. RLP는 세 값을 정해진 순서대로 바이트로 나타낸다.</p>
   <p>체인 ID가 0이면 여러 체인에서 승인을 허용하는 예외다. 같은 주소라도 체인마다 코드나 초기 설정이 다를 수 있다. 이때 승인 nonce는 7번 UserOperation의 순번과 별개다. 승인 항목에 Bob과 USDC 40개가 직접 들어 있지 않으므로 계정 코드가 송금 권한을 따로 확인한다.</p>
   <SourceApplication source="EIP-7702 · Behavior" excerpt="the processed delegation indicators is not rolled back" application="Alice가 코드 연결에 동의하고 승인 항목 처리까지 끝났다고 하자. 이후 40개 송금이 실패하더라도 코드 연결은 남는다. 이어서 계정의 권한을 읽을 때는 송금 결과와 별개로 연결 상태를 확인한다." />
   <p><code className="whitespace-normal [overflow-wrap:anywhere]">0xef0100 || delegate_address</code>가 위임을 나타낸다. 호출을 받으면 위임한 코드가 Alice 계정의 저장소와 잔액을 기준으로 실행된다. 원래 EOA 키에는 바깥 거래와 새 위임을 승인할 권한이 남는다. 임시 열쇠의 한도가 지갑 전체에 적용되지는 않는다.</p>
   <p>검증과 실행 단계를 프로토콜 거래 자체에 넣는 설계를 네이티브 계정 추상화(native AA)라고 부른다. EIP-7701은 철회됐으며(Withdrawn) 문서에서 후속 제안으로 EIP-8141을 명시했다. 제안과 예정된 업그레이드가 메인넷에 실제로 적용됐는지는 <Link to="/cs/blockchain/ethereum-future-roadmap">업그레이드 일정과 EIP 상태를 구분하는 글</Link>의 방법으로 따로 확인한다.</p>
   <div id="paper-eip7702-delegation" className="scroll-mt-20"><CitationBlock source="EIP-7702 · Set Code for EOAs" citeKey={4} href="https://eips.ethereum.org/EIPS/eip-7702">승인 항목과 코드 연결이 유지되는 조건, 실행이 실패한 뒤 연결 상태와 원래 키의 권한을 확인했다.</CitationBlock></div>
   <div id="paper-eip7701-native-status" className="scroll-mt-20"><CitationBlock source="EIP-7701 · Withdrawn, superseded by EIP-8141" citeKey={5} href="https://eips.ethereum.org/EIPS/eip-7701">철회한 설계와 다른 방식을 비교하는 근거다. 메인넷에 배포한 기능으로 볼 수는 없다.</CitationBlock></div>
  </section>
  <section id="use-cases" data-teach-level="7" className="space-y-5">
   <h2 className="text-2xl font-bold">11. 여러 호출을 묶거나 패스키를 써도 권한을 확인한다</h2>
   <ShortExplainer spec={SECTION_11} />
   <p>USDC 40개 전송만 허용한 열쇠로는 <code>approve</code>를 호출할 수 없어야 한다. 이는 나중에 다른 프로그램이 토큰을 가져갈 수 있게 허용하는 동작이다. Alice가 승인과 교환(swap)을 한 묶음으로 요청하려면 소유자가 직접 묶음을 승인하거나 범위를 제한한 별도 정책이 필요하다.</p>
   {code("batch","공식 Solidity · 첫 실패에서 전체 배치 되돌리기")}
   <p>원문에서 <code>executeBatch</code>는 호출 하나가 실패하면 묶음을 되돌린다. 호출이 여러 개라면 실패한 호출 번호도 확인할 수 있다. 같은 묶음에서 approve 다음에 swap이 실패하면 앞의 승인도 취소된다. 두 호출 모두 성공해도 믿을 수 없는 상대에게 무제한 승인이 남을 수 있으므로 각 호출의 범위와 전체 예산을 함께 살핀다.</p>
   <p>패스키로 서명하는 경우 계정은 WebAuthn 공개키와 서명 외에도 어느 사이트에서 무슨 요청을 승인했는지 확인한다. 일회성 확인값(challenge)을 7번 UserOperation에 연결하고 사이트 출처(origin), 요청 서비스(relying party)와 인증 플래그를 검증해야 한다. 생체 인증을 마친 사실만으로 Bob에게 40개를 보내려는 뜻까지 입증할 수는 없다.</p>
  </section>
  <section id="recovery" data-teach-level="7" className="space-y-5">
   <h2 className="text-2xl font-bold">12. 열쇠를 잃어버리면 복구 뒤에 이전 권한도 정리한다</h2>
   <ShortExplainer spec={SECTION_12} />
   <p>보호자 A·B·C 중 두 명이 승인하면 새 소유자를 등록한다고 하자. 순서대로 뽑으면 3×2=6가지지만 AB와 BA는 같은 조합이다. 2로 나누면 최소 승인 조합은 AB·AC·BC 세 개다.</p><p>일반적으로 n명 가운데 t명을 순서대로 뽑는 방법은 n(n−1)…(n−t+1)가지다. 한 조합의 순서 수 t!로 나누면 n!/(t!(n−t)!)이 된다. !는 1부터 해당 양의 정수까지 곱하라는 뜻이며 0!=1로 정한다. 이 식의 범위는 정수 0≤t≤n이다. 실제 정책에서는 승인 기준 t를 양수로 정한다.</p>
   <p>승인 뒤 대기 시간을 두면 원래 소유자가 부당한 변경을 발견해 취소할 수 있다. 다만 소유자가 열쇠를 잃어버려도 복구할 수 있어야 하고 취소 권한이 악용될 때도 대비해야 한다. 보호자 세 명이 같은 서버 계정에 열쇠를 보관하면 한 번의 사고로 세 열쇠를 모두 잃을 수 있다.</p>
   <p>Alice의 소유자를 바꾼 뒤에는 이전 30분짜리 열쇠와 설치한 모듈, 대납 권한과 토큰 승인이 남았는지 확인한다. 예전 열쇠로 여전히 60개를 보낼 수 있다면 소유자 주소만 바꿔서는 복구가 끝나지 않은 셈이다. 보호자 교체와 계정 코드 업그레이드에도 승인 주체와 대기 시간을 따로 정한다.</p>
  </section>
  <section id="limits" data-teach-level="7" className="space-y-5">
   <h2 className="text-2xl font-bold">13. 접수와 송금, 비용 확정을 따로 확인한다</h2>
   <ShortExplainer spec={SECTION_13} />
   <p>제출 직후 응답이 끊겼을 때 바로 새 요청을 만들면 송금이나 대납이 중복될 수 있다. 같은 UserOperation 해시와 대납 식별자로 이벤트와 처리 결과를 조회한다. 결과가 없으면 아직 모르는 상태로 두고 예치금 변화와 청구액이 확인된 뒤에 비용을 확정한다.</p>
   <p>구현을 비교할 때는 같은 7번 요청에 대해 체인이 다르거나 이미 쓴 nonce인 경우, 열쇠 만료, 다른 수신자, 한도 초과, 대납금 부족을 따로 확인한다. 위임이나 업그레이드 뒤에 호출 권한과 저장소 배치가 같은 의미인지도 살핀다. 성공 사례의 속도만으로는 이런 차이를 확인할 수 없다.</p>
   <p>여기서는 표준과 고정한 원문을 읽고 가정한 수치를 검산했다. 임시 열쇠 계약을 배포하거나 실제로 송금한 결과는 없다. <Link to="/cs/blockchain/pq-account">같은 검증과 실행 과정에 양자내성 서명을 적용하는 글</Link>에서는 서명 방식이 바뀌어도 원래 소유자에게 어떤 권한이 남는지 살핀다.</p>
   <ReviewPrompts questions={["40개를 보낸 뒤 같은 열쇠로 70개를 더 보내려 하면 서명이 맞아도 왜 거절해야 할까? (답은 5절)","대납자가 0.01 ETH를 예치하고 0.003을 예약한 뒤 0.001을 청구받으면 얼마가 남을까? (답은 8절)","EIP-7702 코드 연결 후 40개 송금이 실패하면 코드 연결도 자동으로 사라질까? (답은 10절)"]} />
  </section>
  <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={{"account-abstraction":teachFileTree}}/>
 </article>;
}
