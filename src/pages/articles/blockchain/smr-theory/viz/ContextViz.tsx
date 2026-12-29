import { DistributedFrame, Flow } from "../../distributed-systems/viz/DistributedVizPrimitives";

export default function ContextViz() {
  return (
    <DistributedFrame
      eyebrow="TOP-DOWN MAP"
      title="명령을 같은 순서로 적용해 같은 상태를 만든다"
      description="복제본이 여러 개여도 클라이언트의 요청을 받자마자 실행하지 않는다. 로그의 몇 번째 자리에 넣을지 합의한 뒤 결정적 상태 머신에 적용한다."
      note="로그를 복제해도 외부에 영향을 미치는 일이 정확히 한 번만 일어난다고 보장할 수는 없다. 클라이언트의 요청 식별자와 실제 처리 내역을 보여 주는 증거가 따로 필요하다."
    >
      <Flow steps={[
        { label: "REQUEST", title: "명령 제안", body: "클라이언트가 재시도해도 바뀌지 않는 요청 식별자와 명령을 보낸다." },
        { label: "ORDER", title: "Log 위치 결정", body: "합의로 임기와 로그 번호, 그 자리에 쓸 명령을 정한다." },
        { label: "APPLY", title: "순서대로 실행", body: "복제본마다 똑같이 확정한 로그 앞부분을 정해진 차례와 규칙에 따라 적용한다." },
        { label: "REPLY", title: "결과와 receipt", body: "확정한 결과와 요청이 중복됐는지 여부를 클라이언트에게 알려 준다." },
      ]} />
    </DistributedFrame>
  );
}
