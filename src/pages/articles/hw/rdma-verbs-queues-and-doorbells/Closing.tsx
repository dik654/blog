import ShortExplainer from "@/components/viz/ShortExplainer";
import { RDMA_FAILURE_SPOTS_SHORT } from "./viz/breaks.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 10(breaks) → 11(sources) → 12(prediction-questions). 숫자는 ../rdma-verbs-queues-and-doorbells.tsx 머리 주석. */
const SOURCES = [
  { label: "libibverbs 매뉴얼 · ibv_post_send(3)", href: "https://github.com/linux-rdma/rdma-core/blob/master/libibverbs/man/ibv_post_send.3", note: "2026-12-25 원문 전체를 열어 확인. 요청 구조체 필드, 연산·연결 방식 표, send_flags, 첫 실패에서 멈춤, 버퍼 재사용 시점, INLINE" },
  { label: "libibverbs 매뉴얼 · ibv_poll_cq(3)", href: "https://github.com/linux-rdma/rdma-core/blob/master/libibverbs/man/ibv_poll_cq.3", note: "2026-12-25 원문 전체를 열어 확인. 반환값, 완료 구조체, 실패 때 유효한 필드, 큐 넘침" },
  { label: "libibverbs 매뉴얼 · ibv_reg_mr(3)", href: "https://github.com/linux-rdma/rdma-core/blob/master/libibverbs/man/ibv_reg_mr.3", note: "2026-12-25 원문 전체를 열어 확인. 접근 표시, 순서 보장 절(RELAXED_ORDERING과 마지막 바이트 들여다보기)" },
  { label: "리눅스 커널 문서 · 사용자 공간 verbs 접근", href: "https://www.kernel.org/doc/html/latest/infiniband/user_verbs.html", note: "2026-12-25 열어 확인. 느린 길은 장치 파일 write, 빠른 길은 매핑된 레지스터, 페이지 고정과 RLIMIT_MEMLOCK 계상, 두 번 고정하면 두 번 세어짐. 초인종 낱말은 없음" },
  { label: "rdma-core mlx5 공급자 소스(mlx5_post_send_db)", href: "https://github.com/linux-rdma/rdma-core/blob/master/providers/mlx5/mlx5_post_send_body.h", note: "2026-12-25 master를 내려받아 읽음. 배리어, 초인종 기록, 레지스터 쓰기, 호출당 한 번. 한 공급자의 구현이며 일반 규칙이 아님" },
  { label: "리눅스 소스 · drivers/nvme/host/pci.c, include/rdma/ib_verbs.h", href: "https://github.com/torvalds/linux/blob/master/drivers/nvme/host/pci.c", note: "2026-12-25 master를 읽음. writel(sq_tail, q_db), 묶음이면 마지막에 한 번, ROCE_V2_UDP_DPORT 4791" },
  { label: "io_uring_setup(2) 매뉴얼", href: "https://man7.org/linux/man-pages/man2/io_uring_setup.2.html", note: "2026-12-25 열어 확인(요약 도구). 공유 링을 mmap, SQPOLL 커널 스레드, 유휴 때 깨우기" },
];

export default function Closing() {
  return (
    <>
      <section id="breaks" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 어디서 깨질까</h2>
        <ShortExplainer spec={RDMA_FAILURE_SPOTS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            가장 흔한 실패는 등록에서 난다. 고정할 양이 RLIMIT_MEMLOCK을 넘거나 같은 버퍼를 겹쳐 등록해 두 번 세어지면 등록이 실패하는데, 이때 오류는 큐나 네트워크가 아니라 등록 호출에서 나온다.
          </p>
          <p className="leading-7">
            원격 키가 틀렸거나 등록 범위 밖을 건드리면 상대 NIC가 거절하고 그 연결은 오류 상태로 넘어간다. INLINE이 아닌데 완료를 읽기 전에 버퍼를 다시 쓰면 아직 읽히지 않은 데이터가 바뀌어 나가고, 완료 큐를 제때 비우지 않으면 큐가 넘쳐 쓸 수 없게 된다.
          </p>
          <p className="leading-7">
            받는 쪽은 RELAXED_ORDERING으로 등록한 영역의 마지막 바이트를 보고 도착을 판단해서는 안 된다. 끝으로, 커널을 건너뛴 길은 방화벽과 일반 캡처에 보이지 않으니 NIC 카운터를 따로 봐야 한다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="8" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            4절의 계산은 설명을 위해 만든 가정이지 측정값이 아니다. 아래 자료는 모두 2026-12-25에 열어 확인했고, 이 서버에는 RDMA 장비가 없어 명령은 하나도 실행하지 않았다.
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
            <li className="list-disc">NVMe 규격 원문(도어벨 레지스터 배치)은 열지 않고 리눅스 드라이버 소스만 읽었다.</li>
            <li className="list-disc">DPDK·SPDK의 사용자 공간 드라이버와 GPU 명령 제출 문서는 열지 못해 비교에서 뺐다(DPDK 안내 주소가 열리지 않았다).</li>
            <li className="list-disc">즉시 값을 싣는 쓰기 변종이 수신 큐의 칸을 쓰는지, 완료를 알림으로 받는 호출의 세부, 칸 안의 바이트 배치는 확인하지 못했다.</li>
            <li className="list-disc">초인종 횟수와 BlueFlame 경로는 mlx5 한 공급자의 코드를 읽은 것이고 다른 공급자는 읽지 않았다. IBTA 사양 원문도 열지 않았다.</li>
          </ul>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 조건을 바꾸면 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            요청 1,000건을 32건씩 묶어 넘기면 초인종은 몇 번일까? (답: ⌈1,000 ÷ 32⌉ = 32번이다. 31번 × 32건 = 992건에, 남은 8건이 1번 더 붙는다. 4절)
          </p>
          <p className="leading-7">
            등록이 200µs일 때 4KiB 요청(선 위 약 0.33µs)을 매번 새로 등록하면 몇 배 느려질까? (답: (200 + 0.33) ÷ 0.33 ≈ 610배. 4절)
          </p>
          <p className="leading-7">
            RELAXED_ORDERING 영역에서 상대 프로세스가 마지막 바이트를 들여다보다가 바뀌면 다 왔다고 판단하는 코드는 왜 위험할까? (답: 한 메시지 안의 쓰기 순서가 보장되지 않아 마지막 바이트가 먼저 바뀔 수 있기 때문이다. 5절)
          </p>
        </div>
      </section>
    </>
  );
}
