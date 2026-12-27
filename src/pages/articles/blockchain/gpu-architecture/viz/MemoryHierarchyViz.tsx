import { Arrow, GpuFlow, GpuNode } from "./GpuArchitectureVizPrimitives";

export default function MemoryHierarchyViz() {
  return (
    <GpuFlow
      title="가까운 캐시에서 값을 찾으면 HBM에서 덜 읽는다"
      description="각 저장소의 데이터를 누가 쓰는지, 얼마나 많이 담고 옮길 수 있는지 비교한다. 접근 시간은 장치마다 다르다."
      note="레지스터에서 밀려난 값은 스레드 전용 로컬 메모리 주소에 놓인다. 이 주소는 장치 메모리에 있으므로 캐시에서 값을 찾지 못하면 칩 밖까지 읽으러 간다."
    >
      <div className="grid min-w-0 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
        <GpuNode
          title="레지스터"
          detail="스레드 전용 피연산자"
          tone="compute"
        />
        <Arrow label="스필·재사용" />
        <GpuNode
          title="공유 메모리와 L1"
          detail="블록 협업과 SM별 캐시"
          tone="control"
        />
        <Arrow label="캐시 미스" />
        <GpuNode title="L2" detail="모든 SM이 공유" tone="memory" />
        <Arrow label="캐시 미스" />
        <GpuNode
          title="HBM / GDDR"
          detail="큰 용량과 긴 접근 지연"
          tone="risk"
        />
      </div>
    </GpuFlow>
  );
}
