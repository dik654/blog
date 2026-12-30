import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import RetryReceiptTimelineViz from "./viz/RetryReceiptTimelineViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GATES_HEAD_SHORT, RELEASE_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import McpLearningFlowViz from "../mcp-learning/viz/McpLearningFlowViz";
import { McpRequestPathLocator, McpRequestPathMapReturn } from "../shared/McpRequestPathLocator";

export default function ModernArticle() {
  return (
    <article className="space-y-16">
      <McpRequestPathLocator current="operations" />
      <section id="overview" className="scroll-mt-20 space-y-7">
        <header className="space-y-3"><p className="text-sm font-semibold text-primary">실행 경계</p><h2 className="text-3xl font-bold tracking-tight">제안에서 실행으로</h2></header>
        <McpLearningFlowViz mode="operations" />
        <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="text-lg leading-8"><Link to="/cs/ai/mcp-primitives">Tool schema</Link>와 <Link to="/cs/ai/mcp-transports">transport</Link>가 준비됐다고 production 운영이 끝난 것은 아니다. Model의 tool call은 실행 후보일 뿐이고 description은 설명 data에 지나지 않으며, timeout은 실행되지 않았다는 증명이 아니다.</p><p className="leading-8">authorization gate 하나를 세우는 데서 출발해 실제 side effect와 receipt를 붙이고 나면, retry·extension·deprecation을 어떤 배포 lifecycle로 묶을지가 남는다.</p></div>
        <p className="font-semibold">방금 본 흐름으로 세 가지를 확인해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6"><li>도구가 목록에 보이면 현재 사용자가 곧바로 실행할 권한도 생길까?</li><li>쓰기 호출의 응답 시간이 끝나면 외부 변경이 생기지 않았다고 단정할 수 있을까?</li><li>같은 작업 식별자와 실행 영수증을 재사용하면 여러 재시도의 실제 변경을 하나 이하로 제한할 수 있을까?</li></ol>
        <p>답은 <strong>아니요, 아니요, 예</strong>다. 운영 서버라면 모델의 제안을 현재 권한으로 다시 검사해야 하고, 끝났는지 모르는 상태에서도 중복 변경을 막아 줄 영수증을 남겨야 한다.</p>
        <ContentBoundary article="mcp-server-operations" />
      </section>

      <section id="authorization" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert"><h2>실행 전의 네 번 확인</h2></div>
        <ShortExplainer spec={GATES_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="leading-8">
            Tool이 목록에 보인다는 사실로 알 수 있는 것은 그런 도구가 있다는 것뿐이다. Model이 호출을 제안하면 host가 현재 사용자와 위험도에 맞춰 노출·확인을 판단하고, server는 token과 실제
            resource ACL을 다시 검사한다.
          </p></div>
        <TermBreakdown title="tickets.create가 effect에 도달하기 전 네 판단" items={[
          { term: "Discovery", description: "Server가 제공한다고 광고한 tool과 schema를 host가 읽는다.", boundary: "Server self-description은 trust proof가 아니다." },
          { term: "Model proposal", description: "현재 문맥에서 이 tool과 argument를 쓰자는 후보다.", boundary: "Model reasoning은 authorization decision이 아니다." },
          { term: "User consent · host policy", description: "사용자 의도와 위험 수준에 맞는지 host가 확인한다.", example: "Read는 자동 허용하고 delete에는 확인 dialog를 요구할 수 있다.", boundary: "Host 승인이 server-side ACL을 대신하지는 않는다." },
          { term: "Server authorization", description: "Issuer·audience·scope·tenant와 대상 resource 권한을 실행 직전에 검사한다.", boundary: "Bearer token은 prompt나 tool argument, 일반 log에 복사하지 않는다." },
        ]} />
      </section>

      <section id="retry-receipt" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert"><h2>Timeout 뒤에는 영수증부터</h2></div>
        <RetryReceiptTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="leading-8">
            Client가 response를 받지 못했어도 server는 이미 ticket을 만들었을 수 있어서, 같은 요청을 새 identity로 다시 보내면 ticket이 두 개
            생긴다. 그러므로 write tool은 stable operation ID를 받아 effect receipt를 저장하고, retry에서는 기존 receipt부터 조회해야 한다.
          </p></div>
        <TermBreakdown title="안전한 retry가 보존하는 형태" items={[
          { term: "Operation ID", description: "여러 network attempt가 논리적으로 같은 작업임을 고정해 준다.", example: "create-ticket:tenant7:request42를 retry에도 그대로 보낸다.", boundary: "JSON-RPC request id와 수명이 같다고 가정하지 않는다." },
          { term: "Attempt", description: "같은 operation을 전송한 network 시도를 하나씩 구분한다.", example: "attempt 1은 timeout, attempt 2는 기존 receipt 조회다.", boundary: "Attempt가 늘어도 effect 수가 늘어서는 안 된다." },
          { term: "Effect receipt", description: "외부 변경의 identity·상태·revision을 기록해 검증할 수 있게 한 결과다.", example: "ticketId=91, createdAt, policyRevision, terminalStatus를 남긴다.", boundary: "단순 성공 문자열이나 transport 200만으로 대체하지 않는다." },
          { term: "Status lookup", description: "응답이 유실되면 새 effect를 만들기 전에 기존 operation 결과부터 확인한다.", boundary: "Lookup 자체의 authorization과 retention 기간도 정해 둔다." },
        ]} />
        <ExplainedFormula
          question="Retry가 여러 번이어도 같은 operation의 외부 effect를 하나 이하로 묶으려면 무엇을 검사할까?"
          idea={<>Network attempt 수와 effect 수는 따로 센다. Server는 operation ID로 기존 receipt부터 찾고, 이미 끝난 작업이면 새 effect를 만들지 않은 채 같은 결과를 돌려준다.</>}
          formula={String.raw`E(o)=\sum_{a=1}^{A(o)}\mathbf 1[\text{attempt }a\text{ creates effect}]\le 1`}
          annotatedFormula={String.raw`\begin{aligned}I_a&=\underbrace{\mathbf 1[\text{attempt }a\text{ creates effect}]}_{\substack{\text{새 effect면 1}\\\text{receipt 재사용이면 0}}}\\[3pt]E(o)&=\underbrace{\sum_{a=1}^{A(o)}I_a}_{\text{effect 횟수만 누적}}\\[3pt]E(o)&\le\underbrace{1}_{\text{operation당 최대 하나}}\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}I_a=\underbrace{\mathbf 1\left[\begin{gathered}\text{attempt }a\\[1pt]\text{ creates effect}\end{gathered}\right]}_{\substack{\text{새 effect면 1}\\[2pt]\text{receipt 재사용이면 0}}}\\[14pt]E(o)=\underbrace{\sum_{a=1}^{A(o)}I_a}_{\text{effect 횟수만 누적}}\\[14pt]E(o)\le\underbrace{1}_{\text{operation당 최대 하나}}\end{gathered}`}
          operations={[
            { expression: String.raw`\sum_{a=1}^{A(o)}\mathbf 1[\cdots]`, annotation: ["동일 operation의 모든 전송 시도에서", "실제 effect가 생긴 횟수만 누적"] },
            { expression: String.raw`E(o)\le 1`, annotation: ["Retry 횟수와 무관하게", "외부 변경을 하나 이하로 제한"] },
          ]}
          terms={[
            { symbol: "o", name: "Operation ID", description: "Retry 사이에도 바뀌지 않는 논리 작업 identity다." },
            { symbol: "A(o)", name: "Attempt 수", description: "Operation o를 network로 전송한 총 시도 수다." },
            { symbol: String.raw`\mathbf 1[\cdot]`, name: "Effect indicator", description: "해당 attempt가 새 외부 변경을 만들었으면 1, 아니면 0이다." },
            { symbol: "E(o)", name: "Effect 수", description: "같은 operation 때문에 실제로 만들어진 외부 변경의 합이다." },
          ]}
          assumptions={["Server가 operation ID와 receipt를 원자적으로 기록한다.", "Receipt retention이 client의 retry window보다 길다.", "Status lookup에도 caller·tenant authorization을 적용한다.", "외부 system이 별도 idempotency key를 지원하면 같은 identity를 전달한다."]}
          interpretation="Release gate가 보는 것은 retry의 성공 여부가 아니라 effect가 중복되지 않았는지다. 이 조건을 시험하려면 ambiguous completion을 정상 상태의 하나로 모델링해야 한다."
        />
      </section>

      <section id="release" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert"><h2>버전은 고정하고 실패는 미리 시험한다</h2></div>
        <ShortExplainer spec={RELEASE_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="leading-8">작은 core 위에 Tasks 같은 extension을 얹었다면 그 capability와 revision을 trace에 기록해 두고, deprecated path는 신규 기본 경로에 섞지 않은 채 compatibility adapter 안에 가둔다. 배포 전에는 partial frame, 잘못된 version, schema mismatch, timeout, 늦은 response, process crash, 권한 변경, 중복 retry를 고정 fixture로 주입한다.</p></div>
        <TermBreakdown title="Release receipt에 한 줄씩 남길 것" items={[
          { term: "Pinned revisions", description: "Protocol·SDK·server·schema revision을 함께 기록한다.", boundary: "문서 최신판과 실제 배포 binary가 같다고 추정하지 않는다." },
          { term: "Failure matrix", description: "정상 경로뿐 아니라 timeout·late response·cancel·권한 변경까지 재현한다.", boundary: "한 번의 demo 성공을 production evidence로 쓰지 않는다." },
          { term: "Effect invariant", description: "Write retry fixture에서 duplicate effect가 0인지 확인한다.", boundary: "Read tool의 retry 성공률만으로 write safety를 추론하지 않는다." },
          { term: "Rollback trigger", description: "오류율·receipt 누락·legacy 사용량처럼 되돌림을 결정할 수치를 미리 정한다.", boundary: "Deprecated가 곧 제거됐다는 뜻은 아니다." },
        ]} />
        <div id="paper-mcp-authorization" className="scroll-mt-20"><CitationBlock source="MCP 2026-07-28 · Authorization" citeKey={1} href="https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization"><p><strong>문제:</strong> Remote MCP에서는 OAuth metadata와 token을 올바른 issuer·resource에 묶어야 한다.</p><p><strong>핵심 기여:</strong> Authorization discovery·issuer validation·resource indicator 경계를 규정한다.</p><p><strong>전제:</strong> Remote HTTP deployment와 해당 revision의 authorization profile을 사용한다.</p><p><strong>근거 범위:</strong> Protocol authorization flow에 한정한다.</p><p><strong>비주장:</strong> Domain ACL·user consent·tool effect safety까지 대신하지는 않는다.</p></CitationBlock></div>
        <div id="paper-mcp-changelog" className="scroll-mt-20"><CitationBlock source="MCP 2026-07-28 · Changelog" citeKey={2} href="https://modelcontextprotocol.io/specification/2026-07-28/changelog"><p><strong>문제:</strong> Core·extension·deprecated feature의 migration 범위를 revision별로 구분해야 한다.</p><p><strong>핵심 기여:</strong> Breaking change, extension framework와 deprecation policy를 기록한다.</p><p><strong>전제:</strong> 실제 SDK 지원 matrix와 함께 읽는다.</p><p><strong>근거 범위:</strong> 2026-07-28 변화와 lifecycle policy에 한정한다.</p><p><strong>비주장:</strong> Deprecated feature가 즉시 동작하지 않는다거나 영구 지원된다는 뜻은 아니다.</p></CitationBlock></div>
      </section>
      <McpRequestPathMapReturn current="operations" />
    </article>
  );
}
