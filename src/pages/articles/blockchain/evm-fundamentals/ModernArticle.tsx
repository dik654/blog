import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_1, SECTION_2, SECTION_3, SECTION_4, SECTION_6, SECTION_8, SECTION_9, SECTION_10 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { teachCodeRefs } from "./teachCodeRefs";
import { EvmStepTraceViz, EvmFailureViz } from "./viz/ModernEvmFundamentalsViz";
import ByteCursorViz from "./viz/ByteCursorViz";
import NestedRevertViz from "./viz/NestedRevertViz";
import EvmPathLocator, { EvmMapReturn } from "../evm-shared/EvmPathLocator";
export default function ModernEvmFundamentalsArticle() {
 const sidebar=useCodeSidebar();
 return <><article className="space-y-14 [&_section]:space-y-5 [&_h2]:text-2xl [&_h2]:font-bold [&_p]:leading-8">
 <section id="overview" data-teach-level="S"><h2>1. 여러 컴퓨터가 같은 지시를 실행해 같은 결과를 얻는다</h2>
      <ShortExplainer spec={SECTION_1} />
      <p>여러 컴퓨터가 장부를 복사해 나눠 보관한다. 한쪽이 2와 3을 더해 5를 얻고 다른 쪽이 6을 얻었다면 두 장부는 곧 달라진다. 같은 입력에서 같은 결과를 얻으려면 어떤 계산 규칙을 공유해야 할까?</p>
 <p>외부에서 받은 프로그램이 무한히 실행되거나 장부를 마음대로 고칠 수 없도록 명령마다 의미와 비용을 정한다. 실패했을 때 어디까지 되돌릴지도 중요하다. 노드는 계산을 검증하고 여러 후보 중 어느 기록을 채택할지 따로 판단한다.</p>
 <p>명령 몇 개로 짠 프로그램 하나를 손으로 계산해 보자. 그다음 같은 값을 참조 코드에 대입해 중간 결과까지 비교한다.</p>
 <EvmPathLocator current="machine" /></section>
 <section id="black-box" data-teach-level="B"><h2>2. 실행할 조건부터 결과를 남길 범위까지 정한다</h2>
      <ShortExplainer spec={SECTION_2} />
      <ol className="list-decimal space-y-3 pl-6"><li>누가 무엇을 실행하나 → 호출자의 권한·입력·앞선 장부를 정한다.</li><li>다음 지시는 무엇인가 → 프로그램의 현재 위치에서 명령을 읽는다.</li><li>계산 예산이 충분한가 → 비용을 지불하고 값을 바꾼다.</li><li>어디까지 남길 것인가 → 종료 결과에 따라 변경을 반영하거나 취소한다.</li></ol>
 <p>명령 실행에 실패하면 앞서 바꾼 값 중 어디까지 남을까? 우선 돈을 보내지 않고 정수 두 개만 더하는 프로그램을 실행해 보자.</p></section>
 <section id="case" data-teach-level="0"><h2>3. 2와 3을 올리고 더하는 데 예산 9를 쓴다</h2>
      <ShortExplainer spec={SECTION_3} />
      <p>‘2를 올려라. 3을 올려라. 두 값을 더하라. 멈춰라.’ 이 네 명령에 쓸 예산을 20으로 가정한다. 앞의 세 명령에 각각 3이 들고 마지막 명령은 0이 든다. 이미 시작한 한 번의 실행에 배정한 예산이다. 거래 전체의 수수료에는 다른 비용도 들어간다.</p>
 <p>빈 공간에 2를 올리면 예산은 17이 남는다. 그 위에 3을 올리면 14다. 두 값을 꺼내 더한 뒤 5를 다시 올리면 11이 남는다. 멈춘 뒤에도 5는 임시 계산 공간에만 있다. 장부에는 아직 아무 값도 쓰지 않았다.</p>
 <p>예산은 20 → 17 → 14 → 11로 줄고 임시 값은 빈 공간 → 2 → 2, 3 → 5로 변했다. 이 값들을 어디에 보관할까?</p></section>
 <section id="parts" data-teach-level="1"><h2>4. 명령 위치와 임시 값, 오래 남길 값을 따로 기록한다</h2>
      <ShortExplainer spec={SECTION_4} />
      <p>실행기는 지금 읽을 명령의 위치를 표시한다. 계산 중인 값을 쌓아 둘 곳과 바이트 배열로 넓게 쓸 임시 공간도 필요하다. 실행 뒤에 남길 장부 값은 따로 관리한다. 같은 숫자 5라도 어디에 넣는지에 따라 수명과 비용이 달라진다.</p>
 <p>명령의 위치를 잊으면 같은 일을 반복하거나 숫자 2를 명령으로 잘못 읽을 수 있다. 예산을 세지 않으면 반복문이 끝없이 자원을 쓴다. 중간 변경을 되돌릴 기록이 없으면 실행이 실패해도 돈이나 권한을 바꾼 결과가 남을 수 있다.</p>
 <p>어떤 값은 한 명령 뒤에 바로 꺼내 쓰고 어떤 값은 호출이 끝날 때까지 보관한다. 읽을 시점과 되돌릴 범위가 다른 만큼 기록도 나눈다.</p></section>
 <section id="why-parts" data-teach-level="2"><h2>5. 명령 바이트와 숫자 바이트를 구분한다</h2>
      <ByteCursorViz />
      <p>‘한 바이트 숫자를 올려라’라는 명령 뒤에는 숫자 한 바이트가 따라온다. 2를 올리고 위치를 한 칸만 옮기면 숫자 2 자체를 다음 명령으로 잘못 읽는다. 다음 명령은 두 칸 뒤에 있다. 덧셈 뒤에는 숫자가 붙지 않으므로 한 칸만 옮기면 된다.</p>
 <p>2+3을 계산해도 그 결과가 계정에 자동으로 저장되지는 않는다. 계정에 따로 썼더라도 호출이 실패하면 그 호출의 변경은 취소된다. 이미 계산에 쓴 비용까지 전부 돌려받는 것은 아니다.</p>
 <p>위치와 저장소, 비용에 붙은 이름을 알아두면 코드에서도 같은 기록을 찾을 수 있다.</p></section>
 <section id="names" data-teach-level="3"><h2>6. EVM은 공통의 명령 규칙을 따르는 가상 머신이다</h2>
      <ShortExplainer spec={SECTION_6} />
      <p>이더리움 가상 머신(Ethereum Virtual Machine, EVM)은 이런 공통 규칙에 따라 프로그램을 실행한다. 컴퓨터의 CPU가 달라도 각 클라이언트가 구현한 가상 명령의 의미는 같다.</p>
 <dl className="space-y-4"><div><dt className="font-semibold">지금 읽을 위치 → program counter, pc</dt><dd>코드 배열에서 명령이 시작하는 바이트 위치이다.</dd></div><div><dt className="font-semibold">마지막 값을 먼저 꺼내는 곳 → stack</dt><dd>한 칸에는 256비트 정수를 담는다. 오른쪽을 위로 적은 [2,3]에서는 3부터 꺼낸다.</dd></div><div><dt className="font-semibold">호출 중 쓰는 바이트 배열 → memory</dt><dd>현재 호출이 끝나면 사라진다. 높은 위치까지 사용하면 확장 비용을 낸다.</dd></div><div><dt className="font-semibold">계정에 귀속되는 저장 값 → storage</dt><dd>성공한 상태 변경은 거래 뒤에도 남을 수 있다. 임시 스택의 5가 자동으로 여기에 쓰이지는 않는다.</dd></div><div><dt className="font-semibold">실행 비용을 세는 단위 → 가스(gas)</dt><dd>명령과 메모리·상태 접근의 비용을 세는 단위이다. 단위당 가격과 곱해야 실제 지불액을 계산할 수 있다.</dd></div><div><dt className="font-semibold">명령의 종류를 나타내는 값 → opcode</dt><dd>한 바이트를 올리는 PUSH1은 0x60, 덧셈 ADD는 0x01, STOP은 0x00이다.</dd></div></dl>
 <p>명령은 실행 계정과 최초 송신자, 직접 호출자, 전달 금액과 입력 바이트, 블록 정보, 호출 깊이와 쓰기 허용 여부도 참조한다. 이 값들은 스택 외부에 있는 호출 환경에 속한다. 이제 같은 2+3을 바이트 단위로 읽어 보자.</p></section>
 <section id="machine-step" data-teach-level="4"><h2>7. 60 02 60 03 01 00을 한 명령씩 읽는다</h2>
      <EvmStepTraceViz />
      <p>16진수로 적은 코드는 <code>60 02 60 03 01 00</code>이다. pc=0에서 PUSH1 뒤의 02를 읽으면 스택은 [2], pc=2, gas=17이다. pc=2에서 03을 올리면 [2,3], pc=4, gas=14가 된다. pc=4의 ADD는 두 값을 꺼내 더하고 [5], pc=5, gas=11을 남긴다. 마지막 STOP에서 실행이 끝난다.</p>

 <p>이 코드에는 데이터를 반환하거나 계정 저장소(storage)에 값을 쓰는 명령이 없다. 스택에 5가 있어도 사용자가 결과로 바이트 5를 받지는 못한다. 그 값을 돌려주려면 메모리(memory)에 쓴 뒤 RETURN이 읽을 위치와 길이까지 지정해야 한다.</p>
 <p>2와 3 대신 아주 큰 정수를 더하면 어떻게 될까? 한 칸에 담을 수 있는 비트 수에 따라 답이 달라진다.</p></section>
 <section id="word-rule" data-teach-level="5"><h2>8. 덧셈 결과가 256비트를 넘으면 나머지만 남긴다</h2>
      <ShortExplainer spec={SECTION_8} />
      <ExplainedFormula question="정수 한 칸의 최댓값에 1을 더하면 어떻게 될까?" idea="결과를 한 칸에 담아야 하므로 2²⁵⁶으로 나눈 나머지를 남긴다. 작은 2+3에는 효과가 없지만 최댓값을 넘으면 달라진다." formula={String.raw`z=(x+y)\bmod 2^{256}`}
            mobileFormula={String.raw`z=(x+y)\bmod 2^{256}`} annotatedFormula={String.raw`z=\underbrace{(x+y)}_{\text{두 입력의 합}}\bmod\underbrace{2^{256}}_{\text{한 칸의 표현 범위}}`} operations={[{expression:String.raw`(x+y)`,annotation:["스택에서 꺼낸 두 정수를 더한다."]},{expression:String.raw`2^{256}`,annotation:["이 값으로 나눈 나머지를 남겨 256비트에 맞춘다."]}]} terms={[{symbol:"x,y",name:"입력 정수",description:"0 이상 2²⁵⁶ 미만이다."},{symbol:"z",name:"결과 정수",description:"스택에 넣을 합의 하위 256비트이다."}]} assumptions={["ADD의 고정 폭 정수 연산을 설명한다.","사용할 가스와 스택 항목이 충분해야 한다.","고수준 언어에서는 넘침을 따로 검사할 수도 있다."]} interpretation="사례에서는 (3+2) mod 2²⁵⁶=5이다. x=2²⁵⁶−1, y=1이면 0이다. Solidity 컴파일러는 이 명령 앞뒤에 넘침 검사와 되돌리기 코드를 추가할 수 있다." />
 <div id="paper-yellow-paper"><CitationBlock source="Ethereum Yellow Paper · Shanghai efc5f9a, Appendix H.2" citeKey={1} href="https://ethereum.github.io/yellowpaper/paper.pdf"><p>ADD의 원문 식은 μ′ₛ[0] ≡ μₛ[0] + μₛ[1]이다. 이 절의 256비트 나머지 규칙을 함께 적용한다. μₛ[0]=3과 μₛ[1]=2이면 새 스택 맨 위는 5다. 이 문서는 상하이(Shanghai) 규칙을 명세한다. 이후 업그레이드에서 바뀐 모든 명령 비용까지 설명하지는 않는다.</p></CitationBlock></div>
 <p>수식은 스택 위에 남을 값을 정한다. 실행 예산을 차감하고 명령 위치를 갱신하는 순서는 참조 코드에서 볼 수 있다.</p></section>
 <section id="reference-code" data-teach-level="6"><h2>9. add 함수가 두 값을 꺼내고 예산과 위치를 바꾼다</h2>
      <ShortExplainer spec={SECTION_9} />
      <p>실행 명세(execution-specs)의 상하이 구현은 pc=0에 빈 스택과 빈 메모리를 만들고 <code>message.gas</code>에서 예산을 읽는다. 예시에서는 이 값이 20이다. 아래 계산은 파이썬 참조 코드를 손으로 따라간 결과다. 실제 노드에서 성능을 측정하지는 않았다.</p>
 <div className="flex flex-wrap gap-3"><CodeViewButton label="초기 실행 상태 원문" onClick={()=>sidebar.open("init",teachCodeRefs.init)} /><CodeViewButton label="현재 바이트를 명령으로 선택" onClick={()=>sidebar.open("dispatch",teachCodeRefs.dispatch)} /></div>
 <p>ADD를 구현한 함수는 먼저 스택에서 x와 y를 꺼낸 뒤 가스를 차감한다. <code>result = x.wrapping_add(y)</code>가 3과 2를 더해 5를 만들고 push가 결과를 넣는다. 마지막 줄에서 pc가 1만큼 늘어난다. 값을 꺼내는 pop이 비용 검사보다 앞에 있어도 실행에 실패하면 뒤의 오류 처리 과정에서 해당 호출의 장부 변경을 되돌린다.</p>
 <CodeViewButton label="실제 add 함수 35–48행" onClick={()=>sidebar.open("add",teachCodeRefs.add)} />
 <div id="paper-execution-specs"><CitationBlock source="execution-specs · 87aba1a, Shanghai arithmetic.py / interpreter.py" citeKey={2} type="code" href="https://github.com/ethereum/execution-specs/tree/87aba1a38a476b31f819a2390eb481527e6dc683/src/ethereum/forks/shanghai/vm"><p>파이썬 원문과 라이선스를 함께 보존했다. add의 35–48행에 [2,3], pc=4, gas=14를 대입하면 [5], pc=5, gas=11이 된다. 명령별 비용과 블록 및 거래 검증 규칙은 선택한 포크의 전체 명세에서 확인해야 한다.</p></CitationBlock></div>
 <p>같은 명령도 예산이 모자라면 다른 결과를 낸다. 호출이 스스로 실패를 알릴 때와 비교해 보자.</p></section>
 <section id="gas-state" data-teach-level="7"><h2>10. 실행 예산과 변경 기록은 어디에 쓰일까?</h2>
      <ShortExplainer spec={SECTION_10} />
      <p>처음 예산이 8이라면 두 번의 PUSH1 뒤에 2만 남는다. ADD에 필요한 3을 낼 수 없어 호출은 예외로 끝난다. 이때는 성공 사례의 [5]를 결과로 쓸 수 없다. 예산 8은 가정한 값이다. 실제 거래 비용은 거래의 기본 비용과 가스를 전달하는 규칙까지 따져야 알 수 있다.</p>
 <p>메모리에서는 바이트마다 주소가 있다. 처음으로 이전보다 높은 위치까지 사용하면 확장 비용이 추가된다. 계정 저장소에 쓴 값은 거래 뒤에도 남을 수 있지만 명령마다 디스크에 확정되는 것은 아니다. 클라이언트는 변경을 따로 기록했다가 호출과 거래, 블록의 검증 결과에 따라 반영하거나 되돌린다.</p>
 <p>프로그램이 성공해도 그 블록의 채택과 확정은 별도 절차를 거친다. 어떤 기록을 따를지 정하는 과정은 <Link to="/cs/blockchain/node-architecture">실행 노드와 합의 노드의 경계</Link>에서 다뤘다.</p></section>
 <section id="release" data-teach-level="7"><h2>11. 정상 종료와 REVERT, 예외 종료에서 남는 값이 다르다</h2>
      <EvmFailureViz />
      <p>STOP과 RETURN은 현재 호출을 정상적으로 끝낸다. 비용을 낼 수 있을 때 REVERT는 해당 호출의 변경을 취소하며 실패를 알린다. 이때 반환 데이터도 전달할 수 있다. 가스가 모자라거나 모르는 명령을 만나거나 스택에서 꺼낼 값이 부족하면 예외로 처리한다. 이 구현은 예외가 나면 남은 가스를 0으로 만든다. REVERT는 그 줄을 건너뛴다. 두 경우 모두 해당 호출의 상태 변경은 취소된다.</p>
 <CodeViewButton label="예외·REVERT·상태 복구 원문" onClick={()=>sidebar.open("failure",teachCodeRefs.failure)} />
 <NestedRevertViz />
 <p>하위 호출이 실패해도 상위 호출은 실패 표시를 확인하고 계속할 수 있다. 반대로 상위 호출이 실패하면 이미 성공한 하위 호출의 변경도 취소된다. <Link to="/cs/blockchain/evm-advanced">EVM 심화</Link>에서는 새 계정을 만들거나 다른 코드를 부를 때 이 규칙을 적용해 본다.</p>
 <p>새 실행기를 검증하려면 같은 포크에서 2+3, 256비트 넘침, 스택 부족, 메모리 확장, 저장소 쓰기 뒤 REVERT, 하위 호출의 가스 부족을 시험한다. 두 클라이언트의 종료 상태, 사용한 가스, 로그와 최종 상태 루트가 모두 맞아야 한다. 여기서는 비교할 항목을 정했다. 두 구현을 실제로 실행해 얻은 시험 결과는 제시하지 않는다.</p>
 <ul className="list-disc space-y-3 pl-6"><li>ADD 뒤 스택에 5가 남으면 storage와 반환 데이터에도 5가 기록될까? (7절에서 확인)</li><li>같은 프로그램의 시작 예산이 8이면 어느 명령에서 실패할까? (10절에서 확인)</li><li>하위 호출의 REVERT가 항상 거래 전체를 실패시킬까? (11절에서 확인)</li></ul>
 <EvmMapReturn current="machine" />
 </section></article><CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={teachCodeRefs} fileTrees={{}} projectMetas={{"execution-specs":{id:"execution-specs",label:"실행 명세 · 87aba1a",badgeClass:"border-sky-500 text-sky-700"}}} /></>;
}
