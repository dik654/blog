import { CitationBlock } from "@/components/ui/citation-block";
import ResponsiveVizTable from "@/components/viz/ResponsiveVizTable";
import NvlinkGapQuantifiedViz from "./viz/NvlinkGapQuantifiedViz";

const SPECS = [
  ["PCIe Gen4 x16 슬롯", "16GT/s × 16 lane × 128/130 ÷ 8", "한 방향 약 31.5GB/s", "계산값. A100 페이지의 PCIe Gen4 64GB/s는 양방향 합"],
  ["A100 (PCIe 모델)", "NVLink bridge", "600GB/s", "페이지 각주상 GPU 두 장까지"],
  ["A100 (SXM 모델)", "NVLink", "600GB/s", "NVIDIA A100 페이지 명목 수치"],
  ["H100 (SXM)", "NVLink", "900GB/s", "NVIDIA H100 페이지 명목 수치"],
  ["H100 NVL", "NVLink", "600GB/s", "NVIDIA H100 페이지 명목 수치"],
] as const;

export default function NvlinkGapQuantified() {
  return (
    <section id="nvlink-gap-quantified" data-calculation-explained className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">링크는 공식 사양 표로 대조하고 실제 경로는 직접 잰다</h2>
      <div className="not-prose"><NvlinkGapQuantifiedViz /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3 id="no-nvlink-pins" className="mt-6 mb-3 scroll-mt-24 text-xl font-semibold">직접 경로가 있는지는 제품 사양과 드라이버가 답한다</h3>
        <p className="leading-7">
          소비자 카드 중에는 NVLink 커넥터가 없는 모델이 있고, 커넥터가 없으면 PCIe로 GPU끼리 직접 복사한다고 가정할 수 없다. 제품 사양 페이지의 NVLink 행과 <code>nvidia-smi topo -p2p p</code> 출력이 둘 다 답이다.
        </p>
        <p className="leading-7">
          NCCL 문서는 CUDA가 GPU끼리 메모리에 직접 접근할 수 있다고 보고할 때 P2P transport를 선호한다고 적는다. 직접 접근이 안 되면 호스트 메모리를 거치는 경로로 갈 수 있고, 그만큼 실효 대역폭은 슬롯 raw rate보다 낮아진다.
        </p>

        <h3 id="pcie-only-ceiling" className="mt-6 mb-3 scroll-mt-24 text-xl font-semibold">슬롯 사양은 한 방향의 이론상 전송 상한을 나타낸다</h3>
        <p className="leading-7">
          PCIe Gen4의 16GT/s, x16 lane, 128b/130b encoding을 넣으면 <code>16 × 16 × 128/130 ÷ 8 ≈ 31.5GB/s</code>다. lane 전체의 초당 전송량 256GT/s에 encoding 효율을 곱하고 bit를 byte로 바꾼 값이다.
        </p>
        <p className="leading-7">
          반대 방향이 동시에 같은 속도를 내므로 양방향 합은 약 63GB/s다. NVIDIA A100 페이지는 PCIe Gen4를 64GB/s로 적는데 같은 양방향 합이다. dispatch 한 번의 payload를 옮기는 시간에는 한 방향 값을 분모로 쓰고, protocol overhead와 호스트 staging이 더해지면 실제 goodput은 더 낮다.
        </p>

        <h3 id="nvlink-bridge-baseline" className="mt-6 mb-3 scroll-mt-24 text-xl font-semibold">NVLink 브리지는 지정된 두 장을 잇는다</h3>
        <p className="leading-7">
          NVIDIA A100 페이지는 PCIe 모델의 NVLink bridge를 600GB/s로 적고 GPU 두 장까지라는 각주를 붙인다. 이 600GB/s와 PCIe Gen4의 64GB/s를 나누면 약 9.4배인데, 같은 의미의 명목 수치끼리 나눈 비율일 뿐 collective가 9.4배 빨라진다는 보장은 아니다.
        </p>

        <h3 id="datacenter-nvswitch-baseline" className="mt-6 mb-3 scroll-mt-24 text-xl font-semibold">SXM의 수치는 시스템 전체 연결망의 사양이다</h3>
        <p className="leading-7">
          NVIDIA 페이지는 A100 SXM의 NVLink를 600GB/s, H100 SXM의 NVLink를 900GB/s로 적는다. PCIe Gen4 64GB/s와 나누면 각각 약 9.4배와 14.1배다.
        </p>
        <p className="leading-7">
          이 비율은 인터페이스 규모를 보여 줄 뿐 모든 GPU 쌍이 각자 그 대역폭을 독점한다는 뜻이 아니다. 실제 collective goodput은 message size, contention, 알고리즘과 topology까지 포함해 직접 잰다.
        </p>
      </div>

      <div className="not-prose my-6">
        <ResponsiveVizTable
          columns={["대상", "링크", "수치", "읽을 때의 경계"]}
          rows={SPECS.map((row) => [...row])}
          desktopMinWidthClassName="min-w-[600px]"
        />
      </div>


      <CitationBlock source="NVIDIA · A100 제품 페이지" citeKey={3} href="https://www.nvidia.com/en-us/data-center/a100/">
        열어서 확인한 값은 80GB HBM2e, PCIe 모델 NVLink bridge 600GB/s(GPU 두 장까지), SXM NVLink 600GB/s, PCIe Gen4 64GB/s다.
      </CitationBlock>
      <CitationBlock source="NVIDIA · H100 제품 페이지" citeKey={4} href="https://www.nvidia.com/en-us/data-center/h100/">
        열어서 확인한 값은 H100 SXM의 NVLink 900GB/s와 PCIe Gen5 128GB/s, H100 NVL의 NVLink 600GB/s다. 시스템의 application goodput이나 latency는 보증하지 않는다.
      </CitationBlock>
      <CitationBlock source="NVIDIA NCCL · GPU troubleshooting" citeKey={5} href="https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/troubleshooting/gpu_troubleshooting.html">
        NCCL은 CUDA가 직접 접근 가능하다고 보고할 때 P2P transport를 선호한다. 문서는 nvidia-smi topo -p2p로 GPU 쌍의 P2P 상태를 출력하고, 실제 대역폭은 nvbandwidth로 재라고 권한다. 상태가 OK여도 시스템 전체 점검은 아니라는 경고도 적는다.
      </CitationBlock>
    </section>
  );
}
