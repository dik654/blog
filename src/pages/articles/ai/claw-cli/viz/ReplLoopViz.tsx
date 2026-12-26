import { CliFrame, CliRule, CliSteps } from "./CliVizPrimitives";

export default function ReplLoopViz() {
  return (
    <CliFrame
      label="THREE INPUTS"
      title="/status·일반 prompt·EOF는 서로 다른 owner에게 간다"
      description="입력 직후 route를 고정하고, 결과는 모두 같은 session event 기록과 화면 state에 모은다."
      note="모델이 받는 것은 일반 prompt뿐이다. TTY와 JSONL은 표현이 달라도 같은 event identity와 terminal state를 보존해야 한다."
    >
      <CliSteps
        compactMobile
        items={[
          {
            label: "01 · /status",
            title: "Local command",
            body: "Registry handler에서 끝나고 model request는 없다.",
            tone: "blue",
          },
          {
            label: "02 · 테스트를 고쳐줘",
            title: "Model turn",
            body: "Session context를 runtime에 보내 typed event를 받는다.",
            tone: "violet",
          },
          {
            label: "03 · PERMISSION",
            title: "Focus handoff",
            body: "Tool target과 effect를 보여 주는 승인 UI로 focus를 옮긴다.",
            tone: "emerald",
          },
          {
            label: "04 · EOF",
            title: "Deterministic exit",
            body: "EOF를 model text와 떼어 마지막 state·exit code를 확정한다.",
            tone: "amber",
          },
        ]}
      />
      <CliRule>
        세 경로의 결과를 session·turn·event sequence로 묶으면 대화형 화면과 자동화 JSONL을 같은 receipt에서 만들 수 있다.
      </CliRule>
    </CliFrame>
  );
}
