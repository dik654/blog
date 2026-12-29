import { DistributedFrame, Flow } from "../../distributed-systems/viz/DistributedVizPrimitives";

export default function SafetyLivenessViz() {
  return (
    <DistributedFrame
      eyebrow="Certificate lifecycle"
      title="이전 결정을 뒷받침하는 증거를 보존하며 대표를 바꾼다"
      description="대기 시간이 지났다고 아무 값이나 다시 제안하지 않는다. 새 대표는 이전 차수에서 얻은 인증서와 잠금 중 가장 강한 근거를 모아 안전한 값을 이어받는다."
      note="차수 진행을 조율하는 페이스메이커와 타임아웃은 진행을 돕는다. 안전한 제안을 정하는 잠금과 인증서 규칙을 건너뛸 권한을 주지는 않는다."
    >
      <Flow steps={[
        { label: "01 lock", title: "Safe value를 잠금", body: "복제본은 프로토콜의 인증서 조건을 보고 자기 잠금을 갱신한다." },
        { label: "02 timeout", title: "Progress 부족 관찰", body: "대기 시간이 지났다는 인증서로 진행 차수를 옮길 근거를 얻는다. 대표의 고장이 완전히 입증되는 것은 아니다." },
        { label: "03 view change", title: "Evidence 인계", body: "새 대표가 정족수로부터 가장 높은 차수의 안전한 인증서를 모은다." },
        { label: "04 resume", title: "GST 뒤 진행", body: "대표가 정직하고 지연 시간이 상한 안에 들어오면 충돌하는 확정 없이 새 인증서를 만든다." },
      ]} />
    </DistributedFrame>
  );
}
