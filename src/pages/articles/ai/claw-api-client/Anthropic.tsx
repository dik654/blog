import AnthropicSseViz from "./viz/AnthropicSseViz";
import BlockBufferViz from "./viz/BlockBufferViz";
import SseFramingViz from "./viz/SseFramingViz";
import { CitationBlock } from "@/components/ui/citation";

const streamState = [
  ["Message", "message ID·model·start/stop·usage"],
  ["Block", "index·content type·start/delta/stop"],
  ["Tool", "tool-use ID·name·partial JSON buffer"],
  ["Transport", "request ID·unknown event·error·completion"],
] as const;

export default function Anthropic() {
  return (
    <section id="anthropic" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        Anthropic adapter는 Messages API의 block stream을 내부 event로 바꾼다
      </h2>
      <div className="not-prose mb-8">
        <AnthropicSseViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          Anthropic Messages API는 response를 message 안의 content block 여러 개로 표현하고, streaming에서는 message와 각 block의 시작·delta·종료가 따로 도착한다. adapter는 이 lifecycle을 지키면서 conversation runtime이 쓰는 provider-neutral event로 옮겨야 한다.
        </p>
        <p className="leading-7">
          credential을 API key로 가져올지, provider가 지원하는 다른 login에서 가져올지는 auth subsystem이 맡는다. client는 검증된 credential을 정해진 header에 넣고, token 값은 log에도 error에도 남기지 않는다. OAuth/PKCE 구현 자체는 <a href="/cs/ai/claw-config">설정과 인증 글</a>에서 따로 다룬다.
        </p>      </div>

      <div className="not-prose my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {streamState.map(([title, body]) => (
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
          뜻이 사라지는 request mapping은 실패
        </h3>
        <p className="leading-7">
          내부 request의 system instruction, 순서 있는 message, content block, tool schema, tool choice, output budget을 Messages API field로 바꾼다. provider가 지원하지 않는 content type이나 option은 말없이 버리지 않고 capability error로 돌려줘야, 모델 동작이 설정과 다르게 바뀌지 않는다.
        </p>
        <p className="leading-7">
          model ID, beta feature, API version은 provider profile에 적고, 실제로 쓰인 값은 response metadata에 남긴다. request log는 content와 tool argument를 기본으로 가리고 request ID와 schema version 위주로 남긴다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          SSE parser는 transport framing과 provider event를 분리한다
        </h3>
        <div className="not-prose my-8">
          <SseFramingViz />
        </div>

        <p className="leading-7">
          HTTP chunk 하나가 SSE event 하나라는 보장은 없다. byte stream을 SSE framing 규칙으로 event로 만든 다음 <code>event</code>와 <code>data</code>를 provider schema로 parse한다. 되도록 official SDK의 streaming helper를 쓰고, 직접 만든다면 CRLF, 여러 data line, comment, 쪼개진 UTF-8, 크기가 제한된 buffer를 test한다.
        </p>
        <p className="leading-7">
          공식 문서에 따르면 message start, content block start·delta·stop, message delta, message stop 사이에 ping과 error가 끼어들 수 있고 새 event type도 앞으로 추가될 수 있다. 그러니 unknown event를 stream 전체가 깨진 것으로 보지 말고, telemetry에 남긴 뒤 안전하게 건너뛰는 forward-compatible 정책이 필요하다.</p>
        <p className="leading-7">그런데 pinned <code>SseParser</code>는 frame을 공통 <code>StreamEvent</code> enum으로 곧바로 deserialize해서, enum에 없는 새 event는 parse error가 될 수 있고 내부 buffer에도 정해진 최대 크기가 없다. 다 구현된 부분이 아니라 contract test와 bounded framing으로 보강해야 할 자리다.
        </p>

        <div id="paper-claw-streaming-spec" className="scroll-mt-24">
          <CitationBlock
            source="Anthropic Messages API — Streaming messages"
            href="https://platform.claude.com/docs/en/build-with-claude/streaming"
            citeKey={2}
          >
            <p>
              <strong>문제:</strong> message와 content block이 여러 SSE frame으로 나뉘어 올 때 lifecycle을 복원하는 일. <strong>기여:</strong> 공식 문서가 event 순서, delta 종류, ping·error, 새 event type의 가능성을 정의한다.
            </p>
            <p>
              <strong>전제:</strong> 지금의 API version·model·beta와 HTTP transport 고정. <strong>근거 범위:</strong> Anthropic wire protocol의 event semantics다. <strong>일반화 금지:</strong> Claw parser가 모든 frame size·unknown event·network EOF를 이미 안전하게 처리한다는 증거는 아니다.
            </p>
          </CitationBlock>
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          block이 끝나기 전의 tool input: JSON 문자열 조각
        </h3>
        <p className="leading-7">
          tool-use block의 <code>input_json_delta</code>는 완성된 object가 아니라 partial JSON string이다. block index와 tool-use ID별 buffer에 순서대로 쌓고, <code>content_block_stop</code>이 오면 한 번만 parse해 schema를 검증한다. delta가 올 때마다 임시 JSON을 억지로 고치면 잘못된 argument가 실행될 수 있다.
        </p>
        <p className="leading-7">
          한 response에 block이 여러 개 있을 수 있으니 전역 buffer 하나로 받지 않는다. block stop 없이 connection이 끊기거나 message error가 오면, 그 tool call은 incomplete로 버리고 executor에 넘기지 않는다.
        </p>
        <div className="not-prose my-8">
          <BlockBufferViz />
        </div>

        <p className="leading-7">
          예를 들어 block 0의 조각 <code>{`{"path":"src/`}</code>, block 1의 조각 <code>{`{"query":"auth"}`}</code>, 다시 block 0의 <code>{`login.ts"}`}</code>가 이 순서로 온다면 index별 buffer가 두 개 필요하다.</p>
        <p className="leading-7">Block 0이 stop되어 JSON이 완성돼도 message-level error가 뒤따를 수 있다. parser가 말하는 “문법 완성”과 런타임의 “실행할 수 있는 call로 commit”은 따로 판단해야 한다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          usage와 stop reason을 확정하는 시점
        </h3>
        <p className="leading-7">
          usage field는 stream 중 여러 event에 나뉘어 올 수 있어, provider 규칙대로 누적해 terminal event에서 최종 usage를 만든다. text를 일부 받았더라도 error나 network EOF 때문에 정상 stop을 못 받았다면 success로 표시하지 않고, partial output과 failure를 함께 돌려준다.
        </p>
        <p className="leading-7">
          retry는 response byte를 받기 전의 일시적 실패나 rate limit처럼 안전한 경우로 좁힌다. 출력을 일부 받은 request를 자동으로 다시 보내면 text와 tool call이 중복될 수 있으므로, 새 attempt로 분명히 시작하거나 사용자에게 상태를 보여 준다.
        </p>
      </div>
    </section>
  );
}
