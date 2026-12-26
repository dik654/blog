import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BUS_ADDRESS_SHORT, MOVEMENT_SHORT, PINNING_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(bus-address) → 4(movement) → 5(pinning). 근거: 리눅스 커널 문서 DMA 안내서·pin_user_pages·unevictable-lru(2026-12-25 확인). */
export default function Mid() {
  return (
    <>
      <section id="bus-address" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 장치가 쓰는 세 번째 주소</h2>
        <ShortExplainer spec={BUS_ADDRESS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            NIC나 GPU는 CPU 명령으로 메모리를 읽는 게 아니라 PCIe 같은 버스에 읽기·쓰기 요청을 실어 보낸다. 그 요청에 적힌 주소가 버스 주소이고, 리눅스 커널 문서는 같은 값을 DMA 주소라고도 부른다(DMA는 CPU 대신 장치가 메모리를 직접 읽고 쓰는 방식이다).
          </p>
          <p className="leading-7">
            문서에 따르면 일부 시스템에서는 버스 주소가 CPU 물리 주소와 같지만 일반적으로는 같지 않으며, IOMMU와 호스트 브리지가 둘 사이에 임의의 대응을 만들 수 있다(2026-12-25 확인).
          </p>
          <p className="leading-7">
            장치가 CPU의 가상 주소를 못 쓰는 이유도 같은 문서에 있다. DMA는 CPU의 가상 메모리 장치를 거치지 않기 때문이다. 그래서 길이 둘로 갈린다.
          </p>
          <p className="leading-7">
            CPU가 장치 레지스터를 만질 때는 장치가 버스에 내놓은 창이 호스트 브리지를 지나 물리 주소로 보이고, 드라이버가 그것을 가상 주소로 다시 매핑해서 쓴다. 반대로 장치가 RAM을 읽고 쓸 때는 버스 주소 Z가 (IOMMU가 있다면) 그곳을 지나 물리 주소 Y가 된다.
          </p>
          <p className="leading-7">
            CPU가 레지스터를 만지는 앞의 길은 작은 칩에서 이미 본 모양이다. <Link to="/electronics/embedded/mcu-memory-map-and-registers">MCU 주소와 레지스터 글</Link>이 어떤 주소에 값을 쓰면 장치가 움직이는 장면을 보였는데, 지금 보는 것은 그 반대 방향이고 앞의 길은 다음 글들에서 BAR와 MMIO라는 이름으로 다시 만난다.
          </p>
          <p className="leading-7">
            드라이버가 뒤의 길을 놓는 도구도 문서에 나온다. dma_map_single()에 가상 주소를 넘기면 필요한 IOMMU 매핑을 만들고 DMA 주소를 돌려주며, dma_alloc_coherent()는 CPU용 가상 주소와 장치용 주소를 한꺼번에 내준다. 반환형 dma_addr_t는 그 플랫폼의 어떤 DMA 주소든 담을 수 있는 형이다.
          </p>
          <p className="leading-7">
            매핑은 실패할 수 있으므로 dma_mapping_error()로 확인해야 한다(문서는 확인 없이 쓰면 충돌부터 데이터 손상까지 갈 수 있다고 경고한다). 장치가 낼 수 있는 주소 폭은 dma_set_mask_and_coherent()로 알리는데, 0이 아닌 값이 돌아오면 그 플랫폼에서 이 장치로 DMA를 쓰면 안 된다.
          </p>
          <p className="leading-7">
            GPU 메모리를 NIC에 등록할 때도 이 구분은 똑같이 이어진다. GPU 프로그램의 포인터는 GPU 쪽 가상 주소라서, NIC가 쓰려면 GPU 메모리를 버스 위의 창으로 보이게 만든 뒤 그 창의 주소를 받아야 한다. 이 사슬은 GPUDirect RDMA를 다루는 글에서 풀기로 하고, 여기서는 장치마다 자기 주소를 갖는다는 데까지만 가져간다.
          </p>
        </div>
      </section>

      <section id="movement" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 페이지가 움직이면 장치는 모른다</h2>
        <ShortExplainer spec={MOVEMENT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            장치는 드라이버가 알려 준 주소 Z를 받아 두었다가 데이터가 올 때마다 거기에 쓴다. 수신 큐를 미리 채워 두는 NIC라면 몇 시간이고 같은 Z를 쓰는데, 그 사이에 Z가 가리키는 물리 페이지 Y가 바뀌어도 장치에게는 알려 주는 사람이 없다.
          </p>
          <p className="leading-7">
            커널이 메모리가 모자라 스왑으로 내보내거나, 빈 공간을 모으려고 새 자리로 옮기거나, 작은 페이지들을 큰 페이지로 합치는 일은 모두 변환표만 고치면 끝나서 프로그램에게는 보이지도 않는다.
          </p>
          <p className="leading-7">
            사고는 장치에게는 그것으로 끝나지 않는 데서 난다. 옮겨진 뒤에도 옛 Y에 쓰면 그 자리는 이미 다른 프로세스나 커널이 쓰고 있을 수 있어 조용한 데이터 손상이 되는데, 오류 메시지도 없이 장치는 성공했다고 보고한다.
          </p>
          <p className="leading-7">
            피하는 길은 둘이다. 장치가 변환을 직접 들고 있다가 페이지가 옮겨질 때 커널의 통지를 받아 고치게 하는 방식(rdma-core 매뉴얼의 온디맨드 페이징 플래그가 이쪽이다)이 있고, 처음부터 옮기지 못하게 묶어 두는 방식도 있다. 이 글이 따라가는 일반적인 등록은 뒤쪽이다.
          </p>
        </div>
      </section>

      <section id="pinning" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 고정: 못 움직이게 묶는 값은 시간과 메모리</h2>
        <ShortExplainer spec={PINNING_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            리눅스 커널에는 이 묶음을 위한 전용 길이 있다. pin_user_pages 계열 함수는 페이지의 참조 수에 특별한 값을 더해 &quot;DMA에 고정된 페이지&quot;라는 표시를 남긴다.
          </p>
          <p className="leading-7">
            문서는 DMA용에는 이 계열을 쓰라고 하면서, RDMA처럼 오래 쥐는 고정은 FOLL_PIN과 FOLL_LONGTERM을 함께 쓰는 것을 예로 든다(2026-12-25 확인). 표시가 있어야 커널이 쓰기 정리 같은 일을 할 때 이 페이지가 묶였다는 걸 안다.
          </p>
          <p className="leading-7">
            mlock으로 잠가도 같은 효과일 거라고 생각하기 쉬운데 커널 문서는 반대로 적는다. 리눅스는 mlock된 페이지의 이주를 지원하고 압축도 기본 설정에서는 그런 페이지를 옮긴다(compact_unevictable_allowed가 이 동작을 조절한다). mlock이 막는 것은 스왑으로 내보내는 일이고, 이주까지 막으려면 장치용 고정이라는 별도 표시가 있어야 한다.
          </p>
          <p className="leading-7">
            고정에는 값이 둘 든다. 하나는 고정하는 순간의 시간이다. 페이지마다 해야 하니 페이지 수에 비례하며(그래서 6절에서 칸 수부터 센다), GPU 메모리를 두고 NVIDIA 문서는 BAR 안의 고정을 &quot;최대 수 밀리초가 걸리는 비싼 연산&quot;이라고 적는다(GPUDirect RDMA 13.5판, 표기 갱신일 2026-12-03을 2026-12-25에 확인).
          </p>
          <p className="leading-7">
            다른 하나는 묶인 동안 커널이 그 메모리를 회수도 이주도 못 한다는 점이다. 등록해 놓고 쓰지도 풀지도 않는 코드가 서버를 천천히 말려 죽이는 길이 여기 있다.
          </p>
          <p className="leading-7">
            수명도 따져야 한다. 장치가 쓰는 도중에 프로그램이 메모리를 먼저 해제하면 안 되기 때문에, 드라이버가 콜백으로 장치에 알려 등록을 무효화해야 한다. NVIDIA 문서는 사용자 프로그램이 GPU 메모리를 먼저 해제하면 이런 콜백이 불린다고 적는데, 이 부분은 GPUDirect RDMA를 다루는 글에서 이어 간다.
          </p>
        </div>
      </section>
    </>
  );
}
