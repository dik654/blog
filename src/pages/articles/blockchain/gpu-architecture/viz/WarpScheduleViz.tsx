import { Arrow, GpuFlow, GpuNode } from "./GpuArchitectureVizPrimitives";

export default function WarpScheduleViz() {
  return (
    <GpuFlow
      title="워프 A가 읽기를 기다리면 워프 B가 실행된다"
      description="스케줄러는 자신에게 배정된 워프 중 필요한 값과 실행 장치가 준비된 워프를 골라 명령을 내보낸다."
    >
      <div className="grid min-w-0 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <GpuNode
          title="워프 A가 대기한다"
          detail="HBM에서 읽을 값이 아직 오지 않았다"
          tone="risk"
        />
        <Arrow label="선택" />
        <GpuNode
          title="워프 B는 준비됐다"
          detail="독립적으로 쓸 값이 준비됐다"
          tone="compute"
        />
        <Arrow label="명령 발행" />
        <GpuNode
          title="실행 장치"
          detail="워프 B의 명령을 수행한다"
          tone="control"
        />
      </div>
      <div className="mt-5 grid min-w-0 gap-3 sm:grid-cols-3">
        <GpuNode
          title="레지스터 한도"
          detail="스레드당 더 쓰면 워프가 줄 수 있다"
        />
        <GpuNode
          title="공유 메모리 한도"
          detail="블록당 더 쓰면 블록이 줄 수 있다"
        />
        <GpuNode
          title="블록과 스레드 수 한도"
          detail="다른 자원의 제약과 함께 최솟값을 찾는다"
        />
      </div>
    </GpuFlow>
  );
}
