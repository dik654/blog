import {
  HardwareArrow,
  HardwareNode,
  HardwareViz,
} from "@/components/viz/hardware-flow";

export default function ContextViz() {
  return (
    <HardwareViz
      title="CPU의 요청에 DRAM이 응답하기까지"
      description="제어기와 채널, 메모리 모듈을 따라가며 데이터와 오류 기록이 어디서 나오는지 살핀다."
    >
      <div className="grid min-w-0 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
        <HardwareNode
          title="실행 중인 작업"
          detail="작업 데이터와 접근 위치"
          tone="neutral"
        />
        <HardwareArrow label="요청" />
        <HardwareNode
          title="제어기와 채널"
          detail="대기열과 주소 분산, NUMA"
          tone="blue"
        />
        <HardwareArrow label="명령" />
        <HardwareNode
          title="메모리 모듈과 랭크"
          detail="신호 부하와 채널당 모듈 수"
          tone="violet"
        />
        <HardwareArrow label="읽기와 쓰기" />
        <HardwareNode
          title="DRAM과 오류 관리"
          detail="데이터와 ECC, 오류 기록"
          tone="emerald"
        />
      </div>
    </HardwareViz>
  );
}
