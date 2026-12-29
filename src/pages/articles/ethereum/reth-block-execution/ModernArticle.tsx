import ShortExplainer from "@/components/viz/ShortExplainer";
import { INPUT, ENV, SEND, VERIFY, FAIL, SOURCE, CHECK } from "./viz/sectionHeads.shorts";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import RethBlockExecutionLocator, { RethBlockExecutionMapReturn } from "./RethBlockExecutionLocator";
import { rethBlockExecutionV281Tree } from "./fileTree";
import { RETH_BLOCK_EXECUTION_PROJECT_META, rethBlockExecutionCodeRefs } from "./modernCodeRefs";
import BundleLookupViz from "./viz/BundleLookupViz";
import RethBlockExecutionFlowViz from "./viz/RethBlockExecutionFlowViz";

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">잔액이 0인 Bob은 같은 블록에서 어떻게 2 ETH를 보낼까?</h2>
        <RethBlockExecutionFlowViz />
        <p className="text-lg leading-8">
          블록이 시작될 때 Alice에게는 10 ETH가 있고 Bob과 Carol에게는 한 푼도 없다. 그런데 이 블록에는 Bob이 Carol에게 2 ETH를 보내는 거래가 있다. 그 앞에 Alice가 Bob에게 3 ETH를 보내는 거래가 있어서 가능한 일이다.
        </p>
        <RethBlockExecutionLocator current="reth-block-execution" />
        <p>
          Reth는 부모 블록을 처리한 직후의 상태에서 시작한다. 적용할 규칙에 따라 먼저 필요한 변경을 하고 본문에 적힌 순서로 거래를 실행한 뒤 나머지 변경을 마친다. 영수증과 요청, 사용한 가스와 바뀐 상태를 <code>BlockExecutionOutput</code>에 담아 돌려준다.
          </p>
          <p>
            여기서 블록을 받아들이기까지 한 단계가 더 남았다. Reth v2.8.1의 <code>Executor::execute</code>는 반환한 결과를 검증하지 않는다. 별도 검증 코드가 가스 사용량과 영수증, 로그, 상태 루트 등을 헤더와 대조한다.
        </p>
        <p className="text-sm leading-7">
          이 글은 Reth v2.8.1의 커밋 <code>d763342fa185e4e90ee79dc65f6a5706168b0bcb</code>, Alloy EVM 0.39.0과 revm-database 43.0.1을 기준으로 한다. 두 송금과 금액은 순서를 설명하려고 정한 예다. 실제 네트워크에서 측정한 값은 따로 쓰지 않았다.
        </p>
      </section>

      <section id="input" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">부모 상태와 본문의 송금 순서를 함께 고정한다</h2>
        <ShortExplainer spec={INPUT} />
        <p>
          같은 거래 두 건을 가져와도 출발할 때 잔액이 다르거나 거래의 순서가 바뀌면 같은 결과를 얻기 어렵다. 부모 상태와 블록 헤더, 체인 설정인 ChainSpec과 본문의 거래 순서를 함께 고정한다. 부모 해시와 부모 상태 루트, 블록 해시를 확인하고 그 시점의 자료를 읽는다. 체인 구성이 바뀌면 같은 블록 번호가 다른 상태를 가리킬 수 있다.
        </p>
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[48rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">입력</th><th className="px-3 py-3">이 사례의 값</th><th className="px-3 py-3">결정하는 것</th></tr></thead>
            <tbody>{[
              ["부모 상태", "Alice 10 ETH · Bob 0 · Carol 0", "처음 읽는 계정의 잔액"],
              ["블록 헤더와 거래 조건", "기본 수수료 1 gwei · 수수료 수령자에게 주는 팁 0", "블록 환경과 수수료 계산"],
              ["ChainSpec", "블록 시점에 적용할 규칙", "시스템 호출과 명령어, 가스 계산"],
              ["본문 순서", "Alice→Bob 3 ETH, Bob→Carol 2 ETH", "다음 거래가 읽는 잔액"],
            ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p>
          첫 송금 뒤에는 Bob에게 3 ETH가 있다. 둘째 송금은 이 잔액에서 2 ETH와 수수료를 낸다. 두 거래를 뒤집으면 Bob이 돈을 보내는 시점에 잔액이 부족하다.
          </p>
          <p>
            보낸 사람이 서로 달라도 같은 계약의 저장 칸을 읽고 쓸 수 있다. 첫 거래가 갱신한 값을 둘째가 읽는다면 두 거래를 독립적으로 처리할 수 없다. 수수료 수령자와 시스템 계정도 함께 살핀다.
        </p>
      </section>

      <section id="evm-config" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">그 블록에 적용할 규칙으로 실행 환경을 만든다</h2>
        <ShortExplainer spec={ENV} />
        <p>
          <code>EthEvmConfig</code>는 헤더와 ChainSpec에서 블록 번호와 시각, 수수료를 받는 주소, 기본 수수료와 체인 식별자, 블롭 설정을 읽어 <code>EvmEnv</code>를 구성한다. 부모 해시와 비콘 루트, 엉클 블록 목록(ommers), 인출 내역과 슬롯은 실행에 필요한 별도 자료로 묶는다.
          </p>
          <p>
            블록의 가스 한도와 난수 관련 필드도 해당 시점의 규칙에 맞게 읽는다. 거래마다 보낸 사람과 논스, 가스와 보낼 금액, 입력 데이터를 따로 읽는다.
        </p>
        <p>
          이더리움 가상 머신(EVM)은 같은 바이트코드와 거래도 시점에 따라 다르게 처리할 수 있다. 포크를 거치면서 명령어와 가스 비용, 시스템 작업과 유효성 규칙이 달라지기 때문이다. 과거 블록을 재현하려면 그때 적용하던 규칙을 골라야 한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("evm-config", rethBlockExecutionCodeRefs["evm-config"])} />
          <span className="text-xs text-muted-foreground">헤더와 ChainSpec에서 실행 환경을 만드는 코드</span>
        </div>
      </section>

      <section id="execution" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">첫 송금 뒤의 잔액 3 ETH로 둘째 송금을 계산한다</h2>
        <ShortExplainer spec={SEND} />
        <ExplainedFormula
          question="첫 송금으로 생긴 잔액을 둘째 송금은 어떻게 읽을까?"
          idea="부모 상태에 사전 변경을 적용한 뒤 본문 순서대로 거래를 하나씩 실행한다. 각 거래가 돌려준 상태가 다음 거래의 입력이다."
          formula={String.raw`\sigma_{i+1}=\Upsilon_f(\sigma_i,T_i,E_B)`}
          annotatedFormula={String.raw`\underbrace{\sigma_{i+1}}_{\text{다음 상태}}=\underbrace{\Upsilon_f}_{\text{적용 규칙}}(\underbrace{\sigma_i}_{\text{현재 상태}},\underbrace{T_i}_{\text{거래}},\underbrace{E_B}_{\text{환경}})`}
          mobileFormula={"\\sigma_{i+1}=\\Upsilon_f(\\sigma_i,T_i,E_B)"}
          operations={[
            { expression: String.raw`\sigma_0\xrightarrow{T_0}\sigma_1`, annotation: ["Alice는 3 ETH와 수수료 0.000021 ETH를 낸다.", "잔액은 Alice 6.999979, Bob 3, Carol 0 ETH다."] },
            { expression: String.raw`\sigma_1\xrightarrow{T_1}\sigma_2`, annotation: ["Bob은 받은 3 ETH에서 2 ETH와 수수료를 낸다.", "잔액은 Alice 6.999979, Bob 0.999979, Carol 2 ETH다."] },
          ]}
          terms={[
            { symbol: String.raw`\sigma_i`, name: "현재 상태", description: "i번째 거래에서 읽을 계정과 저장 공간, 코드의 상태다." },
            { symbol: String.raw`T_i`, name: "본문의 거래", description: "본문의 순서로 센 i번째 거래다. 첫 거래의 i는 0이다." },
            { symbol: String.raw`E_B`, name: "블록 환경", description: "헤더와 ChainSpec에서 정한 수수료 수령자와 기본 수수료, 적용할 규칙을 담는다." },
            { symbol: String.raw`\Upsilon_f`, name: "상태 전이", description: "이 블록에 적용하는 포크 f의 규칙에 따라 현재 상태를 다음 상태로 바꾼다." },
          ]}
          assumptions={[
            "두 거래는 단순 ETH 송금이다. 한 건에 가스 21,000을 쓴다.",
            "가스 하나당 기본 수수료는 1 gwei이고 팁은 0이다. 한 건당 수수료는 0.000021 ETH다.",
            "세 사람의 잔액만 표시했다. 논스와 포크에 따른 시스템 계정의 변경은 생략했다.",
          ]}
          interpretation="둘째 거래는 Bob의 새 잔액 3 ETH를 읽는다. 두 거래의 누적 가스는 42,000이고 기본 수수료로 소각되는 금액은 0.000042 ETH다. 실제로는 논스와 저장 공간, 코드도 추적하고 거래에서 나온 로그는 영수증에 담는다."
        />
        <p>
          실행기는 사전 변경을 적용하고 <code>transactions_recovered()</code>가 돌려주는 본문 순서대로 거래를 처리한다. 사후 변경을 마친 뒤 <code>BundleRetention::Reverts</code>를 지정해 변경분을 합치면서 되돌릴 기록도 보존한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("execute-one", rethBlockExecutionCodeRefs["execute-one"])} />
          <span className="text-xs text-muted-foreground">사전 변경과 본문 실행, 사후 변경과 복구 기록</span>
        </div>
      </section>

      <section id="bundle" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">영수증과 바뀐 잔액은 각각 어디에 담길까?</h2>
        <BundleLookupViz />
        <p>
          한 블록의 실행 결과인 <code>BlockExecutionOutput</code>은 두 부분으로 나뉜다. <code>BlockExecutionResult</code>에는 거래별 영수증과 해당 포크의 요청, 가스 사용량이 들어간다. <code>BundleState</code>에는 달라진 계정과 저장 공간, 계약 코드와 되돌릴 기록이 들어간다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2">
          <div className="bg-background p-5"><strong className="text-sm">BlockExecutionResult</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">본문 순서의 영수증 2건과 요청, 가스 사용량 42,000과 블롭 가스</p></div>
          <div className="bg-background p-5"><strong className="text-sm">BundleState</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">세 계정의 변경 전후 값과 저장 공간, 바이트코드와 되돌릴 기록</p></div>
        </div>
        <p>
          변경 묶음은 부모 상태를 통째로 복사한 자료가 아니다. revm은 실행 중 이미 읽은 계정을 캐시에 둔다. 캐시와 변경 묶음 어디에도 계정이 없으면 원래 자료가 든 데이터베이스를 읽는다. Bob의 새 잔액 3 ETH는 캐시에 있고 처음 만난 Carol은 데이터베이스에서 찾는다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("execution-output", rethBlockExecutionCodeRefs["execution-output"])} />
          <span className="text-xs text-muted-foreground">실행 결과와 변경 묶음을 돌려주는 코드</span>
          <CodeViewButton onClick={() => sidebar.open("bundle-state", rethBlockExecutionCodeRefs["bundle-state"])} />
          <span className="text-xs text-muted-foreground">변경 전후의 값과 복구 기록, 저장소 조회</span>
        </div>
      </section>

      <section id="validation-boundary" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">실행을 마친 다음 헤더와 대조한다</h2>
        <ShortExplainer spec={VERIFY} />
        <p>
          검증 코드는 가스 사용량(<code>gas_used</code>)을 헤더와 대조한다. 이 구현에서는 비잔티움 규칙이 적용된 블록부터 영수증 루트와 로그를 찾는 데 쓰는 블룸 필터도 대조한다. 프라하 규칙에서는 요청 해시도 확인한다. 암스테르담 규칙에서는 블록이 접근한 항목의 목록(Block Access List)을 해시해 비교한다.
          </p>
          <p>
            실행 엔진은 실행 뒤의 상태 루트도 블록에 적힌 값과 대조한다. 기준 체인의 상태를 공개하기 전에 이 검사들을 통과해야 한다.
        </p>
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[48rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">관찰된 결과</th><th className="px-3 py-3">의미</th><th className="px-3 py-3">블록 처리</th></tr></thead>
            <tbody>{[
              ["거래에서 REVERT가 발생했다", "호출 안의 변경은 되돌리고 실패 영수증을 남긴다.", "가스와 논스를 반영하면 블록은 유효할 수 있다."],
              ["거래 형식, 논스 또는 최소 필요 가스가 규칙에 어긋난다", "본문에 유효하지 않은 거래가 들어 있다.", "블록을 거절한다."],
              ["가스나 영수증, 요청 또는 상태 루트가 헤더와 다르다", "받은 블록이 약속한 결과와 실제 계산이 다르다.", "블록을 거절한다."],
            ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("post-execution-validation", rethBlockExecutionCodeRefs["post-execution-validation"])} />
          <span className="text-xs text-muted-foreground">실행 결과와 헤더의 값 대조</span>
        </div>
      </section>

      <section id="failure-boundaries" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">거래가 실패하면 블록도 거절할까?</h2>
        <ShortExplainer spec={FAIL} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["거래 내부 실패", "REVERT 또는 예외", "내부 변경을 되돌리고 가스 사용량과 영수증을 남긴다."],
            ["블록 실행 실패", "유효하지 않은 거래 또는 조회 오류", "완전한 실행 결과로 승인할 수 없다."],
            ["실행 뒤 검사 실패", "루트와 가스, 해시의 불일치", "계산을 마쳤어도 블록을 거절한다."],
          ].map(([title, signal, effect]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><code className="mt-2 block text-[10px] text-primary">{signal}</code><p className="mt-2 text-xs leading-5 text-muted-foreground">{effect}</p></div>)}
        </div>
        <p>
          자료를 읽지 못해 실행이 멈춘 경우에는 그 오류만으로 블록이 잘못됐다고 판단할 수 없다. 다음 글에서는 판본을 바꾸거나 실행기를 최적화할 때 어떤 입력과 중단 상황을 재현할지 다룬다.
        </p>
      </section>

      <section id="source" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Reth와 Alloy의 코드에서 처리 순서를 확인한다</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="Reth v2.8.1 · Block execution" citeKey={1} type="code" href="https://github.com/paradigmxyz/reth/blob/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/evm/evm/src/execute.rs">
          <p>사전 변경과 본문 순서의 거래, 사후 변경과 되돌릴 기록을 합치는 코드를 확인했다.</p><p>실행 함수의 반환만으로 합의 규칙을 만족했다거나 기준 체인에 저장됐다고 볼 수 없다.</p>
        </CitationBlock>
        <CitationBlock source="Alloy EVM 0.39.0 · Ethereum block executor" citeKey={2} type="code" href="https://docs.rs/alloy-evm/0.39.0/alloy_evm/eth/block/struct.EthBlockExecutor.html">
          <p>포크별 시스템 호출과 거래 실행, 변경 반영과 사후 처리 순서를 확인할 수 있다.</p><p>Reth가 자료를 읽거나 변경 묶음을 저장하는 방식까지 이 문서에서 정하지는 않는다.</p>
        </CitationBlock>
        <CitationBlock source="Reth v2.8.1 · Post-execution validation" citeKey={3} type="code" href="https://github.com/paradigmxyz/reth/blob/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/ethereum/consensus/src/validation.rs">
          <p>가스와 영수증, 로그와 포크별 해시를 헤더와 대조하는 코드를 확인했다.</p><p>대상 환경의 처리량이나 복구 시간, 특정 변경을 배포할 수 있는지까지는 알 수 없다.</p>
        </CitationBlock>
      </section>

      <section id="self-check" className="space-y-4 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">송금 순서와 잔액 조회, 블록 거절을 구별한다</h2>
        <ShortExplainer spec={CHECK} />
        <ol className="space-y-3 pl-5 text-sm leading-7">
          <li>Bob의 송금을 먼저 실행하면 왜 결과가 달라질까? <b>부모 상태의 Bob 잔액은 0이다.</b></li>
          <li><code>BundleState</code>가 있어도 언제 데이터베이스를 읽을까? <b>변경 묶음과 캐시에 필요한 계정이 없을 때다.</b></li>
          <li>거래가 실패하면 블록도 거절할까? <b>실패 영수증이 있어도 유효할 수 있다. 실행 결과와 헤더가 다르면 거절한다.</b></li>
        </ol>
      </section>

      <RethBlockExecutionMapReturn current="reth-block-execution" />
      <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={rethBlockExecutionCodeRefs} fileTrees={{ reth: rethBlockExecutionV281Tree }} projectMetas={RETH_BLOCK_EXECUTION_PROJECT_META} />
    </article>
  );
}
