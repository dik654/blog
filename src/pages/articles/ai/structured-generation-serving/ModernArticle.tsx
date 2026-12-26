import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  StructuredGenerationLocator,
  StructuredGenerationMapReturn,
} from "../shared/StructuredGenerationLocator";
import { StructuredServingViz } from "../grammar-constrained-generation/viz/ModernGrammarViz";
import BatchStateViz from "./viz/BatchStateViz";
import ConstraintCostViz from "./viz/ConstraintCostViz";
import TokenizerMismatchViz from "./viz/TokenizerMismatchViz";
import { PAYMENT } from "./viz/sections.shorts";

export default function StructuredGenerationServingArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 id="request-schema" className="mb-6 scroll-mt-20 text-2xl font-bold">1. 날씨 요청과 결제 요청을 함께 처리하려면</h2>
        <StructuredServingViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">서버가 두 요청을 묶어 처리하고 있다. 요청 A는 날씨를 조회할 도구 이름을 쓰는 중이고, 요청 B는 결제 금액을 쓰는 중이다(가정). A에서 도구 이름을 고를 때 허용한 토큰을 B의 금액 자리에서도 허용하면 어떻게 될까?</p>
          <p>두 요청 모두 JSON을 만들지만 허용하는 도구부터 다르다. A에서는 날씨를 조회하는 <code>weather(city)</code>와 검색하는 <code>search(query)</code>만 허용한다. B에서는 결제하는 <code>payment</code>와 환불하는 <code>refund</code> 중에서 고른다.</p>
          <p>선택 가능한 도구와 인자의 이름, 자료형을 정한 것이 요청의 스키마다. 간단한 예제에서는 JSON 양식을 하나만 쓴다. 에이전트는 요청에 따라 도구 목록과 인자 형식, 실행 정책까지 바뀌곤 한다.</p>
          <p><Link to="/cs/ai/grammar-tokenizer-decoding#matcher-boundary">앞 절의 토큰 마스크</Link>는 지금까지 쓴 내용에 이어 붙일 수 있는 토큰만 남긴다. 서버는 이 마스크를 만드는 데 필요한 문법을 미리 계산해 둔다. 문법과 토크나이저, 엔진 버전이 모두 맞으면 그 결과를 함께 읽을 수 있다. 각 요청이 어디까지 썼는지는 따로 기억한다.</p>
          <p>예를 들어 B가 금액 자리에 숫자 999999를 채웠다고 하자. 양식에 맞는 숫자라는 사실만으로 이 금액을 결제해도 되는지는 알 수 없다. 도구를 실행하기 전에 실제 사용자와 권한을 확인하는 일도 요청마다 따로 남는다.</p>
        </div>
        <StructuredGenerationLocator current="serving" />
      </section>

      <section id="dynamic-schema-cache" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">2. 같은 17번 토큰이 다른 글자를 가리킨다면?</h2>
        <TokenizerMismatchViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>B의 도구 이름을 쓰기 직전으로 돌아가 보자. 이 자리에는 문자열을 여는 큰따옴표가 필요하다. 글자 조각에 번호를 붙이는 토크나이저 T₁에서는 큰따옴표가 17번이고 닫는 중괄호가 42번이라고 하자(가정). 지금은 17번만 허용하면 된다.</p>
          <p>그런데 T₂에서는 두 번호가 바뀌었다. 스키마가 같다고 예전 표를 그대로 쓰면 17번이 가리키는 닫는 중괄호가 통과한다. 큰따옴표를 얻으려면 T₂에서 42번을 허용하는 표가 필요하다.</p>
          <p>문법과 토크나이저를 바탕으로 토큰을 읽을 때 어느 상태로 넘어갈지 미리 계산하는 일을 컴파일이라고 한다. 이렇게 만든 전이표를 저장해 두는 곳이 캐시다. 다시 쓸 표를 찾을 때는 스키마뿐 아니라 토크나이저와 표를 만드는 엔진의 버전까지 맞춰야 한다.</p>
        </div>
        <ExplainedFormula
          question="저장해 둔 문법을 이번 요청에서 다시 써도 될까?"
          idea={<p>현재 요청의 조건을 캐시에 저장한 조건과 하나씩 대조한다. 같으면 1, 다르면 0으로 표시한다. 세 조건이 모두 맞을 때만 저장한 표를 쓴다.</p>}
          formula={String.raw`c_S=I[S=S_c],\;c_T=I[T=T_c],\;c_E=I[E=E_c],\;H=c_S\land c_T\land c_E`}
          mobileFormula={String.raw`\begin{aligned}
            c_S&=\underbrace{\mathbf 1[S=S_c]}_{\text{스키마}}\\
            c_T&=\underbrace{\mathbf 1[T=T_c]}_{\text{토크나이저}}\\
            c_E&=\underbrace{\mathbf 1[E=E_c]}_{\text{엔진}}\\
            H&=\underbrace{c_S\land c_T\land c_E}_{\text{모두 같으면 1}}
          \end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
            c_S&=\underbrace{\mathbf 1[S=S_c]}_{\text{도구와 인자 형식이 같은가}}\\
            c_T&=\underbrace{\mathbf 1[T=T_c]}_{\text{토큰 번호의 뜻이 같은가}}\\
            c_E&=\underbrace{\mathbf 1[E=E_c]}_{\text{문법을 처리하는 방식이 같은가}}\\
            H&=\underbrace{c_S\land c_T\land c_E}_{\text{세 조건을 모두 만족할 때만 재사용}}
          \end{aligned}`}
          operations={[
            { expression: String.raw`\mathbf 1[S=S_c]`, annotation: "허용하는 도구와 인자 형식을 비교한다. 같으면 1이다." },
            { expression: String.raw`\mathbf 1[T=T_c]`, annotation: "토크나이저가 달라지면 같은 번호가 다른 글자를 가리킬 수 있다." },
            { expression: String.raw`\mathbf 1[E=E_c]`, annotation: "표를 만들고 읽는 엔진의 버전도 비교한다." },
            { expression: String.raw`c_S\land c_T\land c_E`, annotation: "논리곱(AND)을 취하면 하나만 달라도 0이 되어 재사용을 막는다." },
          ]}
          terms={[
            { symbol: "S", name: "요청 스키마", description: "도구 목록과 스키마를 일정한 형식으로 정리해 얻은 식별값이다." },
            { symbol: "T", name: "토크나이저 버전", description: "기본 어휘와 추가 토큰, 입력을 정규화하는 규칙까지 구분한다." },
            { symbol: "E", name: "엔진 버전", description: "문법을 컴파일하는 방식과 생성 중 문법을 대조하는 방식이 이 버전에 달려 있다." },
            { symbol: "c_S,c_T,c_E", name: "세 비교 결과", description: "아래첨자 c가 붙은 값은 캐시에 저장한 조건이다. 각각의 비교 결과는 일치하면 1, 다르면 0이다." },
            { symbol: "H", name: "표를 다시 쓸지 결정하는 값", description: "저장한 표를 안전하게 재사용하면 1, 다시 컴파일해야 하면 0이다." },
          ]}
          assumptions={[
            "비교할 값은 같은 규칙으로 정규화하고, 서로 다른 값이 같은 식별값을 낼 가능성이 충분히 작아야 한다.",
            "기능 설정이나 실행 장치에 따라 컴파일 결과가 달라진다면 엔진 식별값에 그 조건도 포함한다.",
            "저장한 표를 다시 쓰더라도 각 출력의 진행 상태는 처음부터 따로 기록한다.",
          ]}
          interpretation="스키마와 엔진이 같아도 T₁에서 T₂로 바뀌면 비교 결과는 1, 0, 1이므로 H=0이다. 시간이 조금 더 걸려도 다시 컴파일해야 잘못된 토큰 번호를 허용하지 않는다."
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>세 조건을 묶어 표를 찾는 기준을 컴파일 키라고 한다. 같은 키를 가진 요청끼리도 표는 읽기 전용으로만 공유한다. A의 도구 목록은 날씨와 검색이고 B의 목록은 결제와 환불이므로 둘의 문법 전체를 하나로 묶어 쓰면 안 된다.</p>
          <p>그렇다고 매번 처음부터 만들 필요는 없다. 예를 들어 문자열이나 숫자를 읽는 규칙이 같다면 그 부분의 표를 다시 쓸 수 있다. 먼저 문법 전체를 정확히 구분하고, 그 안에서 어느 부분을 따로 저장해야 컴파일 시간이 줄어드는지 따져 본다.</p>
          <p>B의 목록에서 환불 도구를 뺀 상황을 생각해 보자(가정). 이전 키로 찾아낸 표를 쓰면 이제 금지한 <code>refund</code>가 후보로 남을 수 있다. 이때는 예전 표를 쓰지 않고 새 스키마로 만든다. 배포 전에 같은 요청을 다시 넣어 환불 도구가 후보에서 빠졌는지도 확인한다.</p>
        </div>
        <h3 id="constraint-overhead" className="mt-8 scroll-mt-20 text-xl font-bold">토큰을 하나 고를 때마다 얼마나 검사할까?</h3>
        <ConstraintCostViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>토큰을 하나 고를 때마다 어휘 전체를 검사해 마스크를 만든다고 하자. 후보 토큰의 글자를 차례로 읽으며 현재 상태에서 다음 상태로 넘어갈 수 있는지 확인하는 방식이다. 이 예에서는 가능한 상태와 전이를 정해 둔 유한 상태 기계(FSM)를 쓴다.</p>
          <p>어휘가 32,000개라면 한 번에 최대 32,000개 후보를 검사한다. 같은 방식으로 토큰 4개를 고르면 최대 128,000번이다(가정). 후보마다 토큰을 끝까지 읽는다면 검사 비용은 어휘 수와 토큰 길이에 비례해 늘어난다. 이 추가 계산 비용을 제약 처리 비용(constraint overhead)이라고 한다.</p>
          <p>이 예에서는 모든 상태의 허용 목록을 처음 컴파일할 때 한 번에 만든다. 생성 중에는 현재 상태에 맞는 표를 한 번 조회하면 된다. 표를 만드는 시간과 조회 비용까지 없어지지는 않는다.</p>
        </div>
      </section>

      <section id="sequence-state" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">3. 같은 표를 읽어도 진행 위치는 따로 기억한다</h2>
        <BatchStateViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>A와 같은 도구를 허용하는 요청 A₂가 이미 <code>weather</code>를 고르고 도시 이름을 쓰는 중이라고 하자(가정). A와 A₂는 같은 문법 G₁을 읽는다. 그래도 A는 도구 이름을 골라야 하고 A₂는 <code>city</code> 값을 채워야 하니 다음 토큰 후보가 다르다.</p>
          <p>모델이 생성하는 토큰 한 줄을 시퀀스라고 한다. 시퀀스마다 지금까지 쓴 부분을 문법과 대조해 어디까지 진행했는지 기억한다. 이렇게 기록한 위치가 매처 상태(matcher state)다. 후보를 가리는 마스크를 담아 둘 공간도 시퀀스마다 따로 둔다.</p>
        </div>
        <h3 id="runtime-integration" className="mt-8 scroll-mt-20 text-xl font-bold">한 묶음에서 마스크를 바꿔 끼우는 순간</h3>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>서버는 여러 출력을 한 묶음으로 계산하다가 먼저 끝난 출력의 자리에 새 요청을 받는다. 이 방식을 연속 배칭(continuous batching)이라고 한다. 묶음의 같은 자리에 있어도 방금 시작한 C가 앞서 끝난 B의 금액을 이어 써서는 안 된다.</p>
          <p>vLLM이나 SGLang 같은 서빙 엔진은 다음에 계산할 시퀀스를 정해 묶는 일을 반복한다. 그때 필요한 문법을 컴파일하고 시퀀스마다 상태를 관리하며 마스크를 계산한다. 이 일을 맡는 부분이 구조화 생성 런타임(structured generation runtime)이다. 엔진마다 실제로 제공하는 API와 성능은 다를 수 있다.</p>
        </div>
        <AlgorithmBlock
          title="A와 B가 다음 토큰을 하나씩 고르는 과정"
          input={["A는 도구 이름, B는 amount 값을 쓰는 중이다(가정).", "각 시퀀스 i에 스키마 S[i]와 진행 상태가 있다. 토크나이저 T와 엔진 E는 같다."]}
          steps={[
            { code: "G[i] ← lookup_or_compile(S[i], T, E)", note: "스키마와 두 버전을 대조한다. A는 G₁, B는 G₂를 쓴다." },
            { code: "mask[i] ← allowed(G[i], state[i])", note: "각 시퀀스의 현재 상태로 그 자리에서 허용할 토큰을 찾는다." },
            { code: "scores[i] ← apply(mask[i], logits[i])", note: "후보별 점수인 로짓(logits)에서 금지한 후보를 가린다. A의 마스크를 B에 쓰지 않는다." },
            { code: "token[i] ← select(scores[i])", note: "각 시퀀스에 남은 후보 중에서 다음 토큰을 고른다." },
            { code: "state[i] ← advance(G[i], state[i], token[i])", note: "방금 고른 토큰을 반영해 그 시퀀스의 진행 위치만 바꾼다." },
          ]}
          repeatUntil="묶음에 남은 각 시퀀스가 출력을 마칠 때까지 반복한다."
          output="각 시퀀스가 고른 다음 토큰과 바뀐 진행 상태"
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>B의 생성이 끝나거나 취소되면 B의 매처 상태와 마스크 버퍼를 회수한다. 오류로 처리를 중단했을 때도 마찬가지다. A와 A₂는 계속 생성 중이므로 두 요청이 읽는 G₁과 각자의 진행 상태는 그대로 둔다.</p>
          <p>빈자리에 들어온 C도 날씨와 검색만 쓴다고 하자(가정). 세 조건이 맞으면 G₁은 다시 써도 되지만 C의 매처는 초기 상태에서 시작한다. B가 정상적으로 생성을 마쳤다면 이제 결제 금액은 누가 확인할까?</p>
        </div>
      </section>

      <section id="semantic-policy" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">4. 형식이 맞는 결제 요청도 거절할 수 있다</h2>
        <ShortExplainer spec={PAYMENT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>B가 만든 결제 인자가 <code className="break-all">{`{"user_id":123,"amount":999999}`}</code>라고 하자(가정). 두 필드에 숫자를 허용하는 스키마라면 형식 검사를 통과할 수 있다. 그렇다고 사용자 123이 실제로 존재하거나 요청자에게 결제 권한이 있다는 뜻일까?</p>
          <p>형식 검사기는 생성한 문자열을 JSON으로 읽고, 필드의 이름과 자료형이 스키마에 맞는지 살핀다. 허용하는 값의 목록이 있으면 그 안에 드는지도 확인한다. 어긋난 부분이 있으면 여기서 거절하고, 통과하면 읽어 낸 객체를 다음 검사에 넘긴다.</p>
          <p>이제 실제 계정에서 사용자 123을 찾고 요청자가 결제할 권한이 있는지 확인한다. 금액 999999를 잔액과 승인 한도에 비춰 보고 부정 거래 방지 규칙도 적용한다. 이렇게 객체의 값과 실제 정보, 정책을 대조하는 것이 의미 검사다.</p>
          <p>권한이 없거나 한도를 넘으면 결제를 거절한다. 필요한 조건을 모두 확인해 승인을 받은 뒤에만 실행한다. JSON을 읽는 데 성공했다는 사실만으로 내용이 참인지, 명령을 안전하게 실행해도 될지 알 수는 없다.</p>
        </div>
        <div id="paper-xgrammar2" className="not-prose mt-8 scroll-mt-24">
          <CitationBlock
            source="XGrammar 2 — Agentic Structured Generation"
            citeKey={1}
            href="https://arxiv.org/abs/2601.04426"
          >
            <p>에이전트가 받는 요청마다 도구와 태그, 스키마가 달라지면 미리 계산한 결과를 다시 쓰기 어렵다. XGrammar 2의 저자들은 이때 문법을 구성하고 마스크를 캐시에 저장해 다시 쓰는 방법을 제안했다.</p>
            <p>논문에서 측정한 속도는 실험에 쓴 엔진과 모델, 토크나이저에 한정해 읽어야 한다. 어떤 스키마를 얼마나 자주 썼는지, 벤치마크와 하드웨어가 무엇인지도 결과에 영향을 준다. 모든 서빙 환경에서 같은 폭으로 빨라지거나 출력의 의미와 실행 안전성까지 보장된다고 볼 수는 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <TermBreakdown
        title="요청을 받아 실행을 결정하기까지"
        items={[
          {
            term: "요청 스키마 (request schema)",
            description: "이번 요청에서 허용하는 도구 이름과 인자 형식을 정한다.",
            example: "A에서는 weather(city)와 search(query)만 허용한다.",
          },
          {
            term: "컴파일 키 (compile key)",
            description: "캐시에 저장한 문법을 안전하게 다시 쓸 수 있는지 구분하는 기준이다.",
            example: "스키마 해시와 토크나이저 버전, 엔진 버전을 묶는다.",
            boundary: "스키마의 해시만 같아서는 같은 토큰 번호와 바이트가 같은 전이를 일으킬지 알 수 없다.",
          },
          {
            term: "매처 상태 (matcher state)",
            description: "시퀀스가 지금까지 쓴 내용을 문법과 대조해 진행 위치를 기억한다.",
            example: "A는 도구 이름을 고르고 있고 B는 amount 값을 채우고 있다.",
            boundary: "한 묶음으로 처리하는 시퀀스끼리도 이 상태를 공유하지 않는다.",
          },
          {
            term: "의미 검사기 (semantic validator)",
            description: "형식 검사를 통과한 내용이 실제 정보와 권한, 정책에도 맞는지 확인한다.",
            example: "사용자의 존재와 결제 권한을 확인하고 금액을 잔액과 승인 한도에 비춰 본다.",
          },
        ]}
      />
      <ContentBoundary article="structured-generation-serving" />
      <StructuredGenerationMapReturn current="serving" />
      <h3 className="text-xl font-semibold">다음 상황을 예측해 보자</h3>
      <ol className="list-decimal space-y-3 pl-6">
        <li>같은 스키마라도 토크나이저나 엔진 버전이 달라지면 표를 다시 만들어야 할까? <strong>그렇다.</strong> 2절에서 본 대로 같은 번호의 뜻이나 전이 규칙이 달라질 수 있다.</li>
        <li>같은 문법을 쓰는 A와 A₂가 한 묶음에서 진행 상태까지 공유해도 될까? <strong>안 된다.</strong> 3절의 A는 도구 이름을, A₂는 도시 이름을 쓰고 있어 필요한 마스크가 다르다.</li>
        <li>사용자 123과 금액 999999가 형식 검사를 통과하면 결제해도 될까? <strong>아직 승인할 수 없다.</strong> 4절처럼 실제 사용자와 잔액, 권한, 한도와 정책을 따로 확인해야 한다.</li>
      </ol>
    </div>
  );
}
