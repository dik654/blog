import {
  HardwareArrow,
  HardwareNode,
  HardwareViz,
} from "@/components/viz/hardware-flow";

export default function DdrArchitectureViz() {
  return (
    <HardwareViz
      title="DDR5는 한 모듈의 요청 경로를 두 하위 채널로 나눈다"
      description="채널 폭과 전송률, 쓰는 채널 수로 대역폭을 계산한다. 기다리는 시간은 클록 주기 수로부터 나노초 단위로 구한다."
    >
      <div className="grid min-w-0 gap-6 lg:grid-cols-2">
        <div className="min-w-0 border-l border-slate-400/60 pl-4">
          <p className="text-sm font-bold">DDR4 모듈의 경로</p>
          <div className="mt-3 grid gap-3 md:grid-cols-[1fr_auto_1fr]">
            <HardwareNode title="64비트 채널" detail="명령을 보내는 통로 하나" />
            <HardwareArrow />
            <HardwareNode
              title="연속 전송"
              detail="한 채널로 데이터 전송"
              tone="amber"
            />
          </div>
        </div>
        <div className="min-w-0 border-l border-violet-400/60 pl-4">
          <p className="text-sm font-bold">DDR5 모듈의 경로</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <HardwareNode
              title="하위 채널 A"
              detail="독립 명령과 32비트 데이터"
              tone="violet"
            />
            <HardwareNode
              title="하위 채널 B"
              detail="독립 명령과 32비트 데이터"
              tone="blue"
            />
          </div>
        </div>
      </div>
      <div className="mt-5 grid min-w-0 gap-3 sm:grid-cols-3">
        <HardwareNode
          title="이론 대역폭"
          metric="초당 전송 수 × 8 B × 채널 수"
          detail="전송 상한"
          tone="emerald"
        />
        <HardwareNode
          title="CAS 시간"
          metric="CL × 클록 주기"
          detail="읽기 시간의 일부만 계산"
          tone="amber"
        />
        <HardwareNode
          title="실제 결과"
          metric="GB/s · ns"
          detail="NUMA 이동과 대기 시간 포함"
          tone="rose"
        />
      </div>
    </HardwareViz>
  );
}
