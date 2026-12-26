import { ConfigFrame, ConfigRule, ConfigSteps } from "./ConfigVizPrimitives";

export default function WsProtocolViz() {
  return (
    <ConfigFrame
      label="HARDENING TARGET"
      title="sequence와 ack가 stream resume의 기준이 된다"
      description="message type만으로는 부족하고 protocol·session·request·sequence까지 보내야 duplicate, 순서 역전과 재연결을 처리할 수 있다."
      note="이 contract는 pinned remote.rs에 구현됐다는 설명이 아니라 별도 transport가 증명해야 할 release criterion이다."
    >
      <ConfigSteps
        items={[
          {
            label: "IDENTITY",
            title: "Version + session",
            body: "호환 protocol과 현재 runtime generation을 확인한다.",
            tone: "blue",
          },
          {
            label: "ORDER",
            title: "Sequence",
            body: "request 안의 event 순서와 duplicate를 판별한다.",
            tone: "violet",
          },
          {
            label: "DELIVERY",
            title: "Ack + resume",
            body: "마지막 처리 지점부터 replay하거나 snapshot을 보낸다.",
            tone: "emerald",
          },
          {
            label: "CONTROL",
            title: "Bound permission",
            body: "approval을 action digest와 attempt 한 번에 묶는다.",
            tone: "amber",
          },
        ]}
      />
      <ConfigRule>
        bounded queue와 backpressure로 느린 client가 server memory를 고갈시키지 않게 한다.
      </ConfigRule>
    </ConfigFrame>
  );
}
