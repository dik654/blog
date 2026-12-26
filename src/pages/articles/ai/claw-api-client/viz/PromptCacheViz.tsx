import {
  ProviderFrame,
  ProviderRule,
  ProviderSteps,
} from "./ProviderVizPrimitives";

export default function PromptCacheViz() {
  return (
    <ProviderFrame
      label="STABLE PREFIX DESIGN"
      title="재사용 가능한 prefix와 매번 바뀌는 suffix를 분리한다"
      description="provider가 똑같은 prefix 계산을 다시 쓸 수 있도록 tool·instruction·reference 순서를 고정하고, hit는 실제 usage로 확인한다."
      note="TTL·breakpoint·최소 길이·usage·가격은 provider와 model 세대별 공식 문서를 기준으로 읽는다."
    >
      <ProviderSteps
        items={[
          {
            label: "STABLE 01",
            title: "Tool schemas",
            body: "정렬과 serialization을 고정한 tool contract다.",
            tone: "blue",
          },
          {
            label: "STABLE 02",
            title: "Instructions",
            body: "timestamp가 섞이지 않은 system·reference context다.",
            tone: "violet",
          },
          {
            label: "BOUNDARY",
            title: "Cache breakpoint",
            body: "provider가 지원하는 방식으로 stable prefix의 끝을 표시한다.",
            tone: "amber",
          },
          {
            label: "DYNAMIC",
            title: "History + user",
            body: "이번 요청에서 달라지는 suffix와 새 output이다.",
            tone: "emerald",
          },
        ]}
      />
      <ProviderRule>
        request hit rate 대신 cache read·write token, miss 원인, TTFT를 함께 잰다.
      </ProviderRule>
    </ProviderFrame>
  );
}
