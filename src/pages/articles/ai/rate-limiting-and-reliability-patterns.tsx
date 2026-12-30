import ShortExplainer from "@/components/viz/ShortExplainer";
import { RL_LIMITS, RL_PROBLEM, RL_SHED } from "./rate-limiting-and-reliability-patterns/viz/section-flows.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import RateLimitingAndReliabilityPatternsViz from "./rate-limiting-and-reliability-patterns/viz/RateLimitingAndReliabilityPatternsViz";
import BucketCompareViz from "./rate-limiting-and-reliability-patterns/viz/BucketCompareViz";
import ConcurrencyPileViz from "./rate-limiting-and-reliability-patterns/viz/ConcurrencyPileViz";
import DegradationOrderViz from "./rate-limiting-and-reliability-patterns/viz/DegradationOrderViz";
import FailoverDegradeViz from "./rate-limiting-and-reliability-patterns/viz/FailoverDegradeViz";
import PriorityAdmissionViz from "./rate-limiting-and-reliability-patterns/viz/PriorityAdmissionViz";
import RetryScatterViz from "./rate-limiting-and-reliability-patterns/viz/RetryScatterViz";
import SettlementPathViz from "./rate-limiting-and-reliability-patterns/viz/SettlementPathViz";
import TpmReservationViz from "./rate-limiting-and-reliability-patterns/viz/TpmReservationViz";
import {
  LlmOperationsPathLocator,
  LlmOperationsPathMapReturn,
} from "./shared/LlmOperationsPathLocator";

