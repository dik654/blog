import ShortExplainer from "@/components/viz/ShortExplainer";
import { API_CONTRACT } from "./viz/section-flows.shorts";
import FormatConversionViz from "./viz/FormatConversionViz";
import { CitationBlock } from "@/components/ui/citation";

const compatibilityAxes = [
  ["Request", "role·content block·tool schema·model option"],
  ["Stream", "event family·call identity·ordering·terminal state"],
  ["Error", "status·provider code·retryability·request ID"],
  ["Usage", "input·output·reasoning·cached token semantics"],
] as const;

export default function OpenAICompat() {
  return (
    <section id="openai-compat" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        OpenAI-compatible은 URL 모양이 아니라 contract test로 확인한다
      </h2>
      <div className="not-prose mb-8"><ShortExplainer spec={API_CONTRACT} /></div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          OpenAI와 비슷한 endpoint와 JSON을 내놓는 provider는 많지만, 같은 base URL 모양을 쓴다고 role, tool call delta, structured output, usage까지 같은 것은 아니다. Chat Completions 계열과 Responses API 계열은 event model도 달라서, 느슨한 parser 하나에 다 넣지 않는 편이 낫다.
        </p>
        <p className="leading-7">
          adapter는 provider-neutral semantic model에서 각 API family로 바로 옮긴다. Anthropic payload를 OpenAI JSON으로 먼저 바꿨다가 다시 내부 형식으로 되돌리는 pairwise conversion은 뜻을 더 잃고 분기 수도 늘린다.
        </p>

        <div className="not-prose my-8">
          <FormatConversionViz />
        </div>

        <div id="paper-claw-openai-compat-source" className="scroll-mt-24">
          <CitationBlock
            source="Claw Code OpenAI-compatible adapter @ b71afdd"
            href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/api/src/providers/openai_compat.rs"
            citeKey={3}
            type="code"
          >
            <p>
              <strong>문제:</strong> OpenAI와 비슷한 Chat Completions wire format을 쓰는 여러 endpoint를 공통 event로 내린다. <strong>기여:</strong> pinned source는 provider profile, request 변환, chunk state, retry 경로를 구현한다.
            </p>
            <p>
              <strong>전제:</strong> commit·provider·model·base URL·fixture를 고정한다. <strong>근거 범위:</strong> 이 source가 명시적으로 parse하는 field와 test다.
            </p>
            <p>
              <strong>일반화 금지:</strong> OpenAI-compatible 표기가 Responses API·reasoning·tool delta·usage의 뜻이 완전히 같다고 인증해 주지는 않는다.
            </p>
          </CitationBlock>
        </div>
      </div>

      <div className="not-prose my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {compatibilityAxes.map(([title, body]) => (
          <article
            key={title}
            className="min-w-0 rounded-lg border border-border/70 bg-card p-4"
          >
            <h4 className="text-sm font-bold text-foreground">{title}</h4>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              {body}
            </p>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3 className="text-xl font-semibold mt-8 mb-3">
          공통분모보다 넓은 provider-neutral model
        </h3>
        <p className="leading-7">
          text만 남긴 최소 공통분모로 만들면 thinking, refusal, citation, image, tool result 같은 뜻이 사라진다. 내부 content item을 tagged union으로 두고 source-specific metadata를 보존해 두면, 지원하는 provider에서는 그대로 round-trip하고 지원하지 않는 곳에서는 capability error나 설정해 둔 fallback을 분명히 고를 수 있다.
        </p>
        <p className="leading-7">
          system과 developer role, assistant tool call, tool result를 잇는 ID도 API family마다 다르다. role 문자열만 바꿔 끼우지 말고 instruction hierarchy와 call correlation이라는 뜻을 기준으로 옮긴다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          Responses와 Chat Completions stream을 분리한다
        </h3>
        <p className="leading-7">
          Responses API는 typed event, output item identity, sequence number를 쓰고 function argument의 delta event와 done event를 구분한다. Chat Completions 호환 server는 choices 안의 delta와 finish reason을 쓰는 경우가 많다. profile이 고른 parser만 켜고, event family가 섞이면 protocol error로 처리한다.
        </p>
        <p className="leading-7">
          tool argument는 item ID나 call ID별로 조립해 done event에서 JSON과 schema를 검증한다. OpenAI Responses API의 현재 streaming event는{" "}
          <a
            href="https://platform.openai.com/docs/api-reference/responses-streaming"
            target="_blank"
            rel="noreferrer"
          >
            공식 API reference
          </a>
          에서 바로 확인할 수 있다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          관측한 사실로만 채우는 capability profile
        </h3>
        <p className="leading-7">
          provider 이름만 보고 지원 feature를 하드코딩하면 model·region·API version이 바뀌는 순간 틀린다. profile에는 API family, model, endpoint version, 지원하는 content·tool·stream feature와 확인한 날짜를 적고, startup probe나 staging contract test로 검증한다.
        </p>
        <p className="leading-7">
          provider가 field를 무시해도 성공 응답만 보고는 알아채기 어렵다. strict structured output, parallel tool call, usage timing, unknown event, mid-stream error를 fixture로 두고 기대하는 내부 event 순서와 비교한다.
        </p>
        <p className="leading-7">
          fixture에는 적어도 text-only, 뒤섞여 오는 tool call 두 개, <code>tool_calls: null</code>, 깨진 argument JSON, 마지막 chunk에만 usage가 있는 경우, 중간 EOF를 넣는다. PASS는 HTTP 200이라는 뜻이 아니라, 공통 event 순서·call identity·terminal outcome·usage source가 선언한 허용 범위 안에서 일치한다는 뜻이다.</p>
        <p className="leading-7">Provider나 model revision이 바뀌면 이 판정도 만료되므로, profile에 client SHA와 fixture version을 함께 남긴다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          원인을 남기는 error normalization
        </h3>
        <p className="leading-7">
          공통 error는 authentication, rate limit, invalid request, unavailable, timeout, protocol error를 구분하고 retryability를 담는다. 동시에 provider request ID, 가린 code, 원래 status를 cause로 남겨야 support와 incident 분석이 가능하다.
        </p>
        <p className="leading-7">
          unknown error를 rate limit으로 짐작해 다시 보내지 않는다. backoff는 provider hint와 local retry budget을 따르고, stream을 일부 받은 attempt는 자동 재시도에서 뺀다.
        </p>
      </div>
    </section>
  );
}
