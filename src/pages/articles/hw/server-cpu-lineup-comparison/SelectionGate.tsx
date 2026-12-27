import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import GateViz from "./viz/GateViz";

const SNAPSHOT = [
  {
    tier: "EPYC 9005 · 1소켓",
    lanes: "최대 128 PCIe 5.0",
    channels: "12채널",
    note: "서버 운영 기능은 실제 보드·섀시에서 확인",
  },
  {
    tier: "Threadripper PRO 9000 WX · WRX90",
    lanes: "144 사용 가능 · 최대 128 Gen 5",
    channels: "8채널",
    note: "단일 소켓 다중 GPU 워크스테이션 예시",
  },
  {
    tier: "Threadripper 9000 · TRX50",
    lanes: "88 사용 가능 · 최대 80 Gen 5",
    channels: "4채널",
    note: "같은 sTR5라도 PRO 플랫폼과 예산이 다름",
  },
];

export default function SelectionGate() {
  return (
    <section id="selection-gate" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">176레인이 필요한 서버에는 어떤 구성이 맞을까?</h2>
      <GateViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          연결할 장치를 먼저 적고 레인과 메모리 채널이 얼마나 필요한지 계산한다. 그 조건을 만족하는 제품군에서 CPU를 고른다. 제품부터 고르면 슬롯 부족이나 대역폭 문제를 조립 단계에서야 알아챌 수 있다.
        </p>

        <p className="leading-7">
          여섯 단계로 살핀다. 장치 목록을 만들고 레인을 센 뒤 메모리 용량과 NUMA 배치를 정한다. 네 번째로 CPU가 맡는 작업을 측정하고 다섯 번째로 전력과 냉각, 섀시의 한도를 확인한다. 마지막으로 소프트웨어 이용료와 원격 관리, 이중화 비용을 더한다. 코어나 소켓 단위로 요금을 매기면 CPU 하나를 늘렸을 때 추가 이용료가 CPU 구매가보다 클 수도 있다.
        </p>
      </div>

      <div className="not-prose my-6">
        <table className="hidden w-full border border-border text-sm md:table">
          <thead>
            <tr className="bg-muted/50">
              {["계열", "PCIe 레인", "메모리 채널", "맞는 구성"].map((h) => (
                <th key={h} className="border border-border px-3 py-2 text-left font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SNAPSHOT.map((r) => (
              <tr key={r.tier}>
                <td className="border border-border px-3 py-2 font-medium">{r.tier}</td>
                <td className="border border-border px-3 py-2">{r.lanes}</td>
                <td className="border border-border px-3 py-2">{r.channels}</td>
                <td className="border border-border px-3 py-2 text-muted-foreground">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="grid gap-3 md:hidden">
          {SNAPSHOT.map((row) => (
            <article key={row.tier} className="min-w-0 border border-border bg-card p-4">
              <h3 className="break-keep text-sm font-bold leading-6">{row.tier}</h3>
              <dl className="mt-3 grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-3 gap-y-2 text-sm leading-6">
                <dt className="font-semibold text-muted-foreground">PCIe 레인</dt>
                <dd className="min-w-0 break-words">{row.lanes}</dd>
                <dt className="font-semibold text-muted-foreground">메모리</dt>
                <dd>{row.channels}</dd>
                <dt className="font-semibold text-muted-foreground">읽는 법</dt>
                <dd className="min-w-0 break-words text-muted-foreground">{row.note}</dd>
              </dl>
            </article>
          ))}
        </div>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-sm leading-6 text-muted-foreground">
          2026-11-02에 공식 문서로 확인한 세 가지 구성이다. 제품군 전체의 평균을 뜻하지 않는다. 슬롯의 실제 전송 폭과 다른 슬롯을 함께 쓸 때의 제약은 메인보드의 연결도와 장착표에서 확인한다.
        </p>

        <p className="leading-7">
          176레인이 필요한 예에서는 세 구성 모두 직접 연결할 레인이 모자란다. EPYC 9005도 소켓을 둘로 늘려 외부 장치에 최대 160레인을 배정하더라도 16레인이 부족하다. PCIe 스위치를 쓰거나 장치의 연결 폭 또는 장치 수를 줄여야 한다. 반대로 80레인 이내로 충분하다면 더 작은 구성이 전력과 가격 면에서 유리하고 NUMA 배치도 단순해질 수 있다.
        </p>
      </div>

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          여기서는 제품군을 고를 때 필요한 조건을 비교했다. 제품별 성능 시험 결과나 순위는 제시하지 않는다. 같은 제품군 안에서 고를 때는 실제로 맡길 작업으로 성능을 측정해야 한다.
        </p>

        <p className="leading-7">
          <Link to="/cs/gpu/ai-accelerator-vendor-comparison">가속기 제조사별 비교</Link>에서 가속기를 고르는 기준을 살펴본 뒤 <Link to="/cs/gpu/hw-power-cooling">전력과 냉각</Link>에서 한 서버에 필요한 전력과 냉각 용량을 계산한다.
        </p>
      </div>

      <CitationBlock
        source="AMD EPYC 9005 Architecture Overview (2026-11-02 확인)"
        citeKey={1}
        href="https://www.amd.com/en/products/processors/server/epyc.html"
      >
        EPYC 9005는 한 소켓에서 PCIe 레인을 최대 128개 제공하고 메모리는 12채널이다. 두 소켓에서는 xGMI 연결 수에 따라 외부 PCIe 장치에 보통 128레인 또는 최대 160레인을 제공한다.
      </CitationBlock>
      <CitationBlock
        source="AMD Ryzen Threadripper 9000 Platform Specifications (2026-11-02 확인)"
        citeKey={2}
        href="https://www.amd.com/en/products/processors/workstations/ryzen-threadripper.html"
      >
        공식 사양표에서 WRX90은 사용 가능한 144레인 중 최대 128레인이 PCIe 5.0이고 메모리는 8채널이다. TRX50은 사용 가능한 88레인 중 최대 80레인이 PCIe 5.0이고 메모리는 4채널이다.
      </CitationBlock>
    </section>
  );
}
