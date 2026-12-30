import { DistributedFrame, Ledger } from "../../distributed-systems/viz/DistributedVizPrimitives";

export default function ConsensusOverviewViz() {
  return (
    <DistributedFrame
      eyebrow="같은 송금을 처리한 두 방식"
      title="잔액은 둘 다 90이지만 확정의 근거는 다르다"
      description="초당 거래 수(TPS)나 평균 블록 간격만 보면 어떤 자원이 들고 언제까지 기록이 바뀔 수 있는지 알기 어렵다."
      note="여기서는 누구나 참여할 수 있는 네트워크에서 PoW와 PoS를 비교한다. BFT 방식의 투표 조건은 별도로 살펴본다."
    >
      <Ledger
        columns={2}
        items={[
          { label: "공통", title: "잔액과 서명 검사", body: "누가 제안했든 잔액에서 10을 빼고 결과가 맞는지 확인한다.", example: "100 − 10 = 90" },
          { label: "현재 선택", title: "어느 가지를 따를까?", body: "PoW에서는 유효한 가지마다 쌓인 작업량을 비교한다. PoS에서는 각 프로토콜의 규칙에 따라 지분 투표를 반영한다.", example: "현재 선택(fork choice) → 지금 따를 블록(head)" },
          { label: "확정", title: "무엇을 더 확인할까?", body: "PoW에서는 뒤에 작업이 더 쌓일수록 앞선 기록이 바뀔 가능성이 낮아진다. 이 PoS 예에서는 체크포인트 사이의 표와 확정 조건을 확인한다.", example: "현재 블록의 변경 ≠ 확정한 기록의 충돌" },
          { label: "평가", title: "같은 조건에서 비교", body: "기록이 몇 블록이나 바뀌었는지, 확정한 기록이 충돌하는지, 복구에 시간이 얼마나 걸리는지 확인한다. 자원 비용과 참여가 한쪽에 몰린 정도도 함께 본다.", example: "같은 프로그램 · 설정 · 참여자 · 장애 기록" },
        ]}
      />
    </DistributedFrame>
  );
}
