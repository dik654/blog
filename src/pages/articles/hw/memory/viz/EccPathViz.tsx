import {
  HardwareArrow,
  HardwareNode,
  HardwareViz,
} from "@/components/viz/hardware-flow";

export default function EccPathViz() {
  return (
    <HardwareViz
      title="칩 안과 밖에서 오류를 잡는 범위가 다르다"
      description="DDR5 칩 내부와 시스템 전체의 오류 정정 기능을 비교한 뒤 실제 복구 절차를 따라간다."
    >
      <div className="grid min-w-0 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <HardwareNode
          title="DRAM 메모리 셀"
          detail="칩 안에서 읽은 값의 오류를 바로잡는다."
          tone="violet"
        />
        <HardwareArrow label="데이터 핀과 모듈" />
        <HardwareNode
          title="시스템 부호어"
          detail="제어기와 ECC 모듈이 검사 비트를 쓴다."
          tone="blue"
        />
        <HardwareArrow label="신드롬" />
        <HardwareNode
          title="오류에 대응하는 절차"
          detail="기록, 격리, 교체, 재검증"
          tone="emerald"
        />
      </div>
      <div className="mt-5">
        <HardwareNode
          title="따로 대비할 장애"
          detail="칩 내부의 ECC가 모듈과 버스까지 보호하지는 않는다. 시스템 ECC를 써도 장비와 서비스, 백업에 생길 장애에는 따로 대비한다."
          tone="rose"
        />
      </div>
    </HardwareViz>
  );
}
