import {
  OverviewFrame,
  OverviewRule,
  OverviewSteps,
} from "./OverviewVizPrimitives";

export default function SseFlowViz() {
  return (
    <OverviewFrame
      label="SSE STATE MACHINE"
      title="delta는 누적하고 완성된 block만 session에 commit한다"
      description="text와 tool input은 content block 안에서 조각으로 도착하므로 parser가 시작·누적·종료 상태를 나눠야 한다."
      note="Malformed JSON, 잘못된 block index, early EOF는 별도 fixture로 재현한다. 불완전한 tool call은 실행할 수 있는 값으로 올리지 않는다."
    >
      <OverviewSteps
        items={[
          {
            label: "01 · OPEN MESSAGE",
            title: "message_start",
            body: "assistant message와 stream 상태를 연다.",
            tone: "blue",
          },
          {
            label: "02 · OPEN BLOCK",
            title: "block_start",
            body: "text인지 tool_use인지 block의 type을 확정한다.",
            tone: "violet",
          },
          {
            label: "03 · ACCUMULATE",
            title: "delta × N",
            body: "text나 partial JSON을 순서대로 누적한다.",
            tone: "emerald",
          },
          {
            label: "04 · COMMIT",
            title: "block / message stop",
            body: "완성된 값만 commit하고 stream을 끝낸다.",
            tone: "amber",
          },
        ]}
      />
      <OverviewRule>
        조기 종료는 정상 종료를 줄인 것이 아니다. stream이 중간에 끊기면 host는 불완전한 tool call을 실행하지 않고 명시적인 error state로 넘어간다.
      </OverviewRule>
    </OverviewFrame>
  );
}
