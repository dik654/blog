import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DMA_DIRECTION_SHORT } from "./viz/direction.shorts";
import { MSI_VECTOR_SHORT } from "./viz/msi.shorts";
import { POLLING_COST_SHORT } from "./viz/polling.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(dma-direction) → 8(interrupts) → 9(polling). */
export default function Dma() {
  return (
    <>
      <section id="dma-direction" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 요청을 내는 쪽이 장치로 바뀌면 DMA다</h2>
        <ShortExplainer spec={DMA_DIRECTION_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            장치가 받은 데이터를 CPU가 레지스터에서 한 바이트씩 퍼 온다면 CPU는 데이터 길에 묶여 버린다. 그래서 장치가 직접 메모리 읽기·쓰기 패킷을 내게 했는데, 요청자가 장치인 이 길이 DMA(Direct Memory Access)다.
          </p>
          <p className="leading-7">
            다만 장치가 마음대로 요청을 내지는 못한다. 리눅스의 PCI 레지스터 정의는 설정 공간 명령 레지스터의 0x4 비트를 "버스 마스터링 켜기"라고 적는데(pci_regs.h, 2026-12-25 확인), 이 비트가 꺼져 있으면 장치는 요청을 낼 수 없다. 켜진 뒤에 드라이버가 장치에게 줄 것은 주소 목록뿐이다.
          </p>
          <p className="leading-7">
            커널 DMA 문서가 말하듯 I/O 장치는 CPU의 가상·물리 주소와 다른 세 번째 종류, 곧 버스 주소를 쓴다. IOMMU가 있으면 장치 주소 Z가 물리 주소 Y로 번역된다.
          </p>
          <p className="leading-7">
            큐나 제어 구조에는 일관 매핑을 쓴다. 같은 문서가 "동기적이라고 생각하라"고 적은 방식이니, CPU가 쓴 것을 장치가 바로 보는 셈이다. 한 번 쓰고 넘기는 데이터 버퍼에는 "비동기적, 일관성 영역 밖"인 흐름 매핑을 쓰되, 방향이 바뀔 때 동기화 호출이 필요하다. 매핑 함수는 실패할 수도 있어서, 문서는 돌려준 주소를 dma_mapping_error()로 확인하지 않고 쓰면 조용한 손상까지 이어질 수 있다고 경고한다.
          </p>
          <p className="leading-7">
            1절 그림의 일곱 걸음은 이 위에 쌓인다. 고정과 매핑으로 주소를 얻어 큐 칸에 적고 도어벨을 누르면, 장치가 큐를 읽고 데이터와 완료를 쓴 다음 마지막으로 알린다. 큐 칸에 무엇을 적는지는 다음 글들의 몫이다.
          </p>
        </div>
      </section>

      <section id="interrupts" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 인터럽트도 쓰기 패킷이라 벡터 수가 큐 수를 정한다</h2>
        <ShortExplainer spec={MSI_VECTOR_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            리눅스 MSI 문서는 MSI(Message Signaled Interrupt)를 장치가 특별한 주소에 쓰는 것이라고 설명한다(2026-12-25 확인). 예전에는 장치당 인터럽트 선이 하나였고 그 선을 여러 장치가 나눠 쓰기도 했다. MSI는 공유되지 않는데, 문서에 따르면 MSI는 최대 32개(2의 거듭제곱 개수)까지, MSI-X는 1개에서 2048개까지 지원하며 각각을 따로 설정할 수 있다.
          </p>
          <p className="leading-7">
            이 한도가 설계를 정한다. 코어마다 큐를 따로 두는 장치라면 64코어 서버에서 큐 64개에 인터럽트를 하나씩 줘야 하는데, MSI의 32개로는 모자라고 MSI-X의 2048개 안에서는 충분하다. 큐를 코어 수만큼 두는 설계가 MSI-X에 기대는 까닭이다.
          </p>
          <p className="leading-7">
            인터럽트가 쓰기라서 따라오는 일도 있다. 데이터를 쓴 뒤 같은 길로 인터럽트를 쓰면 순서가 지켜지므로 인터럽트가 도착했을 때 데이터는 이미 메모리에 있고, 다음 글에서 볼 IOMMU는 장치의 인터럽트 쓰기까지 검사해야 한다. 드라이버가 pci_alloc_irq_vectors()로 벡터를 요청하면 sysfs의 msi_irqs 디렉터리에 할당된 벡터마다 파일이 생기며, 파일 내용으로 msi인지 msix인지를 알 수 있다.
          </p>
        </div>
      </section>

      <section id="polling" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 완료가 너무 잦으면 기다리지 않고 들여다본다</h2>
        <ShortExplainer spec={POLLING_COST_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            인터럽트가 올 때마다 CPU는 하던 일을 멈추고 문맥을 바꿔 핸들러를 실행한다. 장치가 가끔 완료를 알릴 때는 이 방식이 효율적이다. 하지만 초당 수십만 건씩 알림이 오면 문맥을 바꾸는 데 드는 시간이 실제 처리 시간보다 길어진다. 그 차이는 얼마나 될까?
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 인터럽트와 폴링의 코어 비용"
          question="완료가 초당 100만 건이고 인터럽트 한 번의 처리에 2µs가 든다면 코어는 얼마나 쓰일까? 폴링이라면 또 얼마일까?"
          scope="설명용 가정이다. 인터럽트 한 번 2µs(문맥 전환 포함)와 100만 건/초는 실측이 아니고, 폴링 한 코어는 항상 100%로 돈다고 가정했다. 실제로는 인터럽트를 모아 처리하는 기능이 있어 이 값이 줄어든다."
          steps={[
            {
              label: "인터럽트의 초당 코어 시간",
              expression: "1,000,000건 × 2µs",
              result: "2.0초/초 = 코어 2개",
              reason: "1초 동안 처리에 2초어치 CPU 시간이 필요하니 코어가 둘은 있어야 한다. 인터럽트를 한 코어에서 받으면 그 코어 하나로는 감당하지 못한다.",
            },
            {
              label: "폴링의 코어 비용",
              expression: "완료 칸을 계속 읽는 스레드 1개",
              result: "코어 1개 (100%)",
              reason: "문맥 전환이 없어 건당 처리는 완료 칸을 읽는 시간뿐이지만, 대가로 그 코어는 일이 없을 때도 100%로 돈다.",
            },
            {
              label: "완료가 초당 1,000건일 때 인터럽트",
              expression: "1,000건 × 2µs",
              result: "2ms/초 = 코어의 0.2%",
              reason: "이 정도로 드문 완료라면 인터럽트가 훨씬 싸다. 폴링 코어는 99.8%를 헛도는 셈이다.",
            },
          ]}
          conclusion="완료가 100만 건이면 인터럽트는 코어 2개어치인데 폴링은 코어 1개로 끝난다. 1,000건이면 인터럽트가 0.2%밖에 안 되어 인터럽트가 이긴다. 갈림길은 건수와 건당 비용의 곱이다."
          caveats={[
            "고성능 경로가 폴링을 쓰는 것은 이 때문이다. RDMA의 완료 큐 확인(ibv_poll_cq)이 폴링의 예이며 다음 글에서 다룬다. 사용자 공간 NVMe 드라이버와 NCCL의 진행 스레드가 폴링한다는 것은 이번에 원문을 열지 않아 확인하지 못했다.",
            "폴링하는 코어의 CPU 사용률이 높다고 일이 많다는 뜻은 아니므로, 사용률만으로는 바쁜지 판단할 수 없다.",
          ]}
        />
      </section>
    </>
  );
}
