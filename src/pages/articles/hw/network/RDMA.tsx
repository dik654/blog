import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import RdmaPathViz from "./viz/RdmaPathViz";
import GdrReadPathViz from "../rdma-roce/viz/GdrReadPathViz";
import SubnetPrefixMaskViz from "../rdma-roce/viz/SubnetPrefixMaskViz";

const paths = [
  {
    axis: "control path",
    socket: "socket·buffer·connection을 OS와 runtime이 관리",
    rdma: "memory 등록, queue pair와 completion queue 설정",
  },
  {
    axis: "data movement",
    socket: "kernel network stack과 host buffer copy가 포함될 수 있음",
    rdma: "등록된 memory 사이를 NIC DMA engine이 전송",
  },
  {
    axis: "completion",
    socket: "syscall·event loop·runtime callback",
    rdma: "completion queue polling 또는 event",
  },
  {
    axis: "failure handling",
    socket: "TCP retransmit·congestion control·connection semantics",
    rdma: "transport·provider별 retry, timeout과 queue recovery",
  },
];

const tests = [
  [
    "micro",
    "message size·queue depth별 one-way/RTT와 uni/bi-direction goodput",
  ],
  [
    "contention",
    "many-to-one incast, all-to-all, mixed message와 background bulk flow",
  ],
  [
    "telemetry",
    "NIC·switch의 drop·ECN·CNP·PFC·retransmit·buffer·pause duration",
  ],
  [
    "recovery",
    "link flap·route change·process restart·queue error 뒤 재연결 시간",
  ],
];

