import { ToolFrame, ToolRule, ToolSteps } from "./ToolVizPrimitives";

export default function PluginArchViz() {
  return (
    <ToolFrame
      label="EXTENSION ADAPTER"
      title="외부 metadata와 executor를 host contract로 낮춘다"
      description="plugin과 MCP의 lifecycle은 각 owner에게 남기되, 모델과 dispatch가 보는 spec·identity·effect·result 형식은 adapter가 통일한다."
      note="외부 description과 error는 untrusted text다. source label을 보존하고 길이 제한·redaction을 적용하며 instruction과 같은 권한을 주지 않는다."
    >
      <ToolSteps
        items={[
          {
            label: "SOURCE",
            title: "Plugin / MCP",
            body: "manifest나 protocol에서 untrusted metadata와 executor handle을 받는다.",
            tone: "violet",
          },
          {
            label: "ADAPTER",
            title: "Host validate",
            body: "이름·schema·capability와 source instance를 host가 검증한다.",
            tone: "blue",
          },
          {
            label: "REGISTRY",
            title: "Resolve & publish",
            body: "name·schema 충돌을 해결하고 새 generation을 publish한다.",
            tone: "amber",
          },
          {
            label: "RUNTIME",
            title: "Dispatch",
            body: "공통 validation, permission, deadline, result 계약을 적용한다.",
            tone: "emerald",
          },
        ]}
      />
      <ToolRule>
        source가 재시작되면 이전 generation의 executor handle과 진행 중인 call을
        새 instance에 말없이 연결하지 않는다.
      </ToolRule>
    </ToolFrame>
  );
}
