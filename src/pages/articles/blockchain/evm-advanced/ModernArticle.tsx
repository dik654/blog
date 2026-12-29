import { Link } from "react-router-dom";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import EvmPathLocator, { EvmMapReturn } from "../evm-shared/EvmPathLocator";
import NestedCallFrameTraceViz from "./viz/NestedCallFrameTraceViz";
import { CallContextMatrixViz, CreateLifecycleViz } from "./viz/ModernEvmAdvancedViz";
import MemoryExpansionCostViz from "./viz/MemoryExpansionCostViz";
import FailurePropagationBranchViz from "./viz/FailurePropagationBranchViz";

export default function ModernEvmAdvancedArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="scroll-mt-20 space-y-6">
        <h2 className="text-3xl font-bold tracking-tight">1. 다른 계약의 코드를 쓰면 누구의 상태가 바뀔까?</h2>
        <NestedCallFrameTraceViz />
        <p className="max-w-3xl text-lg leading-8 text-foreground/90">Alice가 프록시(Proxy) P에 1 ETH를 보내면서 실행을 요청한다. P는 구현 계약(Implementation) I에서 코드를 빌려 온다. 호출할 때마다 생기는 실행 공간을 프레임이라고 한다. 각 프레임이 어떤 코드를 읽고 누구의 저장소에 쓸 수 있는지, 호출자와 전달 금액은 무엇인지 확인해 보자.</p>

        <p>그림에서 내부의 <code>DELEGATECALL</code>은 실패했는데 바깥 거래는 성공한다. 하위 호출은 성공 여부와 반환 데이터를 상위 프레임에 돌려준다. 상위 코드는 실패를 다시 알릴 수도 있고, 직접 처리한 뒤 실행을 이어 갈 수도 있다.</p>
        <p>프레임마다 스택과 메모리, 남은 가스와 반환 데이터를 담는 버퍼를 따로 둔다. 프레임을 연 시점은 상태를 되돌릴 기준점이다. 실행 중에 바꾼 값을 기록해 두었다가 실패하면 시작 시점으로 되돌린다. <Link className="text-primary underline underline-offset-4" to="/cs/blockchain/evm-fundamentals#release">EVM 기초의 종료 규칙</Link>을 호출마다 적용한 결과다.</p>
        <EvmPathLocator current="nested-frames" />
      </section>

      <section id="call-context" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">2. 호출 명령에 따라 코드와 저장소의 주인이 달라진다</h2>
        <CallContextMatrixViz />
        <p><code>CALL</code>은 대상 계약의 코드를 실행하며 대상의 저장소를 쓴다. 대상이 보는 <code>msg.sender</code>는 상위 프레임의 현재 주소이고 <code>msg.value</code>는 상위 코드가 지정한 금액이다.</p>
        <p><code>DELEGATECALL</code>은 대상의 코드만 가져온다. 현재 주소와 저장소, <code>msg.sender</code>와 <code>msg.value</code>는 바로 위 프레임의 값을 유지한다. 따라서 I의 코드에서 <code>SSTORE</code>를 실행하면 P의 저장소를 바꾼다. 물려받은 호출자가 거래를 시작한 계정과 언제나 같지는 않다.</p>
        <p><code>STATICCALL</code>은 대상 코드와 저장소를 읽되 새 프레임의 <code>msg.value</code>를 0으로 두고 읽기 전용 표시를 켠다. 이후의 하위 호출도 이 표시를 물려받는다. 이때 <code>SSTORE</code>, <code>CREATE</code>, 로그 기록처럼 상태를 바꾸는 연산을 시도하거나 <code>CALL</code>로 0이 아닌 금액을 보내려 하면 예외로 끝난다.</p>

        <div id="paper-eip7">
          <CitationBlock source="EIP-7 · DELEGATECALL" citeKey={1} href="https://eips.ethereum.org/EIPS/eip-7">
            <p><strong>확인한 내용</strong> 대상 코드를 실행하면서 상위 호출의 호출자와 전달 금액을 유지한다.</p>
            <p><strong>범위</strong> DELEGATECALL이 물려주는 실행 조건을 다룬다. 프록시의 저장소 배치가 맞는지, 새 코드가 안전한지는 따로 확인해야 한다.</p>
          </CitationBlock>
        </div>
        <div id="paper-eip214">
          <CitationBlock source="EIP-214 · STATICCALL" citeKey={2} href="https://eips.ethereum.org/EIPS/eip-214">
            <p><strong>확인한 내용</strong> 읽기 전용 표시가 아래로 이어진다. STATICCALL의 전달 금액은 0이고 상태를 바꾸려 하면 예외가 발생한다.</p>
            <p><strong>범위</strong> 읽기 전용으로 실행할 때의 조건을 설명한다. 호출한 코드의 논리까지 검증하지는 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="memory-create" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">3. CREATE2가 정한 주소와 배포 뒤에 남는 코드</h2>
        <CreateLifecycleViz />
        <ExplainedFormula
          question="아직 실행하지 않은 설치 코드를 왜 CREATE2 주소 계산에 넣을까?"
          idea={<>같은 배포자와 구분값(salt)을 쓰더라도 어떤 설치 코드(init code)를 실행할지 구별해야 한다. 그래서 설치 코드의 해시를 주소 계산에 넣는다.</>}
          formula={String.raw`a=last_{20}\left(keccak256(0xff\parallel d\parallel s\parallel keccak256(i))\right)`}
          mobileFormula={String.raw`\begin{aligned}h_i&=keccak256(i)\\b&=0xff\parallel d\parallel s\\u&=keccak256(b\parallel h_i)\\a&=last_{20}(u)\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}h_i&=\underbrace{keccak256(i)}_{\text{설치 코드 해시}}\\b&=\underbrace{0xff}_{\text{구분값}}\parallel\underbrace{d}_{\text{배포 주소}}\parallel\underbrace{s}_{\text{32바이트 값}}\\u&=keccak256(b\parallel h_i)\\a&=\underbrace{last_{20}(u)}_{\text{뒤 20바이트}}\end{aligned}`}
          operations={[
            { expression: String.raw`h_i=keccak256(i)`, annotation: ["한 번만 실행할 설치 코드의 바이트로 해시를 구한다.", "배포 뒤 남을 코드는 나중에 정해진다."] },
            { expression: String.raw`u=keccak256(0xff\parallel d\parallel s\parallel h_i)`, annotation: ["맨 앞의 세 항목을 순서대로 이은 값을 b라고 쓰자.", "설치 코드 해시까지 붙인 입력은 항상 85바이트다."] },
            { expression: String.raw`a=last_{20}(u)`, annotation: ["32바이트 결과의 뒤 20바이트가 후보 주소다.", "기존 계정과 충돌하면 생성은 실패한다."] },
          ]}
          terms={[
            { symbol: "d", name: "deployer", description: "CREATE2를 실행하는 현재 주소다." },
            { symbol: "s", name: "salt", description: "호출자가 정해 둔 32바이트 구분값이다." },
            { symbol: "i", name: "init code", description: "새 하위 프레임에서 한 번 실행할 바이트다." },
            { symbol: "a", name: "후보 주소", description: "해시 결과의 마지막 20바이트다." },
          ]}
          assumptions={[
            "EIP-1014가 활성화된 규칙을 쓴다.",
            "배포 주소와 구분값, 설치 코드의 바이트를 정확히 정한다.",
            "후보 주소를 구해도 계정을 만드는 데 실패할 수 있다.",
          ]}
          interpretation="배포자와 구분값이 같아도 설치 코드 한 바이트가 달라지면 계산 입력이 달라진다. 후보 주소에서 nonce가 0이 아니거나 코드가 비어 있지 않으면 덮어쓰지 않고 생성을 중단한다."
        />

        <p>후보 주소에 계정을 만들어도 되는지 확인한 뒤 하위 프레임에서 설치 코드를 실행한다. <code>RETURN</code>으로 정상 반환한 바이트가 배포 뒤 실행할 코드다. 그림의 설치 코드는 멈추기 명령뿐이라 반환하는 바이트가 없다. 설치 도중 <code>REVERT</code>하거나 예외로 끝나면 계정 생성과 그 프레임의 상태 변경을 취소한다.</p>

        <MemoryExpansionCostViz />

        <ExplainedFormula
          question="메모리 한 곳에만 써도 가스가 많이 들 수 있는 이유는 무엇일까?"
          idea={<>메모리는 접근한 마지막 바이트를 포함하는 묶음까지 한꺼번에 늘어난다. 연산 전에 확장한 뒤의 누적 비용(N)에서 이미 낸 누적 비용(O)을 뺀 만큼 지불한다.</>}
          formula={String.raw`\Delta C_{mem}=C_{mem}(a_{new})-C_{mem}(a_{old}),\quad C_{mem}(a)=3a+\left\lfloor\frac{a^2}{512}\right\rfloor`}
          mobileFormula={String.raw`\begin{aligned}C_{mem}(a)&=3a+\left\lfloor{a^2\over512}\right\rfloor\\N&=C_{mem}(a_{new})\\O&=C_{mem}(a_{old})\\\Delta C_{mem}&=N-O\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}C_{mem}(a)&=\underbrace{3a}_{\text{기본 비용}}+\underbrace{\left\lfloor\frac{a^2}{512}\right\rfloor}_{\text{추가 비용}}\\\Delta C_{mem}&=\underbrace{C_{mem}(a_{new})}_{\text{새 누적 비용}}-\underbrace{C_{mem}(a_{old})}_{\text{이미 낸 비용}}\end{aligned}`}
          operations={[
            { expression: String.raw`a_{new}=ceil((offset+size)/32)`, annotation: ["접근할 크기가 양수일 때 필요한 32바이트 묶음의 수다.", "이미 확보한 크기보다 작아도 메모리는 줄어들지 않는다."] },
            { expression: String.raw`C_{mem}(a_{new})-C_{mem}(a_{old})`, annotation: ["명령의 결과를 남기기 전에 확장 비용부터 낸다.", "남은 가스가 모자라면 변경을 남기지 않고 예외로 끝난다."] },
          ]}
          terms={[
            { symbol: "a", name: "메모리의 활성 묶음 수", description: "접근할 범위를 모두 담는 32바이트 묶음의 수다." },
            { symbol: "ΔCmem", name: "이번 확장 비용", description: "새 누적 비용에서 이미 낸 누적 비용을 뺀 값이다." },
          ]}
          assumptions={[
            "옐로 페이퍼 상하이 판의 메모리 비용 식을 따른다.",
            "명령 자체의 비용과 복사할 묶음 수에 따른 비용은 따로 더한다.",
            "메모리는 한 프레임 안에서만 유지한다. 계정 저장소와는 수명이 다르다.",
          ]}
          interpretation="처음으로 먼 주소에 접근하면 중간에 비어 있는 구간까지 메모리를 넓혀야 한다. 그래서 한 바이트만 쓰더라도 가스가 모자랄 수 있다."
        />

        <div id="paper-eip1014">
          <CitationBlock source="EIP-1014 · Skinny CREATE2" citeKey={3} href="https://eips.ethereum.org/EIPS/eip-1014">
            <p><strong>확인한 내용</strong> 85바이트 입력의 구성, 주소 계산식과 해시 비용, 기존 계정의 nonce와 코드에 따른 충돌 조건을 정했다.</p>
            <p><strong>범위</strong> CREATE2의 주소와 생성 조건만 다룬다. 후보 주소에 반드시 배포되거나 같은 동작이 영구히 유지된다는 보장은 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="release" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">4. 하위 호출이 실패하면 상위 호출이 다음 동작을 정한다</h2>
        <FailurePropagationBranchViz />
        <AlgorithmBlock
          title="CALL 계열 명령으로 하위 프레임을 열고 결과를 처리하는 순서"
          input={[
            "상위 프레임의 주소와 호출자, 전달 금액, 읽기 전용 표시와 남은 가스",
            "opcode: CALL | DELEGATECALL | STATICCALL",
            "대상 주소와 입력 바이트, 전달할 가스",
          ]}
          steps={[
            { code: "child_context = select_context(opcode, parent, target)", note: "호출 종류에 따라 코드와 현재 주소, 호출자와 금액, 읽기 전용 표시를 정한다." },
            { code: "checkpoint = world_state.checkpoint()", note: "하위 프레임의 변경만 취소할 수 있도록 시작 시점의 상태를 남긴다." },
            { code: "result = execute(child_context, input, child_gas)", note: "하위 프레임은 자체 스택과 메모리, 반환 버퍼와 가스 예산을 쓴다." },
            { code: "if result.failed: world_state.rollback(checkpoint)", note: "REVERT나 예외로 끝나면 하위 프레임의 상태 변경과 로그 같은 부수적인 기록을 되돌린다." },
            { code: "parent.push(result.success); parent.return_data = result.output", note: "상위 프레임은 성공 여부와 반환 데이터를 받는다. 실패를 전달할 수도 있고 다른 경로로 계속할 수도 있다." },
          ]}
          output="상위 스택에 남은 성공 표시와 반환 데이터 버퍼, 성공한 경우에만 남는 하위 상태 변경"
        />

        <p><code>REVERT</code>와 예외 종료 모두 실패한 프레임의 변경을 취소한다. 남은 가스와 반환 데이터를 처리하는 방법은 다르다. 검사용 계약(Checker) C가 읽기 전용 호출에서 <code>SSTORE</code>를 시도하면 예외로 끝난다. I의 코드는 이 실패를 <code>REVERT</code>로 전달하고 P는 실패를 처리한 뒤 정상 종료한다.</p>
        <p>거래 영수증의 status가 1이어도 내부 호출이 모두 성공했다고 볼 수는 없다. 각 호출의 성공 표시(success), 반환 데이터, 로그와 최종 저장소를 함께 확인해야 한다. P까지 실패를 전달했다면 바깥 프레임 시작점으로 돌아간다. 이때는 P 안에서 일어난 금액 이전과 상태 변경도 취소된다.</p>

        <div id="paper-eip211">
          <CitationBlock source="EIP-211 · RETURNDATASIZE and RETURNDATACOPY" citeKey={4} href="https://eips.ethereum.org/EIPS/eip-211">
            <p><strong>확인한 내용</strong> 프레임별 반환 데이터 버퍼와 호출이 성공하거나 실패한 뒤 상위 코드가 데이터를 읽는 방식을 설명한다.</p>
            <p><strong>범위</strong> 반환 데이터 전달을 다룬다. 상위 코드가 실패를 올바르게 처리하는지는 따로 살펴야 한다.</p>
          </CitationBlock>
        </div>
        <div id="paper-yellow-paper-advanced">
          <CitationBlock source="Ethereum Yellow Paper · Shanghai version" citeKey={5} href="https://ethereum.github.io/yellowpaper/paper.pdf">
            <p><strong>확인한 내용</strong> 메시지 호출과 계약 생성, 메모리 비용과 예외 종료 기준을 명세한다.</p>
            <p><strong>범위</strong> 상하이(Shanghai) 규칙을 적용한다. 이후 포크에서 바뀐 규칙과 특정 클라이언트의 구현은 별도로 확인한다.</p>
          </CitationBlock>
        </div>

        <aside className="not-prose border-y border-border py-5" aria-label="이 글을 읽은 뒤 설명할 수 있어야 하는 질문">
          <p className="text-xs font-bold text-primary">스스로 확인하기</p>
          <ol className="mt-3 grid gap-3 text-sm leading-6 sm:grid-cols-2">
            <li className="border-l-2 border-border pl-3"><strong>1.</strong> DELEGATECALL 뒤 <code>SSTORE</code>가 프록시의 저장소를 바꾸는 이유는 무엇일까?</li>
            <li className="border-l-2 border-border pl-3"><strong>2.</strong> STATICCALL 안에서 다시 호출한 코드도 쓸 수 없는 이유는 무엇일까?</li>
            <li className="border-l-2 border-border pl-3"><strong>3.</strong> CREATE2 후보 주소를 알아도 왜 배포 성공을 장담할 수 없을까?</li>
            <li className="border-l-2 border-border pl-3"><strong>4.</strong> 내부 호출이 실패해도 거래 영수증의 status가 1일 수 있는 이유는 무엇일까?</li>
          </ol>
        </aside>

        <p className="text-sm text-muted-foreground">CALL, DELEGATECALL, STATICCALL, CREATE2의 동작은 EIP-7, EIP-214, EIP-1014, EIP-211과 상하이 옐로 페이퍼에 근거한다. 실제 블록을 실행할 때 적용할 포크와 실행 결과를 저장하는 과정은 실무 편에서 살핀다.</p>

        <EvmMapReturn current="nested-frames" />
      </section>
    </article>
  );
}
