import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CHECK_SHORT, MYTHS_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 8(check) → 9(misconceptions) → 10(sources) → review. 주소는 서지가 아니라 열어 확인한 문서의 위치만 적는다. */
const SOURCES = [
  { label: "리눅스 커널 문서 · Dynamic DMA mapping Guide", href: "https://www.kernel.org/doc/html/latest/core-api/dma-api-howto.html", note: "2026-12-25 열어 확인. 세 주소 공간 그림, 버스 주소와 물리 주소는 일반적으로 다름, IOMMU가 Z를 Y로 변환, dma_addr_t·dma_map_single·dma_alloc_coherent·dma_mapping_error·dma_set_mask_and_coherent" },
  { label: "리눅스 커널 문서 · pin_user_pages와 FOLL_PIN", href: "https://www.kernel.org/doc/html/latest/core-api/pin_user_pages.html", note: "2026-12-25 열어 확인. DMA에는 pin_user_pages 계열, 오래 쥐는 고정은 FOLL_PIN과 FOLL_LONGTERM, /proc/vmstat의 nr_foll_pin_acquired·nr_foll_pin_released" },
  { label: "리눅스 커널 문서 · Unevictable LRU", href: "https://www.kernel.org/doc/html/latest/mm/unevictable-lru.html", note: "2026-12-25 열어 확인. mlock된 페이지도 이주되고 압축 때 기본적으로 옮겨짐(compact_unevictable_allowed)" },
  { label: "NVIDIA · GPUDirect RDMA 문서(13.5판)", href: "https://docs.nvidia.com/cuda/gpudirect-rdma/", note: "2026-12-25 열어 확인(문서 표기 갱신일 2026-12-03). BAR 안 고정은 최대 수 밀리초, 시작 주소를 64KB 경계로 맞춤, 메모리가 먼저 해제되면 콜백" },
  { label: "rdma-core · ibv_reg_mr 매뉴얼", href: "https://github.com/linux-rdma/rdma-core/blob/master/libibverbs/man/ibv_reg_mr.3", note: "2026-12-25 열어 확인(일부). 온디맨드 페이징 MR 접근 플래그가 있음. 고정이나 잠금 한도에 관한 문장은 찾지 못함" },
];

