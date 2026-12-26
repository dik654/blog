import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { McpRequestPathLocator, McpRequestPathMapReturn } from "../shared/McpRequestPathLocator";
import AdapterCountViz from "./viz/AdapterCountViz";
import SelfDescribingRequestViz from "./viz/SelfDescribingRequestViz";
import { NEXT_MAP_HEAD_SHORT, ROLES_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function ModernArticle() {
  return (
    <article className="space-y-16">
      <section id="overview" className="scroll-mt-20 space-y-7">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">연결 규칙</p>
          <h2 className="text-3xl font-bold tracking-tight">MCP가 맞추는 것은 연결 규칙</h2>
        </header>
        <AdapterCountViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">AI 애플리케이션이 파일·issue tracker·database를 쓰려면 기능을 찾아 인자를 보낸 뒤 결과를 되돌려 받아야 한다. 그런데 서비스마다 다른 adapter를 만들면, host와 service의 조합이 늘어날 때 연결 코드도 빠르게 불어난다.</p>
          <p className="leading-8"><strong>Model Context Protocol(MCP)</strong>은 이 연결에서 반복되는 message 형태를 맞추는 규칙이다. 기능의 업무 의미나 실제 권한, 사용자 승인, sandbox까지 대신 결정하지는 않는다. “통신 규약”과 “보안 정책”을 먼저 갈라 두어야 뒤의 개념이 섞이지 않는다.</p>
        </div>
        <p className="font-semibold">위 그림을 떠올리며 세 가지를 확인해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6"><li>Host 3개와 service 4개를 전용 연결하면 adapter는 최대 12종이 필요할까?</li><li>공통 protocol 경계에 각각 한 번씩 맞추면 단순 모델에서 7종으로 줄어들까?</li><li>MCP message를 해석할 수 있다는 사실만으로 파일 변경 권한도 생길까?</li></ol>
        <p>답은 차례로 <strong>예, 예, 아니요</strong>다. MCP가 맞추는 것은 반복되는 연결 형식까지이고, 실제 실행 권한과 승인·격리는 host와 server가 별도로 판정한다.</p>
        <McpRequestPathLocator current="protocol" />
        <ContentBoundary article="mcp-protocol" />
      </section>

      <section id="roles" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>연결을 나눠 맡는 세 역할</h2>
        </div>
        <ShortExplainer spec={ROLES_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">Host, client, server는 process 이름이 아니라 책임을 가리키는 이름이다. 같은 컴퓨터에 둘지 원격에 둘지(local/remote)는 그다음에 붙는 배포 선택일 뿐이다.</p>
        </div>
        <TermBreakdown
          title="MCP 연결을 이루는 세 역할"
          items={[
            { term: "Host", description: "사용자가 실제로 쓰는 AI application이다. Model, 대화 state, 연결 목록, 승인 UI와 credential 사용 정책을 소유한다.", example: "Desktop assistant가 어떤 tool을 model에게 보여 줄지 고른다.", boundary: "Host가 tool을 보여 줬다는 사실만으로 server 실행 권한이 생기지는 않는다." },
            { term: "Client", description: "Host 안에서 보통 한 server와 MCP message를 주고받는 protocol component다.", example: "Filesystem server용 client와 issue server용 client를 따로 둔다.", boundary: "Client를 독립 사용자나 별도 보안 주체로 오해해서는 안 된다." },
            { term: "Server", description: "Filesystem·ticket·database처럼 좁은 domain capability를 실제로 제공하는 쪽이다.", example: "Issue server가 search_issues와 create_issue를 노출한다.", boundary: "별도 process라는 사실만으로 sandbox가 생기지는 않는다." },
          ]}
        />
        <ExplainedFormula
          question="Host H개와 service S개를 모두 전용 adapter로 연결할 때와 공통 protocol을 쓸 때 연결 종류는 어떻게 달라지는가?"
          idea={<>전용 방식은 host와 service의 모든 쌍에 새 연결을 만들고, 공통 protocol은 각 host와 service가 protocol 경계에 한 번씩만 맞춘다. 구현량을 가늠하는 직관일 뿐, 보안 비용까지 사라진다는 보장은 아니다.</>}
          formula={String.raw`C_{pair}=HS,\qquad C_{protocol}=H+S`}
          annotatedFormula={String.raw`\begin{aligned}C_{pair}&=\underbrace{H\times S}_{\text{전용 연결 쌍}}\\[3pt]C_{protocol}&=\underbrace{H}_{\text{host 연결}}+\underbrace{S}_{\text{service 연결}}\end{aligned}`}
          operations={[
            { expression: String.raw`H\times S`, annotation: ["각 host가 모든 service와 직접 연결되어", "가능한 쌍의 수를 계산"] },
            { expression: String.raw`H+S`, annotation: ["양쪽이 공통 protocol에 한 번씩 맞춰", "구현 경계 수를 더함"] },
          ]}
          terms={[
            { symbol: "H", name: "Host 수", description: "외부 기능을 사용하는 AI application의 수다." },
            { symbol: "S", name: "Service 수", description: "연결하려는 filesystem·database·SaaS 등의 수다." },
            { symbol: "C", name: "연결 종류", description: "유지해야 할 adapter 또는 protocol integration 종류를 단순화해 센 값이다." },
          ]}
          assumptions={["모든 host가 모든 service를 사용한다고 단순화한다.", "각 integration의 난이도와 보안 정책 비용이 같다고 가정하지는 않는다.", "MCP 호환이 domain correctness를 보장하지는 않는다."]}
          interpretation="MCP가 줄이는 것은 반복되는 wire integration이다. Authorization·quality·sandbox는 H+S 식 바깥에 남아 여전히 하나씩 검증해야 한다."
        />
      </section>

      <section id="request-envelope" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>요청은 어떻게 자신을 설명할까</h2>
        </div>
        <SelfDescribingRequestViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            2026-07-28 core에는 이전의 initialize session이 없고, 대신 요청이 자신을 설명한다. 요청마다 protocol version·client
            information·capability를 함께 실어 보내기 때문에, 다른 worker가 받아도 이전 connection memory 없이 해석할 수 있다.
          </p>
        </div>
        <TermBreakdown
          title="Self-describing request에 실리는 것"
          items={[
            { term: "Protocol version", description: "이 request를 어떤 규칙으로 해석할지 고정한다.", example: "2026-07-28을 지원하지 않으면 명시적으로 mismatch를 반환한다.", boundary: "Version 문자열은 caller identity가 아니다." },
            { term: "Client information", description: "Host/client의 구현 이름과 revision을 전해 진단과 호환성 판단에 쓰게 한다.", example: "example-host 1.4.0을 trace에 남긴다.", boundary: "Self-reported metadata이므로 authentication을 대신하지 않는다." },
            { term: "Capabilities", description: "이 요청에서 client가 이해하는 선택 기능을 알린다.", example: "지원하지 않는 extension은 협상 결과에서 뺀다.", boundary: "광고한 기능이 올바르게 구현됐다는 증명은 아니다." },
            { term: "Explicit handle", description: "호출 사이에 이어야 할 application state를 인자로 전달하는 opaque 식별자다.", example: "20분 export job의 jobHandle을 status/cancel 요청에 다시 넣는다.", boundary: "Handle을 가졌다는 것만으로 권한이 생기지 않으며 caller·scope·expiry를 매번 확인한다." },
          ]}
        />
      </section>

      <section id="next-map" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>다음에 볼 것: 기능과 운반</h2>
        </div>
        <ShortExplainer spec={NEXT_MAP_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8"><Link to="/cs/ai/mcp-primitives">MCP primitives</Link>에서는 Tool·Resource·Prompt를 하나씩 정의하고, <Link to="/cs/ai/mcp-transports">MCP transports</Link>에서는 그 message가 local pipe와 remote HTTP를 지나는 모습을 따라간다. <Link to="/cs/ai/mcp-server-operations">MCP server 운영</Link>까지 가면 authorization·retry·receipt를 조합하게 된다.</p>
        </div>
        <div id="paper-mcp-2026-spec" className="scroll-mt-20"><CitationBlock source="Model Context Protocol · 2026-07-28 specification" citeKey={1} href="https://modelcontextprotocol.io/specification/2026-07-28">
          <p><strong>문제:</strong> AI host와 외부 기능이 구현체에 종속되지 않는 message contract로 상호 운용해야 한다.</p><p><strong>핵심 기여:</strong> Stateless request core와 host·client·server architecture를 규정한다.</p><p><strong>전제:</strong> Client와 server가 2026-07-28 revision을 명시적으로 지원한다.</p><p><strong>근거 범위:</strong> Protocol 역할·message 의미와 normative requirement에 한정한다.</p><p><strong>비주장:</strong> 특정 server의 안전성·정확성·성능을 인증하지 않는다.</p>
        </CitationBlock></div>
        <div id="paper-mcp-2026-release" className="scroll-mt-20"><CitationBlock source="MCP · 2026-07-28 release notes" citeKey={2} href="https://blog.modelcontextprotocol.io/posts/2026-07-28/">
          <p><strong>문제:</strong> Session 중심의 이전 설명에서 stateless core로 바뀐 이유와 migration 범위를 알려야 한다.</p><p><strong>핵심 기여:</strong> Handshake 제거, self-describing request, discovery와 extension 변화를 요약한다.</p><p><strong>전제:</strong> Release note와 최종 specification revision을 함께 확인한다.</p><p><strong>근거 범위:</strong> 해당 release의 변경 의도와 공개된 생태계 지원 범위다.</p><p><strong>비주장:</strong> 모든 SDK·server가 같은 날 자동으로 새 revision을 사용한다는 뜻은 아니다.</p>
        </CitationBlock></div>
      </section>
      <McpRequestPathMapReturn current="protocol" />
    </article>
  );
}
