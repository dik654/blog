import {
  HardwareArrow,
  HardwareNode,
  HardwareViz,
} from "@/components/viz/hardware-flow";

export default function CapacityBudgetViz() {
  return (
    <HardwareViz
      eyebrow="용량 계산"
      title="256 GiB로는 왜 부족할까?"
      description="자주 쓰는 데이터와 동시 작업을 합쳐 필요한 용량을 계산하는 예다."
      note="236 GiB의 20%는 47.2 GiB다. 이를 더하면 283.2 GiB가 필요하다. 여러 작업이 공유하는 페이지와 운영체제가 회수할 공간까지 예측하려면 실제 작업 기록이 더 필요하다."
    >
      <div className="grid min-w-0 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <HardwareNode
          title="실제 작업"
          metric="최대 RSS 180 GiB"
          detail="메모리에 올려 둔 데이터의 최댓값"
          tone="blue"
        />
        <HardwareArrow label="+" />
        <HardwareNode
          title="함께 쓰는 공간"
          metric="24 + 32 = 56 GiB"
          detail="운영체제와 캐시, 동시 작업"
          tone="violet"
        />
        <HardwareArrow label="=" />
        <HardwareNode
          title="현재 필요량"
          metric="180 + 56 = 236 GiB"
          detail="성장 여유를 넣기 전"
          tone="emerald"
        />
      </div>
      <div className="mt-3 grid min-w-0 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <HardwareNode
          title="성장 여유 20%"
          metric="236 × 0.20 = 47.2 GiB"
          detail="늘어날 작업과 측정 오차를 위한 가정"
          tone="amber"
        />
        <HardwareArrow label="+" />
        <HardwareNode
          title="현재 필요량"
          metric="236 GiB"
          detail="여유분을 더할 기준 용량"
          tone="blue"
        />
        <HardwareArrow label="=" />
        <HardwareNode
          title="최종 요구량"
          metric="283.2 GiB"
          detail="256 GiB보다 크므로 다음 구성을 검토한다"
          tone="rose"
        />
      </div>
    </HardwareViz>
  );
}
