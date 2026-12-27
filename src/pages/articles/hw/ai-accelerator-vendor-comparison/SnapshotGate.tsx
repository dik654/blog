import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import CapacityScaleViz from "./viz/CapacityScaleViz";
import GateViz from "./viz/GateViz";

const SNAPSHOT = [
  {
    name: "NVIDIA HGX B300",
    boundary: "제조사 장비·자체 랙 또는 클라우드",
    memory: "GPU당 288 GB HBM3e · 최대 8 TB/s",
    scale: "8-GPU HGX · NVLink 5 / NVSwitch",
    fixedCase: "표기 용량 약 268.2 GiB · 시험 대상",
    status: "지역과 제조사 부품표, 납기 확인",
  },
  {
    name: "AMD Instinct MI455X · Helios",
    boundary: "랙 단위 통합 시스템",
    memory: "GPU당 432 GB HBM4 · 23.3 TB/s",
    scale: "UALink · 장치당 최대 3.6 TB/s의 내부 연결",
    fixedCase: "용량상 후보 · 실제 실행 필요",
    status: "2026년 하반기 초기 출하 · 견적 확인",
  },
  {
    name: "Intel Gaudi 3",
    boundary: "제조사 서버 또는 클라우드",
    memory: "가속기당 128 GB HBM2e · 3.7 TB/s",
    scale: "장치당 200GbE 포트 24개",
    fixedCase: "한 장으로는 실행 불가",
    status: "OAM과 PCIe의 세부 구성 확인",
  },
  {
    name: "Google Cloud TPU7x Ironwood",
    boundary: "Google Cloud 서비스",
    memory: "칩당 192 GiB HBM · 7.38 TB/s",
    scale: "ICI 양방향 1.2 TB/s · 3차원 연결",
    fixedCase: "칩 하나로는 실행 불가",
    status: "정식 출시 · 지역과 할당량 확인",
  },
  {
    name: "AWS Trainium3 · Trn3 UltraServer",
    boundary: "AWS EC2 서비스",
    memory: "칩당 144 GB HBM3e · 4.9 TB/s",
    scale: "NeuronSwitch-v1 · 칩당 2 TB/s NeuronLink",
    fixedCase: "칩 하나로는 실행 불가",
    status: "지역과 인스턴스 할당량 확인",
  },
] as const;

