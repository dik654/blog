import {
  HardwareArrow,
  HardwareNode,
  HardwareViz,
} from "@/components/viz/hardware-flow";

export default function DimmTypeViz() {
  return (
    <HardwareViz
      title="모듈에 따라 전기적 부하와 데이터 경로가 달라진다"
      description="제어기가 지원하는 버퍼와 랭크 구조를 따라간다."
    >
      <div className="grid min-w-0 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <HardwareNode
          title="메모리 제어기"
          detail="모듈 종류와 채널, 채널당 모듈 수"
          tone="blue"
        />
        <HardwareArrow label="명령과 데이터" />
        <HardwareNode
          title="버퍼 방식"
          detail="UDIMM은 직접 연결하고 RDIMM은 RCD를 쓴다. MRDIMM은 데이터를 번갈아 보낸다."
          tone="violet"
        />
        <HardwareArrow label="랭크 구동" />
        <HardwareNode
          title="DRAM 구성"
          detail="랭크 수와 밀도, 3DS 적층"
          tone="emerald"
        />
      </div>
      <div className="mt-5">
        <HardwareNode
          title="호환 조건"
          detail="CPU의 메모리 사양과 보드의 호환 목록(QVL), 슬롯 장착 규칙과 펌웨어 버전이 모두 맞아야 한다."
          tone="amber"
        />
      </div>
    </HardwareViz>
  );
}
