import ModelPricingViz from "./viz/ModelPricingViz";
import UsageTrackerViz from "./viz/UsageTrackerViz";
import CostBreakdownViz from "./viz/CostBreakdownViz";
import BudgetReserveViz from "./viz/BudgetReserveViz";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";

const usageRows = [
  [
    "input tokens",
    "provider response usage",
    "요청 전체 입력 또는 provider가 정의한 billable input",
  ],
  [
    "output tokens",
    "provider response usage",
    "일반 출력과 reasoning token의 포함 관계를 함께 보존",
  ],
  [
    "cache read",
    "provider-specific usage detail",
    "input total에 이미 포함됐는지 mapping 문서화",
  ],
  [
    "cache creation",
    "provider-specific usage detail",
    "TTL·cache class와 함께 별도 기록",
  ],
];

export default function Usage() {
  return (
    <section id="usage" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        Token usage와 비용을 재현 가능한 원장으로 만들기
      </h2>
        <UsageTrackerViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          UsageTracker는 원장에 가깝다. 어느 provider의 어떤 응답에서 어떤 정의의 token usage가 생겼는지를 보존한다. 숫자 네 개를 더하는 counter와는 하는 일이 다르다. 요청 전에 tokenizer로 센 값과 provider가 응답에 담아 준 billable usage를 구분해야 예산 경고와 실제 비용 분석을 함께 할 수 있다.
        </p>


        <div id="paper-claw-usage-source" className="scroll-mt-24">
          <CitationBlock
            source="Claw Code runtime usage.rs @ b71afdd"
            href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/runtime/src/usage.rs"
            citeKey={3}
            type="code"
          >
            <p>
              <strong>문제:</strong> session의 input·output·cache usage와 request identity를 누적하는 일이다. <strong>기여:</strong> pinned source의 counter, merge·serialization과 source-specific field를 확인할 수 있다.</p>
            <p>
              <strong>전제:</strong> commit과 provider response usage를 고정한다.
              <strong>근거 범위:</strong> runtime usage data model과 test까지다.</p>
            <p>
              <strong>일반화 금지:</strong> tokenizer estimate와 청구 usage가 항상 같다거나 retry duplicate·invoice 할인·가격 변경을 자동으로 조정한다는 뜻은 아니다.
            </p>
          </CitationBlock>
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          estimate와 observed usage를 다른 필드로 둔다
        </h3>
        <p>
          요청 전 estimate는 context limit 검사와 예산 예약에 쓸모가 있지만, provider tokenizer·system overhead·cache 처리 방식과 어긋날 수 있다. 응답 usage는 관측값으로 따로 저장하고, 응답이 오지 않은 timeout은 “0 token”이 아니라 usage unknown 상태로 남겨야 한다.</p>
        <p>
          OpenTelemetry GenAI conventions의 <a
            href="https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/registry/attributes/gen-ai.md"
            target="_blank"
            rel="noreferrer"
          > {" "} usage attributes </a> 처럼 공통 이름을 참고하되, provider mapping과 convention 버전을 함께 고정하는 편이 안전하다.
        </p>
        <div className="not-prose my-6 overflow-x-auto rounded-lg border border-border/70">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-muted/60 text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-semibold">항목</th>
                <th className="px-4 py-3 font-semibold">권장 source</th>
                <th className="px-4 py-3 font-semibold">함께 보존할 의미</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {usageRows.map(([kind, source, meaning]) => (
                <tr key={kind}>
                  <td className="px-4 py-3 font-medium">{kind}</td>
                  <td className="px-4 py-3">
                    <code className="text-xs text-primary">{source}</code>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          retry와 stream 재연결의 중복을 막는다
        </h3>
        <p>
          네트워크 오류 뒤에는 같은 응답의 완료 이벤트를 다시 받기도 하고, retry한 요청이 별도 응답을 만들기도 한다. 그래서 provider response ID와 request attempt ID를 함께 저장하고, 한 response의 usage는 idempotency key로 한 번만 반영한다.</p>
        <p>
          retry가 새 응답을 만들었다면 두 usage 모두 실제 비용일 수 있으니, 하나를 임의로 지우지 말고 같은 logical turn 아래에 attempt별로 묶는다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          단가는 코드 상수가 아니라 버전된 데이터다
        </h3>
        <ModelPricingViz />
        <p>
          가격표에는 provider, billable SKU, service tier, token category, currency, 단위, <code>effective_at</code>과 공식 source URL이 있어야 한다. 모델 alias만으로 최신 단가를 조회하면 과거 세션을 다시 계산할 때 값이 달라진다. usage record마다 적용한 catalog version을 가리키게 해 두면 당시 추정액도, 최신 단가 기준 시뮬레이션도 만들 수 있다.
        </p>

        <CostBreakdownViz />

        <ExplainedFormula
          question="한 model attempt의 token usage를 당시 가격표로 어떻게 추정할까?"
          idea={<>Input·output·cache read·cache write를 token 합계 하나로 뭉치지 않고, billable category마다 단가를 곱한다. Retry가 새 response를 만들면 별도 attempt 비용으로 더한다.</>}
          formula={String.raw`\widehat C=p_iI+p_oO+p_rR+p_wW`}
          annotatedFormula={String.raw`\widehat C=\underbrace{p_iI}_{\text{일반 input}}+\underbrace{p_oO}_{\text{output}}+\underbrace{p_rR}_{\text{cache 읽기}}+\underbrace{p_wW}_{\text{cache 쓰기}}`}
          mobileFormula={String.raw`\begin{gathered}\widehat C=\underbrace{p_iI}_{\text{일반 input}}+\underbrace{p_oO}_{\text{output}}\\[8pt]{}+\underbrace{p_rR}_{\text{cache 읽기}}+\underbrace{p_wW}_{\text{cache 쓰기}}\end{gathered}`}
          operations={[
            { expression: String.raw`p_iI+p_oO+p_rR+p_wW`, annotation: ["token을 한 합계로 뭉치지 않고", "billable category마다 당시 단가를 곱해", "한 attempt의 추정 비용을 낸다"] },
          ]}
          terms={[
            { symbol: String.raw`\widehat C`, name: "estimated cost", description: "해당 pricing catalog version으로 계산한 추정 통화 금액이다." },
            { symbol: "I,O", name: "input and output tokens", description: "Provider가 보고한 일반 input·output billable token 수다." },
            { symbol: "R,W", name: "cache read and write tokens", description: "Provider 정의에 따른 cache 재사용·생성 token 수다." },
            { symbol: "p_i,p_o,p_r,p_w", name: "versioned unit prices", description: "Request 시점의 provider·model·tier·currency에 맞는 category별 단가다." },
          ]}
          assumptions={[
            "Usage field의 포함 관계와 단가 단위는 provider 문서와 catalog version에 맞춘다.",
            "계약 할인·세금·credit·반올림은 로컬 추정식과 따로 invoice에서 reconciliation한다.",
          ]}
          interpretation="I=1000, O=200, R=500, W=0이고 단가가 각각 1, 4, 0.2, 1.25인 같은 축의 예라면 추정치는 1900 단가 단위다. 이는 billed amount가 아니며, response usage가 unknown이면 0으로 대체하지 않는다."
        />

        <h3 className="text-xl font-semibold mt-8 mb-3">
          비용은 항상 추정치로 표시하고 청구서와 대조한다
        </h3>
        <p>
          로컬 계산에서는 계약 할인, 무료 credit, batch 할인, 세금과 provider의 반올림 규칙이 빠질 수 있다. 따라서 UI에는 “estimated cost”와 계산 기준 시점을 표시하고, 근거 없이 정확한 오차 범위를 못 박지 않는다.
          provider invoice를 가져올 수 있다면 기간과 account를 맞춰 추정치와 대조하고, 차이는 <code>discount</code>,<code>missing usage</code>,{" "} <code>pricing drift</code>처럼 분류한다.
        </p>
        <div className="not-prose my-6 grid gap-3 md:grid-cols-3">
          {[
            ["Observed", "provider가 반환한 token usage와 response identity"],
            ["Estimated", "버전된 가격표로 계산한 통화별 비용"],
            ["Billed", "provider 청구서에서 확인한 최종 금액"],
          ].map(([title, description]) => (
            <section key={title} className="rounded-lg border bg-card p-4">
              <h4 className="text-sm font-bold">{title}</h4>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            </section>
          ))}
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          budget warning과 hard limit을 분리한다
        </h3>
        <BudgetReserveViz />
        <p>
          경고는 현재 추정 비용이 threshold를 넘었을 때 보여 주면 된다. hard limit은 사정이 다르다. 동시 요청 때문에 쉽게 초과하기 때문이다. 그래서 요청을 시작할 때 예상 최대 비용을 reserve하고, 완료 후 실제 usage로 정산한다.</p>
        <p>
          timeout이나 취소 때 reservation을 언제 풀지도 미리 정해 둔다. 팀 환경이라면 일일 한도에 그치지 않고 project·user·provider별 scope와 timezone까지 분명히 한다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          사용자가 행동할 수 있는 breakdown을 보여준다
        </h3>
        <p>
          총액 하나만 보여 주면 무엇을 바꿔야 할지 알 수 없다. model과 operation, input·output·cache category, 성공·실패 attempt별로 breakdown을 주면 긴 prompt를 줄일지, output limit을 조정할지, cache hit rate를 높일지가 보인다. 다만 session ID 같은 고유 값은 metric label로 만들지 말고, 상세 분석은 trace나 usage ledger에서 한다.
        </p>

        <div id="paper-otel-genai-semconv" className="scroll-mt-24">
          <CitationBlock
            source="OpenTelemetry — Generative AI semantic conventions"
            href="https://opentelemetry.io/docs/specs/semconv/gen-ai/"
            citeKey={4}
            type="paper"
          >
            <p>
              <strong>문제:</strong> Provider마다 model operation·token usage·tool event 이름이 달라 관측 결과를 비교하기 어려운 점을 다룬다.
              <strong>기여:</strong> GenAI trace·metric·event attribute의 공통 naming과 stability 상태를 제공한다.</p>
            <p>
              <strong>전제:</strong> convention version과 provider mapping을 함께 기록해야 한다.
              <strong>근거 범위:</strong> telemetry field vocabulary와 migration 경계까지다.</p>
            <p>
              <strong>일반화 금지:</strong> 표준 이름을 쓰면 token accounting·privacy·cost attribution이 저절로 정확해진다는 뜻은 아니다.
            </p>
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
