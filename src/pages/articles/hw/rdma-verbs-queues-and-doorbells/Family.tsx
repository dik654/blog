import ShortExplainer from "@/components/viz/ShortExplainer";
import { QUEUE_FAMILY_SHORT } from "./viz/family.shorts";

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
        <h2 className="mb-6 text-2xl font-bold">7. 등록은 비싸고 보내기는 싸니, 등록은 버퍼 수명에 한 번만</h2>
        <div className={PROSE}>
          <p className="leading-7">
            ibv_reg_mr(pd, addr, length, access)가 하는 일은 그 범위를 고정하고 NIC가 읽을 주소표를 만든 뒤 키를 돌려주는 것입니다. 접근 표시는 LOCAL_WRITE, REMOTE_WRITE, REMOTE_READ 같은 비트의 합이고, REMOTE_WRITE를 켜려면 LOCAL_WRITE도 함께 켜야 한다고 매뉴얼에 적혀 있습니다.
          </p>
          <p className="leading-7">
            고정은 커널이 합니다. 커널 문서에 따르면 같은 페이지를 두 번 고정하면 고정된 양에 두 번 세어지므로, 같은 버퍼를 겹쳐 등록하면 실제보다 많이 잡혀 RLIMIT_MEMLOCK에 먼저 걸립니다. 등록이 한도 때문에 실패하면 가장 먼저 의심할 곳이 이 값입니다.
          </p>
          <p className="leading-7">
            그래서 4절의 계산이 나옵니다. 등록 200µs(가정)를 요청마다 치르면 요청 하나가 약 610배로 느려지고, 버퍼 수명 동안 한 번만 하면 몫이 거의 사라집니다. 버퍼를 돌려 쓰며 등록 결과를 캐시에 두는 라이브러리가 흔한 이유입니다.
          </p>
          <p className="leading-7">
            작은 요청에는 지름길이 하나 있습니다. IBV_SEND_INLINE을 켜면 데이터가 칸 안에 실려 나가는데, 이때 lkey는 검사되지 않고 호출이 돌아온 직후 버퍼를 다시 써도 됩니다. 그렇지 않은 요청은 완료 칸을 읽은 뒤에야 버퍼를 건드려야 합니다.
          </p>
        </div>
      </section>

      <section id="same-shape" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. NVMe도 io_uring도 같은 모양입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            RDMA를 배우고 나면 낯익은 모양이 보입니다. 요청을 적는 고리 모양 큐와 결과가 쌓이는 큐를 양쪽이 함께 보는 메모리에 두고, 요청하는 쪽이 칸을 채운 뒤 꼬리 위치를 알리면 처리하는 쪽이 칸을 읽어 일하고 완료 칸을 채우는 구조입니다.
          </p>
          <p className="leading-7">
            리눅스 NVMe 드라이버가 그렇습니다. 제출 큐의 꼬리 값을 writel로 컨트롤러의 도어벨에 쓰는데, 명령을 여러 개 모아 두었다가 마지막에 한 번만 쓰는 경로가 소스에 있어서 앞에서 본 호출당 초인종 한 번과 같은 발상입니다.
          </p>
          <p className="leading-7">
            io_uring은 처리하는 쪽이 장치가 아니라 커널이라는 점만 다릅니다. 제출 링과 완료 링은 mmap으로 함께 보는 메모리이고, 신호는 묶음 제출 시스템 콜 한 번입니다. SQPOLL을 켜면 커널 스레드가 링을 계속 들여다보니 쉬기 전까지는 시스템 콜도 필요 없습니다.
          </p>
        </div>
        <ShortExplainer spec={QUEUE_FAMILY_SHORT} />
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
            이 모양이 복사를 없애려면 조건이 셋 필요합니다. 버퍼가 미리 고정돼 있어야 하고, 처리하는 쪽이 그 주소를 칸에서 알아야 하고, 중간에서 커널이 내용을 만지지 않아도 되어야 합니다. 하나가 빠지면 어딘가에 복사가 숨고 오류 없이 느려지기만 합니다.
          </p>
          <p className="leading-7">
            DPDK·SPDK의 사용자 공간 드라이버와 GPU의 명령 제출도 같은 모양일 것으로 보이지만, 이 글에서는 해당 문서를 열지 못해 표에 넣지 않았습니다.
          </p>
        </div>
      </section>

      <section id="polling-cost" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 완료를 들여다보는 코어는 쉬지 못합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            ibv_poll_cq(cq, num_entries, wc)는 완료 큐에서 최대 num_entries개의 완료를 꺼내 배열에 담고 꺼낸 개수를 돌려주며, 한 번 꺼낸 완료는 큐에서 사라집니다. 상태가 성공이 아니면 wr_id, status, qp_num, vendor_err 네 필드만 믿을 수 있다는 점도 매뉴얼에 있습니다.
          </p>
          <p className="leading-7">
            이 호출을 반복문으로 계속 부르면 끝나는 순간을 가장 빨리 알지만, 일이 없을 때도 그 코어는 100%로 돕니다. 도입부의 코어가 바로 이것이고, 지연이 중요하면 코어를 내주는 값이고 아니면 낭비입니다. 완료를 알림으로 받는 방식도 있지만 이 글에서는 그 문서를 확인하지 못했습니다.
          </p>
          <p className="leading-7">
            꺼내는 속도가 쌓이는 속도를 못 따라가면 완료 큐가 넘치고, 그러면 IBV_EVENT_CQ_ERR 비동기 사건이 오면서 그 큐는 더 쓸 수 없게 됩니다. 요청마다 완료 칸을 받을 필요가 없을 때는 SIGNALED 표시를 일부 요청에만 달아 완료 수를 줄일 수 있습니다.
          </p>
          <p className="leading-7">
            다만 SIGNALED 표시는 큐를 만들 때 sq_sig_all을 0으로 한 경우에만 뜻이 있다고 매뉴얼이 적었고, 완료가 없는 요청의 버퍼는 뒤에 오는 완료를 보고 한꺼번에 해제 시점을 판단해야 합니다.
          </p>
        </div>
      </section>
    </>
  );
}
