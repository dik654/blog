import ShortExplainer from "@/components/viz/ShortExplainer";
import { INPUT, FIND, GAS, RUN, SOURCE, CHECK } from "./viz/sectionHeads.shorts";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import RethPrecompilesLocator, { RethPrecompilesMapReturn } from "./RethPrecompilesLocator";
import { rethPrecompilesV281Tree } from "./fileTree";
import { RETH_PRECOMPILES_PROJECT_META, rethPrecompilesCodeRefs } from "./modernCodeRefs";
import RethPrecompileCallViz from "./viz/RethPrecompileCallViz";
import PrecompileOutcomeBranchViz from "./viz/PrecompileOutcomeBranchViz";

const Label = ({ children }: { children: ReactNode }) => (
  <span className="mr-2 inline-flex border border-primary/40 px-1.5 py-0.5 font-mono text-[9px] font-black text-primary">{children}</span>
);

const HASH = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad";

export default function ModernArticle() {
  const sidebar = useCodeSidebar();
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">0x02에 가스 100을 보내면 왜 28이 남을까?</h2>
        <RethPrecompileCallViz />
        <p className="text-lg leading-8">
          <Label>A</Label>주소 0x02로 세 글자 abc와 가스 100을 보냈다. 계산을 마치고 돌아온 것은 32바이트와 남은 가스 28이다. 72라는 비용은 어디서 나왔을까?
        </p>
        <RethPrecompilesLocator current="reth-precompiles" />
        <p className="leading-7">
          <Link to="/cs/blockchain/reth-block-execution#execution">블록 안의 거래를 실행</Link>하다가 가상 머신(EVM)의 호출 명령인 CALL을 만났다고 하자. 이더리움은 특정 주소에 자주 쓰는 연산을 내장 함수로 등록해 둔다. 이를 사전 컴파일 계약(precompile)이라고 한다.
          </p>
          <p>
            Reth가 이 블록에 적용할 규칙을 고르면 revm은 주소에 등록한 함수를 찾는다. 이 예에서는 가스가 충분할 때만 SHA-256을 계산한다. 판본이나 연산 라이브러리를 바꿀 때는 <Link to="/cs/blockchain/reth-precompiles-validation#overview">두 구현의 결과를 대조하는 글</Link>에서 같은 예를 다시 쓴다.
        </p>
      </section>

      <section id="input" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">주소와 입력 바이트, 호출에 넘긴 가스를 구분한다</h2>
        <ShortExplainer spec={INPUT} />
        <p>
          이 호출을 <code>CALL-02</code>라고 부르자. 주소 <code>0x02</code>에 보낸 문자열 <code>abc</code>를 UTF-8로 쓰면 <code>0x616263</code>이다. 호출에 가스 100을 배정한다. 이름과 숫자는 설명을 위해 골랐다. 실제 거래의 해시나 측정값과는 관계가 없다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4">
          {[
            ["주소", "0x02", "호출할 코드의 주소인 bytecode_address"],
            ["입력", "0x616263", "abc를 나타내는 3바이트"],
            ["넘긴 가스", "100", "이번 호출 안에서 쓸 수 있는 한도"],
            ["예상 출력", "32바이트", "SHA-256의 결과"],
          ].map(([title, value, note]) => <div key={title} className="bg-background p-4"><strong className="text-xs">{title}</strong><code className="mt-2 block break-all text-xs text-primary">{value}</code><span className="mt-1 block text-[10px] leading-4 text-muted-foreground">{note}</span></div>)}
        </div>
        <p>
          계산은 revm이 내장 함수에 넘긴 <code>gas_limit=100</code>에서 출발한다. CALL 명령 자체의 비용과 메모리 확장, 금액 전송 등의 바깥 비용은 여기서 빼지 않는다.
        </p>
      </section>

      <section id="registry" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">프라하의 내장 함수 목록에서 0x02를 찾는다</h2>
        <ShortExplainer spec={FIND} />
        <p>
          Reth의 <code>EthEvmConfig</code>는 블록 헤더와 <code>ChainSpec</code>을 읽어 <code>EvmEnv&lt;SpecId&gt;</code>를 만든다. revm은 이 식별자로 내장 함수 목록이 마지막으로 바뀐 포크를 찾는다. 이 예에서는 프라하 목록을 쓴다. <code>0x02</code>에는 SHA-256이 등록돼 있다.
        </p>
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[46rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">입력 상태</th><th className="px-3 py-3">담당 코드</th><th className="px-3 py-3">결정</th><th className="px-3 py-3">출력</th></tr></thead>
            <tbody>{[
              ["블록 헤더와 ChainSpec", "Reth의 EthEvmConfig", "적용할 EVM 규칙", "SpecId::PRAGUE"],
              ["SpecId", "EthPrecompiles", "내장 함수 목록 선택", "프라하 목록"],
              ["bytecode_address 0x02", "Precompiles::get", "주소를 조회한 결과", "SHA-256 함수"],
            ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p>
          등록되지 않은 주소라면 내장 함수를 맡는 코드가 <code>Ok(None)</code>을 돌려준다. 인터프리터는 일반 계정이나 계약에 대한 CALL로 이어 간다. 아직 내장 함수의 가스 비용을 확인할 단계에 이르지 않았다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("evm-env", rethPrecompilesCodeRefs["evm-env"])} />
          <span className="text-xs text-muted-foreground">헤더에서 EVM 환경 만들기</span>
          <CodeViewButton onClick={() => sidebar.open("registry", rethPrecompilesCodeRefs.registry)} />
          <span className="text-xs text-muted-foreground">규칙별 목록과 주소 조회</span>
        </div>
      </section>

      <section id="gas-gate" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">입력 3바이트의 비용은 가스 72다</h2>
        <ShortExplainer spec={GAS} />
        <p>SHA-256의 가스 비용을 구할 때는 입력 길이를 32바이트 단위로 올려 센다. 3바이트는 한 단위다. 기본 비용 60에 한 단위당 12를 더한다.</p>
        <div className="not-prose border-y border-border py-4">
          <ol className="grid gap-3 text-sm leading-6 sm:grid-cols-4">
            {[
              ["1 · 입력 길이", "3바이트"],
              ["2 · 단위 수", "ceil(3 ÷ 32) = 1"],
              ["3 · 필요한 가스", "60 + 12 × 1 = 72"],
              ["4 · 실행 여부", "100 ≥ 72 · 실행"],
            ].map(([title, value]) => <li key={title} className="border-l-2 border-primary/45 pl-3"><strong className="block text-xs">{title}</strong><code className="mt-1 block break-keep text-xs text-primary">{value}</code></li>)}
          </ol>
        </div>
        <p>
          가스를 정확히 72만 줘도 실행한다. 71이면 1이 모자란다. 구현은 비용부터 비교하므로 이때는 해시를 계산할 라이브러리를 호출하지 않는다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("sha256", rethPrecompilesCodeRefs.sha256)} /><span className="text-xs text-muted-foreground">비용 계산 뒤 SHA-256 실행</span></div>
      </section>

      <section id="execution" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">32바이트 결과와 남은 가스 28을 돌려준다</h2>
        <ShortExplainer spec={RUN} />
        <p>
          가스가 충분하면 라이브러리가 3바이트를 해시한다. 결과는 <code className="break-all">{HASH}</code>다. revm은 사용한 가스 72와 결과 32바이트를 반영해 <code>InterpreterResult</code>를 만든다. 이 호출에서 남는 가스는 100에서 72를 뺀 28이다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-[1fr_auto_1fr] sm:items-center">
          <div className="min-w-0 bg-background p-4"><span className="text-[10px] font-bold text-muted-foreground">입력</span><code className="mt-2 block break-all text-xs">616263</code><span className="mt-1 block text-[10px] text-muted-foreground">3바이트 · 가스 100</span></div>
          <div className="bg-background px-4 py-2 text-center font-mono text-[10px] font-black text-primary">SHA-256</div>
          <div className="min-w-0 bg-background p-4"><span className="text-[10px] font-bold text-muted-foreground">출력</span><code className="mt-2 block break-all text-[10px] leading-4 text-primary">{HASH}</code><span className="mt-1 block text-[10px] text-muted-foreground">32바이트 · 남은 가스 28</span></div>
        </div>
        <p>
          어떤 라이브러리를 쓰든 적용한 규칙과 주소, 입력과 가스가 같다면 반환 상태와 사용한 가스, 출력 바이트가 모두 같아야 같은 상태 전이를 재현할 수 있다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("provider", rethPrecompilesCodeRefs.provider)} /><span className="text-xs text-muted-foreground">주소 조회·실행·InterpreterResult 변환</span></div>
      </section>

      <section id="failure-boundaries" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">출력이 비어 있어도 같은 결과는 아니다</h2>
        <PrecompileOutcomeBranchViz />
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[50rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">입력</th><th className="px-3 py-3">결과</th><th className="px-3 py-3">남은 가스와 출력</th><th className="px-3 py-3">다음 경로</th></tr></thead>
            <tbody>{[
              ["미등록 주소", "Ok(None)", "내장 함수 결과 없음", "일반 CALL을 계속한다."],
              ["SHA-256에 가스 71 전달", "PrecompileOOG", "가스 0 · 빈 출력", "해당 호출을 중단한다."],
              ["ecRecover에 가스 3,000과 잘못된 v 전달", "Return", "가스 0 · 빈 출력", "빈 결과를 정상 반환한다."],
              ["연산 제공자의 치명적 오류", "Err", "완전한 성공 결과 없음", "호출한 쪽에 오류를 전달한다."],
            ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p>
          SHA-256의 가스가 모자라면 해당 호출은 중단된다. 반면 서명에서 주소를 확인하는 ecRecover의 이 예는 가스 3,000을 다 쓰고 빈 바이트를 정상 반환한다. 호출을 정상적으로 마쳤다는 뜻이지 서명을 확인했다는 뜻은 아니다. 등록되지 않은 주소는 내장 함수 자체를 실행하지 않는다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("ecrecover", rethPrecompilesCodeRefs.ecrecover)} /><span className="text-xs text-muted-foreground">ecRecover의 가스 부족과 빈 출력 구분</span></div>
      </section>

      <section id="source" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Reth와 revm은 어디까지 맡을까?</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="Reth v2.8.1 · EVM environment" citeKey={1} type="code" href="https://github.com/paradigmxyz/reth/blob/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/ethereum/evm/src/lib.rs">
          <p><Label>O</Label>헤더와 ChainSpec에서 적용할 포크에 맞는 EvmEnv를 만드는 코드를 확인했다.</p><p>내장 함수와 가스 규칙은 revm 패키지에서 구현한다.</p>
        </CitationBlock>
        <CitationBlock source="revm-precompile 43.0.3 · Registry and SHA-256" citeKey={2} type="code" href="https://docs.rs/crate/revm-precompile/43.0.3/source/src/">
          <p><Label>O</Label>규칙별 함수 목록과 주소 조회, SHA-256의 비용 계산과 라이브러리 호출 순서를 확인할 수 있다.</p><p>대상 장비에서의 성능이나 특정 라이브러리의 운영 안전성은 따로 확인해야 한다.</p>
        </CitationBlock>
        <CitationBlock source="Reth v2.8.1 · Cargo.lock" citeKey={3} type="code" href="https://github.com/paradigmxyz/reth/blob/d763342fa185e4e90ee79dc65f6a5706168b0bcb/Cargo.lock">
          <p><Label>O</Label>선택한 Reth 판본의 잠금 파일에는 revm-precompile 43.0.3과 revm-handler 43.0.3이 들어 있다.</p><p>개발 중인 브랜치나 다른 기능 조합에도 같은 판본이 들어간다고 볼 수 없다.</p>
        </CitationBlock>
      </section>

      <section id="self-check" className="space-y-4 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">주소와 비용, 반환 상태를 차례로 확인한다</h2>
        <ShortExplainer spec={CHECK} />
        <ol className="space-y-3 pl-5 text-sm leading-7">
          <li><code>0x02</code> 같은 주소를 목록에서 찾지 못하면 가스 부족일까? <b>내장 함수에 들지 않아 일반 호출을 계속한다.</b></li>
          <li>입력 3바이트에 왜 가스 72가 필요할까? <b>한 단위이므로 60에 12를 더한다.</b></li>
          <li>빈 출력이면 호출이 중단됐을까? <b>가스 부족인지 정상 반환인지 상태도 확인해야 한다.</b></li>
        </ol>
      </section>

      <RethPrecompilesMapReturn current="reth-precompiles" />
      <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={rethPrecompilesCodeRefs} fileTrees={{ reth: rethPrecompilesV281Tree }} projectMetas={RETH_PRECOMPILES_PROJECT_META} />
    </article>
  );
}
