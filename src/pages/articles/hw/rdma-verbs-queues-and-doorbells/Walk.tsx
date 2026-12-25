import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { RDMA_DOORBELL_ORDER_SHORT } from "./viz/doorbell.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(doorbell) → 4(worked-example) → 5(receiver-silent) → 6(kernel-boundary). 숫자는 ../rdma-verbs-queues-and-doorbells.tsx 머리 주석. */
export default function Walk() {
  return (
    <>
      <section id="doorbell" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 초인종: 칸이 다 보인 뒤에 누르는 MMIO 쓰기 한 번</h2>
        <div className={PROSE}>
          <p className="leading-7">
            큐에 칸을 적어 놓아도 NIC는 RAM을 계속 들여다보지 않으니 누군가 알려 줘야 하고, 그 알림이 초인종(doorbell)입니다. 프로세스 주소 공간에 매핑된 NIC 레지스터 한 곳에 숫자를 쓰는 MMIO 쓰기 한 번이며, 커널 문서는 이를 매핑된 장치 레지스터에 직접 쓰는 빠른 길이라고 설명합니다.
          </p>
          <p className="leading-7">
            순서가 중요한 까닭은 칸이 NIC에게 늦게 보이는데 초인종만 먼저 닿으면 NIC가 아직 쓰이지 않은 칸을 읽기 때문입니다. rdma-core의 mlx5 공급자 코드는 칸을 쓰고, 배리어를 실행하고, RAM의 초인종 기록 숫자를 올리고, 마지막에 NIC 레지스터에 쓰는 순서로 움직입니다.
          </p>
          <p className="leading-7">
            요청이 작을 때는 칸의 앞부분을 레지스터 쪽에 통째로 복사하는 경로(BlueFlame)도 있는데, NIC가 RAM에서 칸을 읽는 왕복을 한 번 아끼려는 것으로 읽힙니다. 얼마나 빨라지는지는 재 보지 않았고 공급자와 세대마다 다를 것입니다.
          </p>
          <p className="leading-7">
            횟수도 눈여겨볼 만합니다. mlx5 코드에서 초인종은 요청 수가 아니라 ibv_post_send 호출 하나에 한 번이라서, 요청을 묶어 넘길수록 초인종과 거기 딸린 배리어 비용이 여러 요청에 나뉩니다.
          </p>
        </div>
        <ShortExplainer spec={RDMA_DOORBELL_ORDER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림 끝의 잘못된 순서가 이 절의 요점입니다. 초인종이 너무 일찍 가면 NIC가 빈 칸을 읽고 오류 없이 엉뚱한 요청이 나가거나 요청이 사라질 수 있어서, 순서를 지키는 일은 라이브러리 안에 있고 프로그램은 ibv_post_send만 부르면 됩니다.
          </p>
        </div>
      </section>

      <section id="worked-example" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 4KiB 한 번과 1,000번을 숫자로 따라가 보면</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            4KiB를 상대 버퍼에 쓰는 요청 하나에서 내 서버의 PCIe 거래는 몇 번이고, 요청 1,000건을 보내면 초인종과 등록 비용은 어떻게 달라질까요?
          </p>
          <p className="leading-7">
            값은 모두 설명용 가정으로, 링크는 100Gb/s, 경로 MTU는 1KiB, 등록은 한 번에 200µs로 놓았습니다. 실제 등록 시간은 크기와 시스템에 따라 크게 다릅니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 쓰기 한 번과 천 번"
          question="요청 하나의 PCIe 거래 수, 선 위에 있는 시간, 1,000건의 초인종 수, 등록 비용이 요청에 미치는 영향을 구하세요."
          scope="설명용 가정입니다. 4KiB = 4,096B, 링크 100Gb/s, 경로 MTU 1KiB, 한 호출에 64건 묶음, 등록 200µs. 칸 크기와 완료 칸 크기는 장치마다 달라 바이트 수는 세지 않았습니다."
          steps={[
            {
              label: "내 서버의 PCIe 거래",
              expression: "MMIO 쓰기 1 + DMA 읽기 2(칸, 버퍼) + DMA 쓰기 1(완료 칸)",
              result: "4번",
              reason: "초인종이 한 번, NIC가 칸과 버퍼를 읽는 DMA 읽기가 두 번, 완료 칸을 쓰는 DMA 쓰기가 한 번입니다. 시스템 콜과 복사는 이 목록에 없습니다.",
            },
            {
              label: "패킷 수",
              expression: "4,096B ÷ 1,024B",
              result: "4개",
              reason: "경로 MTU 1KiB(가정)이면 4KiB가 패킷 4개로 나뉩니다. 상대는 이것을 받아 같은 주소의 연속 영역에 씁니다.",
            },
            {
              label: "선 위의 시간",
              expression: "100Gb/s ÷ 8 = 12.5KB/µs, 4,096B ÷ 12,500B/µs",
              result: "약 0.33µs",
              reason: "링크가 한 번에 나르는 양으로 나눈 값이고 헤더와 확인은 세지 않았습니다. 데이터가 선 위에 있는 시간은 이만큼 짧습니다.",
            },
            {
              label: "1,000건의 초인종(하나씩)",
              expression: "1,000건 × 호출당 초인종 1",
              result: "1,000번",
              reason: "요청마다 ibv_post_send를 부르면 호출당 초인종이 한 번이라 건수만큼 눌립니다.",
            },
            {
              label: "1,000건의 초인종(64건 묶음)",
              expression: "⌈1,000 ÷ 64⌉ = 15번 × 64건 + 1번 × 40건",
              result: "16번",
              reason: "연결 리스트로 64건씩 넘기면 960건이 15번에, 나머지 40건이 1번에 나갑니다. 초인종이 약 62분의 1로 줄어듭니다.",
            },
            {
              label: "요청마다 등록하면",
              expression: "(200µs + 0.33µs) ÷ 0.33µs",
              result: "약 610배",
              reason: "등록이 요청 시간을 압도합니다. 등록은 커널에서 페이지를 고정하는 일이라 데이터 길에 매번 넣으면 RDMA의 이득이 사라집니다.",
            },
            {
              label: "한 번 등록해 100만 건에 나누면",
              expression: "200µs ÷ 1,000,000",
              result: "0.0002µs",
              reason: "등록을 버퍼 수명 동안 한 번만 하면 요청당 몫이 선 위의 시간 0.33µs의 약 1,600분의 1로 줄어 보이지 않게 됩니다.",
            },
          ]}
          conclusion="요청 하나는 PCIe 거래 4번에 선 위 0.33µs이고, 64건씩 묶으면 초인종이 1,000번에서 16번으로, 등록을 한 번만 하면 요청당 등록 몫이 0.0002µs로 줄어듭니다."
          caveats={[
            "초인종 횟수는 mlx5 공급자 코드를 읽은 결과이고 다른 공급자의 구현은 읽지 않았습니다.",
            "NIC가 칸을 한 번에 여러 개 읽거나 완료 칸을 모아 쓸 수 있어 실제 DMA 횟수는 장치마다 다릅니다. 등록 200µs와 MTU 1KiB는 계산을 위한 가정입니다.",
          ]}
        />
      </section>

      <section id="receiver-silent" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 받는 쪽 CPU는 쓰기가 일어난 줄도 모릅니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            RDMA 쓰기와 읽기는 단방향 연산입니다. 상대 NIC가 패킷의 키와 접근 권한을 보고 등록된 버퍼에 직접 쓰므로 상대 프로세스는 호출도 인터럽트도 받지 않고, 버퍼의 값이 바뀐 줄도 모릅니다. 보내기(SEND)는 반대로 받는 쪽이 미리 수신 큐에 받을 칸을 넣어 둬야 하는 양방향 연산입니다.
          </p>
          <p className="leading-7">
            받는 쪽이 도착을 알아야 한다면 방법을 따로 마련해야 합니다. 연산 표에는 즉시 값(imm_data)을 실어 보내는 변종이 있고 완료 칸에도 즉시 값이 유효한지 알리는 표시가 있는데, 이 변종이 수신 큐의 칸을 쓰는지 같은 세부는 이 글에서 확인하지 못했습니다.
          </p>
          <p className="leading-7">
            약속으로 푸는 길도 있습니다. 데이터를 쓴 뒤 작은 알림을 따로 쓰고 받는 쪽이 그것을 들여다보는 식인데, 여기에 순서 함정이 있습니다. 매뉴얼은 한 메시지 안의 쓰기 순서를 보장하지 않고 완료 사건이 있어야 데이터가 놓였다고 말할 수 있다고 적습니다.
          </p>
          <p className="leading-7">
            특히 IBV_ACCESS_RELAXED_ORDERING으로 등록한 영역에서는 마지막 바이트가 바뀌면 나머지도 와 있으리라는 가정이 깨지고, 플랫폼이 우연히 주소 순서대로 써 주던 보장도 함께 사라진다고 매뉴얼이 밝힙니다. 도착은 완료나 즉시 값으로 알아야지 메모리 내용을 엿봐서 알면 안 됩니다.
          </p>
        </div>
      </section>

      <section id="kernel-boundary" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 커널은 준비에만 끼고 보내는 순간에는 빠집니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            리눅스 커널 문서는 이 구분을 두 줄로 적습니다. 자원을 만들고 없애는 느린 길은 /dev/infiniband/uverbsN 장치 파일에 write를 불러 커널과 주고받고, 빠른 길은 사용자 공간에 매핑한 하드웨어 레지스터에 직접 쓰는 것이라 시스템 콜도 문맥 전환도 없습니다.
          </p>
          <p className="leading-7">
            커널이 남는 곳은 장치 열기, 보호 영역과 큐 만들기, 연결 설정, 그리고 메모리 등록입니다. 등록에서는 커널의 ib_uverbs가 get_user_pages로 페이지를 고정하고 그 양을 프로세스의 RLIMIT_MEMLOCK에 대어 보는데, 페이지를 움직이지 않게 묶는 일은 사용자 코드가 믿고 맡을 수 없기 때문입니다.
          </p>
          <p className="leading-7">
            빠지는 곳은 요청을 적고(ibv_post_send) 초인종을 누르고 완료를 읽는(ibv_poll_cq) 세 군데입니다. 어디에도 시스템 콜이 없고 데이터가 커널 버퍼를 거치지도 않으니, 7절에서 말할 등록은 비싸고 보내기는 싸다는 구분이 여기서 나옵니다.
          </p>
          <p className="leading-7">
            대신 커널의 도구가 이 길을 보지 못합니다. 방화벽 규칙이나 일반 패킷 캡처에는 RDMA 트래픽이 잡히지 않아서 NIC 카운터와 RDMA 전용 도구로 따로 봐야 합니다.
          </p>
        </div>
      </section>
    </>
  );
}
