import { DistributedFrame, Flow } from "./DistributedVizPrimitives";

export default function ContextViz() {
  return (
    <DistributedFrame
      eyebrow="전체 지도"
      title="서로 다른 관측에서 검증 가능한 결정까지"
      description="노드마다 메시지를 보는 순서가 다르다. 프로토콜을 설계할 때는 허용할 지연과 고장을 먼저 정한다. 그 범위 안에서 결정이 충돌하지 않고 합의를 계속해 나갈 조건을 찾는다."
      note="합의 규칙은 허용된 실행에서 충돌하는 결정을 막고 조건이 회복되면 다음 결정을 내릴 수 있게 한다. 모든 노드가 매 순간 같은 값을 볼 필요는 없다."
    >
      <Flow
        steps={[
          { label: "01 · 관측", title: "서로 다른 현재 상태", body: "노드마다 요청과 메시지가 도착하는 시각과 순서가 다르다." },
          { label: "02 · 전제", title: "허용할 상황", body: "지연과 통신 경로, 시계, 중단과 임의 행동을 어디까지 허용할지 정한다." },
          { label: "03 · 규칙", title: "결정 증거", body: "투표와 정족수, 라운드에 따라 어느 상태를 채택할지 정한다." },
          { label: "04 · 보장", title: "충돌 방지와 진행", body: "안전성을 지키면 결정이 충돌하지 않는다. 진행성을 지키면 조건을 회복한 뒤 다음 결정을 내릴 수 있다." },
        ]}
      />
    </DistributedFrame>
  );
}