export default function SnapshotGate() {
  return (
    <section id="snapshot-gate" className="scroll-mt-20">
      <h2 className="mb-6 break-keep text-2xl font-bold">
        2026년 사양에서 한 장으로 시험할 후보를 추린다
      </h2>
      <CapacityScaleViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          아래는 2026년 11월 2일에 공식 문서에서 확인한 대표 시스템과 서비스의 가속기 한 개당 수치다. 랙 전체의 합계는 넣지 않았다. 먼저 70B 모델이 한 장에 들어갈 가능성이 있는지, 실제로 장비나 서비스를 확보할 수 있는지 확인한다.
        </p>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          최소 용량 210.4 GiB에는 실행 여유분이 빠져 있다. 따라서 192 GiB, 144 GB, 128 GB 후보는 한 장으로 처리할 수 없다. 288 GB와 432 GB 후보는 실제로 시험해 봐야 한다. 십진 단위 288 GB는 약 268.2 GiB다. 210.4 GiB를 빼면 할당기와 작업 공간, 단편화에 대비해 남길 수 있는 공간은 약 57.8 GiB다.
        </p>
      </div>

      <div className="not-prose my-7 space-y-3 md:hidden">
        {SNAPSHOT.map((row) => (
          <article key={row.name} className="rounded-xl border border-border bg-card p-4">
            <h3 className="break-keep text-sm font-bold text-foreground">{row.name}</h3>
            <dl className="mt-3 grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-3 gap-y-2 text-xs leading-5">
              <dt className="font-semibold text-muted-foreground">배치 형태</dt><dd>{row.boundary}</dd>
              <dt className="font-semibold text-muted-foreground">HBM</dt><dd>{row.memory}</dd>
              <dt className="font-semibold text-muted-foreground">Scale-up</dt><dd>{row.scale}</dd>
              <dt className="font-semibold text-muted-foreground">70B 사례</dt><dd>{row.fixedCase}</dd>
              <dt className="font-semibold text-muted-foreground">확인할 점</dt><dd>{row.status}</dd>
            </dl>
          </article>
        ))}
      </div>

      <div className="not-prose my-7 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[980px] border-collapse border border-border text-xs leading-5">
          <thead>
            <tr className="bg-muted/50 text-left">
              {['대표 시스템과 서비스', '배치 형태', '가속기당 HBM', '내부 연결', '70B 사례', '확인할 점'].map((heading) => (
                <th key={heading} className="border border-border px-3 py-3 font-semibold">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SNAPSHOT.map((row) => (
              <tr key={row.name} className="align-top">
                <td className="border border-border px-3 py-3 font-semibold">{row.name}</td>
                <td className="border border-border px-3 py-3">{row.boundary}</td>
                <td className="border border-border px-3 py-3">{row.memory}</td>
                <td className="border border-border px-3 py-3">{row.scale}</td>
                <td className="border border-border px-3 py-3">{row.fixedCase}</td>
                <td className="border border-border px-3 py-3 text-muted-foreground">{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-sm leading-6 text-muted-foreground">
        기준일은 2026-11-02다. 정식 출시나 출하를 알린 제품도 필요한 지역과 계정에서 원하는 수량을 확보할 수 있을지 따로 확인한다. 당시 공식 TPU 페이지에서 TPU8i는 출시 예정(coming soon)으로 안내해 운영 후보 표에서 뺐다.
      </p>

      <GateViz />

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <h3 className="break-keep">최종 선택에 필요한 다섯 조건</h3>
        <ol className="leading-7">
          <li><strong>배치 가능성</strong> 자체 랙의 부품표대로 장비를 들여오거나 클라우드 지역과 할당량을 확보할 수 있을까?</li>
          <li><strong>메모리</strong> 가중치와 KV 캐시, 작업 공간을 합쳐도 사용 가능한 HBM에 여유가 남을까?</li>
          <li><strong>기능과 품질</strong> 같은 파일과 서비스 기능으로 대체 경로 없이 정확도 기준을 통과할까?</li>
          <li><strong>요청 성능</strong> 같은 입력 조건으로 잰 p95 TTFT와 TPOT, 처리량과 오류가 목표에 맞을까?</li>
          <li><strong>운영 비용</strong> 전력과 냉각, 클라우드 요금과 이식 비용, 초기 기동과 장애 복구까지 합친 요청당 비용은 적절할까?</li>
        </ol>
        <p className="leading-7">
          평소의 요청에는 자체 데이터센터에서 운영할 수 있는 시스템을 고른다. 수요가 늘었을 때는 실제로 할당량을 확보한 클라우드 서비스를 쓴다. 이렇게 용도에 따라 비교할 단위를 맞춘 뒤 <Link to="/cs/ai/serving-benchmark-methodology">같은 조건에서 직접 재는 방법</Link>에 따라 최종 시험을 설계한다.
        </p>
      </div>

      <CitationBlock
        source="NVIDIA Enterprise Reference Architecture · HGX B300 components"
        citeKey={1}
        href="https://docs.nvidia.com/enterprise-reference-architectures/hgx-ai-factory/latest/components.html"
      >
        B300의 GPU당 288 GB HBM3e와 최대 8 TB/s, HGX의 GPU 8개 구성과 NVLink·NVSwitch 수치를 확인했다.
      </CitationBlock>
      <CitationBlock
        source="AMD Instinct MI400 series · MI455X"
        citeKey={2}
        href="https://www.amd.com/en/products/accelerators/instinct/mi400.html"
      >
        MI455X의 GPU당 432 GB HBM4와 23.3 TB/s, UALink 내부 연결 정보를 확인했다. 실제 공급 일정은 따로 견적을 받아 확인해야 한다.
      </CitationBlock>
      <CitationBlock
        source="Intel Gaudi 3 AI accelerator"
        citeKey={3}
        href="https://www.intel.com/content/www/us/en/products/details/processors/ai-accelerators/gaudi.html"
      >
        Gaudi 3의 128 GB HBM2e와 3.7 TB/s, OAM과 PCIe 형태의 공식 제품 범위를 확인했다.
      </CitationBlock>
      <CitationBlock
        source="Google Cloud · TPU7x Ironwood"
        citeKey={4}
        href="https://docs.cloud.google.com/tpu/docs/tpu7x"
      >
        TPU7x의 칩당 192 GiB HBM과 7.38 TB/s, 양방향 ICI 1.2 TB/s와 Cloud TPU의 지원 범위를 확인했다.
      </CitationBlock>
      <CitationBlock
        source="AWS EC2 Trn3 instances"
        citeKey={5}
        href="https://aws.amazon.com/ec2/instance-types/trn3/"
      >
        Trainium3의 칩당 144 GB HBM3e와 4.9 TB/s, NeuronSwitch-v1과 NeuronLink 수치를 확인했다.
      </CitationBlock>
    </section>
  );
}
