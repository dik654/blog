import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RDMA_WRITE_WALK_SHORT } from "./viz/write.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(queue-layout). 숫자는 ../rdma-verbs-queues-and-doorbells.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. RDMA는 CPU를 안 쓴다던데, 코어 하나가 100%인 이유</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            RDMA 쓰기 프로그램을 돌렸더니 처리량은 선속도에 가까운데 코어 하나가 계속 100%라고 해 봅시다(설명용으로 구성한 가정 장면입니다). RDMA는 CPU를 쓰지 않는다고 들었으니 뭔가 잘못된 것처럼 보입니다.
          </p>
          <p className="leading-7">
            사실은 CPU를 안 쓰는 게 아니라 커널과 복사를 건너뛰는 것입니다. 데이터를 옮기는 건 NIC가 하고 프로세스는 요청을 적고 끝났는지 들여다볼 뿐인데, 그 코어는 아마 끝났는지를 쉬지 않고 들여다보는 중일 겁니다.
          </p>
          <p className="leading-7">
            그래서 쓰기 한 번을 처음부터 끝까지 따라가 봅니다. 요청을 어디에 적고 NIC에게 어떻게 알리는지, 커널은 어디서 빠지고 어디에 남는지를 본 다음, 같은 모양이 NVMe와 io_uring에도 있다는 데까지 갑니다.
          </p>
          <p className="leading-7">
            메모리 등록과 키, 큐 쌍, GID는 <Link to="/cs/gpu/rdma-roce">RDMA · RoCE 글</Link>에서 읽었다고 보고 되풀이하지 않고, 장치 레지스터에 쓰는 MMIO와 DMA의 일곱 걸음은 <Link to="/cs/gpu/pcie-bar-mmio-dma">BAR·MMIO·DMA 글</Link>을 먼저 보면 편합니다.
          </p>
        </div>
        <ShortExplainer spec={RDMA_WRITE_WALK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 여섯 장면이 곧 줄거리입니다. 칸의 모양은 2절에서, 초인종은 3절에서 보고 4절에서 숫자로 따라가 본 뒤, 상대 CPU가 왜 모르는지와 커널이 남는 곳을 5절과 6절에서 짚고, 7절부터는 같은 모양이 다른 곳에서 되풀이되는 것을 봅니다.
          </p>
          <p className="leading-7">
            패킷이 늦거나 빠지는 혼잡 문제는 <Link to="/cs/gpu/roce-congestion-host-vs-switch">RoCE 혼잡 제어 글</Link>이 맡고, 버퍼가 GPU 메모리인 경우는 이 글 바로 다음 글로 넘깁니다.
          </p>
        </div>
        <ContentBoundary article="rdma-verbs-queues-and-doorbells" />
      </section>

      <section id="queue-layout" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 큐는 RAM에 있고, 칸 하나가 요청 하나</h2>
        <div className={PROSE}>
          <p className="leading-7">
            연결 하나의 끝점은 큐 쌍(QP, Queue Pair)이라 부르고 송신 큐와 수신 큐 한 벌로 이뤄지며, 끝난 일의 결과는 완료 큐(CQ, Completion Queue)에 쌓입니다. 큐는 전부 RAM에 있어서 프로세스와 NIC가 같은 메모리를 각자의 방식으로 읽고 씁니다.
          </p>
          <p className="leading-7">
            송신 큐의 칸 하나가 요청 하나이고, 프로그램은 ibv_send_wr 구조체를 채워 ibv_post_send에 넘깁니다. 라이브러리가 그것을 장치가 읽는 칸 모양으로 옮겨 적기 때문에 프로그램이 칸의 바이트를 직접 만질 일은 거의 없습니다.
          </p>
          <p className="leading-7">
            RDMA 쓰기 요청 하나를 채우려면 요청을 알아보는 번호(wr_id), 보낼 버퍼의 위치 목록(sg_list), 연산 종류(opcode), 옵션 표시(send_flags), 상대 버퍼의 주소와 키(wr.rdma의 remote_addr와 rkey)가 필요하고, 위치 목록의 항목은 주소와 길이와 내 쪽 키(lkey)로 이뤄집니다.
          </p>
          <p className="leading-7">
            쓸 수 있는 연산은 연결 방식에 따라 갈립니다. libibverbs 매뉴얼의 표를 보면 쓰기는 신뢰 연결(RC)과 비신뢰 연결(UC)에서 되는데 읽기와 원자 연산은 RC에서만 되고, 데이터그램(UD)은 보내기밖에 못 합니다.
          </p>
          <p className="leading-7">
            ibv_post_send는 요청을 연결 리스트로 받아 앞에서부터 큐에 적다가 곧바로 알 수 있는 첫 실패에서 멈추고 그 요청을 bad_wr로 돌려줍니다. 여러 건을 한 번에 넘길 수 있다는 점이 뒤에서 초인종 횟수와 이어집니다.
          </p>
          <p className="leading-7">
            칸 안의 바이트 배치는 공급자마다 다르고 라이브러리가 감추므로, 이 글에서는 칸을 무엇을 어디서 어디로 할지 적은 한 건으로만 다룹니다. 배치가 꼭 필요한 대목은 rdma-core의 mlx5 공급자 코드를 읽은 것이라고 밝힙니다.
          </p>
        </div>
      </section>
    </>
  );
}
