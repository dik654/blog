import TelemetryArchViz from "./viz/TelemetryArchViz";
import QueueDropViz from "./viz/QueueDropViz";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";

const signals = [
  ["Trace", "한 요청이 모델·tool·hook을 지나간 경로와 parent 관계"],
  ["Metric", "지연 분포, 오류율, token usage처럼 집계 가능한 수치"],
  ["Log", "특정 실패를 조사하기 위한 구조화된 세부 기록"],
  ["Event", "권한 거부, retry, compaction처럼 span 안의 상태 변화"],
];

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        Telemetry는 에이전트의 설명이 아니라 실행 증거다
      </h2>
      <div className="not-prose my-8 min-w-0">
        <TelemetryArchViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="text-lg leading-8">
          세션 <code>session-7</code>의 <code>turn-12</code>에서 모델 요청 <code>model-1</code>이 로그인 401 수정안을 만들고, <code>tool-edit-1</code>이 <code>src/auth.ts</code>를 바꾼 뒤 <code>test-1</code>이 timeout됐다고 가정해 보자. 최종 답변만 봐서는 수정이 실제로 적용됐는지, 테스트가 시작은 했는지, 어느 이벤트가 export되지 못했는지 가려낼 수 없다.
        </p>
        <h3>그림을 보기 전에 결과를 예상해 보자</h3>
        <ol>
          <li>오류 span이나 log가 검색되지 않으면 실행 중에 오류도 없었다고 결론 내려도 될까?</li>
          <li>전체 p95 latency 하나만으로 어느 tool·attempt가 느렸는지 찾을 수 있을까?</li>
          <li>관측 backend를 믿을 수 있다면 prompt와 tool arguments를 기본으로 전부 저장해도 될까?</li>
        </ol>
        <p>
          세 답은 모두 <strong>아니요</strong>다. Export drop은 관측 공백을 만들고, 집계값은 개별 인과관계를 남기지 않으며, 원문에는 credential과 개인정보가 섞일 수 있기 때문이다.
        </p>
      </div>


      <ContentBoundary article="claw-telemetry" />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          에이전트가 잘못된 결과를 냈을 때 최종 답변만 보면 모델이 판단을 잘못했는지, tool이 timeout됐는지, 권한이 거부됐는지 알 길이 없다.
          Telemetry는 세션과 turn, model request, tool call에 서로 연결할 수 있는 identity를 붙여, 실제 실행 경로와 실패 원인을 다시 짜 맞출 수 있게 한다.
        </p>
        <p>
          여기서 pinned 구현으로 다루는 범위는 commit <code>b71afdd…</code>의 telemetry crate와 runtime usage source다. OpenTelemetry export, tail sampling, bounded queue, redaction과 versioned price reconciliation은 안전하게 운영하려면 더 갖춰야 할 계약이지, pinned source가 모두 구현했다는 뜻은 아니다.
        </p>

        <div id="paper-claw-telemetry-source" className="scroll-mt-24">
          <CitationBlock
            source="Claw Code telemetry crate @ b71afdd"
            href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/telemetry/src/lib.rs"
            citeKey={1}
            type="code"
          >
            <p>
              <strong>문제:</strong> HTTP attempt·analytics·session trace event를 공통 sink로 기록하는 일이다. <strong>기여:</strong> pinned source는 typed TelemetryEvent, in-memory sink와 append JSONL sink를 제공한다.</p>
            <p>
              <strong>전제:</strong> commit·event input·local filesystem을 고정한다. <strong>근거 범위:</strong> event schema와 sink의 실제 source 동작까지다.</p>
            <p>
              <strong>일반화 금지:</strong> OTLP exporter, bounded asynchronous queue, rotation·redaction·durable flush와 end-to-end span propagation을 구현했다는 뜻은 아니다.
            </p>
          </CitationBlock>
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          네 signal은 서로 대체하지 않는다
        </h3>
        <p>
          trace는 한 요청의 인과관계를 보여 주고, metric은 많은 요청의 분포를 빠르게 훑게 해 준다. 특정 오류의 세부는 log에 담기고, span 안에서 일어난 의미 있는 변화는 event가 표시한다. 그러니 한 signal에 전부 몰아넣기보다 같은 trace identity로 다시 잇는 편이 검색에도 비용에도 낫다.
        </p>
        <div className="not-prose my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {signals.map(([name, description]) => (
            <section key={name} className="rounded-lg border bg-card p-4">
              <code className="text-sm font-semibold text-primary">{name}</code>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            </section>
          ))}
        </div>
        <p>
          이름을 제각각 짓는 대신 표준 semantic conventions를 기준으로 삼으면 exporter와 dashboard를 바꾸기가 쉽다. 현재 OpenTelemetry는 공통 <a
            href="https://opentelemetry.io/docs/specs/semconv/"
            target="_blank"
            rel="noreferrer"
          > {" "} semantic conventions </a> 과 별도의 <a
            href="https://github.com/open-telemetry/semantic-conventions-genai"
            target="_blank"
            rel="noreferrer"
          > {" "} GenAI conventions 저장소 </a> 를 제공한다. GenAI 항목은 아직 바뀔 수 있으니, 사용하는 convention 버전과 내부 mapping을 한곳에 고정해 둬야 한다.
        </p>

        <div id="paper-otel-traces" className="scroll-mt-24">
          <CitationBlock
            source="OpenTelemetry specifications"
            href="https://opentelemetry.io/docs/specs/"
            citeKey={2}
            type="paper"
          >
            <p>
              <strong>문제:</strong> 서로 다른 library와 backend에서 trace·metric·log의 의미가 어긋나는 일을 다룬다. <strong>기여:</strong> context propagation, signal data model, SDK와 exporter의 표준 계약을 정의한다.</p>
            <p>
              <strong>전제:</strong> 사용하는 specification·semantic convention version을 고정해야 한다. <strong>근거 범위:</strong> vendor-neutral observability vocabulary까지다.</p>
            <p>
              <strong>일반화 금지:</strong> Claw event가 저절로 표준에 맞게 된다거나, telemetry가 누락 없이 전달된다거나, 민감 정보가 안전하다는 뜻은 아니다.
            </p>
          </CitationBlock>
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          내용 수집은 기본 비활성으로 시작한다
        </h3>
        <p>
          prompt와 model output, tool arguments에는 PII·secret·소스코드가 섞일 수 있다. 그래서 기본 telemetry는 내용 대신 model identity와 duration, token usage, status, 크기만 기록하고, 본문 capture는 별도의 opt-in 정책으로 둔다.</p>
        <p>
          내용 수집이 필요한 환경이라도 exporter로 보내기 전에 redaction과 길이 제한을 적용한다. 원문과 hash를 모두 남기는 식의 우회 수집도 피한다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          관측 시스템의 장애를 실행 장애로 키우지 않는다
        </h3>
        <QueueDropViz />
        <p>
          느린 exporter를 기다리다 agent loop가 멈추면 telemetry가 서비스 장애를 키우는 꼴이 된다. 따라서 queue 상한과 batch 크기를 정하고, retry budget과 drop 우선순위도 미리 잡아 둔다. 보안 감사 이벤트는 진행률 이벤트보다 우선순위가 높다. drop과 export failure도 metric으로 남겨야 “아무 오류가 없었다”와 “관측하지 못했다”를 구분할 수 있다.
        </p>
        <p>
          아래에서는 trace topology와 집계 방식을 먼저 설명한 다음, token usage와 비용을 재현 가능한 원장으로 관리하는 방법으로 넘어간다. SSE framing과 provider별 stream event 해석은 여기서 되풀이하지 않고 <a href="/cs/ai/claw-api-client"> API client 글</a>로 넘긴다.
        </p>
      </div>
    </section>
  );
}
