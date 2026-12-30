import ShortExplainer from "@/components/viz/ShortExplainer";
import { GATEWAY_FLOW_SHORT } from "./viz/gateway.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import GatewayPolicyViz from "./viz/GatewayPolicyViz";
import RetryBoundaryViz from "./viz/RetryBoundaryViz";
import RetryAmplificationViz from "./viz/RetryAmplificationViz";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";

const contractRows = [
  ["Capability", "context length · streaming · tools · structured output"],
  ["Policy", "tenant quota · budget · data region · retention"],
  ["Runtime", "healthy · ready · queue pressure · concurrency"],
  [
    "Provenance",
    "requested alias · selected deployment · attempt · fallback reason",
  ],
] as const;

export default function LiteLLMGateway({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="litellm-gateway" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        게이트웨이에서 요청을 어떻게 처리할지 정한다
      </h2>

      <ShortExplainer spec={GATEWAY_FLOW_SHORT} />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          LiteLLM Proxy 같은 gateway는 여러 provider의 요청을 OpenAI-compatible interface로 맞추고 virtual key, budget, routing, retry와 fallback을 한곳에서 건다.</p>
        <p className="leading-8">
          다만 schema가 같다고 model의 behavior까지 같아지지는 않는다. 긴 context를 받는 model이 tool schema를 지원하지 않기도 하고, fallback 후보가 다른 region에서 data를 처리하기도 한다.
        </p>
        <p className="leading-8">
          그래서 model alias에는 가격순 후보 목록 대신 <em>호환성 계약</em>을 묶어 둔다. context 길이와 tool 지원부터 시작해 output schema와 region까지, 조건을 못 맞추는 backend는 먼저 빠지는 것이다. route는 그렇게 남은 후보를 놓고 누가 건강하고 덜 밀렸으며 싼지를 따져 고른다. 순서를 뒤집으면 싸거나 한가한 model을 골라 놓고 정작 요청은 처리하지 못하는 일이 생긴다.
        </p>
      </div>

      <div className="not-prose mb-4">
        <CodeViewButton
          label="LiteLLM Router._pre_call_checks()"
          onClick={() => onCodeRef("pre-call-checks", codeRefs["pre-call-checks"])}
        />
      </div>

      <GatewayPolicyViz />

      <figure data-viz="gateway-routing-contract-ledger" className="not-prose my-10 overflow-hidden rounded-xl border border-border/70 bg-card">
        <figcaption className="border-b bg-muted/20 px-5 py-5 sm:px-7">
          <p className="text-xs font-bold text-primary">ELIGIBILITY BEFORE RANKING</p>
          <h3 className="mt-2 text-lg font-bold tracking-tight sm:text-xl">후보 모델을 비교하기 전에 네 가지 필수 조건부터 확인한다</h3>
        </figcaption>
        <div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-7">
          {contractRows.map(([name, value], index) => (
            <article key={name} className="min-w-0 rounded-lg border bg-background p-5">
              <div className="flex items-center justify-between gap-3">
                <strong>{name}</strong>
                <span className="font-mono text-xs font-bold text-primary">0{index + 1}</span>
              </div>
              <p className="mt-3 break-words text-sm leading-6 text-muted-foreground">{value}</p>
            </article>
          ))}
        </div>
      </figure>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>재시도 횟수를 정하기 전에 전체 요청의 마감 시간을 한곳에서 관리한다</h3>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          Client, gateway, provider SDK가 저마다 세 번씩 재시도하면 장애 중 backend 부하는 곱으로 불어난다. 앞선 시도가 이미 오래 기다렸다면 마지막 시도가 성공해도 사용자의 deadline은 지나 있다. 그래서 전체 deadline은 최상위 계층이 쥐고, 아래 계층에는 남은 시간과 허용 시도 수를 넘기는 편이 안전하다.
        </p>
      </div>

      <RetryAmplificationViz />

      <ExplainedFormula
        question="현재 시점에서 한 번 더 시도할 시간이 남았는가?"
        idea={
          <>
            전체 deadline에서 이미 쓴 시간을 뺀 나머지 안에 다음 시도의 backoff·실행·응답 전달이 다 들어갈 때만 다시 시도한다. 예상값 대신 보수적인 percentile을 써야 tail latency가 가려지지 않는다.
          </>
        }
        formula={String.raw`\begin{aligned}
D_{\mathrm{remain}}&=D_{\mathrm{total}}-T_{\mathrm{elapsed}}\\
T_{\mathrm{backoff}}+\widehat T_{\mathrm{attempt}}&<D_{\mathrm{remain}}
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
\underbrace{D_{\mathrm{remain}}}_{\text{남은 시도 시간}}&=\underbrace{D_{\mathrm{total}}-T_{\mathrm{elapsed}}}_{\text{deadline에서 쓴 시간 차감}}\\
\underbrace{T_{\mathrm{backoff}}+\widehat T_{\mathrm{attempt}}}_{\text{다음 시도 예상 소요}}&<D_{\mathrm{remain}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\underbrace{D_{\mathrm{remain}}}_{\substack{\text{남은 시도}\\[2pt]\text{시간}}}=\underbrace{D_{\mathrm{total}}-T_{\mathrm{elapsed}}}_{\substack{\text{deadline에서}\\[2pt]\text{쓴 시간 차감}}}\\[12pt]\underbrace{T_{\mathrm{backoff}}+\widehat T_{\mathrm{attempt}}}_{\substack{\text{다음 시도}\\[2pt]\text{예상 소요}}}<D_{\mathrm{remain}}\end{gathered}`}
        operations={[
          { expression: String.raw`D_{\mathrm{total}}-T_{\mathrm{elapsed}}`, annotation: ["사용자 end-to-end deadline에서 인증·queue·","이전 attempt까지 이미 쓴 시간을 뺀 나머지다."] },
          { expression: String.raw`T_{\mathrm{backoff}}+\widehat T_{\mathrm{attempt}}`, annotation: ["jitter 포함 backoff 대기와 선택한 backend의","예상 connect·TTFT를 더한 다음 시도 비용이다.","남은 시간에 못 들어오면 fail-fast한다"] },
        ]}
        terms={[
          {
            symbol: "D_{\\mathrm{total}}",
            name: "전체 deadline",
            description: "사용자 요청에 허용된 end-to-end 최대 시간이다.",
          },
          {
            symbol: "T_{\\mathrm{elapsed}}",
            name: "소진한 시간",
            description:
              "인증·queue·이전 attempt까지 합쳐 지금까지 쓴 시간이다.",
          },
          {
            symbol: "T_{\\mathrm{backoff}}",
            name: "재시도 대기",
            description:
              "jitter를 넣은 backoff라서 retry가 한꺼번에 몰리는 것을 누그러뜨린다.",
          },
          {
            symbol: "\\widehat T_{\\mathrm{attempt}}",
            name: "다음 시도 예산",
            description:
              "고른 backend에서 예상되는 connect·TTFT 또는 completion 시간이다.",
          },
        ]}
        assumptions={[
          "이 부등식은 시간이 충분한지만 가리므로, 요청이 idempotent한지는 따로 확인해야 한다.",
          "Gateway와 provider SDK 가운데 한 계층만 retry owner가 되게 설정한다.",
        ]}
        interpretation="retry budget은 고정된 횟수가 아니라 남은 end-to-end 시간과 실행 안전성을 함께 보는 정책이다. 시간이 없으면 빨리 실패시키거나 계약을 만족하는 fallback으로 넘어가는 편이 낫다."
      />
      <div className="not-prose my-4">
        <CodeViewButton
          label="LiteLLM get_num_retries_from_retry_policy()"
          onClick={() => onCodeRef("retry-policy", codeRefs["retry-policy"])}
        />
      </div>

      <ExplainedFormula
        question="평균 backend 시도 수가 늘면 실제 부하는 얼마나 증폭되는가?"
        idea={
          <>
            Client request 하나가 backend를 평균 몇 번 부르는지 세면 장애 중의 실제 arrival rate를 간단히 어림할 수 있다. 여러 계층이 재시도한다면 그 시도가 모두 이 기댓값에 들어간다.
          </>
        }
        formula={String.raw`\lambda_{\mathrm{backend}}=\lambda_{\mathrm{client}}\,\mathbb E[A]`}
        annotatedFormula={String.raw`\underbrace{\lambda_{\mathrm{backend}}}_{\text{runtime이 받는 요청률}}=\underbrace{\lambda_{\mathrm{client}}}_{\text{gateway 유입률}}\,\underbrace{\mathbb E[A]}_{\text{요청당 평균 시도 수}}`} mobileFormula={String.raw`\begin{gathered}\underbrace{\lambda_{\mathrm{backend}}}_{\text{runtime이 받는 요청률}}\\[8pt]=\underbrace{\lambda_{\mathrm{client}}}_{\substack{\text{gateway}\\[2pt]\text{유입률}}}\quad\underbrace{\mathbb E[A]}_{\substack{\text{요청당 평균}\\[2pt]\text{시도 수}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\lambda_{\mathrm{client}}\,\mathbb E[A]`, annotation: ["gateway로 들어온 요청률에 요청 하나가 만든","평균 backend 시도 수(첫 시도 포함)를 곱한다.","평균 1.4회면 backend 호출이 40% 많다"] },
        ]}
        terms={[
          {
            symbol: "\\lambda_{\\mathrm{client}}",
            name: "client arrival rate",
            description: "Gateway 경계에 들어오는 원래 요청률이다.",
          },
          {
            symbol: "A",
            name: "attempt 수",
            description:
              "첫 시도까지 넣어 client request 하나가 만든 backend 호출 횟수다.",
          },
          {
            symbol: "\\lambda_{\\mathrm{backend}}",
            name: "backend arrival rate",
            description:
              "Retry와 fallback을 거쳐 runtime들이 실제로 받는 총 요청률이다.",
          },
        ]}
        assumptions={[
          "장기 평균끼리, 또는 같은 관측 window의 rate끼리 비교한다.",
          "Fan-out tool call처럼 원래 여러 호출을 만드는 workflow는 retry와 다른 dimension으로 기록한다.",
        ]}
        interpretation="평균 시도가 1.4회면 backend는 client traffic보다 40% 많은 호출을 받는다. 이 증폭을 못 본 채 queue threshold만 만지면 retry storm이 capacity 부족처럼 보일 수 있다."
      />

      <RetryBoundaryViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>응답을 전송하거나 도구로 외부 상태를 바꾼 뒤에도 재시도할 수 있을까?</h3>
        <p className="leading-8">
          연결이 아예 맺어지지 않았다고 확인되면 다시 보내기 쉽다. stream 일부가 이미 client에 갔거나 tool이 결제를 실행했을지도 모른다면, 같은 prompt를 다시 보내는 순간 출력이나 작업이 중복된다. 이때는 idempotency key와 tool execution ledger로 완료 여부부터 확인하고, 확인할 수 없으면 자동 retry 대신 결과가 불확실하다고 분명히 돌려줘야 한다.
        </p>
        <p className="leading-8">
          운영 로그에는 alias만 남기지 말고 실제 deployment, provider request ID, attempt 번호, fallback 이유, prompt/output token, finish reason을 같은 trace에 묶는다. 그래야 비용이 급증한 까닭이 긴 output인지 반복 시도인지 더 비싼 fallback인지 되짚을 수 있다.
        </p>
      </div>
    </section>
  );
}
