import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(dma-direction) → 8(interrupts) → 9(polling). */
export default function Dma() {
  return (
    <>
      <section id="dma-direction" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 요청을 내는 쪽이 장치로 바뀌면 DMA다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            장치가 받은 데이터를 CPU가 레지스터에서 한 바이트씩 퍼 오면 CPU가 데이터 길에 묶입니다. 그래서 장치가 직접 메모리 읽기·쓰기 패킷을 내게 했고, 요청자가 장치인 이 길이 DMA(Direct Memory Access)입니다.
          </p>
          <p className="leading-7">
            다만 장치가 마음대로 요청을 내지는 못합니다. 리눅스의 PCI 레지스터 정의는 설정 공간 명령 레지스터의 0x4 비트를 "버스 마스터링 켜기"라고 적고(pci_regs.h, 2026-12-25 확인), 이 비트가 꺼져 있으면 장치는 요청을 낼 수 없습니다. 켜진 뒤에 드라이버가 장치에게 줄 것은 주소 목록뿐입니다.
          </p>
          <p className="leading-7">
            커널 DMA 문서가 말하듯 I/O 장치는 CPU가 쓰는 가상·물리 주소와 다른 세 번째 종류의 버스 주소를 쓰고, IOMMU가 있으면 장치 주소 Z가 물리 주소 Y로 번역됩니다.
          </p>
          <p className="leading-7">
            매핑에는 두 종류가 있습니다. 일관 매핑은 같은 문서의 표현으로 "동기적이라고 생각하라"여서 CPU가 쓴 것을 장치가 바로 보므로 큐나 제어 구조에 쓰고, 흐름 매핑은 "비동기적, 일관성 영역 밖"이라 한 번 쓰고 넘기는 데이터 버퍼에 쓰되 방향이 바뀔 때 동기화 호출이 필요합니다. 매핑 함수가 실패할 수도 있어서 돌려준 주소를 dma_mapping_error()로 확인하지 않고 쓰면 조용한 손상까지 이어질 수 있다는 것이 문서의 경고입니다.
          </p>
          <p className="leading-7">
            첫 그림의 일곱 걸음이 이 위에 쌓입니다. 고정과 매핑으로 주소를 얻고, 큐 칸에 적고, 도어벨을 누르면 장치가 큐를 읽고, 데이터와 완료를 쓰고, 마지막으로 알립니다. 큐 칸에 무엇을 적는지는 다음 글들의 몫입니다.
          </p>
        </div>
      </section>

      <section id="interrupts" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 인터럽트도 쓰기 패킷이라 벡터 수가 큐 수를 정한다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            리눅스 MSI 문서는 MSI(Message Signaled Interrupt)를 장치가 특별한 주소에 쓰는 것이라고 설명합니다(2026-12-25 확인). 예전 방식은 장치당 인터럽트 선 하나였고 그 선을 여러 장치가 나눠 쓰기도 했는데, MSI는 공유되지 않으며 MSI는 최대 32개(2의 거듭제곱 개수)까지, MSI-X는 1개에서 2048개까지 지원하고 각각을 따로 설정할 수 있다고 합니다.
          </p>
          <p className="leading-7">
            이 한도가 설계를 정합니다. 코어마다 큐를 따로 두는 장치를 생각하면, 64코어 서버에서 큐 64개에 인터럽트를 하나씩 주려 할 때 MSI의 32개로는 모자라고 MSI-X의 2048개 안이라면 충분합니다. 큐를 코어 수만큼 두는 설계가 MSI-X에 기대는 이유입니다.
          </p>
          <p className="leading-7">
            인터럽트가 쓰기라는 사실에서 두 가지가 따라옵니다. 데이터를 쓴 뒤 같은 길로 인터럽트를 쓰면 순서가 지켜지니 인터럽트가 도착했을 때 데이터는 이미 메모리에 있고, 다음 글에서 볼 IOMMU는 장치의 인터럽트 쓰기까지 검사해야 합니다. 드라이버는 pci_alloc_irq_vectors()로 벡터를 요청하며, sysfs의 msi_irqs 디렉터리에는 할당된 벡터마다 파일이 생기고 파일 내용이 msi인지 msix인지를 알려 줍니다.
          </p>
        </div>
      </section>

      <section id="polling" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 완료가 너무 잦으면 기다리지 않고 들여다본다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            인터럽트가 올 때마다 CPU는 하던 일을 멈추고 문맥을 바꿔 핸들러를 돌립니다. 완료가 가끔이면 이쪽이 효율적이지만 초당 수십만 건이 되면 문맥을 바꾸는 비용이 일 자체를 앞지르는데, 얼마나 앞지르는지 숫자로 세어 봅니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 인터럽트와 폴링의 코어 비용"
          question="완료가 초당 100만 건이고 인터럽트 한 번의 처리에 2µs가 든다면 코어가 얼마나 쓰이고, 폴링은 얼마나 쓰나요?"
          scope="설명용 가정입니다. 인터럽트 한 번 2µs(문맥 전환 포함)와 100만 건/초는 실측이 아니고, 폴링 한 코어는 항상 100%로 돈다고 가정했습니다. 실제로는 인터럽트를 모아 처리하는 기능으로 이 값이 줄어듭니다."
          steps={[
            {
              label: "인터럽트의 초당 코어 시간",
              expression: "1,000,000건 × 2µs",
              result: "2.0초/초 = 코어 2개",
              reason: "1초 동안 처리에 2초어치 CPU 시간이 필요하므로 코어 둘이 모자랍니다. 인터럽트를 한 코어에서 받으면 한 코어로는 감당하지 못합니다.",
            },
            {
              label: "폴링의 코어 비용",
              expression: "완료 칸을 계속 읽는 스레드 1개",
              result: "코어 1개 (100%)",
              reason: "문맥 전환이 없어 건당 처리는 완료 칸을 읽는 시간뿐이고, 대가로 그 코어는 일이 없을 때도 100%로 돕니다.",
            },
            {
              label: "완료가 초당 1,000건일 때 인터럽트",
              expression: "1,000건 × 2µs",
              result: "2ms/초 = 코어의 0.2%",
              reason: "이 정도로 드문 완료에는 인터럽트가 훨씬 싸고, 폴링 코어는 99.8%를 헛돕니다.",
            },
          ]}
          conclusion="완료가 100만 건이면 인터럽트는 코어 2개어치, 폴링은 코어 1개로 끝나고, 1,000건이면 인터럽트는 0.2%라 인터럽트가 이깁니다. 갈림길은 건수와 건당 비용의 곱입니다."
          caveats={[
            "고성능 경로는 이 이유로 폴링을 씁니다. RDMA의 완료 큐 확인(ibv_poll_cq)이 폴링의 예이고 다음 글에서 다룹니다. 사용자 공간 NVMe 드라이버와 NCCL의 진행 스레드가 폴링한다는 것은 이번에 원문을 열지 않아 확인하지 못했습니다.",
            "폴링하는 코어의 CPU 사용률이 높은 것은 일이 많다는 뜻이 아니므로, 사용률만으로 바쁨을 판단할 수 없습니다.",
          ]}
        />
      </section>
    </>
  );
}
