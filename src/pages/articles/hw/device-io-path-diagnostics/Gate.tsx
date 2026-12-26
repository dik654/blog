import ShortExplainer from "@/components/viz/ShortExplainer";
import ReadTable from "./ReadTable";
import { GATE_MODE_SHORT } from "./viz/gate.shorts";
import { GPU_P2P_SHORT } from "./viz/p2p.shorts";
import { NIC_GPU_PROBE_SHORT } from "./viz/nicgpu.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-4 overflow-x-auto rounded-md border bg-muted/40 p-3 text-[15px] leading-6";

/**
 * 본문 대응: iommu-acs, gpu-p2p, nic-gpu. 출력 예시는 예상 형태다.
 * 근거: NCCL 문서 GPU troubleshooting(IOMMU·ACS·P2P·GPU-to-NIC 절, NCCL 2.32.3 문서 기준 2026-12-25 확인), 리눅스 drivers/iommu/iommu.c의
 *   "Default domain type" 출력과 kernel-parameters(iommu.passthrough), pciutils ls-ecaps.c의 ACSCtl 출력 형식, NCCL 공개 소스 src/graph/paths.cc,
 *   perftest README(--use_cuda, --use_cuda_dmabuf).
 */
export default function Gate() {
  return (
    <>
      <section id="iommu-acs" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 문지기가 켜져 있으면 직접 길이 막힌다</h2>
        <ShortExplainer spec={GATE_MODE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            IOMMU가 변환 모드로 켜지면 장치가 쓰는 주소가 전부 표를 거친다. NCCL 문서는 리눅스 베어메탈에서 CUDA와 NVIDIA 드라이버가 IOMMU를 켠 PCIe P2P를 지원하지 않는다고 적고, CUDA 프로그래밍 가이드가 조용한 장치 메모리 손상을 막으려면 IOMMU를 꺼야 한다고 말한다고 인용한다.
          </p>
          <p className="leading-7">
            그래서 증상이 느림으로 끝나지 않을 수 있다. 문서는 NCCL의 명확한 오류 대신 응용이나 프레임워크 버그처럼 보일 수 있다고 경고하니, 이 구간은 성능 때문이 아니라도 먼저 확인해 둘 만하다.
          </p>
<p className="leading-7">
  현재 모드는 커널 명령줄과 부팅 로그의 기본 도메인 줄에서 읽는다. 커널 소스는 이 줄을 iommu: Default domain type: 뒤에 Passthrough나 Translated 같은 이름으로 찍는데, 문서가 걱정하는 출력은 Translated와 DMAR: IOMMU enabled다.
          </p>
        </div>
        <pre className={PRE}>
          <code>{`# 예상 형태
$ cat /proc/cmdline
BOOT_IMAGE=... iommu.passthrough=1 ...       # 또는 IOMMU 관련 옵션이 없다
$ dmesg | grep -i -E "iommu|dmar|default domain"
iommu: Default domain type: Passthrough      # 문서가 걱정하는 값은 Translated`}</code>
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            커널 매개변수 문서에서 iommu.passthrough=1은 DMA가 기본으로 IOMMU를 건너뛰게 하고 intel_iommu=off는 해당 드라이버를 끈다. 다만 Passthrough가 NVIDIA 쪽에서 안전하다고 명시됐는지는 확인하지 못했고, 문서의 처방은 변환 모드를 피하라는 데까지다.
          </p>
          <p className="leading-7">
            베어메탈이라면 ACS도 본다. IO 가상화(VT-d나 IOMMU)가 켜지면 PCI P2P 트래픽이 루트 컴플렉스(CPU)로 돌려져 성능이 크게 떨어지거나 멈출 수 있다고 문서가 적는다.
            </p>
            <p className="leading-7">
              lspci는 ACS 제어 비트를 ACSCtl 줄에 SrcValid, ReqRedir 같은 이름과 부호로 찍으니, SrcValid+가 보이면 켜진 것으로 의심한다.
          </p>
        </div>
        <pre className={PRE}>
          <code>{`# 예상 형태. 확인: 브리지·스위치 포트의 ACSCtl 줄
$ sudo lspci -vvv | grep ACSCtl
    ACSCtl: SrcValid- TransBlk- ReqRedir- CmpltRedir- UpstreamFwd- EgressCtrl- ...   # 직접 길을 허용
    ACSCtl: SrcValid+ TransBlk- ReqRedir+ CmpltRedir+ UpstreamFwd+ ...                # 루트로 돌린다`}</code>
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            처방은 환경마다 반대다. 베어메탈에서는 스위치의 ACS를 끄거나 BIOS에서 IO 가상화를 끄라고 한다(일부 PLX 스위치는 OS에서 제어 레지스터를 지워야 하며 재부팅마다 되풀이해야 한다고 문서가 적는다). 가상 머신은 ACS가 꼭 필요해서 끌 수 없으니 NIC의 ATS를 켜라고 한다.
            </p>
            <p className="leading-7">
              끄는 것은 격리를 내려놓는 일이라 그 사정은 <a href="/cs/gpu/iommu-acs-and-device-isolation">IOMMU와 ACS</a> 글에 맡기고, 여기서는 지금 무엇이 켜져 있는지 읽는 데까지만 간다.
          </p>
        </div>
        <ReadTable
          head={["증상", "어디를 보나", "정상 출력의 모양(예상 형태)"]}
          rows={[
            ["IOMMU가 변환 모드", <code key="a">dmesg | grep -i default domain</code>, "Default domain type: Passthrough(Translated가 아님)"],
            ["P2P가 루트로 돌려짐", <code key="b">sudo lspci -vvv | grep ACSCtl</code>, "스위치 포트의 SrcValid가 -"],
            ["가상 머신 안에서 느림", "NIC의 ATS 설정(문서가 권고)", "VM은 ACS를 끄지 않음. 이 구간은 베어메탈 규칙과 반대"],
          ]}
        />
      </section>

      <section id="gpu-p2p" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. GPU 사이 표가 OK인데도 느리다면</h2>
        <ShortExplainer spec={GPU_P2P_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            NCCL은 CUDA가 GPU끼리 서로의 메모리에 접근할 수 있다고 알리면 P2P 전송을 먼저 쓴다. 문서는 PCIe 위 P2P 상태를 nvidia-smi topo -p2p p로, NVLink 쪽을 -p2p n으로 보라고 하며 정상이면 모든 GPU 쌍이 OK라고 적는다. 그러나 같은 자리에서 OK가 완전한 확인은 아니라고 못 박는다.
          </p>
<p className="leading-7">
  값을 직접 맞춰 보려면 CUDA 샘플 simpleP2P의 마지막 줄이 Test passed인지 보고, 대역폭은 nvbandwidth로 잰다.
          </p>
          <p className="leading-7">
            NCCL이 P2P를 막는 경우는 소스에서도 보인다. 기본으로는 호스트 브리지를 넘는 쌍에 P2P를 쓰지 않는 거리 한계(PXB)가 있다. 장치 쌍이 NVML 검사를 통과하지 못하면 P2P is disabled between connected GPUs라는 줄을 INFO로 남기니, 이 줄이 보이는 쌍은 직접 길이 아니다.
          </p>
<p className="leading-7">
  켜고 끈 효과는 NCCL_P2P_DISABLE=1이나 NCCL_P2P_LEVEL로 P2P를 끄거나 거리를 좁힌 실행과 기본 실행을 견주면 드러난다. 둘이 같다면 P2P는 애초에 쓰이지 않고 있었다는 뜻이다.
          </p>
        </div>
        <ReadTable
          head={["증상", "어디를 보나", "정상 출력의 모양(예상 형태)"]}
          rows={[
            ["GPU 쌍이 호스트를 경유", <code key="a">nvidia-smi topo -p2p p</code>, "모든 쌍이 OK(충분조건은 아님)"],
            ["OK인데 값이 이상함", <code key="b">simpleP2P</code>, "마지막 줄 Test passed"],
            ["대역폭이 낮음", <code key="c">nvbandwidth</code>, "같은 구조의 다른 쌍과 비슷한 값"],
            ["NCCL이 P2P를 안 씀", <code key="d">NCCL_DEBUG=INFO</code>, "Channel 줄에 via P2P/…가 보임(SHM이면 직접 길이 아님)"],
          ]}
        />
      </section>

      <section id="nic-gpu" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. NIC가 GPU 메모리를 직접 읽고 있는지</h2>
        <ShortExplainer spec={NIC_GPU_PROBE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            GPUDirect RDMA가 되려면 NCCL 문서가 적은 조건 둘 중 하나가 맞아야 한다. 옛 방식은 nvidia-peermem 모듈을 부팅마다 올리는 것이고, 새 방식은 최근 커널과 오픈소스 NVIDIA 드라이버에서 NCCL이 DMA-BUF를 찾아 쓰는 것이다.
          </p>
<p className="leading-7">
  그러니 어느 쪽을 쓰는지부터 정한다. 옛 방식이면 lsmod | grep nvidia-peermem에 줄이 나와야 하고, 새 방식이면 NCCL이 시작할 때 DMA-BUF is available on GPU device 0 같은 줄을 INFO로 남기는지 본다(문서의 예시 줄).
          </p>
          <p className="leading-7">
            모듈이 있다고 길이 열렸다는 증거는 되지 못하니 짝 시험을 한다. perftest의 ib_write_bw에 --use_cuda=GPU번호를 주면 GPU 메모리로, 주지 않으면 호스트 메모리로 보내며 DMA-BUF 방식은 --use_cuda_dmabuf를 더한다.
          </p>
<p className="leading-7">
  두 대역폭이 비슷하면 NIC와 GPU 사이는 살아 있고, GPU 쪽만 크게 낮으면 직접 길이 안 열려 호스트로 돌거나 앞 구간이 막은 것이다. 이 시험은 NIC 하나를 상대로 한 것이라 NCCL이 실제로 고른 길은 따로 봐야 한다.
          </p>
          <p className="leading-7">
            보내는 방향은 따로 정해진다. NCCL_NET_GDR_READ는 보낼 때 GPU를 직접 읽을지를 정하고 끄면 먼저 CPU 메모리로 복사하는데, 기본값은 NVLink 기반 플랫폼에서 1, 그 밖에서는 0이다. 문서는 PCIe 같은 일부 플랫폼에서는 GPU를 직접 읽는 쪽이 조금 느리다고 적으니, 켜 두는 쪽이 늘 이기지는 않는다. 재서 고른다.
          </p>
        </div>
        <ReadTable
          head={["증상", "어디를 보나", "정상 출력의 모양(예상 형태)"]}
          rows={[
            ["직접 길 모듈이 없음", <code key="a">lsmod | grep nvidia-peermem</code>, "nvidia_peermem 줄이 있음(DMA-BUF 방식이면 없어도 됨)"],
            ["NCCL이 DMA-BUF를 못 씀", <code key="b">NCCL_DEBUG=INFO</code>, "DMA-BUF is available on GPU device 0"],
            ["GPU 메모리 쪽만 느림", <code key="c">ib_write_bw --use_cuda=0</code>, "호스트 메모리 실행과 비슷한 대역폭"],
            ["보내는 쪽만 호스트를 거침", <code key="d">NCCL_NET_GDR_READ</code>, "플랫폼 기본값을 알고 재서 정함"],
          ]}
        />
      </section>
    </>
  );
}