export default function RDMA() {
  return (
    <section id="rdma" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        RDMA와 RoCE v2의 실제 데이터 경로
      </h2>
      <div className="not-prose mb-8">
        <RdmaPathViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <div id="rdma-control-data-path" className="scroll-mt-24">
          <p className="leading-7">
            RDMA(Remote Direct Memory Access)에서 애플리케이션은 미리 등록해 둔 memory와 NIC queue를 쓴다.
            payload를 옮기는 일은 NIC의 DMA(장치가 memory를 직접 읽고 쓰는 것) 경로가 맡으니 큰 copy와 kernel
            data path의 부담을 줄일 수 있다.
          </p>
          <p className="leading-7">
            그렇다고 CPU가 사라지는 것은 아니다. Memory pinning(page를 physical memory에 붙들어 두는 것)·등록,
            work request 제출, completion 처리, 연결과 오류 복구에는 host software와 CPU가 관여한다. 핵심은
            control path를 없애는 데 있지 않고, 반복되는 payload 이동을 등록된 memory와 NIC queue 사이의 비동기
            경로로 옮기는 데 있다.
          </p>
        </div>

        <div data-viz="rdma-path-comparison-ledger" className="not-prose my-6 overflow-hidden rounded-lg border border-border/70">
          <div className="hidden grid-cols-[0.75fr_1.25fr_1.25fr] gap-3 border-b bg-muted/30 px-4 py-3 text-xs font-semibold text-muted-foreground md:grid">
            <span>경로</span><span>일반 socket 전송</span><span>RDMA 전송</span>
          </div>
          <div className="divide-y divide-border/70">
            {paths.map((row) => (
              <article key={row.axis} className="grid min-w-0 gap-2 px-4 py-4 text-sm md:grid-cols-[0.75fr_1.25fr_1.25fr] md:gap-3">
                <strong>{row.axis}</strong>
                <p className="min-w-0 break-words leading-6">{row.socket}</p>
                <p className="min-w-0 break-words leading-6 text-muted-foreground">{row.rdma}</p>
              </article>
            ))}
          </div>
        </div>

        <h3
          id="rdma-memory-registration"
          className="mt-8 mb-3 scroll-mt-24 text-xl font-semibold"
        >
          Memory registration은 성능 옵션이면서 접근 권한이다
        </h3>
        <p className="leading-7">
          RDMA NIC는 process의 임의 virtual address를 곧바로 읽지 못한다. 그래서 애플리케이션이 쓸 memory range에
          local·remote read/write 권한을 붙여 등록해야, NIC가 해석할 address mapping과 lkey·rkey(local·remote
          접근 key)를 얻는다.
        </p>
        <p className="leading-7">
          등록에는 page pinning과 device mapping 비용이 들기 때문에 message마다 반복하지 않고 buffer lifetime에
          맞춰 cache한다. 다만 해제된 buffer의 key가 계속 노출되면 안 되므로 lifetime과 revoke(권한 회수)
          순서까지 함께 관리한다.
        </p>

        <h3 id="roce-gid-routing" className="scroll-mt-24 text-xl font-semibold mt-8 mb-3">
          RoCE v2는 Ethernet 위의 RDMA transport
        </h3>
        <p className="leading-7">
          RoCE v1은 link layer 범위에 머물고, RoCE v2는 UDP/IP encapsulation 덕분에 routed fabric을 통과할 수
          있다. netdev(Linux의 network 장치)에 IP address를 붙이면 driver가 그 주소와 RoCE version에 대응하는
          GID table entry를 만든다. Connected QP는 INIT→RTR 전환 때 source GID index와 remote address vector를
          쓴다.
        </p>
        <p className="leading-7">
          한 HCA에 subnet이 여럿이면 실제 peer에 닿을 수 있는 netdev, address와 RoCE type을 함께 골라야 한다.
          “아무 GID나 하나”를 고르면 안 된다.
        </p>
        <SubnetPrefixMaskViz />
        <ExplainedFormula
          question="여러 local IP 가운데 remote peer와 같은 IPv4 subnet에 있는 주소는 어떻게 판정하는가?"
          idea={
            <p>
              Prefix length p로 만든 bit mask를 local·remote IPv4 주소에 똑같이 씌웠을
              때 network prefix가 같으면 같은 subnet이다. GID가 IPv4-mapped IPv6 형식이라면
              마지막 32bit의 IPv4 값부터 복원한다.
            </p>
          }
          formula={String.raw`\begin{aligned}
            &\operatorname{sameSubnet}_p(a,b) \\
            &\qquad\iff (a\land M_p)=(b\land M_p)
          \end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
            s_a&=\underbrace{a\land M_p}_{\text{local host bit 제거}}\\[4pt]
            s_b&=\underbrace{b\land M_p}_{\text{remote host bit 제거}}\\[4pt]
            \mathrm{same}_p&=\underbrace{\mathbf 1[s_a=s_b]}_{\text{prefix 같으면 1}}
          \end{aligned}`}
          operations={[
            { expression: String.raw`a\land M_p`, annotation: ["local IPv4의 host bit를 0으로 만들고", "prefix identity만 추출"] },
            { expression: String.raw`b\land M_p`, annotation: ["remote IPv4에도 동일한 mask를 적용해", "같은 길이의 prefix를 추출"] },
            { expression: String.raw`a_{\mathrm{net}}=b_{\mathrm{net}}`, annotation: ["추출한 prefix를 비교해", "direct subnet의 local GID 후보인지 판정"] },
          ]}
          terms={[
            { symbol: "a,b", name: "endpoint IPv4 addresses", description: "비교할 local GID의 IPv4 값과 remote peer GID의 IPv4 값이다." },
            { symbol: "p", name: "prefix length", description: "/30처럼 network prefix로 쓸 상위 bit 수다." },
            { symbol: "M_p", name: "subnet mask", description: "상위 p bit가 1이고 나머지가 0인 32bit mask다." },
            { symbol: "s_a,s_b", name: "masked network prefixes", description: "Local·remote 주소에서 host bit를 지우고 남은 network prefix." },
            { symbol: "\\mathrm{same}_p", name: "same-subnet indicator", description: "두 prefix가 같으면 1, 다르면 0이 되는 후보 판정값." },
            { symbol: "\\land", name: "bitwise AND", description: "Host bit를 지우고 network prefix만 남기는 bit 연산이다." },
          ]}
          assumptions={[
            "두 주소는 같은 byte order의 32bit IPv4 값으로 바꿔 둔 것이다.",
            "Route나 gateway가 없는 direct link에서는 같은 subnet인 local address를 고른다.",
            "같은 prefix에 여러 interface가 있으면 subnet 일치만으로는 cable이 어느 것인지 하나로 정할 수 없다.",
          ]}
          interpretation="Subnet 일치는 필요 조건일 뿐 늘 충분하지는 않다. 같은 /16 안에 /30 cable이 여럿이면 /16 비교는 엉뚱한 local GID까지 통과시키므로 실제 link prefix를 써야 한다."
        />
        <p className="leading-7">
          그렇다고 평범한 Ethernet 설정에서 낮은 tail latency가 저절로
          보장된다는 뜻은 아니다. NIC와 switch가 지원하는
          lossless·semi-lossless·lossy mode를 확인하고 ECN threshold, sender
          congestion control, traffic class와 buffer를 end-to-end로 맞춰야
          한다.
        </p>
        <p className="leading-7">
          PFC를 쓴다면 pause propagation(멈춤이 앞 링크로 번지는 것)과
          head-of-line blocking도 지켜본다.
        </p>

        <h3 id="gpudirect-topology" className="scroll-mt-24 text-xl font-semibold mt-8 mb-3">
          GPUDirect RDMA도 topology가 조건이다
        </h3>
        <p className="leading-7">
          GPUDirect RDMA는 NIC와 GPU memory 사이에 직접 DMA path를 놓아 CPU bounce buffer(host memory를 거치는 임시
          buffer)를 줄인다. 다만 GPU와 NIC의 PCIe root complex, IOMMU·ACS, BAR와 driver 지원이 경로 성능을 좌우하므로,
          GPU별 NIC affinity를 확인하고 host-staged path와 실제 collective 결과를 비교해야 한다.
        </p>
        <GdrReadPathViz />
        <p className="leading-7">
          NVLink가 없는 PCIe 카드로 노드를 짜면 두 가지를 더 확인한다. 하나는 지원 여부다. RTX PRO 6000처럼 NVIDIA 문서가 GPUDirect RDMA 지원을 제품명으로 적지 않은 카드는 지원을 가정하지 않는다. 노드마다 <code>ib_write_bw --use_cuda</code>로 GPU 메모리를 직접 등록해 보내 보고 대역폭이 host 메모리로 보낸 값과 비슷하게 나오는지부터 본다.
        </p>
        <p className="leading-7">
          다른 하나는 NCCL 기본값이다. NCCL 2.4.2부터 <code>NCCL_NET_GDR_READ</code> 기본값은 NVLink 플랫폼에서만 1이고 그 밖에서는 0이다. 0이면 보내는 데이터를 먼저 CPU 메모리에 옮긴 뒤 NIC로 넘기므로 PCIe 노드에서는 앞의 확인이 끝났더라도 보내는 쪽은 GPU 메모리를 직접 읽지 않는다.
        </p>
        <p className="leading-7">
          다만 NCCL 문서는 PCIe 같은 플랫폼에서 GPU 메모리를 직접 읽는 쪽이 조금 느릴 수 있다고도 적는다. 그러니 1로 명시한 실행과 기본값 실행을 같은 collective로 비교해 고른다. 8장 PCIe 노드에서 이 확인을 어느 단계에 두는지는{" "} <a href="/cs/gpu/pcie-blackwell-moe-node-build#network">PCIe Blackwell MoE 노드 구성</a>에 정리했다.
        </p>

        <div className="not-prose my-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {tests.map(([title, body]) => (
            <div key={title} className="rounded-lg border border-border/60 p-4">
              <p className="font-semibold mb-1">{title}</p>
              <p className="text-sm leading-6 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>

        <div id="paper-roce-gid" className="scroll-mt-24">
          <CitationBlock
            source="NVIDIA Networking — RDMA over Converged Ethernet"
            citeKey={5}
            href="https://docs.nvidia.com/networking/display/mlnxenv23102131201lts/RDMA+over+Converged+Ethernet+(RoCE)"
          >
            RoCE v1·v2의 packet 계층, IP address에서 GID table이 만들어지는 방식,
            connected QP가 source GID index를 사용하는 경계를 설명한다.
          </CitationBlock>
        </div>
        <CitationBlock
          source="NVIDIA Onyx — RoCE Modes"
          citeKey={6}
          href="https://docs.nvidia.com/networking/display/nvidiaonyxusermanualv3104006/roce%2Bcommands"
        >
          RoCE fabric이 lossless·semi-lossless·lossy mode로 구성될 수 있고
          mode마다 PFC와 ECN 동작이 달라짐을 명시한다.
        </CitationBlock>
        <div id="paper-gpudirect-rdma" className="scroll-mt-24">
          <CitationBlock
            source="NVIDIA CUDA 13.4 — GPUDirect RDMA"
            citeKey={7}
            href="https://docs.nvidia.com/cuda/gpudirect-rdma/index.html"
          >
            GPU와 NIC 같은 peer device 사이의 direct PCIe data path, memory
            pinning과 root-complex 등 platform 제약을 설명한다.
          </CitationBlock>
        </div>
        <div id="paper-nccl-gdr-read" className="scroll-mt-24">
          <CitationBlock
            source="NVIDIA NCCL 2.32.3 — Environment Variables · NCCL_NET_GDR_READ"
            citeKey={8}
            href="https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html#nccl-net-gdr-read"
          >
            2.4.2부터 기본값이 NVLink 플랫폼에서 1, 그 밖에서 0이고, 0이면 보내는 데이터가 CPU 메모리를 거쳐 NIC로 간다.
            PCIe 같은 플랫폼에서는 GPU 메모리를 직접 읽는 쪽이 조금 느릴 수 있다는 주의도 같은 항목에 있다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
