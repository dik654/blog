import { DistributedFrame, Ledger } from "./DistributedVizPrimitives";

export default function SystemModelViz() {
  return (
    <DistributedFrame
      eyebrow="가정 지도"
      title="시간과 고장, 통신 경로에 관한 가정에 따라 보장이 달라진다"
      description="프로토콜 이름만으로는 대기 시간이 끝난 뒤 무엇을 알 수 있는지, 어떤 고장을 견딜 수 있는지 알기 어렵다. 세 가지 가정을 확인한다."
      note="대기 시간이 지났다는 사실만으로는 느린 노드와 멈춘 노드를 확실히 가려낼 수 없다. 부분 동기 모델에서는 진행 방식을 바꾸는 신호로 쓴다."
    >
      <Ledger
        items={[
          { label: "시간", title: "언제 도착하는가", body: "동기·비동기·부분 동기 중 어떤 시간 모델을 쓰는지 확인한다.", example: "GST 이후 지연 ≤ Δ" },
          { label: "고장", title: "노드는 어떻게 실패하는가", body: "중단과 누락, 비잔틴 장애는 각각 허용하는 행동이 다르다.", example: "중단 ≠ 수신자별 거짓말" },
          { label: "채널", title: "메시지를 무엇까지 믿는가", body: "손실이나 중복, 순서 변경이 가능한지와 발신자를 인증하는지 살핀다.", example: "재시도 + 요청 ID → 중복 제거" },
        ]}
      />
    </DistributedFrame>
  );
}