export default function Closing() {
  return (
    <>
      <section id="check" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 지금 얼마나 묶였는지, 한도는 얼마인지 읽는 법</h2>
        <ShortExplainer spec={CHECK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            한도부터 보자. 셸에서 ulimit -l을 치면 이 셸이 잠글 수 있는 메모리 한도가 KB 단위 숫자나 unlimited로 나온다(이 서버에서 읽어 숫자 한 줄 형식임을 확인했다). 등록이 한도에 걸리는지는 이 값과 등록할 크기를 견주는 데서 시작한다.
          </p>
          <p className="leading-7">
            현재 상태는 /proc/meminfo의 Mlocked, Unevictable, Hugepagesize, HugePages_Total 줄에 나타난다(리눅스 6.8에서 줄 이름을 확인했다). 앞의 둘은 잠겨서 회수되지 않는 양이고, 큰 페이지를 예약했다면 마지막 줄이 0이 아니다.
          </p>
          <p className="leading-7">
            장치용 고정의 누적은 /proc/vmstat의 nr_foll_pin_acquired와 nr_foll_pin_released 두 줄에 있다. 커널 문서는 부팅 이후 얻은 논리적 고정 수와 푼 수라고 설명한다. 둘의 차이가 지금 묶여 있는 양의 척도이며, 그 차이가 시간이 갈수록 벌어지면 풀지 않는 등록이 쌓이는 중이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">읽을 곳</th>
                <th className="py-2 pr-3">예상 형태</th>
                <th className="py-2">읽는 법</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">ulimit -l</td>
                <td className="py-2 pr-3">숫자(KB) 또는 unlimited</td>
                <td className="py-2">등록하려는 총량보다 작으면 실패할 수 있음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">/proc/meminfo의 Mlocked</td>
                <td className="py-2 pr-3">Mlocked: (숫자) kB</td>
                <td className="py-2">잠긴 메모리 총량. 장치 고정과는 별개 표시</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">/proc/vmstat의 nr_foll_pin_*</td>
                <td className="py-2 pr-3">두 줄, 누적 정수</td>
                <td className="py-2">acquired와 released의 차이가 묶인 몫의 척도</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 서버에는 GPU도 RDMA 장비도 없어서 등록 실패 메시지와 장치 쪽 출력은 실행해 보지 못했다. 위 표의 형태는 문서와 이 서버의 읽기 전용 확인에 근거하고, 장치가 있는 서버의 실제 숫자는 직접 읽어 확인해야 한다.
          </p>
        </div>
      </section>

      <section id="misconceptions" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 흔한 오해 넷</h2>
        <ShortExplainer spec={MYTHS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            DMA 주소가 곧 물리 주소라는 말은 IOMMU가 꺼져 있고 호스트 브리지가 오프셋도 더하지 않는 시스템에서만 우연히 맞는다. 커널 문서가 일반적으로는 같지 않다고 적은 쪽을 기준으로 삼으면 된다.
          </p>
          <p className="leading-7">
            mlock이면 충분하다는 말은 스왑만 막힌다는 사실을 놓친다. 이주와 압축이 잠긴 페이지에도 일어나는 이상 장치가 쓰는 메모리에는 장치용 고정이 따로 있어야 한다.
          </p>
          <p className="leading-7">
            고정이 공짜라는 말은 두 값, 곧 칸 수에 비례하는 시간과 묶인 만큼 커널 몫에서 빠지는 메모리를 모르고 하는 말이다. 한 번 등록해 놓고 오래 쓰는 구조가 많은 것도 이 값 때문이다.
          </p>
          <p className="leading-7">
            큰 페이지면 늘 빨라진다는 말은 예약 비용과 장치 쪽 단위를 놓치므로 장치 문서와 함께 읽어야 한다. 이 주소가 PCIe에서 패킷에 실려 가는 모습은 <Link to="/cs/gpu/pcie-packets-and-links">다음 글</Link>이 이어 간다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            본문의 1GiB, 2,000항목, 192GiB는 설명하려고 정한 가정이지 측정값이 아니다. 아래 문서는 모두 이번에 열어서 확인했으며, 문장은 옮기지 않고 뜻만 적었다.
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
            <li className="list-disc">RDMA 등록이 어떤 조건에서 잠금 한도(RLIMIT_MEMLOCK)에 걸려 어떤 오류를 내는지는 문서로 확인하지 못했다. 도입 장면은 가정이다.</li>
            <li className="list-disc">x86 IOMMU가 Z를 Y로 바꾸는 표 구조(여러 단의 표와 변환 캐시)는 원문을 열지 못해 쓰지 않았고, IOMMU를 다루는 글에서 확인한 만큼만 다룬다.</li>
            <li className="list-disc">고정 한 번의 시간은 숫자로 적지 않았다. 이 서버에는 장치가 없어 측정하지 못했고, 문서가 말하는 것은 GPU 쪽 &quot;최대 수 밀리초&quot;뿐이다.</li>
            <li className="list-disc">온디맨드 페이징을 지원하는 NIC와 그 제약은 확인하지 못했다.</li>
          </ul>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과는 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            2GiB 버퍼를 4KiB 페이지로 등록하면 고정할 페이지는 몇 개일까? (답: 2^31을 2^12로 나눈 2^19, 곧 524,288개다, 6절)
          </p>
          <p className="leading-7">
            변환 캐시가 2,000항목이고 페이지가 2MiB일 때 256MiB 버퍼는 캐시에 다 들어갈까? (답: 256을 2로 나눈 128칸이라 2,000항목 안에 들어간다, 6절)
          </p>
          <p className="leading-7">
            mlock으로 잠근 버퍼의 주소를 그대로 장치에 넘겨도 안전할까? (답: 아니다. 이주와 압축이 잠긴 페이지에도 일어나니 장치용 고정이 따로 필요하다, 5절)
          </p>
          <p className="leading-7">
            IOMMU가 꺼진 단순한 시스템에서 DMA 주소가 물리 주소와 같다면 고정이 필요 없을까? (답: 필요하다. 주소가 같아도 커널이 물리 페이지를 옮길 수 있으므로 장치가 쓰는 동안 묶어야 한다, 4절)
          </p>
        </div>
      </section>
    </>
  );
}
