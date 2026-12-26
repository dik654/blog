import ShortExplainer from "@/components/viz/ShortExplainer";
import { IOMMU_VERIFY_SHORT } from "./viz/verify.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES = [
  { label: "NVIDIA CUDA 프로그래밍 가이드 · 다중 GPU 시스템(3.4.2.5 절)", href: "https://docs.nvidia.com/cuda/cuda-programming-guide/03-advanced/multi-gpu-systems.html", note: "2026-12-25 열어 확인. 2026-10-31 갱신. 베어메탈 IOMMU 경고, VM은 IOMMU와 VFIO, ACS의 이분 대역폭 손실" },
  { label: "NVIDIA NCCL · GPU 문제 해결", href: "https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/troubleshooting/gpu_troubleshooting.html", note: "2026-12-25 열어 확인. dmesg 확인 명령과 출력 문자열, ACSCtl의 SrcValid+, VM은 ACS 필수와 ATS, topo -p2p는 완전한 점검이 아님" },
  { label: "NVIDIA GPUDirect RDMA 문서(v13.5)", href: "https://docs.nvidia.com/cuda/gpudirect-rdma/", note: "2026-12-25 열어 확인. 1:1이 아닌 변환과 비호환, 끄거나 통과, 같은 상위 루트 컴플렉스" },
  { label: "리눅스 커널 · VFIO", href: "https://www.kernel.org/doc/html/latest/driver-api/vfio.html", note: "2026-12-25 열어 확인. IOMMU 그룹 정의, ACS 없는 브리지, readlink 예" },
  { label: "리눅스 sysfs IOMMU 그룹 항목", href: "https://github.com/torvalds/linux/blob/master/Documentation/ABI/testing/sysfs-kernel-iommu_groups", note: "2026-12-25 열어 확인. type 값 DMA, DMA-FQ, identity, auto" },
  { label: "리눅스 커널 · PCI P2P DMA", href: "https://www.kernel.org/doc/html/latest/driver-api/pci/p2pdma.html", note: "2026-12-25 열어 확인. 규격이 계층 영역 사이 전달을 정의하지 않음, 허용 목록, 호스트 브리지 되돌림. IOMMU 언급은 없었음" },
  { label: "리눅스 drivers/iommu/intel (iommu.h, iommu.c, dmar.c)", href: "https://github.com/torvalds/linux/tree/master/drivers/iommu/intel", note: "2026-12-25 열어 확인(iommu.c는 앞 10만 자만). 루트 표는 버스, 컨텍스트는 devfn, 폴트 로그 틀과 이유 문장 일부" },
  { label: "리눅스 pci_regs.h · ACS와 ATS 정의", href: "https://github.com/torvalds/linux/blob/master/include/uapi/linux/pci_regs.h", note: "2026-12-25 열어 확인. ACS 제어 비트 일곱 개, 제어 레지스터 오프셋 0x06" },
  { label: "리눅스 커널 · DMA 매핑 안내", href: "https://www.kernel.org/doc/html/latest/core-api/dma-api-howto.html", note: "2026-12-25 열어 확인. IOMMU가 Z를 Y로 번역" },
];

