import ShortExplainer from "@/components/viz/ShortExplainer";
import { API_CACHE } from "./viz/section-flows.shorts";
import PromptCacheViz from "./viz/PromptCacheViz";
import PrefixMatchViz from "./viz/PrefixMatchViz";
import TokenWeightedViz from "./viz/TokenWeightedViz";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";

const cacheMetrics = [
  ["Read", "cache에서 재사용한 input token"],
  ["Write", "새 prefix를 cache에 쓴 token과 비용"],
  ["Miss", "불일치 원인·model·breakpoint·prefix digest"],
  ["Latency", "TTFT와 전체 latency의 hit·miss 분포"],
] as const;

export default function PromptCache() {
  return (
    <section id="prompt-cache" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        Prompt caching은 반복되는 정확한 prefix 계산을 재사용한다
      </h2>
      <div className="not-prose mb-8"><ShortExplainer spec={API_CACHE} /></div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          이름이 비슷한 두 cache부터 갈라야 한다. Provider prompt cache는 tools·system instruction·이전 message로 이루어진 같은 prefix의 model 계산을 다시 쓰고, suffix와 새 output은 계속 계산한다. 반면 response cache는 request 전체가 같으면 과거 response를 그대로 돌려주므로 sampling, 최신 데이터, side effect의 뜻이 달라진다.
        </p>
        <p className="leading-7">
          Pinned Claw <code>PromptCache</code>는 둘을 함께 다룬다. Provider가 알려 준 cache creation/read token을 추적하면서, <code>MessageRequest</code> 전체의 fingerprint로 response를 로컬 파일에 약 30초 저장하는 completion cache도 갖고 있다.</p>
        <p className="leading-7">그래서 이 구현을 두고 “prompt caching은 response cache가 아니다”라고만 말하고 끝내면, 실제 source에 있는 민감한 response 저장과 stale-answer 위험을 놓치게 된다.
        </p>

        <div className="not-prose my-8">
          <PromptCacheViz />
        </div>

        <div id="paper-claw-prompt-cache-source" className="scroll-mt-24">
          <CitationBlock
            source="Claw Code PromptCache @ b71afdd"
            href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/api/src/prompt_cache.rs"
            citeKey={4}
            type="code"
          >
            <p>
              <strong>문제:</strong> 짧은 간격의 재요청에서 response를 다시 쓰고, provider cache usage와 break를 session별로 기록하는 일. <strong>기여:</strong> pinned source는 30초 completion TTL, 5분 prompt continuity window, request fingerprint, JSON persistence를 구현한다.
            </p>
            <p>
              <strong>전제:</strong> commit·config home·session ID·request serializer 고정. <strong> 근거 범위:</strong> 로컬 cache와 계측의 실제 동작이다. <strong> 일반화 금지:</strong> provider 쪽 cache 생성, 암호학적 confidentiality, atomic persistence, side effect에 안전한 replay를 보장하지 않는다.
            </p>
          </CitationBlock>
        </div>
      </div>

      <div className="not-prose my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cacheMetrics.map(([title, body]) => (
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
          변하지 않는 내용을 앞에, 매번 바뀌는 내용을 뒤에 둔다
        </h3>
        <div className="not-prose my-8">
          <PrefixMatchViz />
        </div>

        <p className="leading-7">
          보통은 바뀌지 않는 tool schema, system instruction, 긴 reference context를 앞에 두고 timestamp, request ID, 이번 user input을 뒤에 둔다. tool 순서가 바뀌거나 system prompt에 현재 시각을 끼워 넣으면, 뒤 내용이 같아도 exact prefix match가 깨질 수 있다.
        </p>
        <p className="leading-7">
          prefix digest에는 provider, model, 직렬화한 content, tool schema 순서, 관련 option, policy version을 넣는다. text만 hash하면 model이나 tool contract가 다른 cache usage를 같은 것으로 잘못 셀 수 있다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          automatic caching과 explicit breakpoint를 구분한다
        </h3>
        <p className="leading-7">
          provider가 자격이 되는 prefix를 알아서 cache할 수도 있고, client가 breakpoint나 cache-control marker를 지정할 수도 있다. 자동 동작을 짐작해 자체 TTL timer를 만들기보다, response usage로 실제 read·write를 확인하고 provider profile에 지원 방식과 model 조건을 적어 둔다.
        </p>
        <p className="leading-7">
          Anthropic의 현재 문서는 automatic caching과 explicit cache breakpoint, 기본 5분·선택 1시간 TTL, provider-specific usage field를 설명한다.
        </p>
        <p className="leading-7">
          OpenAI의 현재 문서는 자격이 되는 prefix의 automatic caching을 다룬다. GPT-5.6 이상이라면 <code>prompt_cache_options</code>로 explicit breakpoint와 30분 TTL을 요청할 수 있는데, 이때는 response의 cached token과 cache-write token을 따로 확인하게 된다. 세부 동작의 현재 값은{" "}
          <a
            href="https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
            target="_blank"
            rel="noreferrer"
          >
            Anthropic 공식 문서
          </a>
          와{" "}
          <a
            href="https://developers.openai.com/api/docs/guides/prompt-caching"
            target="_blank"
            rel="noreferrer"
          >
            OpenAI 공식 문서
          </a>
          에서 확인해야 한다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          hit rate인가, token으로 잰 비용인가
        </h3>
        <div className="not-prose my-8">
          <TokenWeightedViz />
        </div>

        <p className="leading-7">
          짧은 prefix의 hit 열 번과 아주 긴 prefix의 miss 한 번을 request hit rate로만 비교하면 실제 비용을 놓친다. provider usage field에서 uncached input, cache read, cache write, output token을 따로 모아, 그때의 pricing table version으로 비용을 계산한다.
        </p>
        <p className="leading-7">
          “몇 번 다시 쓰면 이득”이라는 고정 공식은 문서에 박아 두지 않는다. write와 read 배율, TTL, prefix 길이, 요청 간격이 다 달라지므로 break-even과 latency percentile은 실제 workload 분포에서 계산한다.
        </p>

        <ExplainedFormula
          question="Provider cache가 실제 input 비용을 얼마나 줄였는지 어떻게 계산할까?"
          idea={<>요청 수가 아니라 token 종류별 단가를 곱한다. Cache가 없어 모든 prefix token이 일반 input이었을 때의 비용과, 실제 creation·read·uncached input 비용의 차이를 같은 가격표 version에서 비교한다.</>}
          formula={String.raw`\begin{aligned}C_{\mathrm{actual}}&=p_uU+p_wW+p_rR+p_oO\\S&=C_{\mathrm{baseline}}-C_{\mathrm{actual}}\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}C_{\mathrm{actual}}&=\underbrace{p_uU}_{\text{일반 input}}+\underbrace{p_wW}_{\text{cache 쓰기}}+\underbrace{p_rR}_{\text{cache 읽기}}+\underbrace{p_oO}_{\text{output}}\\S&=\underbrace{C_{\mathrm{baseline}}-C_{\mathrm{actual}}}_{\text{cache가 아낀 비용}}\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}C_{\mathrm{actual}}=\underbrace{p_uU}_{\text{일반 input}}+\underbrace{p_wW}_{\text{cache 쓰기}}\\[8pt]{}+\underbrace{p_rR}_{\text{cache 읽기}}+\underbrace{p_oO}_{\text{output}}\\[9pt]S=\underbrace{C_{\mathrm{baseline}}-C_{\mathrm{actual}}}_{\text{cache가 아낀 비용}}\end{gathered}`}
          operations={[
            { expression: String.raw`p_uU+p_wW+p_rR+p_oO`, annotation: ["usage field의 token 종류별 수에", "같은 가격표 version의 단가를 곱해", "실제로 낸 비용을 합산한다"] },
            { expression: String.raw`C_{\mathrm{baseline}}-C_{\mathrm{actual}}`, annotation: ["모든 prefix가 일반 input이었을 비용에서", "실제 비용을 빼 절감액을 구한다", "request hit rate가 아닌 token 가중 비교"] },
          ]}
          terms={[
            { symbol: "U", name: "uncached input tokens", description: "Cache에 들지 않아 일반 input 단가가 적용된 token 수다." },
            { symbol: "W", name: "cache creation tokens", description: "새 prefix 계산을 cache에 쓰며 provider가 보고한 token 수다." },
            { symbol: "R", name: "cache read tokens", description: "기존 prefix 계산을 다시 썼다고 provider가 보고한 token 수다." },
            { symbol: "O", name: "output tokens", description: "Caching과 무관하게 새로 생성된 output token 수다." },
            { symbol: "p_u,p_w,p_r,p_o", name: "versioned unit prices", description: "요청 시점의 provider·model·TTL tier에 따른 token별 단가다." },
          ]}
          assumptions={[
            "Baseline과 actual은 request content·model·output이 같은 상태로 비교하고 가격표 version을 고정한다.",
            "Provider usage field가 creation·read·uncached token을 나눠 보고한다는 전제가 필요하다.",
            "Latency와 local completion-cache hit는 이 비용식과 따로 잰다.",
          ]}
          interpretation="S가 양수면 그 workload와 가격표에서는 비용이 줄었다. request hit rate 하나만 보면 긴 miss가 가려질 수 있다. 또 이 식은 응답 품질, staleness, privacy, provider cache의 격리를 보장하지 않는다."
        />

        <h3 className="text-xl font-semibold mt-8 mb-3">
          miss 원인을 prefix segment 단위로 관측한다
        </h3>
        <p className="leading-7">
          usage의 cache read가 0이라는 것만으로는 어디가 달라졌는지 알기 어렵다. tool schema, system, reference context, history 구간마다 digest와 길이를 secret-safe telemetry로 남겨 두면, timestamp 삽입, tool 재정렬, 이전 message 수정 같은 원인을 찾을 수 있다.
        </p>
        <p className="leading-7">
          raw prompt를 observability backend로 보내면 cache 진단으로 얻는 것보다 큰 privacy 문제가 생길 수 있다. keyed digest, byte·token 수, 가린 change category를 기본으로 쓰고 원문 접근은 제한한다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          로컬 completion cache의 correctness·privacy 경계
        </h3>
        <p className="leading-7">
          Pinned 구현은 request 전체를 직렬화해 FNV-1a 계열 fingerprint를 만들고 response JSON을 session cache directory에 쓴다. 이 hash는 빠른 key일 뿐 MAC도 암호화도 아니어서 secret 보호, tenant isolation, tamper proof로 읽으면 안 된다. directory permission, at-rest encryption, quota, 삭제 정책은 따로 검증해야 한다.
        </p>
        <p className="leading-7">
          tool 실행으로 이어질 수 있는 response를 그대로 replay하면 같은 tool call이 다시 제안될 수 있다. 그래서 runtime은 cache에서 왔다는 사실을 event에 표시하고, permission·idempotency·effect receipt를 새로 거치게 해야 한다.</p>
        <p className="leading-7">time-sensitive prompt, nondeterministic sampling, external state read에는 completion cache를 끄거나 key에 관련 state version을 넣어야 한다. 다만 pinned source에 이 보강이 모두 구현돼 있다는 말은 아니다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          warm-up과 동시 요청의 race를 비용에 포함한다
        </h3>
        <p className="leading-7">
          첫 response가 시작되기 전에 같은 prefix의 요청을 여러 개 보내면 모두 cache write나 miss가 될 수 있다. 긴 shared prefix를 쓰는 burst workload라면 single-flight warm-up이나 작은 stagger를 검토하되, latency 요구와 failure blast radius를 함께 본다.
        </p>
        <p className="leading-7">
          provider cache가 만료되거나 못 쓰는 상태여도 결과의 correctness가 달라져서는 안 된다. caching은 optimization이므로 miss는 정상 경로로 처리한다. cache marker error가 났을 때 request를 통째로 막을지 marker 없이 다시 보낼지는 provider별 contract test로 정한다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          data retention과 isolation이라는 계약 조건
        </h3>
        <p className="leading-7">
          prompt caching이 memory representation만 저장하는지, workspace·organization 단위로 어떻게 격리하는지, Zero Data Retention이 적용되는지는 provider와 platform에 따라 다를 수 있다. 민감한 데이터를 cache 대상 prefix에 넣기 전에 현재 data policy와 enterprise 계약을 확인한다.
        </p>

        <div id="paper-provider-prompt-cache" className="scroll-mt-24">
          <CitationBlock
            source="Anthropic — Prompt caching"
            href="https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
            citeKey={5}
          >
            <p>
              <strong>문제:</strong> 되풀이되는 긴 prefix 계산을 provider에서 다시 써 input latency와 비용을 줄인다. <strong>기여:</strong> 공식 문서가 cache 가능한 prefix, automatic/explicit control, TTL, usage field의 현재 뜻을 설명한다.
            </p>
            <p>
              <strong>전제:</strong> 지원 model·platform·최소 길이·가격표를 요청 시점의 문서에서 확인한다. <strong>근거 범위:</strong> Anthropic provider cache다. <strong>일반화 금지:</strong> OpenAI의 cache 정책, Claw의 로컬 response cache, 또는 늘 hit한다는 보장은 아니다.
            </p>
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
