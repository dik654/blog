import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RDMA_WRITE_WALK_SHORT } from "./viz/write.shorts";
import { RDMA_QUEUE_LAYOUT_SHORT } from "./viz/layout.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(queue-layout). 숫자는 ../rdma-verbs-queues-and-doorbells.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. RDMA는 CPU를 안 쓴다는데 코어 하나는 왜 100%일까</h2>
        <ShortExplainer spec={RDMA_WRITE_WALK_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            RDMA 쓰기 프로그램을 돌렸더니 처리량은 선속도에 가까운데 코어 하나가 내내 100%라고 해 보자(설명용으로 구성한 가정 장면이다). RDMA는 CPU를 쓰지 않는다고 들었으니 어딘가 잘못된 것처럼 보인다.
          </p>
          <p className="leading-7">
            실은 CPU를 아예 안 쓰는 것이 아니라 커널과 복사를 건너뛰는 것이다. 데이터는 NIC가 옮기고 프로세스는 요청을 적은 뒤 끝났는지 들여다볼 뿐인데, 저 코어는 아마 끝났는지를 쉬지 않고 확인하는 중일 것이다.
          </p>
          <p className="leading-7">
            그러니 쓰기 한 번을 처음부터 끝까지 따라가 보자. 요청을 어디에 적고 NIC에게 어떻게 알리는지, 커널은 어디서 빠지고 어디에 남는지를 보고 나면 NVMe와 io_uring에서도 같은 모양이 보인다.
          </p>
          <p className="leading-7">
            메모리 등록과 키, 큐 쌍, GID는 <Link to="/cs/gpu/rdma-roce">RDMA · RoCE 글</Link>에서 읽었다고 보고 되풀이하지 않는다. 장치 레지스터에 쓰는 MMIO와 DMA의 일곱 걸음이 낯설다면 <Link to="/cs/gpu/pcie-bar-mmio-dma">BAR·MMIO·DMA 글</Link>부터 보면 편하다.
          </p>
          <p className="leading-7">
            위 그림의 여섯 장면이 곧 줄거리다. 칸의 모양은 2절, 초인종은 3절에서 보고 4절에서 숫자로 따라간 다음, 상대 CPU가 왜 모르는지와 커널이 어디에 남는지를 5절과 6절에서 짚는다. 7절부터는 등록 비용, 같은 모양의 다른 길, 완료를 확인하는 비용 순이다.
          </p>
          <p className="leading-7">
            패킷이 늦거나 빠지는 혼잡 문제는 <Link to="/cs/gpu/roce-congestion-host-vs-switch">RoCE 혼잡 제어 글</Link>의 몫이고, 버퍼가 GPU 메모리에 있는 경우는 바로 다음 글로 넘긴다.
          </p>
        </div>
        <ContentBoundary article="rdma-verbs-queues-and-doorbells" />
      </section>

      <section id="queue-layout" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 큐는 RAM에, 요청 하나는 칸 하나에</h2>
        <ShortExplainer spec={RDMA_QUEUE_LAYOUT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            연결 하나의 끝점은 큐 쌍(QP, Queue Pair)이라 부르는데 송신 큐와 수신 큐 한 벌이고, 끝난 일의 결과는 완료 큐(CQ, Completion Queue)에 따로 쌓인다. 세 큐 모두 RAM에 있어서 프로세스와 NIC가 같은 메모리를 각자의 방식으로 읽고 쓴다.
          </p>
          <p className="leading-7">
            송신 큐의 칸 하나가 곧 요청 하나다. 프로그램은 ibv_send_wr 구조체를 채워 ibv_post_send에 넘기고, 라이브러리가 그것을 장치가 읽는 칸 모양으로 옮겨 적으므로 칸의 바이트를 직접 만질 일은 거의 없다.
          </p>
          <p className="leading-7">
            RDMA 쓰기 하나를 채우려면 무엇이 필요할까? 요청을 알아보는 번호(wr_id), 보낼 버퍼의 위치 목록(sg_list), 연산 종류(opcode), 옵션 표시(send_flags), 그리고 상대 버퍼의 주소와 키(wr.rdma의 remote_addr와 rkey)다. 위치 목록의 항목마다 주소, 길이, 내 쪽 키(lkey)가 들어간다.
          </p>
          <p className="leading-7">
            어떤 연산을 쓸 수 있는지는 연결 방식에 달렸다. libibverbs 매뉴얼의 표에 따르면 쓰기는 신뢰 연결(RC)과 비신뢰 연결(UC)에서 되지만 읽기와 원자 연산은 RC에서만 되고, 데이터그램(UD)으로는 보내기밖에 못 한다.
          </p>
          <p className="leading-7">
            ibv_post_send는 요청을 연결 리스트로 받아 앞에서부터 큐에 적다가, 곧바로 알 수 있는 첫 실패에서 멈추고 그 요청을 bad_wr로 돌려준다. 여러 건을 한 번에 넘길 수 있다는 이 성질이 뒤에서 초인종 횟수로 이어진다.
          </p>
          <p className="leading-7">
            칸 안의 바이트 배치는 공급자마다 다르고 라이브러리가 감춘다. 그래서 여기서는 칸을 무엇을 어디서 어디로 할지 적은 한 건으로만 다루고, 배치까지 봐야 하는 대목은 rdma-core의 mlx5 공급자 코드를 읽은 것이라고 밝힌다.
          </p>
        </div>
      </section>
    </>
  );
}
