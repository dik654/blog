import { DistributedFrame, Flow } from "../../distributed-systems/viz/DistributedVizPrimitives";

export default function PaxosViz() {
  return (
    <DistributedFrame
      eyebrow="PAXOS SLOT"
      title="더 낮은 제안을 막는 약속과 정족수의 교집합 덕에 선택된 값이 남는다"
      description="새 제안자는 준비 요청에 답한 정족수가 이미 수락한 제안 중 번호가 가장 큰 제안의 값을 이어받는다. 이렇게 해야 서로 다른 두 값이 선택되는 일을 막을 수 있다."
      note="Paxos가 한 자리에서 지키는 안전성과 Multi-Paxos의 리더 관리, 로그와 참여자 재구성, 클라이언트 요청 중복 제거는 각각 따로 살펴야 한다."
    >
      <Flow steps={[
        { label: "PREPARE", title: "번호 n 제안", body: "제안자가 더 큰 제안 번호로 정족수에 해당하는 수락자에게 상태를 묻는다." },
        { label: "PROMISE", title: "낮은 번호 거절", body: "수락자는 앞으로 n보다 낮은 번호의 제안을 수락하지 않겠다고 약속한다." },
        { label: "ADOPT", title: "기존 value 보존", body: "응답 중에 이미 수락한 제안이 있으면 그중 번호가 가장 큰 제안의 값을 이어받는다." },
        { label: "ACCEPT", title: "Quorum chosen", body: "같은 제안을 정족수만큼 수락해 기록하면 값이 선택된다." },
      ]} />
    </DistributedFrame>
  );
}
