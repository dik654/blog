import {
  HardwareArrow,
  HardwareNode,
  HardwareViz,
} from "@/components/viz/hardware-flow";

export default function CollectiveFabricViz() {
  return (
    <HardwareViz
      title="랭크 사이의 전체 전송 경로가 집단 통신 완료 시간을 결정한다"
      description="노드 안 NVLink·PCIe와 노드 밖 HCA·switch는 같은 operation이 차례로 지나는 구간이다."
    >
      <div className="grid min-w-0 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
        <HardwareNode
          title="Rank · GPU"
          detail="count · datatype · stream"
          tone="violet"
        />
        <HardwareArrow label="local path" />
        <HardwareNode
          title="NVLink · PCIe"
          detail="peer topology · shared root"
          tone="blue"
        />
        <HardwareArrow label="HCA" />
        <HardwareNode
          title="Switched fabric"
          detail="route · congestion · failure"
          tone="emerald"
        />
        <HardwareArrow label="reduce/deliver" />
        <HardwareNode
          title="All ranks complete"
          detail="time · algbw · busbw"
          tone="amber"
        />
      </div>
    </HardwareViz>
  );
}
