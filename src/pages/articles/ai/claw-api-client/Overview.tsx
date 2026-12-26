import { CitationBlock } from "@/components/ui/citation";
import ProviderCompatMatrixViz from "./viz/ProviderCompatMatrixViz";

const contract = [
  ["Request", "메시지, tool schema, 모델 옵션을 공통 요청으로 표현한다."],
  [
    "Stream",
    "공급자마다 다른 event를 text·tool use·usage 같은 내부 chunk로 바꾼다.",
  ],
  [
    "Error",
    "인증, rate limit, timeout, 잘못된 응답을 구분해 복구 판단에 넘긴다.",
  ],
  [
    "Usage",
    "입출력과 cache usage를 기록하되, 비용은 현재 가격 정보와 따로 둔다.",
  ],
];

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        API client는 공급자 차이를 대화 런타임에서 숨긴다
      </h2>
      <div className="not-prose mb-8"><ProviderCompatMatrixViz /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="text-lg leading-8">
          모델 공급자는 요청 필드, tool call 표현, streaming event, 오류 형식이 저마다 다르다. 이 차이가 conversation loop까지 새어 나오면 공급자를 하나 더할 때마다 세션과 도구 실행 코드를 함께 고쳐야 한다. 그래서 Claw Code의 API client 계층은 공통 요청과 stream event를 정해 두고 공급자별 변환을 그 경계 안에 모은다.
        </p>
        <p>
          “OpenAI-compatible”이라는 이름도 뜻이 모두 같다는 보장은 아니다. 엔드포인트가 비슷해도 tool call delta, usage를 알려 주는 시점, 종료 이유가 다를 수 있어서 호환성은 실제 계약 테스트로 확인해야 한다.
        </p>
        <p>
          핵심은 공급자 이름을 가리는 데 있지 않다. 런타임이 기댈 수 있는 <strong>공통 의미 모델</strong>을 먼저 정하고, 각 adapter가 요청·event·error·usage를 그 모델로 옮기면서 잃는 것과 지원하지 않는 기능을 드러내는 데 있다.</p>
        <p>용어 셋만 짚어 두자. HTTP는 요청과 응답을 주고받는 통신 규약이고 JSON은 field가 있는 데이터 표현이며, SSE(Server-Sent Events)는 HTTP 응답 하나에 event를 차례로 흘려보내는 형식이다.
        </p>
        <p>
          구현에 관한 사실은 독립 공개 Claw Code의 commit <code>b71afdd…</code>에 한정한다. 이 snapshot의 <code>api</code> crate에는 provider 선택, Anthropic·OpenAI-compatible adapter, SSE parser, prompt/cache 계측이 들어 있다. 그렇다고 Claude Code나 Codex의 비공개 내부 구조, 또는 모든 provider와의 완전한 호환성까지 말할 수 있는 것은 아니다.
        </p>
        <p>
          서울 날씨를 묻는 <code>weather-17</code> 요청이 <code>get_weather</code> tool을 부른다고 하자. Provider A는 <code>{`{"location":"Se`}</code>와 <code>{`oul"}`}</code>을 서로 다른 delta로 보낸 뒤 block stop을 보낸다.
        </p>
        <p>
          Provider B는 HTTP 200을 돌려주고는 tool argument의 terminal event 없이 connection이 끊긴다. 런타임이 원하는 것은 provider 이름이 아니라, 완성된 JSON과 종료 상태와 usage가 담긴 <code>tool-call-17</code>이라는 같은 내부 event다.
        </p>
        <p>세 가지를 먼저 짐작해 보자.</p>
        <ol>
          <li>Provider B가 HTTP 200을 보냈다는 것만으로 tool-call 호환성을 PASS라고 할 수 있을까?</li>
          <li>Provider A의 첫 JSON delta만 받았을 때 tool을 실행해도 될까?</li>
          <li>Text를 일부 받은 뒤 terminal event 없이 EOF가 오면 success일까, partial failure일까?</li>
        </ol>
      </div>

      <div id="paper-claw-api-source" className="scroll-mt-24">
        <CitationBlock
          source="Claw Code api crate @ b71afdd"
          href="https://github.com/ultraworkers/claw-code/tree/b71afddae100ced324457337925a694686b8fef2/rust/crates/api/src"
          citeKey={1}
          type="code"
        >
          <p>
            <strong>문제:</strong> 여러 provider의 request·stream·error를 runtime interface 하나로 잇는 일. <strong>기여:</strong> pinned source는 ProviderClient, 공통 MessageRequest·StreamEvent, provider adapter를 제공한다.
          </p>
          <p>
            <strong>전제:</strong> 이 commit과 고른 model·base URL· credential의 고정. <strong>근거 범위:</strong> source에 실제로 있는 type과 dispatch만 설명한다. <strong>일반화 금지:</strong> 모든 OpenAI-compatible endpoint의 뜻이 같다거나 production 보안·가용성이 보장된다는 증명은 아니다.
          </p>
        </CitationBlock>
      </div>

      <div className="not-prose my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {contract.map(([title, description]) => (
          <div key={title} className="rounded-xl border bg-card p-4">
            <code className="text-sm font-semibold text-primary">{title}</code>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3 className="text-xl font-semibold mt-8 mb-3">
          streaming은 text 조각을 이어 붙이는 일로 끝나지 않는다
        </h3>
        <p>
          응답 하나에 text delta, 여러 tool call의 이름과 인자 조각, usage, stop reason이 뒤섞여 올 수 있다. client는 호출 식별자별로 인자를 조립하되 완료 event가 온 뒤에야 실행할 수 있는 tool call로 확정해야 하며, 연결이 중간에 끊긴 부분 응답을 성공으로 치지 않아야 한다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          공통 interface와 capability의 버전 관리
        </h3>
        <p>
          Provider-neutral request는 최소 공통분모만 남긴 느슨한 JSON이어서는 안 되고, role, 순서 있는 content block, tool schema·choice, output budget, stream terminal state를 갖춘 의미 계약이어야 한다.</p>
        <p>Provider가 reasoning, image, structured output, cache marker를 지원하지 않으면 값을 말없이 지우지 않고 capability error나 명시적 downgrade로 돌려준다. 그래야 adapter만 바꿨는데 같은 prompt에서 권한이나 tool의 뜻까지 달라지는 일을 막을 수 있다.
        </p>
        <p>
          새 provider를 붙일 때는 text 한 건이 잘 나왔다고 호환을 선언하지 않는다. text, 여러 tool call, partial JSON, unknown event, mid-stream EOF, rate limit, usage 누락을 같은 fixture로 재생해 공통 event와 terminal outcome이 base adapter와 같은지 비교한다.</p>
        <p>Wire format 자체가 다르더라도 런타임이 받는 뜻은 같아야 한다. 뜻이 다르면 그 차이를 capability matrix에 남긴다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          공급자마다 다른 prompt caching
        </h3>
        <p>
          Cache key, cache를 걸 수 있는 내용, usage field의 뜻은 공급자마다 다르다. 공통 interface는 이 차이를 감추더라도 cache가 늘 적중하거나 비용이 같다고 약속하는 것처럼 꾸며서는 안 된다. 가격도 자주 바뀌므로, 코드에 박아 둔 배율보다 공급자의 현재 문서와 실제 API usage를 기준으로 계산해야 한다.
        </p>
        <p>
          먼저 <strong>Anthropic</strong>과{" "}
          <strong>OpenAI-compatible</strong>의 요청·stream mapping을 나란히 놓고, 이어서 <strong>prompt cache</strong>의 cache 가능한 경계와 관측 지표를 본다.
        </p>
      </div>
    </section>
  );
}
