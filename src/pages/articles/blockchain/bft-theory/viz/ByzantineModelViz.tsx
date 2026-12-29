import { DistributedFrame, Ledger } from "../../distributed-systems/viz/DistributedVizPrimitives";

export default function ByzantineModelViz() {
  return (
    <DistributedFrame
      eyebrow="Failure × timing"
      title="참여자가 할 수 있는 일과 통신 시간을 따로 본다"
      description="중단과 누락, 비잔틴 장애는 프로세스의 행동을 구분한다. 동기와 비동기, 부분 동기는 메시지 전달과 처리 시간에 어떤 상한이 있는지를 구분한다."
      note="대기 시간이 지났다고 느린지, 통신이 끊겼는지, 아예 멈췄는지 구별할 수는 없다. 서명으로 서로 다른 말을 보내는 행동을 막지는 못하지만 누가 모순되는 메시지를 보냈는지 확인할 수 있다."
    >
      <Ledger columns={2} items={[
        { label: "crash", title: "침묵하거나 멈춤", body: "프로토콜의 상태가 더는 바뀌지 않는다. 상대마다 앞뒤가 맞지 않는 값을 보내지는 않는다.", example: "no reply ≠ malicious proof" },
        { label: "Byzantine", title: "임의 행동·equivocation", body: "상대에 따라 서로 모순되는 메시지를 보내거나 일부 전송만 빼거나 잘못된 후보를 제안하는 등 규칙에서 벗어날 수 있다.", example: "D→A: vote(7, X), D→C: vote(7, Y)" },
        { label: "authentication", title: "출처와 무결성", body: "서명은 서명자와 서명한 바이트를 연결해 준다. 내용이 참인지, 필요할 때 구할 수 있는지까지 보장하지는 않는다.", example: "valid signature ∧ dishonest vote 가능" },
        { label: "partial synchrony", title: "GST 뒤 progress", body: "지연 중에도 안전성 규칙을 지킨다. 미리 알 수 없는 안정화 시점(GST)이 지난 뒤 지연 시간에 상한이 생기면 진행성을 얻는다.", example: "before GST: halt 가능 · after GST: view advances" },
      ]} />
    </DistributedFrame>
  );
}
