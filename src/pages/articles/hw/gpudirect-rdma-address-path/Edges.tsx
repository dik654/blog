import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GDR_CHECK_SHORT, GDR_LIFETIME_SHORT, GDR_ORDER_SHORT, GDR_SCOPE_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(lifetime) → 8(direction-order) → 9(check-path) → 10(support-scope). */
export default function Edges() {
  return (
    <>
      <section id="lifetime" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 등록한 메모리가 먼저 풀리면</h2>
        <ShortExplainer spec={GDR_LIFETIME_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            NIC의 주소표는 GPU 페이지를 가리키는 값이라, GPU 쪽에서 메모리가 사라지면 표의 항목은 풀린 메모리를 가리킨 채 남는다. cuMemFree를 불렀을 때, 컨텍스트가 끝났을 때, 프로세스가 도중에 죽었을 때가 그런 경우이고, 막지 못하면 NIC가 남의 메모리에 계속 쓰게 된다.
          </p>
          <p className="leading-7">
            옛 길은 해제 콜백으로 막는다. 문서는 콜백이 동기적으로 불려 몇 밀리초 막힐 수 있고, 콜백 안에서는 put_pages가 아니라 free_page_table을 불러야 한다고 적는다. peermem 소스를 보면 콜백은 NIC 쪽 등록을 먼저 무효로 만든 뒤 DMA 매핑과 페이지 표를 차례로 해제한다.
          </p>
          <p className="leading-7">
            새 길은 같은 일을 dma-buf의 알림 규약에 맡긴다. 버퍼가 옮겨지거나 사라지면 붙어 있던 쪽에 매핑을 부수라는 알림이 가고, RDMA 코어의 들여오는 쪽 소스에는 알림을 받아 매핑을 버리는 처리가 있다. CUDA 문서가 밑의 할당이 바뀌면 핸들을 새로 받으라고 한 것도 같은 맥락이다.
          </p>
          <p className="leading-7">
            결국 어느 길이든 프로그램이 지킬 규칙은 하나다. 등록을 쓰는 동안은 GPU 메모리를 풀지 않고, 풀기 전에 등록부터 해제한다. 알림이 있어도 NIC가 이미 보낸 쓰기까지 되돌려 주지는 않기 때문이다.
          </p>
        </div>
      </section>

      <section id="direction-order" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 보내는 방향이 더 무겁고, NIC가 썼다고 GPU가 본 것은 아니다</h2>
        <ShortExplainer spec={GDR_ORDER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            NCCL 문서의 NCCL_NET_GDR_READ는 보낼 때 NIC가 GPU 메모리를 직접 읽게 하는 스위치다. 2.4.2부터 기본값이 NVLink 기반 플랫폼에서는 1, 그 밖에서는 0이라, 0이면 보낼 데이터를 CPU 메모리에 먼저 옮긴 뒤 NIC로 보낸다.
          </p>
          <p className="leading-7">
            같은 문서는 PCI-E 같은 플랫폼에서는 GPU 메모리를 직접 읽는 쪽이 조금 느릴 수 있다고도 적는다.
          </p>
          <p className="leading-7">
            받는 방향은 다른 문제다. NIC가 GPU 메모리에 쓴 값을 GPU 커널이 언제 일관되게 보느냐에는 간격이 있을 수 있고, CUDA 문서는 이를 장치 속성으로 나눈다.
          </p>
          <p className="leading-7">
            쓰기 순서 속성(GPU_DIRECT_RDMA_WRITES_ORDERING, 값 118)은 NONE(0), OWNER(100), ALL_DEVICES(200) 중 하나를 돌려주며, 문서 설명으로는 NONE이면 cuFlushGPUDirectRDMAWrites를 쓸 수 있다.
          </p>
          <p className="leading-7">
            이 간격은 앞 글의 순서 함정과 같은 줄기다. 완료 칸이 보였다고 해서 GPU 커널이 데이터를 본다는 뜻은 아닐 수 있다. 어느 구성에서 어떤 값이 나오는지는 확인하지 못했으니, 프로그램은 그 속성을 조회해 맞춰야 한다.
          </p>
        </div>
      </section>

      <section id="check-path" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 켜졌는지는 등록 결과가 아니라 측정으로 본다</h2>
        <ShortExplainer spec={GDR_CHECK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 서버에는 GPU도 RDMA 장비도 없어 명령을 실행하지 않았고, 아래는 문서와 기존 글에서 가져온 확인 순서다. 먼저 어느 길을 쓸지 정한다. 옛 길이면 nvidia-peermem 모듈이 올라와 있어야 하고, 새 길이면 오픈 커널 모듈과 5.12 이상의 커널이 필요하다.
          </p>
          <p className="leading-7">
            등록이 된다고 빨라졌다는 증거는 아니다. 가장 단순한 시험은 RDMA · RoCE 글이 소개한 대로 ib_write_bw를 --use_cuda로 GPU 메모리에 돌려 호스트 메모리로 돌린 값과 비교하는 것이다. 두 값이 비슷하지 않으면 어딘가에서 호스트를 거치고 있다.
          </p>
          <p className="leading-7">
            로그 줄과 구간별 확인표는 <Link to="/cs/gpu/device-io-path-diagnostics">다음 글</Link>에서 모은다.
          </p>
          <p className="leading-7">
            BAR1 창의 사용량은 문서 4.1절이 GPU BAR 공간을 보는 방법으로 따로 설명한다. 같은 절에는 고정이 고정 크기 조각 단위로 일어나 보이는 양이 기대와 다를 수 있다는 점도 있다.
          </p>
        </div>
      </section>

      <section id="support-scope" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 문서마다 다르게 적힌 지원 범위</h2>
        <ShortExplainer spec={GDR_SCOPE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            GPUDirect RDMA 문서는 이 기능을 Tesla와 Quadro GPU에서 쓸 수 있다고 적을 뿐 GeForce는 언급하지 않는다. GPU Operator 문서는 DMA-BUF의 GPU 조건을 Turing 아키텍처 데이터센터 GPU, Quadro RTX, RTX GPU 이상으로, 옛 모듈은 모든 데이터센터 GPU와 Quadro RTX, RTX GPU 이상으로 적는다.
          </p>
          <p className="leading-7">
            두 서술은 같은 말이 아니고, 문서의 RTX GPU가 전문가용 RTX 계열만 뜻하는지도 문서 스스로 밝히지 않는다. 그러니 제품 이름이 지원 목록에 없으면 지원을 가정하지 말고 실제로 등록해 측정해야 한다.
          </p>
          <p className="leading-7">
            지원하지 않는 제품군에서 기능을 억지로 켜는 방법은 공급자가 지원하지 않고 데이터 무결성도 검증되지 않았으므로 이 글에서 다루지 않는다.
          </p>
          <p className="leading-7">
            IOMMU도 조건이다. GPUDirect RDMA 문서는 물리 주소가 모든 PCI 장치에게 같아야 하므로 IOMMU를 끄거나 통과 변환으로 두라고 적는다.
          </p>
          <p className="leading-7">
            CUDA 프로그래밍 가이드는 리눅스 베어메탈에서 IOMMU가 켜진 PCIe P2P를 지원하지 않는다며, 조용한 장치 메모리 손상을 막으려면 끄라고까지 한다. 가상 머신에서는 반대로 IOMMU를 켜고 VFIO를 쓰라고 하니, 환경마다 다른 이 규칙은 앞의 IOMMU 글에서 따로 다룬다.
          </p>
        </div>
      </section>
    </>
  );
}
