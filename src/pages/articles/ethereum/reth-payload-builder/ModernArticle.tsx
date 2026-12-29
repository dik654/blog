import ShortExplainer from "@/components/viz/ShortExplainer";
import { CHECK, KEY, START, FEES, ERRORS, SOURCE } from "./viz/sectionHeads.shorts";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import RethPayloadBuilderLocator, {
  RethPayloadBuilderMapReturn,
} from "./RethPayloadBuilderLocator";
import { rethPayloadBuilderV281Tree } from "./fileTree";
import {
  RETH_PAYLOAD_BUILDER_PROJECT_META,
  rethPayloadBuilderCodeRefs,
} from "./modernCodeRefs";
import BestCandidateTimelineViz from "./viz/BestCandidateTimelineViz";
import GasBudgetSelectionViz from "./viz/GasBudgetSelectionViz";
import RethPayloadBuilderFlowViz from "./viz/RethPayloadBuilderFlowViz";

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">같은 번호로 조회해도 후보 블록이 달라지는 이유는 뭘까?</h2>
        <RethPayloadBuilderFlowViz />
        <p className="text-lg leading-8">
          합의 클라이언트가 <code>forkchoiceUpdated</code>로 어느 블록 위에 다음 블록을 쌓을지 알려 준다. 블록을 만들 시각과 수수료를 받을 주소, 난수 값인 prevRandao도 함께 보낸다. Reth가 돌려주는 <code>payloadId</code>는 이 조건에 맞는 후보를 나중에 찾을 때 쓰는 번호다.
        </p>
        <RethPayloadBuilderLocator current="reth-payload-builder" />
        <p className="leading-7">이 번호를 받았을 때 거래 대기열에 A와 B만 있었다고 하자. C가 늦게 도착해도 다음 조립 때 세 거래를 함께 넣을 수 있다. Reth는 매번 대기열을 새로 읽고 이더리움 가상 머신(EVM)의 임시 상태에서 거래를 실행한다. 더 좋은 후보가 나오면 작업 안에 보관하던 결과만 바꾼다.</p>
        <p>번호가 가리키는 부모와 블록 속성은 그대로다. 작업을 시작했을 때 대기하던 거래 목록까지 고정하지는 않는다. Reth v2.8.1의 커밋 <code className="break-all">d763342fa185e4e90ee79dc65f6a5706168b0bcb</code>에서 이 동작을 확인한다.</p>
      </section>

      <section id="request" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">다음 블록의 시각은 부모 블록의 시각보다 늦어야 한다</h2>
        <ShortExplainer spec={CHECK} />
        <div className="not-prose grid gap-px bg-border p-px text-sm leading-6 sm:grid-cols-3">
          {[
            ["체인 선택 정보", "head · safe · finalized 해시", "조립의 기준이 되는 갈래를 정한다."],
            ["블록 속성", "timestamp · recipient · randao", "다음 블록의 실행 조건을 정한다."],
            ["조립에 쓸 자원", "캐시 · 상태 루트 계산 · 사용 기간", "작업에 필요한 동안 빌려 쓴다."],
          ].map(([title, value, meaning]) => (
            <div key={title} className="bg-background p-4">
              <strong className="text-sm">{title}</strong>
              <code className="mt-2 block break-words text-[10px] text-primary">{value}</code>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{meaning}</p>
            </div>
          ))}
        </div>
        <p>
          Engine API가 먼저 요청한 메서드의 버전과 현재 적용하는 프로토콜 규칙(포크)에 속성이 맞는지 본다. 그다음 엔진이 다음 블록의 시각을 현재 끝 블록의 시각과 비교한다. 끝 블록과 같거나 이르면 후보를 만들지 않는다. 이때 이미 반영한 기준 체인 변경은 되돌리지 않는다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("engine-handoff", rethPayloadBuilderCodeRefs["engine-handoff"])} />
          <span className="text-xs text-muted-foreground">검사를 통과한 뒤 BuildNewPayload를 보내는 곳</span>
        </div>
      </section>

      <section id="identity" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">거래 목록이 바뀌어도 8바이트 번호가 같은 이유</h2>
        <ShortExplainer spec={KEY} />
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[48rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">계산 방식</th><th className="px-3 py-3">늘 쓰는 값</th><th className="px-3 py-3">포크에 따라 더하는 값</th><th className="px-3 py-3">계산에서 빼는 값</th></tr></thead>
            <tbody><tr className="border-t border-border"><td className="px-3 py-3">SHA-256 결과의 앞 8바이트</td><td className="px-3 py-3">부모 해시·시각·난수·수수료 수취인</td><td className="px-3 py-3">인출 목록·비콘 루트·슬롯·목표 가스</td><td className="px-3 py-3">대기 중인 거래·후보의 가치·기준 체인에 포함됐는지 여부</td></tr></tbody>
          </table>
        </div>
        <p>
          같은 부모 위에 같은 속성으로 블록을 조립하면 같은 번호가 나온다. 이미 그 번호로 작업하고 있다면 새 작업을 만들지 않는다. 이 번호만 보고 블록 해시를 알거나 제안자가 그 후보를 택했는지, 기준 체인에 들어갔는지 판단할 수는 없다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("payload-id", rethPayloadBuilderCodeRefs["payload-id"])} />
          <span className="text-xs text-muted-foreground">Reth v2.8.1에서 번호를 계산할 때 쓰는 값</span>
        </div>
      </section>

      <section id="job" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">부모 헤더를 찾으면 곧바로 첫 후보를 만든다</h2>
        <ShortExplainer spec={START} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["설정", "부모 헤더 · 블록 속성 · payloadId"],
            ["시간 관리", "마감 시각 · 조립 주기 · 취소 신호"],
            ["작업 자료", "미리 읽은 값 · 실행 캐시 · 상태 루트 계산 작업"],
            ["후보", "없음(Missing) → 최선(Best) 또는 고정(Frozen)"],
          ].map(([title, body]) => (
            <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>
          ))}
        </div>
        <p>
          Reth는 부모 헤더를 찾지 못하면 작업을 만들 수 없다. 찾았다면 블록 시각을 기준으로 마감을 정한다. 작업을 등록하자마자 주기 타이머의 첫 신호가 와서 조립을 시작한다.
          </p>
          <p>엔진이 빌려준 메모리의 상태와 상태 루트 계산 작업은 별도로 실행하는 작업이 끝날 때까지 필요하다. 빌린 자원을 그 전에 놓지 않도록 사용 기간을 관리하는 값이 <code>lease</code>다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("job-lifecycle", rethPayloadBuilderCodeRefs["job-lifecycle"])} />
          <span className="text-xs text-muted-foreground">BasicPayloadJob을 만들고 첫 조립을 시작하는 곳</span>
        </div>
      </section>

      <section id="selection" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">가스가 39,000 남았을 때 어떤 거래가 들어갈까?</h2>
        <GasBudgetSelectionViz />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["실행 가스", "지금까지 쓴 가스와 다음 거래의 가스 한도를 본다."],
            ["블롭 수", "현재 포크의 최대 블롭 수와 사용자가 정한 한도를 확인한다."],
            ["인코딩한 크기", "Osaka부터 RLP로 인코딩한 블록의 최대 크기를 검사한다."],
          ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}
        </div>
        <p>
          대기열은 거래를 살펴볼 순서만 정한다. X의 가스 한도가 남은 양보다 크면 이번에 살펴볼 목록에서 X를 뺀다. X가 먼저 실행돼야 하는 같은 계정의 다음 거래도 함께 뺀다.
          </p>
          <p>블롭 거래 C에서는 첨부 자료인 사이드카가 BlobStore에 있는지, 형식이 해당 포크에 맞는지도 확인한다. 실행 가스와 블롭 수, 인코딩한 바이트 수는 단위가 달라 각각 한도와 비교한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("gas-selection", rethPayloadBuilderCodeRefs["gas-selection"])} />
          <span className="text-xs text-muted-foreground">가스가 모자라거나 조립을 취소했을 때의 처리</span>
        </div>
      </section>

      <section id="candidate" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">세 거래가 내는 팁을 합하면 263,000 gwei다</h2>
        <ShortExplainer spec={FEES} />
        <ExplainedFormula
          question="이 노드에서 후보를 비교할 때 어떤 값을 쓸까?"
          idea="각 거래의 가스당 유효 팁은 가스당 실제 요금에서 기본 수수료를 뺀 값이다. 여기에 실제로 쓴 가스량을 곱하고 후보에 들어간 거래마다 이 금액을 더한다."
          formula={String.raw`V(C)=\sum_{t\in C}\operatorname{tip}_{\mathrm{eff}}(t,B)\times g_{\mathrm{used}}(t)`}
          mobileFormula={"\\begin{aligned}p_t&=\\operatorname{tip}_{\\rm eff}(t,B)\\\\g_t&=g_{\\rm used}(t)\\\\V(C)&=\\sum_{t\\in C}p_t\\,g_t\\end{aligned}"}
          annotatedFormula={String.raw`V(C)=\sum_{t\in C}\underbrace{\operatorname{tip}_{\mathrm{eff}}(t,B)}_{\text{가스당 팁}}\times\underbrace{g_{\mathrm{used}}(t)}_{\text{실제 사용량}}`}
          operations={[
            { expression: String.raw`3\times21{,}000`, annotation: ["첫 거래 팁 3 gwei/gas", "실제 사용량 21,000", "63,000 gwei"] },
            { expression: String.raw`2\times40{,}000`, annotation: ["둘째 거래 팁 2 gwei/gas", "실제 사용량 40,000", "80,000 gwei"] },
            { expression: String.raw`4\times30{,}000`, annotation: ["블롭 거래 팁 4 gwei/gas", "실제 사용량 30,000", "120,000 gwei"] },
          ]}
          terms={[
            { symbol: "C", name: "후보에 든 거래 집합", description: "자원 한도와 실행 규칙을 통과해 임시 블록에 들어간 거래 전체다. 여기서는 개별 거래 C와 구분한다." },
            { symbol: "B", name: "기본 수수료", description: "다음 블록의 EVM 실행 환경에서 정한 가스당 기본 수수료다." },
            { symbol: "g_used", name: "실제로 쓴 가스", description: "EVM 실행 결과에 기록한 사용량이다. 거래에 적힌 가스 한도보다 작을 수 있다." },
          ]}
          assumptions={[
            "예시의 세 거래가 실제로 쓴 가스는 총 91,000이고 블록 한도는 100,000이다.",
            "블롭 거래는 블롭 수와 사이드카 검사를 따로 통과했다고 가정한다.",
            "263,000 gwei는 예시에서 이 노드가 후보를 비교할 때 쓰는 값이다. 실제 네트워크 수익을 측정한 값으로 볼 수 없다.",
          ]}
          interpretation="세 거래가 내는 팁은 총 263,000 gwei다. 실행 중 상태 변경을 되돌린 거래라도 실행 자체가 유효하면 실패를 기록한 영수증과 가스 사용량이 남아 블록에 들어갈 수 있다. 합의 규칙을 어긴 거래라면 높은 요금을 제시해도 넣을 수 없다."
        />
        <p>
          조립하는 동안 상태 변화와 영수증, 가스 사용량, 사이드카와 상태 루트는 임시 결과로 남는다. 이 값을 기준 체인의 데이터베이스에 곧장 쓰지 않는다. 팁을 많이 받더라도 상태 루트나 포크에 따른 필드가 잘못됐다면 유효한 블록이 될 수 없다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("execution-selection", rethPayloadBuilderCodeRefs["execution-selection"])} />
          <span className="text-xs text-muted-foreground">EVM 결과와 오류 종류를 확인하고 후보를 비교하는 곳</span>
        </div>
      </section>

      <section id="resolve" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">후보를 언제 바꾸고 무엇을 돌려줄까?</h2>
        <BestCandidateTimelineViz />
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[50rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">조립 결과</th><th className="px-3 py-3">보관할 후보</th><th className="px-3 py-3">다음 동작</th></tr></thead>
            <tbody>{[
              ["Better", "더 나은 후보로 교체", "다음 주기에 다시 개선할 수 있다."],
              ["Aborted", "기존 후보 유지", "앞서 읽은 값을 보관하고 다음 신호를 기다린다."],
              ["Freeze", "후보를 고정", "더 이상 조립하지 않는다."],
              ["시도 중 오류", "기존 후보 유지", "실패를 기록하고 다음 주기에 다시 시도한다."],
              ["마감 도달", "작업 종료", "실행 중인 작업 목록에서 뺀다."],
            ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p>
          A와 B만 넣은 첫 후보의 팁 합계는 143,000 gwei다. 다음 주기에 대기열을 다시 읽어 C까지 넣으면 합계가 263,000 gwei로 늘어난다. 이때 후보를 바꾼다. 다음에도 합계가 263,000이라면 기존 후보를 유지한다.
        </p>
        <p>
          합의 클라이언트가 <code>getPayload</code>로 후보를 달라고 하면 Reth는 번호에 연결된 블록 시각과 API 버전을 확인한다. 저장해 둔 결과가 있으면 그 결과를 쓴다. 번호를 찾지 못하면 <code>UnknownPayload</code>를 돌려준다.
          </p>
          <p>아직 작업 중이라면 정책에 따라 이미 만든 후보를 주거나 진행 중인 조립을 기다린다. 거래가 비어 있는 대체 후보를 함께 만들어 먼저 나온 결과를 고를 수도 있다. 기본 구현은 조회를 처리하면서 작업을 목록에서 빼고 결과와 시각을 잠시 보관한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("job-poll", rethPayloadBuilderCodeRefs["job-poll"])} />
          <span className="text-xs text-muted-foreground">조립을 반복하며 후보를 바꾸는 곳</span>
          <CodeViewButton onClick={() => sidebar.open("resolve", rethPayloadBuilderCodeRefs.resolve)} />
          <span className="text-xs text-muted-foreground">번호로 작업을 찾아 응답을 정하는 곳</span>
        </div>
      </section>

      <section id="failure-boundaries" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">한 거래를 건너뛸 때와 조립을 시작하지 못할 때</h2>
        <ShortExplainer spec={ERRORS} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["잘못된 속성", "INVALID_PAYLOAD_ATTRIBUTES", "조립을 시작하지 않는다."],
            ["부모 헤더 없음", "MissingParentHeader", "작업을 만들지 못한다."],
            ["거래 문제", "건너뛰기 또는 이번 시도 중단", "기존 후보를 유지할 수 있다."],
            ["모르는 번호", "UnknownPayload", "최신 작업으로 대신하지 않는다."],
          ].map(([title, status, effect]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><code className="mt-2 block text-[10px] text-primary">{status}</code><p className="mt-2 text-xs leading-5 text-muted-foreground">{effect}</p></div>)}
        </div>
        <p>
          <code>getPayload</code>가 <code>UnknownPayload</code>를 돌려주면 먼저 번호와 작업의 보관 기간부터 확인한다. 거래 실행이 실패했다고 단정할 수 없다. 한 거래가 가스 한도를 넘더라도 작업은 계속될 수 있다. 반면 내부 데이터 제공자에 오류가 나서 조립을 중단해야 한다면 거래 한 건만 건너뛰고 진행해서는 안 된다.
        </p>
      </section>

      <section id="source" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">공식 규격이 정하는 일과 Reth가 정하는 일</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="Reth v2.8.1 · Payload Builder source" citeKey={1} type="code" href="https://github.com/paradigmxyz/reth/tree/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/payload">
          <p>Reth v2.8.1에서 서비스와 BasicPayloadJob이 번호를 만들고 조회를 처리하는 과정을 확인했다.</p>
          <p>이 코드만으로 별도 조립기와 외부 MEV 중계기의 동작, 제안자의 선택이나 실제 환경에서 걸릴 시간은 알 수 없다.</p>
        </CitationBlock>
        <CitationBlock source="Reth v2.8.1 · Ethereum local payload construction" citeKey={2} type="code" href="https://github.com/paradigmxyz/reth/blob/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/ethereum/payload/src/lib.rs">
          <p>이더리움용 조립기가 매번 대기열을 읽는 과정과 가스·블롭 수·크기 검사, EVM 실행과 팁 비교를 확인했다.</p>
          <p>다른 버전이나 다른 체인은 후보를 고르는 정책이 다를 수 있다.</p>
        </CitationBlock>
        <CitationBlock source="Ethereum Execution APIs · Engine API" citeKey={3} href="https://github.com/ethereum/execution-apis/tree/3d627c95a4d3510a8187dd02e0250ecb4331d27e/src/engine">
          <p>이 버전의 규격에서 합의 클라이언트와 실행 노드가 forkchoiceUpdated와 getPayload로 주고받는 값과 버전별 형식을 확인했다.</p>
          <p>내부 작업을 언제 실행하고 거래를 어떤 순서로 살펴볼지는 규격에서 정하지 않는다.</p>
        </CitationBlock>
      </section>

      <RethPayloadBuilderMapReturn current="reth-payload-builder" />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={rethPayloadBuilderCodeRefs}
        fileTrees={{ reth: rethPayloadBuilderV281Tree }}
        projectMetas={RETH_PAYLOAD_BUILDER_PROJECT_META}
      />
    </article>
  );
}
