import { DistributedFrame, Ledger } from "../../distributed-systems/viz/DistributedVizPrimitives";

export default function SMRModelViz() {
  return (
    <DistributedFrame
      eyebrow="REPLICA INVARIANT"
      title="출발점과 명령 순서, 실행 규칙을 맞춘다"
      description="매번 상태를 바이트 단위로 복사할 필요는 없다. 복제본이 명령을 실행할 차례와 상태를 바꿀 규칙을 공유하는 것이 SMR의 핵심이다."
      note="시각과 난수, 파일 시스템을 순회하는 순서처럼 복제본마다 달라질 수 있는 입력은 로그에 기록하거나 항상 같은 값이 나오도록 표현 방식을 바꿔야 한다."
    >
      <Ledger items={[
        { label: "STATE", title: "동일한 시작점", body: "저장본의 요약값과 마지막으로 적용한 로그 번호를 보고 복제본의 시작 상태를 확인한다.", example: "S₀ · index 41" },
        { label: "COMMAND", title: "동일한 total order", body: "정직한 복제본은 모두 로그 앞부분을 같은 차례로 전달받는다.", example: "[deposit 3, withdraw 1]" },
        { label: "TRANSITION", title: "결정적 실행", body: "같은 상태에서 같은 명령을 실행하면 다음 상태와 결과가 언제나 같다.", example: "δ(S,c) → (S′,r)" },
      ]} />
    </DistributedFrame>
  );
}
