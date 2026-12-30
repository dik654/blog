import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { McpCorrelationViz, McpLifecycleViz } from "./viz/ModernMcpViz";
import FrameCheckViz from "./viz/FrameCheckViz";
import BridgeCallPathViz from "./viz/BridgeCallPathViz";
import RetryTimelineViz from "./viz/RetryTimelineViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MCP_LIFECYCLE } from "./viz/section-flows.shorts";

function Lead({ children }: { children: React.ReactNode }) {
  return <p className="text-lg leading-8 text-foreground/90">{children}</p>;
}

export default function ModernMcpArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3"><p className="text-sm font-semibold text-primary">MCP를 처음부터</p><h2 className="text-3xl font-bold tracking-tight">MCP로 서버의 도구를 찾아 호출하는 과정</h2></header>
        <McpLifecycleViz />
        <Lead>
          AI 앱이 외부 서버에서 쓸 수 있는 도구를 알아내고 호출할 때 주고받는 메시지의 규칙이 모델 컨텍스트 프로토콜(Model Context Protocol, MCP)이다. 호스트 앱의 클라이언트가 서버에 연결해 도구와 자료를 찾는다. 모델이 도구를 고르면 앱이 호출하고, 서버가 돌려준 결과를 모델에 전달한다.
        </Lead>
        <p>
          사용자가 “hook의 종료 코드를 찾아 줘”라고 요청했다고 하자. 문서를 검색하는 <code>docs</code> 서버에는 <code>search</code>라는 도구가 있다. 여기서 살펴볼 Claw 버전은 서버를 초기화하고 이 도구를 찾아 모델에 <code>mcp__docs__search</code>라는 이름으로 보여 준다. 모델이 만든 검색어 <code>{`{"query":"hook exit code"}`}</code>가 어떤 요청에 실려 가고 그 응답을 어떻게 구별하는지 따라가 보자.
        </p>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>읽기 전에 세 가지를 예측해 보자.</p>
          <ol>
            <li><code>docs</code> subprocess가 살아 있으면 <code>search</code> tool도 바로 호출할 수 있는 Ready 상태일까?</li>
            <li>기다리던 request ID가 3인데 정상 JSON frame 안의 response ID가 2라면 그 결과를 받아들여도 될까?</li>
            <li>Pinned Claw의 <code>initialize → tools/list</code> 경로를 MCP 2026-07-28의 모든 연결에도 그대로 일반화할 수 있을까?</li>
          </ol>
        </div>
        <ContentBoundary article="claw-mcp" />
      </section>

      <section id="lifecycle" className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">01 · 연결 준비와 초기화</p><h2 className="mt-2 text-2xl font-bold">서버가 실행된 뒤 도구를 부르려면 무엇이 더 필요할까?</h2></header>
        <ShortExplainer spec={MCP_LIFECYCLE} />
        <p>
          이 버전의 관리자는 서버 이름과 전송 설정을 읽는다. 표준 입출력(stdio)을 쓰는 경우에는 자식 프로세스의 표준 입력과 출력을 파이프로 연결한다. 프로세스가 떠도 <code>initialize</code>가 성공해야 도구와 자료를 찾을 수 있다. 서버를 등록한 시점과 현재 서버에서 쓸 수 있는 도구를 확인한 시점 사이에는 이 과정이 있다.
        </p>
        <p>
          이 여섯 단계는 pinned Claw가 구현한 legacy-era 연결 경로다. MCP 2026-07-28 revision은 stateless core와 새 negotiation 경계를 도입했고, TypeScript SDK의 modern 연결은 명시적인 version negotiation에서 <code>server/discover</code>를 쓴다.
        </p>
        <p>
          Modern stdio에는 <code>initialize</code>가 없다. 그래서 receipt에는 server generation만이 아니라 선택한 protocol era와 revision도 함께 남겨야 하고, pinned 여섯 단계를 지금 MCP 전체의 공통 wire path로 써서는 안 된다.
        </p>
        <p>
          별도의 hardened lifecycle module에는 ConfigLoad부터 Cleanup까지 11 phase와 degraded report가 정의돼 있다. 다만 type과 validator가 있다는 사실만으로 active manager의 모든 경로가 그 state machine을 지난다고 단정할 수는 없다. 실제 caller·test와의 연결을 확인하지 못한 부분은 <strong>integration gap</strong>으로 남겨야 한다.
        </p>
        <ExplainedFormula
          question="한 번의 docs.search 호출에 줄 end-to-end deadline은 어떻게 나눌까?"
          idea={<>연결, 초기화, 발견, 호출은 실패하는 지점이 서로 다르니 budget도 따로 잡아 합친다. 500 ms, 1,000 ms, 1,000 ms, 1,500 ms를 배정하면 전체 상한은 4,000 ms다.</>}
          formula={String.raw`\begin{aligned}T_{total}&=T_s+T_i+T_d+T_c\\&=500+1000+1000+1500\\&=4000\ \mathrm{ms}\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}T_{total}&=\underbrace{T_s}_{\text{연결}}+\underbrace{T_i}_{\text{초기화}}+\underbrace{T_d}_{\text{발견}}+\underbrace{T_c}_{\text{호출}}\\&=500+1000+1000+1500\\&=\underbrace{4000\ \mathrm{ms}}_{\text{docs.search 전체 상한}}\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}T_{total}=\underbrace{T_s}_{\text{연결}}+\underbrace{T_i}_{\text{초기화}}\\[8pt]{}+\underbrace{T_d}_{\text{발견}}+\underbrace{T_c}_{\text{호출}}\\[9pt]=500+1000+1000+1500\\[9pt]=\underbrace{4000\ \mathrm{ms}}_{\text{docs.search 전체 상한}}\end{gathered}`}
          operations={[
            { expression: String.raw`T_s+T_i+T_d+T_c`, annotation: ["연결·초기화·발견·호출은 실패 지점이", "다르므로 phase마다 budget을 따로 잡고", "순차 critical path라 더한다"] },
            { expression: String.raw`500+1000+1000+1500`, annotation: ["stdio 연결 500, initialize 1,000,", "tools/list 1,000, 호출 1,500 ms를", "배정한 운영 예시다"] },
            { expression: String.raw`4000\ \mathrm{ms}`, annotation: ["합 4,000 ms가 한 호출의 상한이고", "어느 phase가 소진했는지 따로 남긴다"] },
          ]}
          terms={[
            { symbol: "T_s", name: "연결 budget", description: "Stdio child를 만들고 pipe를 쓸 수 있게 될 때까지의 시간." },
            { symbol: "T_i", name: "초기화 budget", description: "Protocol initialize request와 response가 끝날 때까지의 시간." },
            { symbol: "T_d", name: "발견 budget", description: "tools/list 등 capability snapshot을 얻는 데 허용한 시간." },
            { symbol: "T_c", name: "호출 budget", description: "선택한 tool request가 terminal result나 error에 도달하는 시간." },
          ]}
          assumptions={["네 단계가 한 요청의 critical path에서 순서대로 일어난다.", "Retry가 있으면 별도 attempt budget을 두고 전체 deadline 안에 넣는다.", "숫자는 운영 예시이며 pinned source의 보편 default라고 주장하지 않는다."]}
          interpretation="전체 timeout 하나만 두면 어느 phase가 budget을 다 썼는지 알 수 없다. Phase별 deadline과 server·instance·request identity를 함께 남겨야 degraded 판단과 retry가 안전해진다."
        />
        <div id="paper-claw-mcp-source"><CitationBlock type="code" source="Claw Code · pinned MCP runtime sources" citeKey={1} href="https://github.com/ultraworkers/claw-code/tree/b71afddae100ced324457337925a694686b8fef2/rust/crates/runtime/src">
          <p><strong>문제:</strong> Server config가 실제 stdio process, discovery registry, tool call로 어떻게 이어지는지 확인해야 한다.</p>
          <p><strong>기여:</strong> mcp.rs, mcp_client.rs, mcp_stdio.rs, mcp_tool_bridge.rs와 hardened lifecycle source가 pinned 구현 범위를 보여 준다.</p>
          <p><strong>전제와 근거 범위:</strong> commit b71afdd…의 source와 같은 commit test에 한정한다. 최신 MCP 규격 준수, remote transport 보안, 장기 connection 효율을 인증하지 않는다.</p>
        </CitationBlock></div>
        <div id="paper-mcp-version-negotiation"><CitationBlock source="Model Context Protocol TypeScript SDK · 2026-07-28 migration" citeKey={2} href="https://ts.sdk.modelcontextprotocol.io/v2/migration/support-2026-07-28">
          <p><strong>문제:</strong> Legacy initialization과 2026-07-28 stateless negotiation을 같은 lifecycle로 설명하면 실제 wire path를 잘못 예측하게 된다.</p>
          <p><strong>기여:</strong> SDK가 legacy 기본 연결과 명시적 modern version negotiation, <code>server/discover</code>, modern stdio server 진입점을 어떻게 구분하는지 설명한다.</p>
          <p><strong>전제와 근거 범위:</strong> 공식 TypeScript SDK의 migration contract다. Pinned Rust Claw가 이 modern path를 구현했다는 뜻은 아니다.</p>
        </CitationBlock></div>
      </section>

      <section id="stdio-jsonrpc" className="space-y-6">
        <header><span id="stdio" className="absolute scroll-mt-20" aria-hidden="true" /><p className="text-sm font-semibold text-primary">02 · 응답 읽기와 대조</p><h2 className="mt-2 text-2xl font-bold">응답을 다 읽은 뒤 요청 ID를 대조한다</h2></header>
        <FrameCheckViz />
        <p>
          이 버전의 <code>McpStdioProcess</code>는 <code>Content-Length</code> 헤더와 빈 줄 뒤에서 지정된 바이트 수만큼 읽는다. JSON으로 해석한 다음 <code>jsonrpc</code> 값이 <code>2.0</code>인지, 응답 ID가 요청 ID와 같은지 검사한다. 예를 들어 ID 3으로 문서를 검색했다면 길이가 정확해도 ID 2의 응답을 그 검색의 결과로 받을 수 없다.
        </p>
        <McpCorrelationViz />
        <aside className="rounded-lg border border-amber-500/35 bg-amber-500/5 p-5 text-sm leading-6">
          <strong>Version 경계:</strong> Pinned Claw의 initialize·JSON-RPC·Content-Length framing은 그 commit의 구현 사실이다. MCP 공식 문서의 lifecycle과 standard transport 규칙은 revision에 따라 달라졌으므로 “MCP라면 항상 이 framing을 쓴다”고 일반화해서는 안 된다. Client와 server가 합의한 specification revision과 transport profile을 함께 고정해야 한다.
        </aside>
        <div id="paper-mcp-transports"><CitationBlock source="Model Context Protocol · official transports" citeKey={3} href="https://modelcontextprotocol.io/specification/2026-07-28/basic/transports">
          <p><strong>문제:</strong> Client와 server가 message를 주고받는 표준 transport와 보안 책임을 정해야 한다.</p>
          <p><strong>기여:</strong> 해당 revision의 transport 요구 사항과 구현자가 지켜야 할 연결 경계를 규정한다.</p>
          <p><strong>전제와 근거 범위:</strong> 링크된 2026-07-28 revision에만 적용한다. Pinned Claw commit이 자동으로 이 revision과 호환되거나 Content-Length helper가 표준이라는 뜻은 아니다.</p>
        </CitationBlock></div>
      </section>

      <section id="tool-bridge" className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">03 · 도구 이름과 실행 주체</p><h2 className="mt-2 text-2xl font-bold">모델에 보여 준 도구 이름과 실제로 호출한 서버를 함께 기록한다</h2></header>
        <BridgeCallPathViz />
        <p>
          Claw는 서버와 도구의 이름을 정규화해 <code>mcp__server__tool</code> 형태로 묶는다. 예를 들어 <code>docs/search</code>는 <code>mcp__docs__search</code>가 된다. 서버 이름을 붙이면 여러 서버의 <code>search</code>를 구별하기 쉽다. 그래도 정규화한 이름끼리 겹치거나 서버를 다시 읽을 때 입력 규칙이 달라지는 경우는 따로 확인해야 한다.
        </p>
        <p>
          호출을 중개하는 코드는 서버가 연결돼 있고 도구 목록에 요청한 도구가 있는지 확인한 뒤 관리자에게 실행을 맡긴다.
        </p>
        <p>
          이 버전은 호출할 때마다 현재 스레드에 별도 런타임을 만들고 도구 목록을 다시 읽는다. 실행이 끝나면 관리자를 종료한다. 따라서 목록에서 처음 확인한 서버와 실제로 실행한 서버가 같은 세대인지 확인해야 한다. 목록을 매번 다시 읽고 관리자를 종료하는 데 드는 시간도 따로 잰다.
        </p>
        <div className="overflow-x-auto rounded-lg border border-border"><table className="min-w-[740px] w-full text-sm"><thead className="bg-muted/50 text-left"><tr><th className="p-3">보존할 값</th><th className="p-3">docs.search 예시</th><th className="p-3">잃었을 때 생기는 문제</th></tr></thead><tbody className="divide-y divide-border text-muted-foreground"><tr><td className="p-3">Server·instance</td><td className="p-3">docs · process generation 7</td><td className="p-3">reload 뒤 다른 process 결과를 같은 call로 오인</td></tr><tr><td className="p-3">Tool·schema digest</td><td className="p-3">search · schema a91…</td><td className="p-3">model이 본 argument 계약과 executor가 달라짐</td></tr><tr><td className="p-3">Request ID·attempt</td><td className="p-3">id 3 · attempt 1</td><td className="p-3">timeout 뒤 late response와 retry 결과 혼동</td></tr><tr><td className="p-3">Terminal outcome</td><td className="p-3">result·RPC error·timeout·disconnect</td><td className="p-3">부분 실패를 성공 text로 표시</td></tr></tbody></table></div>
        <div id="paper-mcp-tools"><CitationBlock source="Model Context Protocol · official tools" citeKey={4} href="https://modelcontextprotocol.io/specification/2026-07-28/server/tools">
          <p><strong>문제:</strong> Server가 tool capability와 input contract를 공개하고 client가 호출 결과를 해석해야 한다.</p>
          <p><strong>기여:</strong> 링크된 revision의 discovery·invocation contract와 tool metadata의 의미를 제공한다.</p>
          <p><strong>전제와 근거 범위:</strong> Protocol surface의 근거일 뿐이며 server command의 안전성, Claw permission integration, schema가 실제 effect를 완전히 기술한다는 것은 보장하지 않는다.</p>
        </CitationBlock></div>
      </section>

      <section id="degraded-release" className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">04 · 응답 지연과 배포</p><h2 className="mt-2 text-2xl font-bold">다시 요청한 뒤 첫 응답이 도착하면 어떻게 구별할까?</h2></header>
        <RetryTimelineViz />
        <p>
          응답을 기다리다 시간이 지나거나 연결이 끊기면 결과를 받지 못한 이유부터 확인한다. 응답의 버전이나 ID가 예상과 다르거나 자식 프로세스가 종료된 경우에도 검색 결과를 0건으로 기록할 근거가 없다.
        </p>
        <p>
          예를 들어 ID 3의 응답을 기다리다 ID 4로 다시 요청했다고 하자. 나중에 ID 3이 도착하면 첫 요청의 응답으로 분류한다. 새 ID는 두 응답을 구별해 주지만 첫 요청으로 서버에서 이미 일어난 변경을 되돌리지는 않는다.
        </p>
        <p>
          쓰기 도구에서는 두 요청이 같은 작업을 가리키는지 작업 키(operation key)로 확인한다. 처리 상태를 조회하고 실행 기록(effect receipt)을 대조해야 재시도로 같은 변경이 두 번 일어났는지 알 수 있다.
        </p>
        <p>
          기초 여섯 문제에서는 MCP의 호스트와 클라이언트, 서버가 각각 맡은 일을 구분한다. 연결부터 종료까지 여섯 단계를 살펴보고, 시간 제한을 둔 네 구간에 4,000 ms를 어떻게 나눌지도 계산한다. 이어서 Content-Length와 요청 ID를 읽고, 도구 이름으로 찾은 등록 정보와 실제 호출한 서버 인스턴스를 구별한다.
        </p>
        <p>
          심화 네 문제에서는 버전이 다를 때와 응답이 늦을 때의 처리 방법을 비교한다. 도구 목록을 다시 불러온 뒤에는 어느 세대의 서버가 호출됐는지, 쓰기 작업을 다시 요청할 때는 무엇을 확인해야 하는지 설명한다.
        </p>
        <aside className="rounded-lg border border-border bg-card p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">Release gate:</strong> Pinned client·server revision과 schema를 고정하고, 정상 initialize/list/call 말고도 partial frame, oversized length, wrong JSON-RPC version, mismatched ID, EOF, timeout, late response, process crash, tool rename·schema reload를 주입한다. Base/candidate의 discovered registry·instance generation·terminal outcome·shutdown receipt를 비교하며, write fixture에서는 duplicate effect가 0이어야 한다.</aside>
      </section>
    </article>
  );
}
