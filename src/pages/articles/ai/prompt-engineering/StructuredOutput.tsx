import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ExplainedFormula from "@/components/ui/explained-formula";
import RepairTailLatencyViz from "../prompt-structured-output/viz/RepairTailLatencyViz";
import { SO_CONTRACT_SHORT } from "../prompt-structured-output/viz/contract.shorts";
import { SO_JSON_MODE_SHORT } from "../prompt-structured-output/viz/json-mode.shorts";
import { SO_PATHS_SHORT } from "../prompt-structured-output/viz/paths.shorts";
import { SO_RELEASE_SHORT } from "../prompt-structured-output/viz/release.shorts";

const OUTPUT_PATHS = [
  [
    "Prompt-only JSON",
    "Prompt에 JSON 예시와 schema 설명을 적고 model이 형식을 따르기를 기대한다.",
    "Decoder-level 보장이 없어 code fence·누락 field·잘린 JSON이 생길 수 있다. 한 번에 성공하면 가장 단순하지만 retry가 늘면 tail latency도 커진다.",
  ],
  [
    "Constrained decoding",
    "생성 중 grammar나 JSON Schema가 허용하지 않는 token을 decoder에서 mask한다.",
    "지원하는 schema 범위에서는 syntax failure를 크게 줄일 수 있지만, grammar compile·token mask 비용이 있고 존재하지 않는 item_id 같은 semantic error는 그대로 남는다.",
  ],
  [
    "Post-hoc repair",
    "첫 output이 validator를 통과하지 못하면 parser 또는 별도 model이 고친 뒤 다시 검증한다.",
    "기존 endpoint에도 붙이기 쉽지만 repair call만큼 latency·cost가 늘고 의미를 몰래 바꿀 수 있다. 횟수를 제한하고 원본·수정본·실패 이유를 함께 기록해야 한다.",
  ],
] as const;

