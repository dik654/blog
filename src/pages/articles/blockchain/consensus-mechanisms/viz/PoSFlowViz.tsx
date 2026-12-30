import { DistributedFrame, Flow } from "../../distributed-systems/viz/DistributedVizPrimitives";

export default function PoSFlowViz() {
  return (
    <DistributedFrame
      eyebrow="PoS 진행 순서"
      title="각 표가 어느 기록을 지지하는지 확인한 뒤 지분을 더한다"
      description="일정한 간격으로 정한 기록 지점을 체크포인트라고 한다. 검증자의 표가 가리키는 블록과 출발·대상 체크포인트를 살피고 서명도 확인한다."
      note="시간 단위와 필요한 표의 비율은 각 프로토콜의 버전별 규격에서 확인한다."
    >
      <Flow
        steps={[
          { label: "01 등록", title: "지분과 서명 키", body: "검증자가 담보로 맡긴 지분과 서명에 쓸 키를 등록한다." },
          { label: "02 제안", title: "블록 후보", body: "제안자는 부모 블록을 가리키고 상태 변화를 담은 새 블록을 전파한다." },
          { label: "03 투표", title: "현재 블록과 체크포인트", body: "다른 검증자는 유효성을 확인하고 현재 따를 블록과 출발·대상 지점에 표를 던진다." },
          { label: "04 판정", title: "지분 합과 확정 조건", body: "전체 100 중 70이면 2/3 기준을 충족한다. 최종 확정에는 지점 사이의 추가 조건이 있다." },
        ]}
      />
    </DistributedFrame>
  );
}
