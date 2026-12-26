import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GDR_REGISTER_CHAIN_SHORT } from "./viz/chain.shorts";
import { GDR_OVERVIEW_SHORT, GDR_TABLE_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(address-table) → 3(legacy-chain). 숫자는 ../gpudirect-rdma-address-path.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. GPU 버퍼를 보내는데 복사가 두 번 더 든다면</h2>
        <ShortExplainer spec={GDR_OVERVIEW_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            GPU 메모리에 있는 텐서를 다른 서버의 GPU로 보낸다고 해 보자(설명용으로 구성한 가정 장면이다). 앞 글의 RDMA 쓰기는 버퍼가 RAM에 있을 때의 이야기였으니, 그대로 쓰면 보내기 전에 GPU에서 RAM으로, 받은 뒤에 RAM에서 GPU로 한 번씩 더 복사해야 한다.
          </p>
          <p className="leading-7">
            이 복사는 서버의 메모리 대역폭과 CPU를 먹고 지연도 늘린다. 두 번을 없애려는 기능이 GPUDirect RDMA인데, 놀랍게도 하는 일은 NIC가 읽는 주소표에 RAM 주소 대신 GPU 메모리를 가리키는 주소를 넣는 것뿐이다.
          </p>
          <p className="leading-7">
            어려움은 전부 등록하는 순간에 모인다. 프로그램이 쥔 것은 GPU 가상 주소 하나인데 NIC에게는 버스 주소가 필요하니, 누가 어떤 순서로 둘을 잇는지가 관건이다. 그래서 옛 길과 새 길을 차례로 따라가고, 한 번 등록한 뒤에 무엇이 깨질 수 있는지까지 살핀다.
          </p>
          <p className="leading-7">
            <Link to="/cs/gpu/rdma-roce">RDMA · RoCE 글</Link>과 <Link to="/cs/gpu/rdma-verbs-queues-and-doorbells">큐와 초인종 글</Link>을 먼저 읽었다고 보고 칸, 초인종, 키는 되풀이하지 않는다. 주소를 세 가지로 가르는 이야기는 앞의 주소와 고정 글이, GPU 창의 정체는 <Link to="/cs/gpu/pcie-bar-mmio-dma">BAR·MMIO·DMA 글</Link>이 맡는다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 그림은 옛 길인 nvidia-peermem 기준이고, 같은 일을 파일 기술자로 하는 새 길은 4절, 둘의 요건 비교는 5절, 숫자로 따라가는 계산은 6절에서 이어진다. 7절부터 다루는 것은 메모리가 먼저 풀릴 때, 방향과 순서, 지원 범위, 깨지는 곳이다.
          </p>
          <p className="leading-7">
            IOMMU와 ACS가 켜졌을 때의 동작은 이 글이 따로 풀지 않고 앞의 IOMMU 글에 넘긴다. 오류 없이 느린 길로 떨어졌는지 구간별로 가려내는 일은 바로 다음 글의 몫이다.
          </p>
        </div>
        <ContentBoundary article="gpudirect-rdma-address-path" />
      </section>

      <section id="address-table" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 새 프로토콜은 없고, NIC 주소표의 값만 다르다</h2>
        <ShortExplainer spec={GDR_TABLE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            NVIDIA의 GPUDirect RDMA 문서는 제3의 PCIe 장치가 GPU 메모리를 읽고 쓰게 해 주는 커널 인터페이스만 제공하며 전송 계층은 범위 밖이라고 적는다. RDMA 프로토콜을 처리하는 쪽은 여전히 NIC이고, GPU는 외부 장치가 자기 메모리에 접근하도록 허락하는 쪽이다.
          </p>
          <p className="leading-7">
            허락의 통로는 BAR1이라는 주소 창이다. 문서에 따르면 물리 주소 공간에는 PCI BAR라는 선형 창이 있고 GPUDirect RDMA에 쓸 수 있는 창의 최대 크기는 GPU마다 다른데, 이 창이 GPU 메모리 전체를 늘 비추는 것은 아니다.
          </p>
          <p className="leading-7">
            드라이버는 요청받은 범위만 그때그때 창에 매핑해 고정한다. NVIDIA 드라이버 소스에도 BAR1이 FB보다 작은 GPU에서는 아직 매핑되지 않았을 수 있다는 주석이 있다.
          </p>
          <p className="leading-7">
            그러니 NIC에게 GPU 메모리는 BAR1 창 안의 한 구간이고, 그 구간을 가리키는 쓰기 패킷은 평범한 PCIe 메모리 쓰기다. 스위치는 주소만 보고 GPU 쪽으로 꺾으면 되며 장치 쪽에 전용 프로토콜은 없다.
          </p>
          <p className="leading-7">
            문서가 두 장치가 같은 상위 루트 컴플렉스를 공유해야 한다는 제약을 가장 중요하게 꼽는 이유도 여기서 나온다.
          </p>
        </div>
      </section>

      <section id="legacy-chain" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 옛 길: 주인을 찾고, 고정하고, 버스 주소를 받는다</h2>
        <ShortExplainer spec={GDR_REGISTER_CHAIN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            ibv_reg_mr가 GPU 주소를 받으면 RDMA 코어는 이 주소를 처리할 수 있는지 등록된 주인들에게 차례로 묻는다. nvidia-peermem 모듈도 스스로를 그 주인 중 하나로 올려 둔 상태라, 질문을 받으면 nvidia_p2p_get_pages를 불러 본다.
          </p>
          <p className="leading-7">
            성공하면 곧바로 put_pages로 되돌리고 내 것이라고 답한다. 여기까지는 확인만 했을 뿐 고정하지 않았다.
          </p>
          <p className="leading-7">
            실제 고정은 다음 호출에서 일어난다. 주소를 64KB 경계에 맞춘 뒤 get_pages로 GPU 메모리를 BAR1 창에 붙이면서 해제 콜백도 함께 등록하는데, 문서는 이 고정을 최대 밀리초가 걸리는 비싼 일이라고 한다.
          </p>
          <p className="leading-7">
            nv-p2p.h 주석에 주소는 64KB에 맞고 길이는 64KB의 배수여야 한다고 적혀 있어서, 모듈은 시작 주소를 내림하고 끝 주소를 올림해 범위를 넓힌다.
          </p>
          <p className="leading-7">
            이어서 nvidia_p2p_dma_map_pages가 NIC의 PCI 장치를 기준으로 고정된 페이지마다 버스 주소를 만들고, 페이지 크기가 64KB가 아니면 모듈이 -EINVAL로 거절한다. 이 목록이 NIC 드라이버로 넘어가 주소표가 되고 키가 발급되면 등록이 끝난다.
          </p>
          <p className="leading-7">
            주인이 아니라는 답이 돌아오는 경우는 어떨까? RDMA 코어가 평범한 RAM 주소로 보고 고정을 시도할 텐데 GPU 주소는 그렇게 고정할 수 없으니, 주인이 없는 구성에서는 등록이 실패하는 것으로 읽힌다(이 동작은 소스로 따라가 보지 않았다).
          </p>
          <p className="leading-7">
            참고로 GPU Operator 문서는 이 길의 RDMA 쪽 틀에 MLNX_OFED나 DOCA-OFED가 있어야 한다고 적는다.
          </p>
        </div>
      </section>
    </>
  );
}
