import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import McpLearningFlowViz from "../mcp-learning/viz/McpLearningFlowViz";
import ListCacheTimelineViz from "./viz/ListCacheTimelineViz";
import { KINDS_HEAD_SHORT, RESULT_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import { McpRequestPathLocator, McpRequestPathMapReturn } from "../shared/McpRequestPathLocator";

export default function ModernArticle() {
  return (
    <article className="space-y-16">
      <McpRequestPathLocator current="primitives" />
      <section id="overview" className="scroll-mt-20 space-y-7">
        <header className="space-y-3"><p className="text-sm font-semibold text-primary">기능 계약</p><h2 className="text-3xl font-bold tracking-tight">서버가 내놓는 기능 세 가지</h2></header>
        <McpLearningFlowViz mode="primitives" />
        <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="text-lg leading-8"><Link to="/cs/ai/mcp-protocol">MCP core</Link>가 통신의 바깥 틀이라면, 그 틀 안에서 주고받는 기능의 종류가 <strong>primitive</strong>다. 서버가 내놓는 것을 전부 “model이 부르는 함수”로 뭉치면 승인과 cache, side effect를 가르던 경계가 함께 사라진다.</p><p className="leading-8">
            티켓을 만드는 Tool 하나에서 출발해 Resource·Prompt와 어디가 다른지 견준 뒤, schema와 결과 상태, 목록 cache를 차례로 붙이면 호출 contract 하나가 온전히 선다.
          </p></div>
        <p className="font-semibold">방금 본 흐름으로 세 가지를 확인해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6"><li>Tool은 model이 호출을 제안할 수 있는 동작일까?</li><li>Resource와 Prompt도 항상 model이 스스로 실행하는 함수일까?</li><li>입력 schema를 통과하면 현재 사용자의 실행 권한까지 증명될까?</li></ol>
        <p>답은 <strong>예, 아니요, 아니요</strong>다. 세 primitive는 누가 시작하는지도, 무엇이 남는지도 다르며, 구조를 검증했다고 권한까지 판정한 것은 아니다.</p>
        <ContentBoundary article="mcp-primitives" />
      </section>

      <section id="three-primitives" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert"><h2>누가 먼저 시작하는가</h2></div>
        <ShortExplainer spec={KINDS_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="leading-8">셋 다 “조회”처럼 보일 수 있으니, 이름보다 누가 시작을 결정하고 무엇으로 식별하는지를 먼저 본다.</p></div>
        <TermBreakdown title="Tool · Resource · Prompt의 형태" items={[
          { term: "Tool", description: "Model이 호출을 제안할 수 있는 계산·조회·변경 동작이다.", example: "tickets.create(project, title, operationId)는 외부 시스템에 티켓을 만든다.", boundary: "Read-only Tool이라고 곧 Resource인 것은 아니며, write Tool에는 사용자 승인과 server authorization이 필요하다." },
          { term: "Resource", description: "URI로 식별하며 application이 읽거나 구독하는 context다.", example: "ticket://policy/severity는 같은 주소로 다시 읽을 수 있는 분류 규칙이다.", boundary: "URI가 있다고 내용의 신뢰성·최신성·접근 권한이 자동 보장되지는 않는다." },
          { term: "Prompt", description: "사용자가 선택해 시작하는 재사용 message template이다.", example: "incident-review prompt가 티켓 정보와 검토 관점을 받아 message 묶음을 만든다.", boundary: "Prompt는 system policy도 강제 실행 command도 아니다." },
        ]} />
      </section>

      <section id="tool-contract" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert"><h2>입력과 결과를 어디까지 고정하나</h2></div>
        <ShortExplainer spec={RESULT_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="leading-8">호출 전의 인자는 <code>inputSchema</code>가 검사하고, 성공 결과의 구조는 <code>outputSchema</code>가 고정한다. 그런데 schema 통과가 말해 주는 것은 JSON 형태가 맞다는 것뿐이어서, ticket 생성 권한이나 입력 내용의 사실성까지 증명하지는 않는다.</p></div>
        <TermBreakdown title="tickets.create 호출이 끝날 수 있는 네 상태" items={[
          { term: "Protocol error", description: "JSON-RPC message 자체를 해석할 수 없는 상태다.", example: "존재하지 않는 method나 malformed JSON이 여기에 든다.", boundary: "업무상 검색 결과가 0건인 경우와는 다르다." },
          { term: "Complete · success", description: "호출이 끝났고 structuredContent가 결과 schema를 만족한다.", example: "ticketId·status·createdAt을 반환한다.", boundary: "Schema-valid하다고 결과가 사실이라는 보장은 없다." },
          { term: "Complete · tool error", description: "Tool은 실행됐지만 model이 고칠 수 있는 업무 오류가 생긴 경우다.", example: "허용되지 않은 project나 잘못된 severity를 설명해 준다.", boundary: "Authorization 실패를 단순 validation 문구로 숨기지 않는다." },
          { term: "Input required", description: "작업을 이어가려면 사용자의 추가 입력이 필요하다.", example: "빠진 severity를 고를 schema와 requestState를 돌려준다.", boundary: "Model이 민감한 답을 추정해서는 안 되고, 재호출이 이전 effect를 반복해서도 안 된다." },
        ]} />
      </section>

      <section id="list-cache" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert"><h2>목록의 수명과 실행 권한</h2></div>
        <ListCacheTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="leading-8"><code>tools/list</code>가 안정된 순서와 TTL을 제공하면 prompt cache를 덜 흔들 수 있다. 다만 cache는 “이 사용자가 지금도 이 tool을 실행할 수 있다”는 권한 영수증이 아니므로, tenant·user·role·server revision을 cache key에 넣고 call 시점에 다시 검사한다.</p></div>
        <ExplainedFormula
          question="목록 cache의 만료와 호출 시점 권한 검사는 어떻게 나눌까?"
          idea={<>받은 시각에 TTL을 더하면 목록을 다시 조회할 시점이 나온다. 실행해도 되는지는 이 식에 넣지 않고, call마다 그때의 policy로 따로 판정한다.</>}
          formula={String.raw`t_{refresh}=t_{listed}+TTL`}
          annotatedFormula={String.raw`\begin{aligned}t_0&=\underbrace{t_{listed}}_{\text{목록 수신 시각}}\\[3pt]t_{refresh}&=\underbrace{t_0+TTL}_{\text{cache 수명만큼 이동}}\end{aligned}`}
          operations={[{ expression: String.raw`t_{listed}+TTL`, annotation: ["목록을 받은 시각에서", "허용된 cache 수명만큼 앞으로 이동"] }]}
          terms={[
            { symbol: "t_{listed}", name: "목록 수신 시각", description: "이 tenant·user·role·server revision 조합으로 list를 받은 시각이다." },
            { symbol: "TTL", name: "목록 cache 수명", description: "목록을 다시 조회하기 전까지 재사용할 수 있는 시간이다." },
            { symbol: "t_{refresh}", name: "재조회 시각", description: "이 시각이 지나면 목록을 새로 받아야 한다." },
          ]}
          assumptions={["Server가 deterministic order와 cache hint를 제공한다.", "Permission change notification이 오면 TTL 전에도 무효화한다.", "Authorization은 이 식과 별도로 tools/call마다 다시 검사한다."]}
          interpretation="TTL이 다루는 것은 catalog freshness뿐이다. 실행 권한까지 cache하면 role이 바뀐 뒤에도 오래된 권한으로 호출하는 결함이 생긴다."
        />
        <div id="paper-mcp-tools" className="scroll-mt-20"><CitationBlock source="MCP 2026-07-28 · Tools" citeKey={1} href="https://modelcontextprotocol.io/specification/2026-07-28/server/tools"><p><strong>문제:</strong> Model이 발견·호출하는 action의 입력과 결과를 상호 운용 가능한 형태로 표현해야 한다.</p><p><strong>핵심 기여:</strong> Tool list/call, JSON Schema, structured content, result type, MRTR와 cache semantics를 규정한다.</p><p><strong>전제:</strong> Client와 server가 해당 revision의 Tool capability를 지원한다.</p><p><strong>근거 범위:</strong> Primitive의 protocol contract에 한정한다.</p><p><strong>비주장:</strong> Schema가 authorization·사용자 동의·effect safety를 보장한다는 뜻은 아니다.</p></CitationBlock></div>
        <div id="paper-json-schema" className="scroll-mt-20"><CitationBlock source="JSON Schema · 2020-12 core" citeKey={2} href="https://json-schema.org/draft/2020-12/json-schema-core"><p><strong>문제:</strong> JSON instance의 구조와 제약을 구현체마다 똑같이 기술해야 한다.</p><p><strong>핵심 기여:</strong> Schema vocabulary와 evaluation model을 정의한다.</p><p><strong>전제:</strong> 별도 <code>$schema</code>가 없으면 MCP revision이 지정한 dialect를 사용한다.</p><p><strong>근거 범위:</strong> 구조 검증 semantics에 한정한다.</p><p><strong>비주장:</strong> Domain correctness·사실성·권한은 검증하지 않는다.</p></CitationBlock></div>
      </section>
      <McpRequestPathMapReturn current="primitives" />
    </article>
  );
}
