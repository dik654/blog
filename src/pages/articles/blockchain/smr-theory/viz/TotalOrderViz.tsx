import { DistributedFrame, Ledger } from "../../distributed-systems/viz/DistributedVizPrimitives";

export default function TotalOrderViz() {
  return (
    <DistributedFrame
      eyebrow="DELIVERY CONTRACT"
      title="전체 순서 방송은 같은 메시지를 같은 차례로 전달한다"
      description="네트워크로 메시지가 도착한 순서가 달라도 일치와 전체 순서, 무결성과 조건부 유효성을 만족하도록 전달 순서를 정한다."
      note="방송한 메시지가 수신 버퍼에 도착했다. 프로토콜에서 정한 로그 순서대로 전달하거나 확정한 단계에 이른 것은 아니다."
    >
      <Ledger columns={4} items={[
        { label: "AGREE", title: "Agreement", body: "정상 프로세스 하나가 전달하면 다른 정상 프로세스도 결국 전달한다." },
        { label: "ORDER", title: "Total order", body: "두 메시지를 모두 전달한 정상 프로세스에서는 두 메시지의 앞뒤 순서가 같다." },
        { label: "INTEGRITY", title: "Integrity", body: "같은 메시지를 두 번 전달하거나 없던 메시지를 만들지 않는다." },
        { label: "VALID", title: "Validity", body: "정상 발신자가 방송한 메시지는 명시한 조건에서 결국 전달된다." },
      ]} />
    </DistributedFrame>
  );
}