export default function Closing() {
  return (
    <>
      <section id="verify" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 지금 서버가 어느 상태인지 보는 곳</h2>
        <ShortExplainer spec={IOMMU_VERIFY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 서버에는 GPU도 RDMA 장비도 없어 아래 명령은 실행하지 않았고, 출력은 문서가 적은 문자열을 따른 예상 형태다. 순서는 NCCL 문제 해결 문서의 절차 그대로다.
          </p>
          <p className="leading-7">
            먼저 cat /proc/cmdline으로 부팅 옵션을 보고, dmesg | grep -i -E "iommu|dmar|default domain"으로 커널이 IOMMU를 어떻게 잡았는지 확인한다. 문서에 따르면 iommu: Default domain type: Translated와 DMAR: IOMMU enabled가 보이면 변환 모드라서 베어메탈 PCIe P2P에는 우려스럽다.
          </p>
          <p className="leading-7">
            ACS는 sudo lspci -vvv | grep ACSCtl로 보는데, 브리지의 ACSCtl 줄에 SrcValid+가 있으면 그 브리지에서 ACS가 켜져 있을 수 있다. 그룹은 위 8절의 readlink 명령과 /sys/kernel/iommu_groups/번호/type으로 확인한다.
          </p>
          <p className="leading-7">
            GPU 쌍의 상태는 nvidia-smi topo -p2p p로 본다. 다만 문서가 이 표가 정상이어도 완전한 점검은 아니라고 못박으니 IOMMU 상태와 ACS를 따로 봐야 한다.
          </p>
          <p className="leading-7">
            끄는 법은 일부러 싣지 않았다. BIOS의 가상화 항목과 스위치 칩의 setpci 방법, 재부팅마다 다시 해야 한다는 점은 NCCL 문서가 적고 있으니, 운영 정책에 맞는지 먼저 정한 뒤 그쪽을 보면 된다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            본문의 0xFFE01000 변환과 ACS 계산은 설명하려고 꾸민 가정이지 측정이 아니다. 아래는 이번에 직접 열어 읽은 자료다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className="my-6 rounded-lg border border-dashed border-border p-4">
          <p className="text-base font-bold">확인하지 못한 것</p>
          <ul className="mt-2 space-y-2 pl-5 text-base leading-7">
            <li className="list-disc">VT-d와 PCIe 규격 원문은 열지 못했다. 표 단계 수의 선택과 IOTLB 동작, 인터럽트 재매핑, ACS 비트 일곱 개 각각의 동작, ATS의 세부는 소스에서 이름만 확인했거나 확인하지 못했다.</li>
            <li className="list-disc">CUDA 가이드의 "IOMMU를 꺼야 한다"가 통과 모드까지 포함하는지는 문서가 밝히지 않았다. 변환 모드에서 P2P가 깨지는 세 경우(6절)는 이 글의 정리일 뿐 어느 문서도 그 기제를 적지 않았다.</li>
            <li className="list-disc">dmesg 폴트 줄의 앞 접두어와 실제 출력 모양, lspci의 ACSCtl 줄의 정확한 형식은 실행해 보지도, 문서로 확인하지도 못했다.</li>
            <li className="list-disc">AMD IOMMU 구조는 이번에 읽지 않았으므로, 이 글의 변환 구조는 인텔 VT-d 코드에 한정된다.</li>
            <li className="list-disc">공급자가 낸 GPU와 NIC 사이 변환 캐시 누락 사례(처리량 감소)는 이번에 원문을 열지 않아 쓰지 않았다.</li>
          </ul>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 조건을 바꾸면 결과가 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            장치 주소 0x00403000을 4단계 표로 바꿀 때 아래 12비트와 네 인덱스는 얼마일까? (답: 오프셋 0x000, 0x403 = 1027이므로 마지막 단계 인덱스는 1027 mod 512 = 3, 몫 2의 나머지가 2, 그 위 둘은 0이라서 인덱스는 0, 0, 2, 3, 3절)
          </p>
          <p className="leading-7">
            IOTLB에 없는 변환이 초당 10만 번이고 한 번에 600ns가 든다면 표를 읽는 시간은 얼마일까? (답: 100,000 × 600ns = 60ms로 1초의 6%, 3절)
          </p>
          <p className="leading-7">
            ACS가 켜진 스위치 아래에서 동시 P2P가 네 건이면 위쪽 링크 50GB/s에서 한 건은 얼마를 받을까? (답: 50을 4로 나눈 12.5GB/s, 7절의 단순화 가정)
          </p>
          <p className="leading-7">
            sysfs의 type이 identity인 그룹의 장치가 낸 DMA는 변환될까? (답: 아니다. 문서가 변환하지 않는다고 적는다, 4절)
          </p>
          <p className="leading-7">
            ACS 없는 브리지 아래 장치 둘을 서로 다른 가상 머신에 나눠 줄 수 있을까? (답: 없다. 브리지에서 꺾이는 패킷을 IOMMU가 못 보니 한 그룹이 되고, 그룹은 한 소유자에게만 넘긴다, 8절)
          </p>
          <p className="leading-7">
            NIC가 낸 패킷이 같은 스위치에서 GPU로 꺾였다면 폴트 로그가 남을까? (답: 남지 않는다. 문지기를 지나지 않기 때문이다, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
