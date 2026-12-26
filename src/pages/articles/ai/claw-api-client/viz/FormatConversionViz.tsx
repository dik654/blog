import {
  ProviderFrame,
  ProviderRule,
  ProviderSteps,
} from "./ProviderVizPrimitives";

export default function FormatConversionViz() {
  return (
    <ProviderFrame
      label="SEMANTIC ADAPTER"
      title="provider끼리 직접 변환하지 않고 공통 의미 모델을 거친다"
      description="role·content item·tool correlation·terminal state를 보존하는 내부 표현에서 각 API family의 request와 event로 옮긴다."
      note="지원하지 않는 뜻은 말없이 지우지 않고 capability error나 명시적 fallback으로 처리한다."
    >
      <ProviderSteps
        items={[
          {
            label: "RUNTIME",
            title: "Semantic request",
            body: "instruction·content·tools·budget의 뜻을 보존한다.",
            tone: "blue",
          },
          {
            label: "PROFILE",
            title: "Capability check",
            body: "model·API family가 feature를 하나씩 지원하는지 확인한다.",
            tone: "violet",
          },
          {
            label: "ADAPTER",
            title: "Provider payload",
            body: "role·block·tool schema를 정확한 wire format으로 만든다.",
            tone: "amber",
          },
          {
            label: "RUNTIME",
            title: "Semantic events",
            body: "stream·usage·error를 공통 event로 되돌린다.",
            tone: "emerald",
          },
        ]}
      />
      <ProviderRule>
        Anthropic ↔ OpenAI 같은 pairwise converter를 두지 않고, provider 수가 늘어도 그대로인 adapter 경계를 지킨다.
      </ProviderRule>
    </ProviderFrame>
  );
}
