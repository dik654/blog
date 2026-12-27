import { CitationBlock } from "@/components/ui/citation";
import DimmTypeViz from "./viz/DimmTypeViz";
import DimmLoadViz from "./viz/DimmLoadViz";

const types = [
  ["UDIMM", "제어기가 DRAM을 직접 구동한다.", "적은 수의 모듈로 간단히 구성한다."],
  [
    "RDIMM",
    "RCD가 명령과 주소 신호를 받아 다시 보낸다.",
    "서버의 랭크 수와 용량을 늘린다.",
  ],
  [
    "3DS RDIMM",
    "RCD 뒤에 쌓은 DRAM 다이를 논리 랭크로 다룬다.",
    "모듈 하나의 용량을 높인다.",
  ],
  [
    "MRDIMM",
    "두 랭크에서 나온 데이터를 번갈아 보낸다.",
    "지원 장비에서 대역폭을 높인다.",
  ],
] as const;

export default function RDIMM() {
  return (
    <section id="rdimm" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        메모리 모듈에 따라 제어기의 부담이 어떻게 달라질까?
      </h2>
      <DimmTypeViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <div id="dimm-electrical-load" className="scroll-mt-24">
          <DimmLoadViz />
          <p>
            메모리 모듈의 종류에 따라 제어기와 DRAM 사이의 전기적 부하와 데이터 경로가 달라진다. UDIMM은 중간 버퍼 없이 직접 연결한다. RDIMM은 명령과 주소 신호를 받아 다시 내보내는 부품인 RCD(Registering Clock Driver)를 써서 제어기의 부담을 줄인다.</p>
        <p>3DS는 칩의 실리콘 조각인 다이를 여러 층으로 쌓아 용량을 늘린다. MRDIMM은 두 랭크의 데이터를 한 통로에 번갈아 실어 보낸다. 이 방식을 지원하는 장비에서 전송률을 높일 수 있다.
          </p>
        </div>
        <div className="not-prose my-6 overflow-hidden rounded-lg border border-border/70">
          <div className="hidden grid-cols-[0.7fr_1.5fr_1.1fr] gap-3 border-b bg-muted/30 px-4 py-3 text-xs font-semibold text-muted-foreground md:grid">
            <span>Type</span>
            <span>제어기에서 DRAM까지</span>
            <span>설계 목적</span>
          </div>
          <div className="divide-y divide-border/70">
            {types.map(([type, path, goal]) => (
              <article
                key={type}
                className="grid min-w-0 gap-2 px-4 py-4 text-sm md:grid-cols-[0.7fr_1.5fr_1.1fr] md:gap-3"
              >
                <strong>{type}</strong>
                <p className="break-words">{path}</p>
                <p className="break-words text-muted-foreground">{goal}</p>
              </article>
            ))}
          </div>
        </div>
        <div id="memory-population-compatibility" className="scroll-mt-24">
          <h3>모듈을 고르기 전에 보드의 장착 조건을 확인한다</h3>
          <p>
            CPU가 지원하는 DDR 세대와 모듈 종류, 보드의 슬롯 장착 순서부터 확인한다. 모듈 용량과 랭크 수, DRAM 밀도와 x4 또는 x8 구성도 본다. 채널당 모듈 하나와 둘을 꽂을 때의 최고 전송률(MT/s), BIOS 버전까지 확인한다.</p>
        <p>UDIMM과 RDIMM은 전기적 연결 방식이 다르므로 DDR5 모듈의 홈 모양이 비슷해 보여도 섞을 수 없다. 빈 채널부터 고르게 채우면 대역폭을 확보하기 유리하다. 정확한 슬롯 순서는 서버 설명서를 따른다.
          </p>
          <p>
            시험할 때는 BIOS가 보고한 채널과 속도, 용량부터 확인한다. 고친 오류가 원래 얼마나 있었는지 기록하고 같은 NUMA 노드의 메모리 대역폭을 잰다. 메모리 부하 시험을 거친 뒤 실제 작업을 다시 실행한다. 제조사의 호환 목록(QVL)은 검증한 조합을 알려 준다. 목록에 없다고 반드시 실패하는 것은 아니지만 운영 장비라면 기술 지원과 교체 가능성까지 고려한다.
          </p>
        </div>
        <div id="paper-jedec-dimm-modules" className="scroll-mt-24">
          <CitationBlock
            source="JEDEC — DDR5 Registered DIMM Design Specification"
            citeKey={4}
            href="https://www.jedec.org/standards-documents/docs/jesd82-511"
          >
            JEDEC의 모듈 규격은 RCD와 등록형 메모리 모듈의 전기적 특성과 통신 방식을 정의한다. CPU가 실제로 지원하는 용량과 랭크 수, 채널당 모듈 수(DPC), 전송률은 해당 서버의 메모리 장착 안내서를 기준으로 삼는다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