export default function StructuredOutput() {
  return (
    <>
    <section id="structured-output" data-teach-level="mechanism" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        구조화된 출력은 형식 요청이 아니라 downstream consumer와의 계약이다
      </h2>
      <div className="not-prose my-8"><ShortExplainer spec={SO_CONTRACT_SHORT} /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          사람이 읽는 보고서는 표현이 조금 달라도 되지만, program이 읽는 결과는 field name, type, 허용 값, 누락과 오류 표현이 흔들리면 안 된다. “JSON으로 답해 줘”만 적으면 JSON처럼 보이는 text를 유도할 뿐, 필요한 field나 의미까지 고정하지는 못한다.
        </p>
        <p>
          그래서 consumer에게 실제로 필요한 record부터 정의하고 <code>required</code>,{" "}
          <code>enum</code>, <code>null</code>, <code>additionalProperties</code>와
          error state를 schema에 담아야 한다.
        </p>
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3 id="prompt-design-layer" className="scroll-mt-20">
          Structured prompting은 설계, 강제는 decoder 몫
        </h3>
        <p>
          Structured prompting은 원하는 field·type·example을 prompt 문장으로 미리 보여 주는 설계 기법이라서 model이 그 설명을 따르기를 기대할
          뿐이다. 다른 token을 아예 못 내놓게 막는 decoder-level 강제는 이 층에 없다.
        </p>
        <p>
          반면 grammar-constrained generation은 JSON Schema나 CFG를
          tokenizer에 맞게 compile해, 생성 중 허용되지 않는 token의 logit을
          직접 지우는 decoding 강제다. 두 층은 함께 쓸 수 있어도 저마다 막는
          실패가 따로 있는 셈이다. Prompt 설계가 model에게 모양을 알려 주는 데 그친다면, 실제
          token을 강제하는 원리는{" "}
          <Link to="/cs/ai/grammar-tokenizer-decoding#token-mask">
          grammar-tokenizer decoding
          </Link>
          에서 이어진다.
        </p>
      </div>

      <TermBreakdown
        title="Record를 믿기 전에 네 단어를 한 문씩 통과시킨다"
        description="앞 단계를 통과했다고 뒤 단계까지 통과한 것은 아니므로, 판정마다 입력과 책임을 따로 둔다."
        items={[
          {
            term: "Parse",
            description: "문자열이 JSON 같은 문법으로 끝까지 해석되는지 확인한다.",
            example: "닫는 괄호가 없거나 code fence가 섞인 output은 syntax failure로 분류한다.",
            boundary: "Parse에 성공해도 field·type·실제 상품 존재는 확인되지 않는다.",
          },
          {
            term: "Schema validation",
            description: "Required field·type·enum·null·additional property 규칙을 검사한다.",
            example: "status는 matched|unknown|rejected 중 하나이고 item_id는 string|null이어야 한다.",
            boundary: "Schema-valid한 가짜 item_id나 근거 없는 값은 여전히 남을 수 있다.",
          },
          {
            term: "Domain validation",
            description: "ID 존재·상태 전이·금액 범위·source span처럼 실제 업무 규칙을 검사한다.",
            example: "item_id를 catalog에서 조회하고 evidence가 입력 원문에 있는지 확인한다.",
            boundary: "Domain service가 가진 snapshot과 권한 범위 밖의 사실은 판정할 수 없다.",
          },
          {
            term: "Bounded fallback",
            description: "실패 원인을 남기고, 제한된 repair 뒤에는 typed unknown이나 human review로 끝내는 경로다.",
            example: "Repair 한 번 뒤에도 invalid면 원본·수정본·failure stage를 보존하고 review queue로 보낸다.",
            boundary: "무제한 retry는 tail latency와 의미 변형을 키우므로 종료 조건이 필요하다.",
          },
        ]}
      />

      <ContentBoundary article="prompt-structured-output" />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>Syntax·schema·domain semantics를 세 번 나눠 검사한다</h3>
        <p>
          처음에는 JSON을 parse할 수 있는지 syntax를 보고, 다음에는 field와
          type이 schema에 맞는지 structural validation을 한다. 마지막 semantic validation은 상품
          ID가 실제 catalog에 있는지, 금액과 상태 전이가 업무 규칙에 맞는지 따진다. 앞의 두 검사를 통과해도 hallucinated ID나
          근거 없는 값은 남을 수 있어서, 셋을 하나로 뭉치면 실패한 위치를
          찾기 어렵다.
        </p>
        <pre className="whitespace-pre-wrap break-words"><code>{`{
  "status": "matched | unknown | rejected",
  "item_id": "string | null",
  "evidence": "source span",
  "reason": "required when status is not matched"
}`}</code></pre>
      </div>

    </section>

    <section id="output-paths" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">형식이 맞는지와 얼마나 걸리는지를 함께 보는 세 경로</h2>
      <div className="not-prose my-8"><ShortExplainer spec={SO_PATHS_SHORT} /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          같은 schema를 전달해도 runtime 경로는 셋으로 갈린다. Prompt-only는 model에게 규칙을 요청하는 데서 끝나고, constrained decoding은 생성할
          수 있는 token을 decoder에서 제한하며, post-hoc repair는 이미 나온 invalid output을 나중에 고친다.
        </p>
        <p>
          어느 하나가 늘 가장 빠르다고 단정할 수는 없다. Constrained decoding에는 grammar를 처리하는 비용이 있지만 retry를 줄일 수 있고, prompt-only는
          한 번이 가벼워도 실패가 잦으면 p95 latency가 더 커질 수 있기 때문이다.
        </p>
      </div>

      <div className="not-prose my-7 divide-y divide-border rounded-lg border border-border">
        {OUTPUT_PATHS.map(([name, mechanism, tradeoff]) => (
          <div
            key={name}
            className="grid min-w-0 gap-2 p-4 md:grid-cols-[10rem_13rem_minmax(0,1fr)] md:gap-5"
          >
            <p className="break-words text-sm font-bold text-primary">{name}</p>
            <p className="break-words text-sm leading-6">{mechanism}</p>
            <p className="break-words text-sm leading-6 text-muted-foreground">{tradeoff}</p>
          </div>
        ))}
      </div>

    </section>

    <section id="json-mode-boundary" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">JSON mode가 보장하는 것은 문법까지, schema는 아니다</h2>
      <div className="not-prose my-8"><ShortExplainer spec={SO_JSON_MODE_SHORT} /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          <strong>Output constraint</strong>는 prompt 설계·decoder token
          mask·post-hoc validation 가운데 어느 층에서 model 출력의 가능한
          모양을 좁히느냐를 통틀어 부르는 말이다. 한 층만 쓰면 그 층이 막지
          못하는 실패가 그대로 남는다.
        </p>
        <p>
          <strong>JSON mode</strong>는 여러 provider가 제공하는 decoder
          옵션으로, 출력이 문법적으로 유효한 JSON임을 보장한다. 그러나 어떤
          field가 있어야 하는지, <code>item_id</code>가 string인지 number인지
          같은 schema 제약은 검사하지 않는다.
        </p>
        <p>
          예를 들어 JSON mode를 켜면 <code>{`{"result": true}`}</code>처럼
          언제나 parse되는 JSON이 나온다. 하지만 schema가 <code>status</code>·
          <code>item_id</code> field를 요구해도 JSON mode만으로는 그 누락을
          막지 못하므로, JSON mode 뒤에도 schema validation을 그대로
          둬야 한다.
        </p>
      </div>

    </section>

    <section id="output-measurement" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">실패율과 p95를 같은 요청으로 잰다</h2>
      <div className="not-prose my-8"><RepairTailLatencyViz /></div>

      <div>
      <ExplainedFormula
        question="세 output 경로의 실패 확률과 tail latency는 같은 기준으로 어떻게 잴까?"
        idea={(
          <p>
            동일한 N개 요청을 각 경로에 paired 방식으로 실행한다. 제한된 retry와 fallback까지 끝난 뒤에도 validator를 통과하지 못한 요청의 비율이 최종
            실패율이고, p95는 요청 시작부터 최종 판정까지의 wall-clock time으로 구한다. 한 번 repair하는 경로의 평균 latency는 첫 검증에 실패할 확률만큼
            repair와 재검증 비용이 더해진다고 근사할 수 있다.
          </p>
        )}
        formula={String.raw`\begin{aligned}
\hat p_{\mathrm{fail}}&=\frac{N_{\mathrm{final\;invalid}}}{N}\\
L_{95}&=\operatorname{percentile}_{0.95}(T_1,\ldots,T_N)\\
\mathbb E[T_{\mathrm{repair}}]&\approx T_g+T_v+p_0(T_r+T_v)
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
\hat p_{\mathrm{fail}}&=\underbrace{N_{\mathrm{final\;invalid}}/N}_{\text{끝까지 invalid인 요청 비율}}\\[3pt]
L_{95}&=\underbrace{Q_{0.95}(\{T_i\})}_{\text{95\% 요청이 끝나는 시간 경계}}\\[3pt]
\mathbb E[T_{\mathrm{repair}}]&\approx\underbrace{T_g+T_v}_{\text{첫 생성·검증}}\\
&\quad+\underbrace{p_0(T_r+T_v)}_{\text{첫 실패 때만 repair·재검증}}
\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}\hat p_{\mathrm{fail}}=\underbrace{N_{\mathrm{final\;invalid}}/N}_{\substack{\text{끝까지 invalid인}\\[2pt]\text{요청 비율}}}\\[9pt]L_{95}=\underbrace{Q_{0.95}(\{T_i\})}_{\substack{\text{95\% 요청이 끝나는}\\[2pt]\text{시간 경계}}}\\[9pt]\mathbb E[T_{\mathrm{repair}}]\approx\underbrace{T_g+T_v}_{\text{첫 생성·검증}}\\[9pt]\quad+\underbrace{p_0(T_r+T_v)}_{\substack{\text{첫 실패 때만}\\[2pt]\text{repair·재검증}}}\end{gathered}`}
        operations={[
          {
            expression: String.raw`N_{\mathrm{final\;invalid}}/N`,
            annotation: ["최종 invalid 수를", "같은 paired request 수로 나눈다"],
          },
          {
            expression: String.raw`\operatorname{percentile}_{0.95}(T_1,\ldots,T_N)`,
            annotation: ["요청별 wall-clock 시간을 정렬해", "95%가 끝나는 latency 경계를 고른다"],
          },
          {
            expression: String.raw`p_0(T_r+T_v)`,
            annotation: ["첫 검증이 실패할 확률에만", "repair와 재검증 비용을 곱해 기대 비용을 더한다"],
          },
        ]}
        terms={[
          { symbol: "N", name: "paired request count", description: "세 경로에 똑같이 넣는 평가 요청 수다." },
          { symbol: "N_{\\mathrm{final\\;invalid}}", name: "final invalid count", description: "허용된 retry와 fallback 뒤에도 syntax·schema·domain validator 중 하나를 통과하지 못한 요청 수다." },
          { symbol: "T_i", name: "end-to-end latency", description: "i번째 요청이 시작해 최종 valid record 또는 fallback을 반환할 때까지의 wall-clock time이다." },
          { symbol: "T_g, T_v, T_r", name: "generation·validation·repair time", description: "각각 최초 생성, validator 실행, 한 번의 repair에 든 시간이다." },
          { symbol: "p_0", name: "first-pass failure rate", description: "repair 전에 최초 output이 validator를 통과하지 못한 비율이다." },
        ]}
        assumptions={[
          "Model snapshot·prompt·schema·input·temperature·max tokens를 고정하고 경로만 바꾼다.",
          "Syntax, schema, domain failure를 따로 기록한다. 최종 실패율 하나만 보면 constrained decoding이 해결하지 못한 semantic error가 가려진다.",
          "Expected-latency 식은 repair를 최대 한 번 하고 각 항을 평가셋 평균으로 두는 근사다. 여러 번 retry하면 실제 request별 wall-clock distribution을 쓴다.",
          "Latency는 평균만이 아니라 p50·p95도 기록하고, grammar compile cache의 cold/warm 조건, repair token과 fallback 횟수도 함께 남긴다.",
        ]}
        interpretation="예를 들어 1,000개 요청 중 bounded retry 뒤에도 8개가 invalid라면 최종 실패율은 0.8%다. Constrained decoding은 한 번의 생성이 조금 느려도 repair 호출이 줄어 p95가 낮아질 수 있으니, 한 번 돌린 microbenchmark가 아니라 end-to-end 경로를 보고 골라야 한다."
      />
      </div>

    </section>

    <section id="output-release" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Repair는 횟수와 끝나는 상태부터 정한다</h2>
      <div className="not-prose my-8"><ShortExplainer spec={SO_RELEASE_SHORT} /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          JSON은 typed API payload에, Markdown은 사람이 읽을 보고서에 맞고, XML
          tag는 긴 prompt 안에서 instruction·example·evidence의 경계를 표시할 때
          유용하다. 그러나 XML이나 Markdown을 골랐다고 output validity가
          보장되는 것은 아니다.
        </p>
        <p>
          Syntax 실패 비용이 크다면 prompt-only generation보다 JSON
          Schema나 grammar로 invalid token을 막는 decoder-level constraint를
          검토한다.
        </p>
        <p>비교 experiment에서는 세 경로를 같은 validator에 통과시킨 뒤 결과를 세 묶음으로 기록한다.</p>
        <ul>
          <li><strong>Validity:</strong> first-pass syntax, final failure, domain validity</li>
          <li><strong>Latency:</strong> p50·p95 end-to-end와 repair 횟수</li>
          <li><strong>Cost:</strong> output·repair token, fallback 비율, grammar cold/warm 상태</li>
        </ul>
        <p>
          Repair는 최대 횟수를 넘으면 typed <code>unknown</code>이나 사람 검토 queue로
          끝낸다. 지원 schema subset과 decoder version도 기록에 남긴다. Token
          masking의 자세한 원리는
          <Link to="/cs/ai/grammar-constrained-generation"> grammar-constrained generation</Link>
          글에서 이어서 볼 수 있다.
        </p>
        <div id="paper-json-schema" className="not-prose mt-8 scroll-mt-24">
          <CitationBlock
            source="JSON Schema Draft 2020-12"
            citeKey={1}
            href="https://json-schema.org/draft/2020-12"
          >
            Draft 2020-12는 JSON document의 core·validation vocabulary와 meta-schema를
            정의한다. Schema validation이 판정하는 것은 document 구조이고, catalog ID가
            실제로 있는지나 업무 상태 전이까지 자동으로 판정하지는 않는다.
          </CitationBlock>
        </div>
        <div id="paper-structured-output" className="not-prose mt-6 scroll-mt-24">
          <CitationBlock
            source="Anthropic — Structured outputs"
            citeKey={2}
            href="https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
          >
            현재 공식 문서는 JSON Schema를 grammar로 compile해 schema-compliant
            output을 제한하는 경로와 지원 subset·cache 조건을 설명한다. 이 보장은
            domain validity·사실성·authorization까지 넓어지지 않는다.
          </CitationBlock>
        </div>
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          운영 경로는 generate→parse→schema validate→domain validate→limited retry→fallback 순서로 짠다. Retry에는 최대
          횟수와 원인별 수정 strategy를 두고, 원문 근거가 없거나 policy상 실행할 수 없으면 record를 억지로 채우지 말고 typed abstention을
          돌려줘야 한다.
        </p>
        <p>
          validator failure를 eval set에 쌓아 두면 format prompt와 schema를
          어떤 순서로 고쳐야 하는지도 추적할 수 있다.
        </p>
      </div>
    </section>
    </>
  );
}
