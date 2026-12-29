import { DistributedFrame, Flow } from "../../distributed-systems/viz/DistributedVizPrimitives";

export default function LogReplicationViz() {
  return (
    <DistributedFrame
      eyebrow="RAFT PATH"
      title="추가와 확정, 적용은 서로 다른 단계다"
      description="리더는 자기 로그에 항목을 적었다는 이유만으로 클라이언트에 성공을 알리지 않는다. 현재 임기의 항목을 정족수만큼 복제한 다음에 확정한 로그 번호를 앞으로 옮긴다."
      note="팔로어가 디스크에 쓸 때, 네트워크로 ACK를 보낼 때, 리더가 확정할 때, 상태 머신이 적용할 때를 나눠 중단을 시험한다. 그래야 복구할 수 있는 범위와 응답할 수 있는 시점을 확인할 수 있다."
    >
      <Flow steps={[
        { label: "01", title: "Append", body: "리더가 임기와 번호, 명령을 자기 로그에 남겨 복구할 수 있게 한다." },
        { label: "02", title: "Replicate", body: "팔로어는 직전 항목의 임기(prevLogTerm)와 번호(prevLogIndex)를 확인하고 추가했다는 응답(ACK)을 보낸다." },
        { label: "03", title: "Commit", body: "과반에 현재 임기의 항목이 있으면 리더는 확정한 로그 번호를 앞으로 옮긴다." },
        { label: "04", title: "Apply", body: "각 복제본은 확정된 로그 앞부분부터 차례대로 상태 머신에 반영한다." },
      ]} />
    </DistributedFrame>
  );
}
