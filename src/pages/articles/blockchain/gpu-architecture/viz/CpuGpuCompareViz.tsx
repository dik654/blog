import { Arrow, GpuFlow, GpuNode } from "./GpuArchitectureVizPrimitives";

export default function CpuGpuCompareViz() {
  return (
    <GpuFlow
      title="CPU와 GPU는 기다리는 시간을 어떻게 줄일까?"
      description="CPU는 스레드 하나가 덜 기다리도록 하고 GPU는 한 워프가 기다리는 사이에 다른 워프를 실행하는 데 무게를 둔다."
    >
      <div className="grid min-w-0 gap-6 lg:grid-cols-2">
        <section className="min-w-0 border-l border-slate-400/60 pl-4">
          <p className="text-sm font-bold">CPU · 짧은 지연</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto_1fr]">
            <GpuNode title="큰 코어" detail="분기 예측과 비순차 실행" />
            <Arrow />
            <GpuNode
              title="스레드 하나의 실행 시간 단축"
              detail="복잡한 분기 처리"
              tone="control"
            />
          </div>
        </section>
        <section className="min-w-0 border-l border-emerald-400/60 pl-4">
          <p className="text-sm font-bold">GPU · 높은 처리량</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto_1fr]">
            <GpuNode
              title="함께 머무는 여러 워프"
              detail="독립적인 스레드 상태"
              tone="compute"
            />
            <Arrow />
            <GpuNode
              title="높은 총 처리량"
              detail="대기 중 다른 워프에 명령 발행"
              tone="memory"
            />
          </div>
        </section>
      </div>
    </GpuFlow>
  );
}
