const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES = [
  { label: "리눅스 pci_regs.h · 명령 레지스터와 BAR 비트 정의", href: "https://github.com/torvalds/linux/blob/master/include/uapi/linux/pci_regs.h", note: "2026-12-25 열어 확인. 0x4 버스 마스터링, BAR 종류 비트, 전부 1을 쓰고 되읽는 크기 측정 설명" },
  { label: "리눅스 drivers/pci/probe.c · BAR 크기 측정", href: "https://github.com/torvalds/linux/blob/master/drivers/pci/probe.c", note: "2026-12-25 열어 확인(앞 10만 자만). 원래 값 저장, 전부 1, 되읽기, 복구, 가장 낮은 켜진 비트 고르기, 64비트는 두 칸" },
  { label: "리눅스 커널 · 장치 I/O 접근 문서", href: "https://www.kernel.org/doc/html/latest/driver-api/device-io.html", note: "2026-12-25 열어 확인. ioremap 주소는 도우미로만, memcpy 금지, PCI 쓰기는 게시됨, 확인하려면 읽기" },
  { label: "리눅스 커널 · DMA 매핑 안내", href: "https://www.kernel.org/doc/html/latest/core-api/dma-api-howto.html", note: "2026-12-25 열어 확인. 세 종류의 주소, IOMMU의 Z→Y, 일관·흐름 매핑, dma_mapping_error" },
  { label: "리눅스 커널 · MSI 안내", href: "https://www.kernel.org/doc/html/latest/PCI/msi-howto.html", note: "2026-12-25 열어 확인. MSI는 특별한 주소에 쓰는 것, MSI 최대 32개, MSI-X 1~2048개" },
  { label: "리눅스 sysfs PCI 항목", href: "https://github.com/torvalds/linux/blob/master/Documentation/ABI/testing/sysfs-bus-pci", note: "2026-12-25 열어 확인. resourceN_resize 비트맵(2022-09), msi_irqs" },
  { label: "NVIDIA GPUDirect RDMA 문서(v13.5)", href: "https://docs.nvidia.com/cuda/gpudirect-rdma/", note: "2026-12-25 열어 확인. BAR 최대 여섯 개, 선형 창, GPU마다 다른 최대 크기, 내부용 32MB 예약" },
];

export default function Closing() {
  return (
    <>
      <section id="verify" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 내 서버에서는 어디를 보면 되나</h2>
        <div className={PROSE}>
          <p className="leading-7">
            이 서버에는 GPU도 RDMA 장비도 없어서 아래 명령은 실행하지 않았고, 출력 줄은 모두 예상 형태이며 장치와 버전마다 다를 수 있습니다.
          </p>
          <p className="leading-7">
            lspci -vv -s 장치번호를 치면 Region 0, Region 1 줄이 나오고, 줄마다 메모리 창인지와 64비트·프리페치 표시와 크기가 붙는 것이 예상 형태입니다. 그 크기가 3절의 되읽기로 알아낸 값입니다. 창을 키울 수 있는지는 sysfs의 resourceN_resize를 읽어 비트맵으로 보고(6절), 할당된 인터럽트는 msi_irqs 디렉터리의 파일 수와 각 파일의 msi/msix 표시로 봅니다.
          </p>
          <p className="leading-7">
            GPU 창의 사용량은 nvidia-smi -q의 BAR1 항목으로 본다고 앞선 조사가 기록했지만 이번에 문서를 다시 열지 않았습니다. 읽을 때 걸리는 오해가 둘 있는데, Region의 크기는 장치 메모리 용량이 아니라 주소 창의 크기이고, 사용률이 100%인 코어가 반드시 바쁜 것도 아니어서 폴링 중일 수 있습니다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            본문의 계산(16GiB, 224MiB, 100만 건)은 설명을 위해 구성한 가정이고 측정이 아닙니다. 아래는 이번에 직접 열어 확인한 자료입니다.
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
            <li className="list-disc">PCIe 규격 원문(PCI-SIG)은 열 수 없었습니다. 메모리 창이 여섯 칸까지라는 것은 NVIDIA 문서로, BAR 비트와 크기 측정은 리눅스 소스로 확인했고 규격의 세부 절차는 확인하지 못했습니다.</li>
            <li className="list-disc">BAR0이 제어 레지스터라는 설명, 큰 창을 놓을 4GB 위 주소 공간 설정이 펌웨어에 필요하다는 설명, NVIDIA 오픈 모듈의 창 확대 설정 이름은 원문으로 확인하지 못했습니다.</li>
            <li className="list-disc">lspci 출력의 정확한 줄 모양과 nvidia-smi의 BAR1 항목 이름은 실행하지도 문서로 확인하지도 못했습니다.</li>
            <li className="list-disc">사용자 공간 NVMe 드라이버와 NCCL이 폴링한다는 것은 원문을 열지 않았습니다. RDMA의 완료 확인은 다음 글에서 원문과 함께 다룹니다.</li>
          </ul>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            전부 1을 쓴 뒤 위 칸에서 0xFFFFFFF0, 아래 칸에서 0x0000000C를 되읽으면 창은 얼마일까요? (답: 위 칸의 가장 낮은 켜진 비트가 4번이라 32 + 4 = 36번 비트, 2^36 = 64GiB입니다, 3절)
          </p>
          <p className="leading-7">
            resource1_resize가 0x00000000000000c0을 돌려주면 지원 크기는 무엇일까요? (답: 켜진 비트가 6, 7이므로 64MB와 128MB입니다, 6절)
          </p>
          <p className="leading-7">
            창이 160MiB이고 예약이 32MiB일 때 600MiB 버퍼를 등록하려면 몇 조각이 필요할까요? (답: 쓸 수 있는 창 128MiB, 600을 128로 나누면 4.69이므로 5조각입니다, 5절)
          </p>
          <p className="leading-7">
            128개 큐에 각각 인터럽트가 필요하면 MSI로 충분할까요? (답: 아닙니다. MSI는 최대 32개이고 MSI-X는 2048개까지입니다, 8절)
          </p>
          <p className="leading-7">
            완료가 초당 50만 건이고 인터럽트당 2µs일 때 인터럽트는 코어 몇 개어치일까요? (답: 500,000 × 2µs = 1초, 코어 1개입니다, 9절)
          </p>
          <p className="leading-7">
            MMIO 쓰기 직후 장치가 그것을 받았는지 확인하려면 어떻게 할까요? (답: 같은 장치에서 읽기를 한 번 합니다. PCI의 쓰기는 게시되기 때문입니다, 4절)
          </p>
        </div>
      </section>
    </>
  );
}
