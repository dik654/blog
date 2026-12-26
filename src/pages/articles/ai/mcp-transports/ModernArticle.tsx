import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import McpLearningFlowViz from "../mcp-learning/viz/McpLearningFlowViz";
import { McpRequestPathLocator, McpRequestPathMapReturn } from "../shared/McpRequestPathLocator";
import HeaderBodyCheckViz from "./viz/HeaderBodyCheckViz";
import LifetimeLanesViz from "./viz/LifetimeLanesViz";
import StdioFramingViz from "./viz/StdioFramingViz";

export default function ModernArticle() {
  return (
    <article className="space-y-16">
      <McpRequestPathLocator current="transport" />
      <section id="overview" className="scroll-mt-20 space-y-7">
        <header className="space-y-3"><p className="text-sm font-semibold text-primary">운반 경로</p><h2 className="text-3xl font-bold tracking-tight">메시지와 운반은 별개다</h2></header>
        <McpLearningFlowViz mode="transport" />
        <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="text-lg leading-8"><Link to="/cs/ai/mcp-protocol">MCP core</Link>에서 만든 JSON-RPC request가 실제 byte가 되어 움직이려면 transport가 있어야 한다. <strong>stdio</strong>와 <strong>Streamable HTTP</strong>는 같은 primitive 의미를 실어 나르면서도 process 수명과 identity, 관측, 실패 경계는 서로 다르다.</p><p className="leading-8">
            local pipe 하나에서 시작해 remote endpoint로 넓힌 다음, response stream과 cancel, subscription을 저마다의 수명에 맞춰 함께 놓아 보자.
          </p></div>
        <p className="font-semibold">방금 본 흐름으로 세 가지를 확인해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6"><li>stdio server의 진단 로그를 stdout에 써도 protocol framing이 유지될까?</li><li>Remote HTTP가 TLS로 암호화되면 caller의 업무 권한도 자동으로 증명될까?</li><li>응답 stream을 닫으면 이미 만들어진 외부 effect까지 자동으로 취소될까?</li></ol>
        <p>답은 <strong>아니요, 아니요, 아니요</strong>다. Transport가 맡는 것은 byte의 이동과 연결 수명이라서, 진단 채널과 인증, 업무 effect의 종료는 하나씩 따로 확인해야 한다.</p>
        <ContentBoundary article="mcp-transports" />
      </section>

      <section id="stdio" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert"><h2>stdio: child process를 잇는 pipe</h2></div>
        <StdioFramingViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="leading-8">Host는 command를 실행한 뒤 child의 stdin으로 request를 쓰고 stdout에서 response를 읽는다. Protocol byte와 diagnostic text가 섞이면 framing이 깨지기 때문에 log는 stderr로 보낸다. Child가 local이라는 점은 latency가 낮은 이유는 되어도 안전한 sandbox라는 뜻은 아니다.</p></div>
        <TermBreakdown title="Local stdio 연결의 형태" items={[
          { term: "Child process", description: "Host가 시작하고 종료를 관찰하는 server process다.", example: "IDE가 formatter MCP server를 workspace마다 시작한다.", boundary: "같은 machine에 있어도 filesystem·network 권한은 제한해야 한다." },
          { term: "stdin", description: "Host client가 server에 protocol message를 써 넣는 입력 pipe다.", example: "tools/call JSON-RPC message를 frame 단위로 쓴다.", boundary: "Shell command 문자열이나 secret을 무심코 합치지 않는다." },
          { term: "stdout", description: "Server가 protocol response를 내보내는 출력 pipe다.", example: "동일 request id의 result 또는 error를 반환한다.", boundary: "Debug log를 stdout에 쓰면 parser가 protocol message로 오해할 수 있다." },
          { term: "stderr", description: "사람과 운영 system을 위한 diagnostic stream이다.", example: "Crash reason과 stack trace를 request identity와 함께 남긴다.", boundary: "Credential·PII·전체 payload는 기본 log에 남기지 않는다." },
        ]} />
      </section>

      <section id="streamable-http" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert"><h2>HTTP에서는 요청마다 POST</h2></div>
        <HeaderBodyCheckViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="leading-8">Remote endpoint로 가면 TLS·OAuth·Origin·tenant isolation과 gateway 정책이 더해진다. <code>MCP-Protocol-Version</code>, <code>Mcp-Method</code>, 그리고 named operation의 <code>Mcp-Name</code> header는 body를 전부 읽기 전에 route를 고를 수 있게 해 준다. 그래서 server는 header와 JSON-RPC body가 같은 method·name을 말하는지 다시 검사한다.</p></div>
        <TermBreakdown title="HTTP request에서 따로 확인할 네 층" items={[
          { term: "Connection", description: "TLS endpoint와 Origin이 예상한 배포 경계인지 확인한다.", boundary: "암호화된 연결만으로 caller 권한이 증명되지는 않는다." },
          { term: "Authorization", description: "Token issuer·audience·scope와 resource ACL을 확인한다.", boundary: "Tool description이나 serverInfo는 credential이 아니다." },
          { term: "Routing headers", description: "Gateway가 method와 named operation에 맞는 policy로 보낸다.", example: "Mcp-Method=tools/call, Mcp-Name=search를 route key로 쓴다.", boundary: "Header와 body가 다르면 HeaderMismatch로 거부한다." },
          { term: "Body", description: "JSON-RPC id·method·params와 request metadata를 schema에 맞게 해석한다.", boundary: "Header 검사가 body schema validation을 대신하지는 않는다." },
        ]} />
      </section>

      <section id="lifetimes" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert"><h2>무엇이 언제 끝나는가</h2></div>
        <LifetimeLanesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="leading-8">
            Request-scoped SSE는 한 request의 여러 response event를 실어 나르며, client는 그 stream을 닫아 cancellation 의사를 알릴 수 있다.
            Streamable HTTP 명세의 Cancellation 절은 server가 이 close를 그 request의 취소로 처리해야(MUST) 한다고 정하지만, 이미
            외부 system에 생긴 effect까지 되돌리지는 않는다. Resource update를 계속 받는 subscription은 별도의 장기 channel이어서 request
            response와 같은 수명으로 묶지 않는다.
          </p></div>
        <ExplainedFormula
          question="원격 호출의 deadline을 어느 단계가 썼는지 어떻게 남길까?"
          idea={<>DNS/TLS·authorization·server work·stream delivery를 순서대로 더한다. timeout의 원인을 가리려면 합계만 남기지 말고 각 항을 trace에 보존해야 한다.</>}
          formula={String.raw`T_{end}=T_{connect}+T_{auth}+T_{work}+T_{stream}`}
          annotatedFormula={String.raw`\begin{aligned}T_0&=\underbrace{T_{connect}}_{\text{endpoint 연결}}\\[3pt]T_1&=T_0+\underbrace{T_{auth}}_{\text{권한 검사}}\\[3pt]T_2&=T_1+\underbrace{T_{work}}_{\text{domain 작업}}\\[3pt]T_{end}&=T_2+\underbrace{T_{stream}}_{\text{결과 전달}}\end{aligned}`}
          operations={[
            { expression: String.raw`T_{connect}+T_{auth}`, annotation: ["업무 실행 전에 필요한", "network·trust 준비 시간을 누적"] },
            { expression: String.raw`T_{work}+T_{stream}`, annotation: ["실제 업무 시간과", "결과를 전달하는 시간을 분리해 누적"] },
          ]}
          terms={[
            { symbol: "T_{connect}", name: "연결 시간", description: "DNS·TCP·TLS가 끝날 때까지의 시간이다." },
            { symbol: "T_{auth}", name: "권한 검사 시간", description: "Issuer·audience·scope와 policy를 확인하는 시간이다." },
            { symbol: "T_{work}", name: "Server 작업 시간", description: "Domain operation이 terminal state에 도달하기까지의 시간이다." },
            { symbol: "T_{stream}", name: "응답 전달 시간", description: "JSON 또는 request-scoped SSE의 마지막 event가 도착하기까지의 시간이다." },
          ]}
          assumptions={["네 단계가 critical path에서 순차로 측정된다.", "Retry는 새 attempt로 기록하고 전체 deadline 안에 포함한다.", "Cancel 신호와 effect rollback은 별도 contract다."]}
          interpretation="어느 항이 deadline을 다 썼는지 알아야 연결 재시도·권한 cache·server 최적화·stream backpressure 가운데 맞는 대응을 고를 수 있다."
        />
        <div id="paper-mcp-transports" className="scroll-mt-20"><CitationBlock source="MCP 2026-07-28 · Transports" citeKey={1} href="https://modelcontextprotocol.io/specification/2026-07-28/basic/transports"><p><strong>문제:</strong> MCP message를 local process와 remote HTTP에서 일관되게 운반해야 한다.</p><p><strong>핵심 기여:</strong> stdio와 Streamable HTTP의 wire·lifecycle·security requirement를 규정한다.</p><p><strong>전제:</strong> Client와 server가 같은 protocol revision과 transport profile을 사용한다.</p><p><strong>근거 범위:</strong> 표준 transport behavior에 한정한다.</p><p><strong>비주장:</strong> 특정 runtime의 framing이나 운영 안전성을 자동 인증하지 않는다.</p></CitationBlock></div>
        <div id="paper-mcp-http" className="scroll-mt-20"><CitationBlock source="MCP 2026-07-28 · Streamable HTTP" citeKey={2} href="https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http"><p><strong>문제:</strong> Stateless HTTP infrastructure에서 routing·streaming·cancel·subscription을 구분해야 한다.</p><p><strong>핵심 기여:</strong> POST request, JSON/request-scoped SSE, routing header와 consistency check를 정의한다.</p><p><strong>전제:</strong> Gateway와 intermediary가 header를 보존·검증하도록 구성한다.</p><p><strong>근거 범위:</strong> Streamable HTTP wire semantics에 한정한다.</p><p><strong>비주장:</strong> SSE가 durable queue라거나 connection close가 transaction rollback이라는 뜻은 아니다.</p></CitationBlock></div>
      </section>
      <McpRequestPathMapReturn current="transport" />
    </article>
  );
}
