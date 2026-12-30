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
        <header className="space-y-3"><p className="text-sm font-semibold text-primary">MCP를 처음부터</p><h2 className="text-3xl font-bold tracking-tight">MCP는 tool 목록이 아니라 client와 server 사이의 발견·호출 protocol</h2></header>
        <McpLifecycleViz />
        <Lead>
          Model Context Protocol(MCP)은 AI application인 client가 외부 server의 tool·resource를 발견하고 호출할 때 쓰는 protocol이다. Model이 subprocess나 network socket을 직접 다루는 것은 아니다. Host가 server config를 읽어 transport를 연결하고, capability를 발견해 model이 보는 tool로 바꾼 뒤, 실제 호출 결과를 다시 runtime observation으로 돌려놓는다.
        </Lead>
        <p>
          예시는 끝까지 하나다. <code>docs</code>라는 stdio server가 <code>search</code> tool을 제공하고, 사용자가 “hook의 종료 코드를 찾아줘”라고 요청한다. Claw는 server를 초기화하고 tool을 발견해 model에 <code>mcp__docs__search</code>라는 이름으로 내놓는다. Model의 입력 <code>{`{"query":"hook exit code"}`}</code>가 어떤 frame과 request ID를 거쳐 결과로 돌아오는지 따라가 보자.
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
        <header><p className="text-sm font-semibold text-primary">01 · Bootstrap과 lifecycle</p><h2 className="mt-2 text-2xl font-bold">Config를 읽었다고 server가 Ready인 것은 아니다</h2></header>
        <ShortExplainer spec={MCP_LIFECYCLE} />
        <p>
          Pinned manager는 server name과 transport config에서 bootstrap을 만들고, stdio라면 child process의 stdin·stdout을 pipe로 잇는다. 이어 <code>initialize</code>가 성공해야 tool·resource discovery로 넘어갈 수 있다. “등록됨”, “process가 살아 있음”, “initialize 완료”, “tool 목록이 현재 instance에서 발견됨”은 서로 다른 상태다.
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
        <header><p className="text-sm font-semibold text-primary">02 · Transport와 correlation</p><h2 className="mt-2 text-2xl font-bold">Byte frame을 읽는 것과 올바른 response를 받는 것은 다른 일</h2></header>
        <FrameCheckViz />
        <p>
          Pinned <code>McpStdioProcess</code>의 JSON-RPC helper는 <code>Content-Length</code> header와 빈 줄 뒤에서 지정된 byte 수만큼 읽는 frame을 쓴다. 안의 JSON을 parse한 뒤에도 <code>jsonrpc</code>가 <code>2.0</code>인지, response ID가 보낸 request ID와 같은지 검사한다. Frame length가 맞아도 기다리던 ID가 3인데 2가 오면 그 결과를 <code>docs.search</code>의 답으로 받지 않는다.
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
        <header><p className="text-sm font-semibold text-primary">03 · Discovery와 tool bridge</p><h2 className="mt-2 text-2xl font-bold">Server tool을 model tool로 바꿔도 실행 주체와 generation은 남긴다</h2></header>
        <BridgeCallPathViz />
        <p>
          Claw는 server와 tool 이름을 정규화해 <code>mcp__server__tool</code> 형태의 qualified name을 만든다. <code>docs/search</code>는 <code>mcp__docs__search</code>가 된다. 이렇게 namespace를 붙이면 서로 다른 server의 <code>search</code>가 이름만으로 충돌하는 문제는 줄지만, 정규화한 결과끼리의 충돌이나 server reload·schema 변경까지 저절로 풀리지는 않는다.
        </p>
        <p>
          Bridge는 server가 Connected인지, 발견 목록에 tool이 있는지 확인한 다음 manager를 거쳐 호출한다.
        </p>
        <p>
          Pinned call path는 별도 current-thread runtime을 만들어 discovery를 다시 하고 tool을 호출한 뒤 manager를 shutdown한다. registry에 보인 장기 연결과 실제 call instance가 같은 generation인지, 매 호출의 discovery·shutdown 비용이 어느 정도인지는 재 봐야 알 수 있다.
        </p>
        <div className="overflow-x-auto rounded-lg border border-border"><table className="min-w-[740px] w-full text-sm"><thead className="bg-muted/50 text-left"><tr><th className="p-3">보존할 값</th><th className="p-3">docs.search 예시</th><th className="p-3">잃었을 때 생기는 문제</th></tr></thead><tbody className="divide-y divide-border text-muted-foreground"><tr><td className="p-3">Server·instance</td><td className="p-3">docs · process generation 7</td><td className="p-3">reload 뒤 다른 process 결과를 같은 call로 오인</td></tr><tr><td className="p-3">Tool·schema digest</td><td className="p-3">search · schema a91…</td><td className="p-3">model이 본 argument 계약과 executor가 달라짐</td></tr><tr><td className="p-3">Request ID·attempt</td><td className="p-3">id 3 · attempt 1</td><td className="p-3">timeout 뒤 late response와 retry 결과 혼동</td></tr><tr><td className="p-3">Terminal outcome</td><td className="p-3">result·RPC error·timeout·disconnect</td><td className="p-3">부분 실패를 성공 text로 표시</td></tr></tbody></table></div>
        <div id="paper-mcp-tools"><CitationBlock source="Model Context Protocol · official tools" citeKey={4} href="https://modelcontextprotocol.io/specification/2026-07-28/server/tools">
          <p><strong>문제:</strong> Server가 tool capability와 input contract를 공개하고 client가 호출 결과를 해석해야 한다.</p>
          <p><strong>기여:</strong> 링크된 revision의 discovery·invocation contract와 tool metadata의 의미를 제공한다.</p>
          <p><strong>전제와 근거 범위:</strong> Protocol surface의 근거일 뿐이며 server command의 안전성, Claw permission integration, schema가 실제 effect를 완전히 기술한다는 것은 보장하지 않는다.</p>
        </CitationBlock></div>
      </section>

      <section id="degraded-release" className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">04 · Degraded와 배포</p><h2 className="mt-2 text-2xl font-bold">Timeout 뒤의 retry: 새 request identity와 old response 처리</h2></header>
        <RetryTimelineViz />
        <p>
          Timeout, EOF, 잘못된 version·ID, child 종료는 모두 “검색 결과 없음”과 다르다. Manager가 connection을 reset하거나 한 번 retry해도 첫 attempt가 실제 server에서 effect를 냈을 가능성은 지워지지 않는다.
        </p>
        <p>
          그래서 read-only search와 write tool에 같은 retry policy를 쓰면 안 되고, write에는 operation key·status lookup·effect receipt가 필요하다.
        </p>
        <p>
          역검사의 기초 여섯 문제는 MCP의 host/client/server 역할, lifecycle 여섯 단계, 4,000 ms budget, Content-Length frame과 request ID, qualified tool name, registry와 call instance의 차이를 묻는다.
        </p>
        <p>
          심화 네 문제는 version mismatch, timeout·late response, reload generation, write-tool retry를 다룬다. 모두 위의 정의와 docs.search 수치만으로 답할 수 있어야 한다.
        </p>
        <aside className="rounded-lg border border-border bg-card p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">Release gate:</strong> Pinned client·server revision과 schema를 고정하고, 정상 initialize/list/call 말고도 partial frame, oversized length, wrong JSON-RPC version, mismatched ID, EOF, timeout, late response, process crash, tool rename·schema reload를 주입한다. Base/candidate의 discovered registry·instance generation·terminal outcome·shutdown receipt를 비교하며, write fixture에서는 duplicate effect가 0이어야 한다.</aside>
      </section>
    </article>
  );
}
