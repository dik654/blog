import ShortExplainer from "@/components/viz/ShortExplainer";
import { GDR_BREAKS_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 11(breaks) → 12(sources) → 13(prediction-questions). */
const SOURCES = [
  { label: "NVIDIA GPUDirect RDMA 문서(v13.5)", href: "https://docs.nvidia.com/cuda/gpudirect-rdma/", note: "2026-12-25 열어 확인(요약 도구). Tesla·Quadro, 고정은 최대 밀리초, 같은 루트 컴플렉스, IOMMU, 해제 콜백 규칙, 64KB 정렬, DMA-BUF 관련 속성 이름(13.0 변경)" },
  { label: "CUDA Driver API 자료형·메모리 관리", href: "https://docs.nvidia.com/cuda/cuda-driver-api/group__CUDA__TYPES.html", note: "2026-12-25 원문을 내려받아 확인. CU_DEVICE_ATTRIBUTE_DMA_BUF_SUPPORTED = 124(끝에 D), GPU_DIRECT_RDMA_SUPPORTED = 116, WRITES_ORDERING = 118과 열거값 0·100·200, DMA_BUF_FD = 0x1, PCIE 매핑 플래그, cuMemGetHandleForAddressRange의 조건" },
  { label: "CUDA 프로그래밍 가이드 · 다중 GPU 시스템(3.4.2.5절)", href: "https://docs.nvidia.com/cuda/cuda-programming-guide/03-advanced/multi-gpu-systems.html", note: "2026-12-25 열어 확인(요약 도구). 베어메탈의 IOMMU와 P2P, 조용한 손상, ACS의 대역폭 손실, 가상 머신 규칙" },
  { label: "NVIDIA GPU Operator · GPUDirect RDMA", href: "https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-operator-rdma.html", note: "2026-12-25 열어 확인(요약 도구). DMA-BUF 권장과 요건(오픈 모듈, CUDA 11.7, 커널 5.12), 옛 모듈의 OFED 요건, 지원 GPU 서술" },
  { label: "NCCL 환경 변수", href: "https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html", note: "2026-12-25 원문을 내려받아 확인. NCCL_DMABUF_ENABLE(2.13, 기본 1, 자동 비활성), NCCL_NET_GDR_READ(2.4.2, 기본값)" },
  { label: "NVIDIA open-gpu-kernel-modules · nvidia-peermem.c, nv-p2p.h, nv-dmabuf.c", href: "https://github.com/NVIDIA/open-gpu-kernel-modules", note: "2026-12-25 main을 내려받아 읽음. acquire의 찔러 보기, get_pages 고정, dma_map의 64KB 확인, 해제 콜백 순서, 64KB 정렬 주석, attach의 거절 메시지" },
  { label: "리눅스 커널 · dma-buf 문서와 umem_dmabuf.c", href: "https://www.kernel.org/doc/html/latest/driver-api/dma-buf.html", note: "2026-12-25 열어 확인. 내보내는 쪽·들여오는 쪽, allow_peer2peer, 매핑 파기 알림, RDMA 코어의 들여오는 쪽 구현" },
  { label: "libibverbs 매뉴얼 · ibv_reg_mr(3)", href: "https://github.com/linux-rdma/rdma-core/blob/master/libibverbs/man/ibv_reg_mr.3", note: "2026-12-25 원문 확인. ibv_reg_dmabuf_mr(pd, offset, length, iova, fd, access)와 허용되는 접근 표시" },
];

export default function Closing() {
  return (
    <>
      <section id="breaks" data-teach-level="8" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 깨지는 곳 일곱</h2>
        <ShortExplainer spec={GDR_BREAKS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            첫째, 옛 길도 새 길도 준비되지 않으면 등록이 실패하거나 라이브러리가 호스트 메모리를 거치는 길로 조용히 내려간다. 둘째, IOMMU가 변환 모드이거나 ACS가 켜져 있으면 직접 길이 막히거나 느려진다. 셋째, GPU와 NIC가 다른 스위치나 다른 소켓에 있으면 같은 루트 컴플렉스 조건을 벗어나게 된다.
          </p>
          <p className="leading-7">
            넷째, 고정하려는 양이 BAR1 창보다 크면 등록이 실패한다. 다섯째, 통합 가상 메모리로 잡은 버퍼는 안 된다. nv-p2p.h 주석은 이 API가 cudaMalloc이 주는 것 같은 고정된 GPU 상주 메모리만 지원한다고 적었다. 여섯째, 가상 머신 안에서는 게스트가 보는 물리 주소가 진짜가 아니다.
          </p>
          <p className="leading-7">
            일곱째, 지원하지 않는 제품군에서는 문서가 약속하지 않은 것을 기대하는 셈이다. 오류 없이 느려지는 첫째, 둘째, 셋째를 구간별 확인표로 가려내는 방법은 다음 글이 모은다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="9" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            본문의 계산(6절)은 설명을 위해 만든 가정이며 측정값이 아니다. 아래 자료는 2026-12-25에 열어 확인했고, 이 서버에는 GPU도 RDMA 장비도 없어 실행한 명령은 없다. 속성 이름과 값은 문서가 바뀔 수 있으니 그 날짜 기준으로 읽어야 한다.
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
            <li className="list-disc">GPU_DIRECT_RDMA_SUPPORTED가 데스크톱·서버 GPU에서 내는 값은 문서가 Orin 기준으로만 적어 확인하지 못했다.</li>
            <li className="list-disc">주인이 없을 때 RDMA 코어가 어떤 오류로 끝나는지는 소스로 따라가 보지 않았다. NIC 드라이버가 DMA-BUF 매핑을 동적으로 붙이는지 고정하는지, 같은 BAR1 창을 쓰는지도 확인하지 못했다.</li>
            <li className="list-disc">peermem 소스의 영구(persistent) 변종이 해제 시 무효화를 어떻게 보장하는지, 쓰기 순서 속성이 실제 구성에서 내는 값은 확인하지 못했다.</li>
            <li className="list-disc">GeForce 계열의 지원 여부에 관한 공식 설명은 찾지 못했고, 한 포럼 답변은 작성자가 NVIDIA 직원인지 페이지에서 확인할 수 없어 싣지 않았다.</li>
            <li className="list-disc">모듈 로드 확인과 NCCL 시작 로그 줄은 이 글에서 다루지 않았으며, 다음 글이 문서 근거와 함께 다룬다.</li>
          </ul>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 조건을 바꾸면 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            2GiB 버퍼를 64KiB 페이지로 등록하면 주소표 항목은 몇 개일까? (답: 2,097,152KiB를 64KiB로 나눈 32,768개다, 6절)
          </p>
          <p className="leading-7">
            BAR1 창이 16GiB(가정)라면 3GiB 버퍼는 몇 개까지 동시에 고정할 수 있을까? (답: 16을 3으로 나눈 몫인 5개이며 6번째는 창이 모자라 실패한다, 6절)
          </p>
          <p className="leading-7">
            시작 B+70KiB, 길이 30KiB인 버퍼를 peermem이 64KiB 경계에 맞추면 얼마를 고정할까? (답: 시작은 B+64KiB로 내려가고 끝 B+100KiB는 B+128KiB로 올라가 64KiB를 고정한다, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
