import ShortExplainer from "@/components/viz/ShortExplainer";
import { QUEUE_FAMILY_SHORT } from "./viz/family.shorts";
import { RDMA_REGISTER_ONCE_SHORT } from "./viz/register.shorts";
import { RDMA_CQ_POLLING_SHORT } from "./viz/polling.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const FAMILY_ROWS = [
  ["NVMe(커널 드라이버)", "RAM", "컨트롤러의 도어벨 위치에 꼬리 값을 씀", "SSD 컨트롤러", "완료 큐(RAM)"],
  ["RDMA", "RAM, 프로세스와 NIC가 공유", "NIC 레지스터에 씀(프로세스에 매핑)", "NIC", "완료 큐를 들여다봄"],
  ["io_uring", "사용자와 커널이 공유하는 링", "시스템 콜 한 번, 또는 커널 스레드가 폴링하면 없음", "커널", "공유된 완료 링"],
];

/** 본문 대응: 7(register-cost) → 8(same-shape) → 9(polling-cost). 표의 세 줄은 열어서 확인한 문서·소스에 근거한다(2026-12-25). */
export default function Family() {
  return (
    <>
      <section id="register-cost" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 등록은 비싸고 보내기는 싸니 버퍼 수명에 한 번만</h2>
        <ShortExplainer spec={RDMA_REGISTER_ONCE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            ibv_reg_mr(pd, addr, length, access)는 그 범위를 고정하고 NIC가 읽을 주소표를 만든 뒤 키를 돌려준다. 접근 표시는 LOCAL_WRITE, REMOTE_WRITE, REMOTE_READ 같은 비트를 더한 값이며, REMOTE_WRITE를 켜려면 LOCAL_WRITE도 함께 켜야 한다고 매뉴얼에 적혀 있다.
          </p>
          <p className="leading-7">
            고정은 커널이 한다. 커널 문서에 따르면 같은 페이지를 두 번 고정하면 고정량에도 두 번 세어지므로, 같은 버퍼를 겹쳐 등록하면 실제보다 많이 잡혀 RLIMIT_MEMLOCK에 먼저 걸린다. 한도 때문에 등록이 실패한다면 가장 먼저 의심할 곳이 여기다.
          </p>
          <p className="leading-7">
            4절의 계산이 가리키는 것도 이것이다. 등록 200µs(가정)를 요청마다 치르면 요청 하나가 약 610배 느려지지만, 버퍼 수명 동안 한 번만 하면 그 몫이 거의 사라진다. 버퍼를 돌려 쓰면서 등록 결과를 캐시에 두는 라이브러리가 흔한 까닭이다.
          </p>
          <p className="leading-7">
            작은 요청에는 지름길이 하나 있다. IBV_SEND_INLINE을 켜면 데이터가 칸 안에 실려 나가므로 lkey는 검사되지 않고, 호출이 돌아오자마자 버퍼를 다시 써도 된다. 켜지 않은 요청이라면 완료 칸을 읽은 뒤에야 버퍼를 건드려야 한다.
          </p>
        </div>
      </section>

      <section id="same-shape" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. NVMe도 io_uring도 같은 모양</h2>
        <ShortExplainer spec={QUEUE_FAMILY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            RDMA를 알고 나면 낯익은 모양이 보인다. 요청을 적는 고리 모양 큐와 결과가 쌓이는 큐를 양쪽이 함께 보는 메모리에 두고, 요청하는 쪽이 칸을 채워 꼬리 위치를 알리면 처리하는 쪽이 칸을 읽어 일한 뒤 완료 칸을 채운다.
          </p>
          <p className="leading-7">
            리눅스 NVMe 드라이버가 그렇다. 제출 큐의 꼬리 값을 writel로 컨트롤러의 도어벨에 쓰는데, 소스에는 명령을 여러 개 모아 두었다가 마지막에 한 번만 쓰는 경로도 있다. 앞에서 본 ‘호출당 초인종 한 번’과 같은 발상이다.
          </p>
          <p className="leading-7">
            io_uring은 처리하는 쪽이 장치가 아니라 커널이라는 점만 다르다. 제출 링과 완료 링은 mmap으로 함께 보는 메모리이고 신호는 묶음 제출 시스템 콜 한 번이다. SQPOLL을 켜면 커널 스레드가 링을 계속 들여다보니, 그 스레드가 쉬기 전까지는 시스템 콜조차 필요 없다.
          </p>
        </div>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base leading-7">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="p-2">길</th>
                <th className="p-2">제출 큐</th>
                <th className="p-2">신호</th>
                <th className="p-2">처리하는 쪽</th>
                <th className="p-2">완료를 아는 법</th>
              </tr>
            </thead>
            <tbody>
              {FAMILY_ROWS.map((row) => (
                <tr key={row[0]} className="border-b border-border/60 align-top">
                  {row.map((cell) => (
                    <td key={cell} className="p-2">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 모양으로 복사를 없애려면 버퍼가 미리 고정돼 있어야 하고, 처리하는 쪽이 그 주소를 칸에서 알아야 하며, 중간에서 커널이 내용을 만지지 않아도 되어야 한다. 셋 중 하나만 빠져도 어딘가에 복사가 숨어, 오류 없이 느려지기만 한다.
          </p>
          <p className="leading-7">
            DPDK·SPDK의 사용자 공간 드라이버와 GPU의 명령 제출도 같은 모양일 것으로 보이지만, 그 문서를 열지 못해 표에는 넣지 않았다.
          </p>
        </div>
      </section>

      <section id="polling-cost" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 완료를 들여다보는 코어는 쉬지 못한다</h2>
        <ShortExplainer spec={RDMA_CQ_POLLING_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            ibv_poll_cq(cq, num_entries, wc)는 완료 큐에서 완료를 최대 num_entries개 꺼내 배열에 담고 꺼낸 개수를 돌려주며, 한 번 꺼낸 완료는 큐에서 사라진다. 상태가 성공이 아닐 때 믿을 수 있는 필드는 wr_id, status, qp_num, vendor_err 넷뿐이라는 것도 매뉴얼에 있다.
          </p>
          <p className="leading-7">
            이 호출을 반복문으로 계속 부르면 끝나는 순간을 가장 빨리 알지만, 할 일이 없을 때도 그 코어는 100%로 돈다. 도입부의 코어가 바로 이것이다. 지연이 중요하다면 코어를 내주고 치르는 값이고 그렇지 않다면 낭비인데, 완료를 알림으로 받는 방식도 있지만 그 문서는 확인하지 못했다.
          </p>
          <p className="leading-7">
            꺼내는 속도가 쌓이는 속도를 따라가지 못하면 완료 큐가 넘친다. 그러면 IBV_EVENT_CQ_ERR 비동기 사건이 오고 그 큐는 더 쓸 수 없다. 요청마다 완료 칸을 받을 필요가 없다면 SIGNALED 표시를 일부 요청에만 달아 완료 수를 줄이면 된다.
          </p>
          <p className="leading-7">
            다만 SIGNALED 표시는 큐를 만들 때 sq_sig_all을 0으로 둔 경우에만 뜻이 있다고 매뉴얼은 적는다. 완료가 없는 요청의 버퍼는 뒤에 오는 완료를 보고 언제 풀지 한꺼번에 판단해야 한다.
          </p>
        </div>
      </section>
    </>
  );
}