/**
 * Rate limiting·backpressure·circuit breaker·failover
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 */
export default function RateLimitingAndReliabilityPatternsArticle() {
  return (
    <div id="overview" className="space-y-16">
      <LlmOperationsPathLocator current="reliability" />
      <section id="problem" data-teach-level="big-picture" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          실패의 종류가 다르면 겹쳐 쓰는 방어 장치도 다르다
        </h2>
        <div className="not-prose my-6"><ShortExplainer spec={RL_PROBLEM} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            분산 시스템에서 “실패에 대응한다”는 말은 장치 하나가 아니라 여러 장치를 가리킨다. 한 번 스친 실패에는 재시도가, 이어지는 실패에는 회로 차단이, 감당 못 할 트래픽에는 rate limiting과 load shedding이, 구성 요소가 통째로 죽었을 때는 failover가 저마다 다르게 움직인다.
          </p>
          <p>
            <Link to="/cs/ai/llm-gateway-and-model-routing#fallback-model"> LLM gateway·model routing </Link>{" "} 글에서는 실행이 실패했을 때 fallback model이 다른 model로 넘겨받는 개념을 이미 봤다. 여기서는 그 fallback이 켜지기 전과 후를 감싸는 방어 장치, 곧 언제 다시 시도하고 언제 포기할지, 언제 요청 자체를 줄일지, 전체가 멈췄을 때 어떻게 넘길지를 다룬다.
          </p>
          <p>
            재시도와 backoff에서 시작해 circuit breaker와 health check, rate limiting 알고리즘, load shedding과 admission policy를 거쳐, graceful degradation과 failover(이를 아우르는 reliability와 HA)까지 간다.
          </p>
        </div>
        <ContentBoundary article="rate-limiting-and-reliability-patterns" />
      </section>

      <section id="retry-backoff" data-teach-level="mechanism" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Backoff는 재시도 간격을 점점 벌려 몰림을 누그러뜨린다
        </h2>
        <RetryScatterViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            실패한 요청을 같은 대상에 다시 보내는 것이 request retry다. 일시적인 network 오류나 순간 과부하처럼 다시 보내면 될 만한 실패에 쓴다.
          </p>
          <p>
            문제는 실패 직후 client들이 한꺼번에 다시 보내면 이미 힘든 backend가 더 힘들어진다는 데 있다. Retry with backoff는 재시도 사이의 대기 시간을 시도할 때마다 점점 늘려 이를 줄인다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            대기 시간을 번번이 두 배로 늘리는 exponential backoff가 널리 쓰이고, 여기에 무작위 값(jitter)을 곱해 client들의 재시도 시점이 정확히 겹치지 않게 흩는다.
          </p>
        </div>
        <ExplainedFormula
          question="이미 n번 다시 시도했다면, 다음 재시도까지 얼마나 기다려야 backend에 덜 몰릴까?"
          idea="기본 대기 시간을 시도 횟수만큼 두 배씩 늘리되 상한을 두고, 그 값에 무작위 jitter를 곱해 client들의 재시도 시점을 흩는다."
          formula={String.raw`t_n=\min(t_{\max},\,t_0\cdot 2^{n})\cdot U(0,1)`}
          annotatedFormula={String.raw`t_n=\underbrace{\min(t_{\max},\,\overbrace{t_0\cdot 2^{n}}^{\text{시도마다 두 배씩 증가}})}_{\text{상한으로 자른 exponential backoff}}\cdot\underbrace{U(0,1)}_{\text{jitter}}`} mobileFormula={String.raw`\begin{gathered}t_n=\underbrace{\min(t_{\max},\,\overbrace{t_0\cdot 2^{n}}^{\substack{\text{시도마다}\\[2pt]\text{두 배씩 증가}}})}_{\substack{\text{상한으로 자른}\\[2pt]\text{exponential backoff}}}\\[8pt]\cdot\underbrace{U(0,1)}_{\text{jitter}}\end{gathered}`}
          operations={[
            { expression: String.raw`t_0\cdot 2^{n}`, annotation: ["기본 대기 시간을", "재시도 횟수 n만큼 두 배씩 늘린다."] },
            { expression: String.raw`\min(t_{\max}, \cdot)`, annotation: ["늘어난 값이 상한을 넘지 않게", "잘라낸다."] },
            { expression: String.raw`\cdot U(0,1)`, annotation: ["0과 1 사이 무작위 값을 곱해", "client들의 재시도 시점을 흩는다."] },
          ]}
          terms={[
            { symbol: "t_0", name: "기본 대기 시간", description: "첫 재시도 전에 기다리는 기준 시간." },
            { symbol: "n", name: "재시도 횟수", description: "지금까지 실패하고 다시 시도한 횟수. 첫 재시도 전에는 n=0이다." },
            { symbol: "t_{\\max}", name: "대기 시간 상한", description: "n이 커져도 더 늘지 않게 자르는 최댓값." },
            { symbol: "U(0,1)", name: "Jitter", description: "0과 1 사이에서 매번 새로 뽑는 무작위 값." },
          ]}
          assumptions={[
            "다시 시도할 만한 idempotent 요청이라고 가정한다. 이미 부수 효과가 났을 수 있는 요청은 따로 확인해야 한다.",
            "상한 t_max 없이 2^n만 계속 키우면 일부 요청이 지나치게 오래 기다리게 되므로 실무에서는 상한을 둔다.",
          ]}
          interpretation="t0=200ms, n=3(세 번 다시 시도하고 네 번째 재시도를 앞둔 때)이면 jitter를 곱하기 전 대기 시간은 1.6초다. Jitter를 곱하면 같은 때 실패한 client들의 재시도가 0~1.6초 사이로 흩어져 한순간에 다시 몰리지 않는다. 이 값은 뒤 절의 circuit breaker가 재시도 자체를 막기 전까지만 뜻이 있다."
        />
        <TermBreakdown
          title="다시 보낸다는 것과 언제 다시 보낼지"
          items={[
            { term: "Request Retry", description: "실패한 요청을 같은 대상에 다시 보내는 절차.", example: "connection reset으로 실패한 요청을 그대로 다시 전송.", boundary: "결제처럼 결과가 일부 이미 반영된 요청은 재시도가 중복 실행을 부를 수 있어 idempotency부터 확인해야 한다." },
            { term: "Retry with Backoff", description: "재시도 사이의 대기 시간을 시도마다 늘려 동시 재시도로 몰리는 것을 누그러뜨리는 정책.", example: "1번째 재시도는 0.2초, 2번째는 0.4초, 3번째는 0.8초 뒤에 시도.", boundary: "대기를 끝없이 늘리면 사용자에게는 응답이 안 오는 것과 다를 바 없으므로 상한과 최대 시도 횟수를 함께 둔다." },
          ]}
        />
      </section>

      <section id="circuit-breaker-health-check" data-teach-level="mechanism" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          실패가 이어지면 circuit breaker가 재시도 자체를 멈춘다
        </h2>
        <RateLimitingAndReliabilityPatternsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Backoff를 아무리 정교하게 짜도 backend가 아예 죽었다면 재시도는 성과 없이 시간과 자원만 쓴다. 그래서 circuit breaker는 실패가 거듭되면 뒤의 요청을 backend로 보내지 않고 곧바로 실패시킨다.
          </p>
          <p>
            Circuit breaker는 세 상태를 오간다. 평소에는 요청을 그대로 통과시키는 closed이고, 실패율이 임계값을 넘으면 모든 요청을 바로 실패시키는 open으로 바뀐다. 마지막 half-open은 일정 시간이 지난 뒤 시험 요청 하나만 통과시켜 보는 상태이다.
          </p>
          <p>
            Backend가 지금 요청을 처리할 수 있는지는 health check가 따로 확인한다. Half-open의 시험 요청과 달리 health check는 실제 트래픽과 상관없이 주기적으로 backend 상태만 묻는다.
          </p>
        </div>
        <AlgorithmBlock
          title="Closed·open·half-open 사이를 오가는 circuit breaker 상태 전이"
          input={["요청", "실패율 임계값", "open 유지 시간", "half-open 시험 요청 결과"]}
          steps={[
            { code: "state ← closed", note: "평소에는 요청을 backend로 그대로 통과시킨다." },
            { code: "on request: if state == open and now() - opened_at >= cooldown: state ← half_open", note: "일정 시간이 지나면 half-open으로 바꿔 시험을 준비한다." },
            { code: "if state == open: return fail_fast()", note: "Open이면 backend를 부르지 않고 곧바로 실패를 돌려준다." },
            { code: "if state == closed: result ← call(backend); update_failure_rate(result)", note: "Closed에서는 실제로 호출하고 실패율을 갱신한다." },
            { code: "if failure_rate >= threshold: state ← open; opened_at ← now()", note: "실패율이 임계값을 넘으면 open으로 바꾼다." },
            { code: "if state == half_open: probe ← call(backend)", note: "half-open에서는 시험 요청 하나만 통과시킨다." },
            { code: "if probe.success: state ← closed else: state ← open; opened_at ← now()", note: "시험이 성공하면 closed로 돌아가고, 실패하면 다시 open이 된다." },
          ]}
          output="현재 state와, 그 state에 따라 통과되거나 즉시 실패한 요청 결과"
          repeatUntil="다음 요청이 도착할 때마다 되풀이한다."
        />
        <div id="paper-fowler-circuit-breaker" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Martin Fowler · CircuitBreaker (bliki, 2014)"
            citeKey={1}
            href="https://martinfowler.com/bliki/CircuitBreaker.html"
          >
            보호할 함수 호출을 circuit breaker object로 감싸 실패를 지켜보다가, 실패가 임계값을 넘으면 뒤의 호출을 바로 실패시키는 패턴을 내놓는다. 단순한 실패 횟수 대신 “50% 실패율을 넘으면 차단”처럼 비율로 임계값을 잡는 더 정교한 방식도 가능하다고 설명한다. 이 글의 closed/open/half-open 세 상태 이름과 절차는 이 패턴을 일반화한 것이며, 특정 언어·라이브러리의 정확한 API를 정하지는 않는다.
          </CitationBlock>
        </div>
        <TermBreakdown
          title="반복 실패를 막는 장치와 상태 확인 장치"
          items={[
            { term: "Circuit Breaker", description: "실패가 거듭되면 뒤의 요청을 backend로 보내지 않고 바로 실패시키는 장치로, closed·open·half-open 세 상태를 오간다.", example: "실패율이 50%를 넘으면 open으로 바꿔 10초 동안 모든 요청을 바로 실패시킨다.", boundary: "임계값이 너무 낮으면 일시적인 실패에도 전체 트래픽이 막혀, backend가 회복 중인데도 fail-fast만 되풀이할 수 있다." },
            { term: "Health Check", description: "실제 트래픽과 상관없이 backend가 지금 요청을 처리할 수 있는 상태인지 주기적으로 확인하는 점검.", example: "5초마다 /health endpoint를 호출해 응답 여부를 확인.", boundary: "Health check를 통과해도 실제 트래픽 아래에서는 큐 지연 같은 다른 병목으로 실패할 수 있어, circuit breaker의 실패율 관측이 따로 필요하다." },
          ]}
        />
      </section>

      <section id="rate-limiting-algorithms" data-teach-level="mechanism" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Rate limiting은 무엇을 세느냐로 알고리즘이 갈린다
        </h2>
        <div className="not-prose my-6"><ShortExplainer spec={RL_LIMITS} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            일정 시간에 허용할 처리량에 상한을 두어 그 이상의 요청이 backend에 닿지 않게 막는 것이 rate limiting이다. 세는 대상에 따라 request rate limit(요청 수), token rate limit(LLM이 처리·생성한 token 수), concurrency limit(동시에 진행 중인 요청 수)의 셋으로 나뉜다.
          </p>
          <p>
            Request rate limit은 초당 요청 수를, token rate limit은 초당 소비·생성한 token 수를 센다. 요청 수가 같아도 요청마다 token 수가 크게 다른 LLM 서비스에서는 token rate limit이 부하를 더 정확히 가리킨다.
          </p>
        </div>
        <BucketCompareViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            이 상한을 실제로 구현하는 표준 알고리즘이 token bucket과 leaky bucket이다. Token bucket은 일정 속도로 token을 채우는 통에서 요청마다 token을 꺼내 쓰고, 통이 비면 요청을 막는다. Leaky bucket은 요청을 큐에 담아 정한 속도로만 흘려보내며, 큐가 넘치면 초과분을 버린다.
          </p>
        </div>
        <ExplainedFormula
          question="Token bucket은 초당 몇 개, 순간적으로 몇 개까지 요청을 받아 줄까?"
          idea="통에 초당 일정 속도로 token을 채우되 최대 용량은 넘지 않게 하고, 요청이 하나 오면 그 요청이 쓸 만큼 통에서 뺀다. 통이 비어 있으면 요청을 막는다."
          formula={String.raw`B(t)=\min\bigl(B_{\max},\,B(t-1)+r\bigr)-\,\mathbb 1[\text{요청 도착}]\cdot c`}
          annotatedFormula={String.raw`B(t)=\underbrace{\min\bigl(B_{\max},\,B(t-1)+\overbrace{r}^{\text{초당 refill rate}}\bigr)}_{\text{용량 상한 안에서 채움}}-\,\underbrace{\mathbb 1[\text{요청 도착}]\cdot c}_{\text{요청이 소비하는 token}}`} mobileFormula={String.raw`\begin{gathered}B(t)=\underbrace{\begin{gathered}\min\bigl(B_{\max},\\[8pt]B(t-1)+\overbrace{r}^{\substack{\text{초당}\\[2pt]\text{refill rate}}}\bigr)\end{gathered}}_{\text{용량 상한 안에서 채움}}\\[8pt]{}-\,\underbrace{\mathbb 1[\text{요청 도착}]\cdot c}_{\text{요청이 소비하는 token}}\end{gathered}`}
          operations={[
            { expression: String.raw`B(t-1)+r`, annotation: ["직전 남은 token에", "초당 refill rate만큼 더한다."] },
            { expression: String.raw`\min(B_{\max}, \cdot)`, annotation: ["더한 값이 통의 최대 용량(burst capacity)을", "넘지 않게 자른다."] },
            { expression: String.raw`-\,\mathbb 1[\text{요청 도착}]\cdot c`, annotation: ["요청이 도착했으면", "그 요청이 쓰는 만큼 token을 뺀다."] },
          ]}
          terms={[
            { symbol: "B(t)", name: "시각 t의 남은 token", description: "지금 통에 남아 있는 token 수." },
            { symbol: "r", name: "Refill rate", description: "초당 통에 채워지는 token 수." },
            { symbol: "B_{\\max}", name: "Burst capacity", description: "통에 담을 수 있는 최대 token 수로, 순간에 허용할 최대 요청량을 정한다." },
            { symbol: "c", name: "요청 비용", description: "요청 하나가 쓰는 token 수." },
          ]}
          assumptions={[
            "요청 비용 c가 요청마다 고정이거나 미리 계산할 수 있다고 가정한다. LLM에서는 실제 token 수를 요청 전에 정확히 알기 어려워 추정치를 쓴다.",
            "통이 비면 요청을 막는다고 가정하지만, 막지 않고 기다리게 하는 변형(leaky bucket에 가까운 동작)도 가능하다.",
          ]}
          interpretation="r=10, B_max=30이면 평소에는 초당 10개까지만 받지만 통이 가득 차 있을 때는 순간적으로 30개까지 burst를 허용한다. B_max를 r과 같게 두면(통에 한 주기 분량만 담기면) 순간적인 몰림을 전혀 받지 않는 엄격한 rate limiting이 된다."
        />
        <div id="paper-rfc2697-token-bucket" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="RFC 2697 · A Single Rate Three Color Marker (IETF)"
            citeKey={2}
            href="https://www.rfc-editor.org/rfc/rfc2697"
          >
            공통 속도(CIR)를 함께 쓰는 token bucket 두 개(C, E)로 트래픽에 표시를 붙이는 방법을 정의한다. 두 bucket은 committed burst size(CBS)·excess burst size(EBS)까지 차 있다가 도착한 패킷 크기만큼 token을 빼는 방식으로 순간 burst 허용량과 평균 속도를 함께 표현한다. 네트워크 트래픽 관리 맥락의 marker 정의이며, 이 글의 request/token rate limit이 이 RFC의 색상 분류 규칙을 그대로 따른다는 뜻은 아니다.
          </CitationBlock>
        </div>
        <div id="paper-nginx-leaky-bucket" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="nginx · ngx_http_limit_req_module (공식 문서)"
            citeKey={3}
            href="https://nginx.org/en/docs/http/ngx_http_limit_req_module.html"
          >
            IP 같은 key별 요청 처리 속도를 “leaky bucket” 방식으로 제한한다고 명시하고, 초당 평균 허용 속도(rate)와 그 속도를 넘는 요청을 큐에 쌓아 둘 수 있는 최대 burst 크기를 함께 정하는 방법을 보여 준다. Burst를 넘는 요청은 늦어지거나 바로 오류로 끝난다.
          </CitationBlock>
        </div>
        <ConcurrencyPileViz />
        <ProgressiveDetail
          title="Concurrency limit은 rate limit과 무엇이 다를까"
          preview="Rate limit은 '초당 몇 건'을, concurrency limit은 '지금 동시에 진행 중인 요청이 몇 건'인지를 센다. 요청 하나가 오래 걸리는 LLM 서비스에서는 이 차이가 크다."
        >
          <p>
            초당 요청 수가 낮아도 요청 하나가 수십 초씩 걸리면 동시에 진행 중인 요청은 계속 쌓일 수 있다. Concurrency limit은 이 동시 진행 건수에 상한을 둬 rate limit만으로는 못 막는 자원 고갈을 막는다. 두 제한은 보는 신호가 달라 함께 쓰는 일이 많다.
          </p>
        </ProgressiveDetail>
        <TermBreakdown
          title="무엇을 세는가로 나눈 rate limit과 그 구현 알고리즘"
          items={[
            { term: "Rate Limiting", description: "일정 시간에 허용할 처리량에 상한을 두어 그 이상의 요청이 backend에 닿지 않게 막는 절차.", example: "초당 100건까지만 허용하고 초과분은 거절.", boundary: "요청 수·token 수·동시 진행 건수 가운데 무엇을 세느냐에 따라 실제로 막는 부하가 달라진다." },
            { term: "Request Rate Limit", description: "일정 시간에 허용할 요청 수에 상한을 두는 rate limiting.", example: "IP당 초당 10건.", boundary: "요청마다 처리 비용(token 수)이 크게 다르면 요청 수만으로는 실제 부하를 제대로 담지 못한다." },
            { term: "Token Rate Limit", description: "일정 시간에 허용할 input/output token 수에 상한을 두는 rate limiting.", example: "tenant당 분당 100,000 token.", boundary: "요청 전에는 실제 output token 수를 정확히 몰라 추정치로 한도를 관리해야 한다." },
            { term: "Concurrency Limit", description: "동시에 진행 중인 요청 수 자체에 상한을 두는 제한.", example: "backend당 동시 진행 요청 200건까지 허용.", boundary: "요청이 오래 걸리는 서비스에서는 rate limit이 낮아도 concurrency가 계속 쌓일 수 있어 따로 관리해야 한다." },
            { term: "Token Bucket", description: "일정 속도로 token을 채우는 통에서 요청마다 필요한 token을 꺼내 쓰고 통이 비면 막는 rate limiting 알고리즘.", example: "초당 10개 refill, 최대 30개 burst capacity.", boundary: "통이 가득 차 있으면 burst capacity만큼 짧은 시간에 몰린 요청을 그대로 받는다." },
            { term: "Leaky Bucket", description: "요청을 큐에 담아 정한 속도로만 흘려보내고, 큐가 넘치면 초과분을 버리거나 늦추는 rate limiting 알고리즘.", example: "초당 1건 처리, burst 5건까지는 큐에서 대기, 그 이상은 오류로 종료.", boundary: "Token bucket과 달리 나가는 속도가 정해져 있어 순간적으로 몰린 요청도 결국 일정한 속도로만 처리된다." },
          ]}
        />
      </section>

      <section id="token-reservation" data-teach-level="mechanism" data-calculation-explained className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Token 한도는 요청을 받을 때 최대치로 잡고, 끝난 뒤 실제 사용량으로 정산한다
        </h2>
        <TpmReservationViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Token rate limit이 어려운 것은 요청이 도착할 때 output token 수를 모르기 때문이다. 입력은 바로 셀 수 있지만 출력은 생성이 끝나야 정해진다. 그래서 한도 검사는 요청을 받는 순간의 추정치로 하고, 실제 사용량은 끝난 뒤에야 안다.
          </p>
          <p>
            Azure OpenAI 문서가 이 구조를 그대로 적어 둔다. TPM 한도는 요청을 받는 시점에 그 요청이 처리할 것으로 추정한 최대 token 수로 계산하며, 처리가 끝난 뒤 세는 과금 token과는 다른 값이다. 추정에는 prompt, max_tokens, best_of가 들어가고, 이 추정치가 분마다 초기화되는 누적 counter에 더해진다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            문서의 예처럼 분당 240,000 token 한도를 두면, prompt 1,000 token에 max_tokens 4,000인 요청은 5,000으로 잡히므로 분당 48건에서 한도가 찬다.
          </p>
          <p>
            실제 출력이 200 token이면 과금 token은 요청마다 1,200이고 48건을 합쳐도 57,600이다. 한도의 24%만 썼는데 다음 요청은 429를 받는 것이다. Max_tokens를 300으로 줄이면 요청마다 1,300이라 184건까지 받는다. 문서가 max_tokens를 필요한 만큼만 두라고 권하는 이유가 여기에 있다.
          </p>
        </div>
        <CalculationWalkthrough
          title="최대치 예약과 실제 사용량"
          question="분당 240,000 token 한도에서 요청을 몇 건 받을 수 있을까?"
          scope="Prompt 1,000 token에 실제 출력 200 token인 요청만 들어온다고 하자. Azure 문서의 문자 수 기반 근사 오차는 넣지 않았다."
          steps={[
            { label: "받을 때 잡는 양", expression: "1,000 + max_tokens 4,000", result: "5,000 token", reason: "도착 시점에는 출력이 얼마나 나올지 모르니 상한으로 센다." },
            { label: "정산 없이 받는 건수", expression: "⌊240,000 ÷ 5,000⌋", result: "분당 48건", reason: "counter가 분마다 초기화될 때까지 예약이 그대로 남는다." },
            { label: "그 48건의 실제 사용량", expression: "48 × (1,000 + 200)", result: "57,600 token, 한도의 24%", reason: "과금은 처리가 끝난 뒤 실제 token으로 센다." },
            { label: "끝날 때 돌려주는 경우", expression: "⌊(240,000 − 4 × 5,000) ÷ 1,200⌋ + 4", result: "분당 약 187건", reason: "늘 4건이 진행 중이어서 그 몫만 최대치로 묶이고, 끝난 요청은 실제 1,200만 남는다." },
          ]}
          conclusion="최대치 예약은 한도를 넘지 않게 지켜 주지만, 정산하지 않으면 실제 용량의 4분의 1만 쓴다."
          caveats={["진행 중 4건은 설명용 가정이다.", "마지막 줄의 정산은 이 글이 제안하는 설계이며 Azure 문서는 정산을 적지 않는다."]}
        />
        <SettlementPathViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            이 손해를 줄이는 설계가 예약 뒤 정산이다. 요청을 받을 때 5,000을 bucket에서 빼 두었다가, 끝나면 실제 1,200과의 차이 3,800을 돌려준다. 요청이 몇 초 만에 끝난다면 어느 한 시점에 최대치로 묶이는 양은 진행 중인 요청의 몫뿐이다. 끝나지 않은 요청은 여전히 최대치로 잡혀 있으니 이 방식도 한도를 넘지 않는다.
          </p>
          <p>
            정산이 어긋나는 길은 둘이다. 돌려주지 않으면 위의 48건처럼 실제보다 일찍 막힌다. 거꾸로 예약 없이 끝난 뒤에만 빼면, 동시에 들어온 긴 요청들이 아직 아무것도 빼지 않은 채 한꺼번에 통과해 한도를 넘는다. 연결이 끊긴 요청은 그때까지 만든 token으로 정산해야 예약이 새지 않는다.
          </p>
          <p>
            정산에 쓰는 token 수는 엔진이 실제로 센 값이어야 한다. Azure 문서도 rate limit의 추정은 일부를 문자 수에 기댄 근사라 정확한 token 수보다 먼저 막힐 수 있고, 과금 token 계산과 같지 않다고 적어 둔다.
          </p>
          <p>
            Gateway의 tokenizer가 엔진과 다르면 두 숫자가 계속 어긋나며, 그 까닭은{" "} <Link to="/cs/ai/onprem-k8s-inference-platform#two-level-scheduling">선택기와 엔진의 tokenizer 불일치</Link>에서 볼 수 있다. 그래서 rate limit counter는 과금 장부로 쓰지 않고, 과금은 끝난 뒤의 usage로 따로 센다.
          </p>
        </div>
        <div id="paper-azure-openai-tpm" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Microsoft Learn · Manage Azure OpenAI in Microsoft Foundry Models quota · Understanding rate limits (2026-05-04)"
            citeKey={4}
            href="https://learn.microsoft.com/en-us/azure/foundry-classic/openai/how-to/quota"
          >
            <q> TPM rate limits are based on the maximum number of tokens that are estimated to be processed by a request at the time the request is received. </q>{" "} 같은 절은 이 추정이 처리 완료 뒤 세는 과금 token과 다르고, prompt·max_tokens·best_of를 포함하며, 분마다 초기화되는 누적 counter에 더해진다고 설명한다. 끝난 뒤 돌려주는 정산은 이 문서에 없다.
          </CitationBlock>
        </div>
      </section>

      <section id="load-shedding-and-admission" data-teach-level="failure" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Load shedding은 넘친 뒤에, admission policy는 문 앞에서 거른다
        </h2>
        <div className="not-prose my-6"><ShortExplainer spec={RL_SHED} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Rate limit을 걸어도 트래픽이 갑자기 치솟거나 backend 성능이 떨어지면 감당 범위를 넘을 수 있다. 이때 일부 요청을 일부러 거절해 나머지라도 제대로 처리되게 지키는 것이 load shedding이다.
          </p>
          <p>
            무엇부터 거절할지는 admission policy가 정한다. 유료 tenant보다 무료 tenant의 요청을 먼저 거절하거나, 큐에서 오래 기다린 요청보다 방금 온 요청을 먼저 거절하는 식이다.
          </p>
          <p>
            <Link to="/cs/ai/vllm-serving#overview">vLLM 서빙</Link> 글의 GPU 안 admission control은 GPU 스케줄러가 이미 받아들인 요청 가운데 무엇을 실행에 올릴지를 KV memory·동시 sequence 수를 보고 정하는 일이다. 여기서 말하는 admission policy는 그보다 앞선 문 앞, 곧 요청이 스케줄러에 들어가기도 전에 통째로 받을지 거절할지를 정하는 자리다.
          </p>
        </div>
        <PriorityAdmissionViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            LLM 서빙에서는 요청에 등급을 미리 붙여 두면 이 순서를 기계적으로 정할 수 있다. llm-d의 InferenceObjective는 요청마다 정수 priority를 붙이는데, 값이 클수록 중요하고 음수도 허용한다. 자원이 모자라 요청이 대기하면 높은 priority를 늘 먼저 내보내고, 공정성은 같은 priority 안에서만 맞춘다.
          </p>
          <p>
            음수 priority는 버려도 되는 요청이다. 선택기의 admission 코드는 pool 포화도가 1.0 이상이면 음수 priority 요청을 바로 거절하고, 0 이상인 요청은 이 검사를 건너뛴다. EnableEviction을 켜면 높은 priority 요청이 포화에 막혔을 때 이미 실행 중인 음수 priority 요청을 끊어 자리를 되찾는다. 이 설정은 기본값이 꺼짐이다.
          </p>
        </div>
        <DegradationOrderViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            이 장치로 저하 순서를 세 단계로 만들 수 있다. (가정) 몇 시간 늦어도 되는 일괄 요약 작업에는 음수를 주어 포화 때 가장 먼저 버리거나 끊는다. 그래도 넘치면 작은 모델로 낮춰도 된다고 미리 동의한 요청을 작은 모델 묶음으로 돌린다. 0 이상의 대화형 요청은 맨 마지막에 거절한다. 둘째 단계에는 사전 동의와 품질 기준이 있어야 하며, 동의 없이 몰래 낮추면 저하가 아니라 품질 위반이다.
          </p>
          <p>
            거절당한 클라이언트가 곧바로 다시 보내면 포화가 풀리지 않는다. 거절 응답에 다시 시도할 시점을 알려 주고 클라이언트는{" "} <Link to="/cs/ai/rate-limiting-and-reliability-patterns#retry-backoff">지수 backoff</Link>로 간격을 벌려야 버린 효과가 남는다.
          </p>
        </div>
        <div id="paper-llm-d-priority" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="llm-d-router 907c5fe8 · apix/v1/inferenceobjective_types.go · pkg/epp/requestcontrol/admission.go (2026-10-13)"
            citeKey={5}
            href="https://github.com/llm-d/llm-d-router/blob/907c5fe84769a8f8e80ece112fd419dc6313453e/apix/v1/inferenceobjective_types.go"
          >
            <q>The higher the value, the more critical the request is; negative values _are_ allowed.</q> Admission 코드는 priority &lt; 0을 sheddable로 보고 포화도 1.0 이상에서 거절하며, 음수가 아닌 요청은 포화 검사를 건너뛴다. EnableEviction(기본 false)은 포화에 막힌 높은 priority를 위해 실행 중인 음수 priority 요청을 끊을 수 있게 한다.
          </CitationBlock>
        </div>
        <TermBreakdown
          title="넘친 뒤 버리는 것과 문 앞에서 거르는 규칙"
          items={[
            { term: "Load Shedding", description: "시스템이 감당 범위를 넘었을 때 일부 요청을 일부러 거절해 나머지 요청의 정상 처리를 지키는 절차.", example: "queue depth가 상한을 넘으면 신규 요청의 10%를 즉시 거절.", boundary: "무엇을 먼저 버릴지 정해 두지 않으면 중요한 요청과 사소한 요청을 마구잡이로 함께 버리게 된다." },
            { term: "Admission Policy", description: "load shedding이 켜졌을 때 어떤 요청부터 거절할지 정하는 규칙.", example: "유료 tenant 요청을 무료 tenant보다 우선 수락.", boundary: "요청이 GPU 스케줄러에 들어가기 전 단계의 규칙이며, 스케줄러 안의 memory·sequence 기준 admission과는 층이 다르다." },
          ]}
        />
      </section>

      <section id="graceful-degradation-and-failover" data-teach-level="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Reliability는 HA·fault tolerance·failover가 함께 만들어 내는 결과다
        </h2>
        <FailoverDegradeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            시스템이 요구된 조건에서 계속 올바르게 움직이는 정도가 reliability이고, 이것이 최상위 목표다. 이 목표를 그 자체로 구현하는 방법은 없다. 앞 절들의 retry, circuit breaker, rate limiting과 지금부터 볼 HA, fault tolerance, graceful degradation, failover가 함께 쌓여 만들어 내는 결과다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            High availability(HA)는 중복 구성을 두어 구성 요소 하나가 죽어도 서비스 전체가 계속 응답하게 만드는 목표이고, fault tolerance는 장애가 나도 시스템이 계속 정상으로 움직이는 능력이다. 이 둘을 실제로 이루는 절차가 failover로, 주 구성 요소가 죽으면 대기하던 예비로 트래픽을 옮긴다.
          </p>
          <p>
            Failover로도 전체 기능을 지킬 수 없을 때 일부 기능을 줄여서라도 서비스를 완전히 멈추지 않는 방식이 graceful degradation이다. 추천 기능이 죽으면 개인화 추천 대신 인기 항목 목록을 보여 주듯, 전부 아니면 전무가 아니라 품질을 낮춰서라도 계속 응답한다.
          </p>
        </div>
        <TermBreakdown
          title="최상위 목표와 그것을 달성하는 수단"
          description="Reliability라는 목표를 HA·fault tolerance가 정의하고, failover·graceful degradation이 실제로 구현한다."
          items={[
            { term: "Reliability", description: "시스템이 요구된 조건에서 계속 올바르게 움직이는 정도를 가리키는 최상위 목표.", example: "1년 중 서비스가 정상 응답한 시간의 비율로 측정.", boundary: "Reliability는 측정 대상이지 구현 기법 하나가 아니어서, 아래 개념들이 이를 이루는 구체적인 수단이다." },
            { term: "High Availability (HA)", description: "중복 구성을 두어 구성 요소 하나가 죽어도 서비스 전체가 계속 응답하게 만드는 목표.", example: "같은 역할의 서버 3대를 다른 가용 영역에 배치.", boundary: "중복해 두기만 하고 장애 때 트래픽을 옮기는 절차(failover)가 없으면 자동으로 복구되지 않는다." },
            { term: "Fault Tolerance", description: "구성 요소 일부에 장애가 나도 시스템이 계속 정상으로 움직이는 능력.", example: "GPU 한 대가 죽어도 나머지 GPU로 요청을 계속 처리.", boundary: "장애를 견디는 일과, 그 상태에서 품질을 낮춰서라도 응답을 잇는 일은 별개이며 뒤쪽은 graceful degradation의 영역이다." },
            { term: "Failover", description: "주 구성 요소가 죽으면 대기하던 예비 구성 요소로 트래픽을 옮기는 절차.", example: "주 데이터센터 장애 시 대기 데이터센터로 트래픽 전환.", boundary: "전환에도 시간이 걸리므로(전환 지연) 그 사이의 요청은 여전히 실패할 수 있다." },
            { term: "Graceful Degradation", description: "전체 기능을 지킬 수 없을 때 일부 기능을 줄여서라도 서비스를 완전히 멈추지 않는 방식.", example: "개인화 추천이 죽으면 인기 항목 목록으로 대체.", boundary: "무엇을 줄일지 미리 정해 두지 않으면 장애가 난 순간 임기응변이 되어 예측할 수 있는 저하가 되지 않는다." },
          ]}
        />
      </section>
      <LlmOperationsPathMapReturn current="reliability" />
    </div>
  );
}
