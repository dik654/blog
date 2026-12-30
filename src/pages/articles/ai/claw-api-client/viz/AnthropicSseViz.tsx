import {
  ProviderFrame,
  ProviderRule,
  ProviderSteps,
} from "./ProviderVizPrimitives";

export default function AnthropicSseViz() {
  return (
    <ProviderFrame
      label="ANTHROPIC BLOCK STREAM"
      title="메시지와 블록의 경계를 어떻게 찾을까?"
      description="전송 조각을 모아 SSE 이벤트를 읽는다. 블록 번호에 맞춰 텍스트, 추론 내용, 도구 입력의 변경분을 이어 붙이고 정상 종료를 확인한다."
      note="ping·error·unknown event를 처리하고, block stop이 없는 tool input은 executor에 넘기지 않는다."
    >
      <ProviderSteps
        items={[
          {
            label: "01",
            title: "Frame SSE",
            body: "HTTP byte stream에서 온전한 SSE event를 만든다.",
            tone: "blue",
          },
          {
            label: "02",
            title: "Parse event",
            body: "message·block·ping·error type을 검증한다.",
            tone: "violet",
          },
          {
            label: "03",
            title: "Assemble blocks",
            body: "index와 tool-use ID별 delta를 따로 쌓는다.",
            tone: "amber",
          },
          {
            label: "04",
            title: "Emit terminal",
            body: "stop reason·usage·완성 block을 내부 event로 확정한다.",
            tone: "emerald",
          },
        ]}
      />
      <ProviderRule>
        text를 일부 받았어도 정상 terminal event가 없으면 partial failure로 돌려준다.
      </ProviderRule>
    </ProviderFrame>
  );
}
