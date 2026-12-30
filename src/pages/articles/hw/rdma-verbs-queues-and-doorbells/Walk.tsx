import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { RDMA_DOORBELL_ORDER_SHORT } from "./viz/doorbell.shorts";
import { RDMA_WRITE_COUNT_SHORT } from "./viz/count.shorts";
import { RDMA_SILENT_PEER_SHORT } from "./viz/silent.shorts";
import { RDMA_KERNEL_SPLIT_SHORT } from "./viz/kernel.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(doorbell) → 4(worked-example) → 5(receiver-silent) → 6(kernel-boundary). 숫자는 ../rdma-verbs-queues-and-doorbells.tsx 머리 주석. */
export default function Walk() {
  return (
    <>
      <section id="doorbell" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 초인종: 칸이 다 보인 뒤에 누르는 MMIO 쓰기 한 번</h2>
        <ShortExplainer spec={RDMA_DOORBELL_ORDER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            큐에 칸을 적어 놓아도 NIC가 RAM을 계속 들여다보지는 않으니 누군가 알려 줘야 하는데, 그 알림이 초인종(doorbell)이다. 프로세스 주소 공간에 매핑된 NIC 레지스터 한 곳에 숫자를 쓰는 MMIO 쓰기 한 번이며, 커널 문서는 이를 매핑된 장치 레지스터에 직접 쓰는 빠른 길이라고 설명한다.
          </p>
          <p className="leading-7">
            왜 순서가 중요할까? 칸이 NIC에게 늦게 보이는데 초인종만 먼저 닿으면 NIC는 아직 쓰이지 않은 칸을 읽는다. 그래서 rdma-core의 mlx5 공급자 코드는 칸을 쓰고, 배리어를 실행하고, RAM의 초인종 기록 숫자를 올린 뒤에야 NIC 레지스터에 쓴다.
          </p>
          <p className="leading-7">
            요청이 작을 때는 칸의 앞부분을 레지스터 쪽에 통째로 복사하는 경로(BlueFlame)도 있다. NIC가 RAM에서 칸을 읽어 오는 왕복 한 번을 아끼려는 것으로 읽히는데, 얼마나 빨라지는지는 재 보지 않았고 공급자와 세대마다 다를 것이다.
          </p>
          <p className="leading-7">
            횟수도 눈여겨볼 만하다. mlx5 코드에서 초인종은 요청 수가 아니라 ibv_post_send 호출마다 한 번이어서, 요청을 묶어 넘길수록 초인종과 거기 딸린 배리어 비용이 여러 요청에 나뉜다.
          </p>
          <p className="leading-7">
            위 그림 마지막 장면의 잘못된 순서가 이 절의 요점이다. 초인종이 너무 일찍 가면 NIC가 빈 칸을 읽어, 오류도 없이 엉뚱한 요청이 나가거나 요청이 사라질 수 있다. 다행히 순서를 지키는 일은 라이브러리 안에 있어서 프로그램은 ibv_post_send만 부르면 된다.
          </p>
        </div>
      </section>

      <section id="worked-example" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 4KiB 한 번과 1,000번을 숫자로 따라가기</h2>
        <ShortExplainer spec={RDMA_WRITE_COUNT_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            4KiB를 상대 버퍼에 쓰는 요청 하나에 내 서버의 PCIe 거래는 몇 번일까? 요청 1,000건을 묶어 보내면 초인종은 몇 번 누를까? 등록 비용을 100만 건으로 나누면 건당 얼마일까?
          </p>
          <p className="leading-7">
            값은 모두 설명용 가정이다. 링크는 100Gb/s, 경로 MTU는 1KiB, 등록은 한 번에 200µs로 놓았는데, 실제 등록 시간은 크기와 시스템에 따라 크게 다르다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 쓰기 한 번과 천 번"
          question="요청 하나의 PCIe 거래 수와 선 위에 있는 시간, 1,000건의 초인종 수는 얼마이고 100만 건에 나눈 등록 비용은 건당 얼마일까?"
          scope="설명용 가정이다. 4KiB = 4,096B, 링크 100Gb/s, 경로 MTU 1KiB, 한 호출에 64건 묶음, 등록 200µs. 칸 크기와 완료 칸 크기는 장치마다 달라 바이트 수는 세지 않았다."
          steps={[
            {
              label: "내 서버의 PCIe 거래",
              expression: "MMIO 쓰기 1 + DMA 읽기 2(칸, 버퍼) + DMA 쓰기 1(완료 칸)",
              result: "4번",
              reason: "초인종 한 번에 NIC가 칸과 버퍼를 읽는 DMA 읽기 두 번, 완료 칸을 쓰는 DMA 쓰기 한 번이 붙는다. 이 목록 어디에도 시스템 콜과 복사는 없다.",
            },
            {
              label: "패킷 수",
              expression: "4,096B ÷ 1,024B",
              result: "4개",
              reason: "경로 MTU가 1KiB(가정)라면 4KiB는 패킷 4개로 나뉘고, 상대는 받은 조각을 같은 주소의 연속 영역에 이어 쓴다.",
            },
            {
              label: "선 위의 시간",
              expression: "100Gb/s ÷ 8 = 12.5KB/µs, 4,096B ÷ 12,500B/µs",
              result: "약 0.33µs",
              reason: "링크가 한 번에 나르는 양으로 나눈 값이라 헤더와 확인은 세지 않았다. 데이터가 선 위에 머무는 시간은 이만큼 짧다.",
            },
            {
              label: "1,000건의 초인종(하나씩)",
              expression: "1,000건 × 호출당 초인종 1",
              result: "1,000번",
              reason: "요청마다 ibv_post_send를 부르면 호출마다 초인종이 한 번이니 건수만큼 눌린다.",
            },
            {
              label: "1,000건의 초인종(64건 묶음)",
              expression: "⌈1,000 ÷ 64⌉ = 15번 × 64건 + 1번 × 40건",
              result: "16번",
              reason: "연결 리스트로 64건씩 넘기면 960건이 15번에, 남은 40건이 1번에 나간다. 초인종은 약 62분의 1이 된다.",
            },
            {
              label: "요청마다 등록하면",
              expression: "(200µs + 0.33µs) ÷ 0.33µs",
              result: "약 610배",
              reason: "등록이 요청 시간을 압도한다. 커널이 페이지를 고정하는 일이라 데이터 길에 매번 끼워 넣으면 RDMA의 이득이 사라진다.",
            },
            {
              label: "한 번 등록해 100만 건에 나누면",
              expression: "200µs ÷ 1,000,000",
              result: "0.0002µs",
              reason: "버퍼 수명 동안 등록을 한 번만 하면 요청당 몫이 선 위의 시간 0.33µs의 약 1,600분의 1까지 줄어 보이지 않게 된다.",
            },
          ]}
          conclusion="이 예에서는 요청 하나에 PCIe 거래 4번을 세고 데이터 전송에 약 0.33µs가 걸린다. 1,000건을 64건씩 묶으면 초인종이 1,000번에서 16번으로 줄어든다. 등록 비용 200µs를 100만 건에 나누면 요청당 0.0002µs다."
          caveats={[
            "초인종 횟수는 mlx5 공급자 코드를 읽은 결과이고, 다른 공급자의 구현은 읽지 않았다.",
            "NIC가 칸을 한 번에 여러 개 읽거나 완료 칸을 모아 쓰기도 해서 실제 DMA 횟수는 장치마다 다르다. 등록 200µs와 MTU 1KiB는 계산을 위한 가정이다.",
          ]}
        />
      </section>

      <section id="receiver-silent" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 받는 쪽 CPU는 쓰기가 일어난 줄도 모른다</h2>
        <ShortExplainer spec={RDMA_SILENT_PEER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            RDMA 쓰기와 읽기는 단방향 연산이다. 상대 NIC가 패킷에 실린 키와 접근 권한을 확인해 등록된 버퍼에 직접 쓰기 때문에 상대 프로세스는 호출도 인터럽트도 받지 않고, 버퍼 값이 바뀐 줄도 모른다. 반대로 보내기(SEND)는 받는 쪽이 수신 큐에 받을 칸을 미리 넣어 둬야 하는 양방향 연산이다.
          </p>
          <p className="leading-7">
            받는 쪽이 도착을 알아야 한다면 방법을 따로 마련해야 한다. 연산 표에는 즉시 값(imm_data)을 실어 보내는 변종이 있고 완료 칸에도 즉시 값이 유효한지 알리는 표시가 있다. 다만 이 변종이 수신 큐의 칸을 쓰는지 같은 세부는 확인하지 못했다.
          </p>
          <p className="leading-7">
            약속으로 푸는 길도 있다. 데이터를 쓴 뒤 작은 알림을 따로 쓰고 받는 쪽이 그것을 들여다보는 방식인데, 여기에 순서 함정이 숨어 있다. 매뉴얼은 한 메시지 안의 쓰기 순서를 보장하지 않으며, 완료 사건이 있어야 데이터가 놓였다고 말할 수 있다고 적는다.
          </p>
          <p className="leading-7">
            특히 IBV_ACCESS_RELAXED_ORDERING으로 등록한 영역에서는 마지막 바이트가 바뀌었으니 나머지도 와 있으리라는 가정이 깨진다. 플랫폼이 우연히 주소 순서대로 써 주던 보장마저 사라진다고 매뉴얼은 밝힌다. 도착은 메모리 내용을 엿봐서가 아니라 완료나 즉시 값으로 알아야 한다.
          </p>
        </div>
      </section>

      <section id="kernel-boundary" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 커널은 준비에만 끼고 보낼 때는 빠진다</h2>
        <ShortExplainer spec={RDMA_KERNEL_SPLIT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            리눅스 커널 문서는 이 구분을 두 줄로 적는다. 자원을 만들고 없애는 느린 길에서는 /dev/infiniband/uverbsN 장치 파일에 write를 불러 커널과 주고받고, 빠른 길에서는 사용자 공간에 매핑한 하드웨어 레지스터에 직접 쓰므로 시스템 콜도 문맥 전환도 없다.
          </p>
          <p className="leading-7">
            커널이 남는 곳은 장치 열기, 보호 영역과 큐 만들기, 연결 설정, 그리고 메모리 등록이다. 등록 때는 커널의 ib_uverbs가 get_user_pages로 페이지를 고정하고 그 양을 프로세스의 RLIMIT_MEMLOCK에 대어 본다. 페이지를 움직이지 않게 묶는 일은 사용자 코드에 믿고 맡길 수 없어서다.
          </p>
          <p className="leading-7">
            빠지는 곳은 요청 적기(ibv_post_send), 초인종 누르기, 완료 읽기(ibv_poll_cq) 세 군데다. 어디에도 시스템 콜이 없고 데이터가 커널 버퍼를 거치지도 않으니, 7절의 ‘등록은 비싸고 보내기는 싸다’는 구분이 여기서 나온다.
          </p>
          <p className="leading-7">
            대신 커널의 도구는 이 길을 보지 못한다. 방화벽 규칙이나 일반 패킷 캡처에는 RDMA 트래픽이 잡히지 않아서, NIC 카운터와 RDMA 전용 도구로 따로 봐야 한다.
          </p>
        </div>
      </section>
    </>
  );
}
