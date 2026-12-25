import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { ROCE_WHO_SHORT } from "./viz/congestion.shorts";
import { ROCE_QUEUE_LADDER_SHORT } from "./viz/incast.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(incast) → 3(worked-example). 숫자는 ../roce-congestion-host-vs-switch.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 같은 RoCE 이야기인데 한쪽은 스위치에서 켜라, 한쪽은 스위치는 몰라도 된다고 합니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            GPU 서버를 이더넷으로 잇는 방법을 조사하다가 RoCE 글 두 편을 나란히 읽었다고 해 봅시다(설명용으로 구성한 가정 장면입니다). 한 편은 스위치에서 PFC와 ECN을 켜 무손실 이더넷을 만들라고 하고, 다른 편은 스위치는 이 방식의 존재를 몰라도 되고 서버의 전송 계층만 바꾸면 된다고 합니다.
          </p>
          <p className="leading-7">
            두 글은 같은 문제를 풉니다. 여러 서버가 한 곳으로 한꺼번에 보내 스위치 버퍼가 차면 누군가 움직여야 하는데, 한쪽은 스위치가 앞 링크를 멈추게 하고 다른 쪽은 보내는 서버가 알아서 덜 보내게 합니다. 이 글의 질문은 그 누군가가 누구냐입니다.
          </p>
          <p className="leading-7">
            이 글은 RDMA 연산 하나를 끝까지 따라간 <Link to="/cs/gpu/rdma-roce">RDMA · RoCE 글</Link>을 읽었다고 가정합니다. 스위치와 InfiniBand의 배치는 <Link to="/cs/gpu/hw-network">서버 네트워크 글</Link>에, 집합 통신의 측정은 <Link to="/cs/gpu/gpu-collective-network">GPU 집합 통신 글</Link>에 있습니다.
          </p>
        </div>
        <ShortExplainer spec={ROCE_WHO_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 갈래가 곧 이 글의 읽는 순서입니다. 스위치가 멈추는 방법(PFC)은 4절, 표시를 받고 서버가 줄이는 방법(ECN과 DCQCN)은 5절, 멈춤이 번져 생기는 사고는 6절이고, 스위치 도움 없이 서버만 쓰는 방법은 7절에서 두 사례로 봅니다.
          </p>
          <p className="leading-7">
            혼잡 신호가 표시인지 지연인지 스위치 내부 측정값인지, 손실을 견디는 전송이 어떻게 순서 뒤섞임을 받는지는 짝글 <Link to="/cs/gpu/rdma-congestion-signals">혼잡 신호는 무엇인가</Link>가 다룹니다. 이 글은 누가 움직이느냐를 가르고, 마지막 두 절에서 이것이 추론과 공급자 수치에 어떻게 이어지는지 봅니다.
          </p>
          <p className="leading-7">
            읽은 범위에서 한 클라우드 사업자의 RoCE 글은 대규모 학습을 다루고 추론과 직접 잇지 않습니다. 추론이 빨라진다는 수치는 한 스위치 공급자가 서버 2대로 잰 자체 측정이어서, 이 글은 둘을 섞지 않고 각각 누가 주장하는지를 붙여 읽습니다.
          </p>
        </div>
        <ContentBoundary article="roce-congestion-host-vs-switch" />
      </section>

      <section id="incast" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 서버 넷이 서버 하나에게 보내면 스위치 버퍼가 먼저 찹니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            여러 송신자가 같은 순간 한 수신자로 보내는 모양을 incast(다대일 쏠림)라고 합니다. 집합 통신에서 여러 랭크가 한 랭크로 결과를 모으는 때나, 한 노드가 여러 노드에서 데이터를 한꺼번에 읽어 가는 때가 이 모양이고, 수신자 쪽 선 하나가 병목이 됩니다.
          </p>
          <p className="leading-7">
            스위치는 들어온 패킷을 나가는 포트의 큐에 쌓았다가 내보냅니다. 들어오는 속도 합이 나가는 속도보다 크면 큐가 늘고, 큐는 한정된 메모리라 어느 순간 넘칩니다. 일반 TCP 망에서는 넘친 패킷을 버리고 송신자가 다시 보내면 그만이었습니다.
          </p>
          <p className="leading-7">
            RDMA NIC는 이 재전송에 약합니다. RoCEv2는 InfiniBand의 전송 계층을 거의 그대로 가져왔고, 그 계층은 손실이 없고 순서가 맞는 망을 전제합니다. 패킷 하나가 빠지면 수신 NIC가 순서가 어긋났다고 알리고, 송신 NIC는 빠진 지점부터 뒤의 패킷을 모두 다시 보냅니다(go-back-N).
          </p>
          <p className="leading-7">
            그래서 손실을 막는 쪽으로 설계가 기울었습니다. 선택지는 셋입니다. 버퍼를 키우는 것은 한계가 있고, 넘치기 전에 앞 링크를 멈추는 것이 PFC이며, 넘치기 전에 송신자가 스스로 줄이는 것이 ECN과 DCQCN입니다. 실제 망은 둘을 겹쳐 씁니다.
          </p>
          <p className="leading-7">
            네 번째 길도 있습니다. 손실이 나도 괜찮도록 NIC의 재전송을 고치는 것인데, 이 글은 7절에서 짧게만 다루고 신호와 전송의 세부는 짝글로 넘깁니다. 먼저 숫자 하나로 버퍼가 얼마나 빨리 차는지 확인합니다.
          </p>
        </div>
      </section>

      <section id="worked-example" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 숫자로 따라가기: 300Gbps가 쌓이면 버퍼는 80µs에 찹니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            100G 링크로 연결된 보내는 서버 4대가 모두 최대 속도로 받는 서버 1대에게 보내면 포트 큐는 얼마나 빨리 차고, ECN과 PFC는 각각 언제 걸릴까요?
          </p>
          <p className="leading-7">
            아래 값은 모두 설명용 가정입니다. 포트 큐 3MB, 멈춤선(PFC가 걸리는 길이) 2MB, 표시 시작선(ECN이 붙기 시작하는 길이) 500KB, 멈춤 요청이 상대에게 닿아 효과가 나기까지 2µs로 놓았습니다.
          </p>
        </div>
        <ShortExplainer spec={ROCE_QUEUE_LADDER_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 4대가 1대에게 보낼 때"
          question="큐가 표시 시작선과 멈춤선에 닿는 시각, 그리고 반응이 늦으면 어떻게 되는지를 구하세요."
          scope="설명용 가정입니다. 4 × 100G 입력, 100G 출력, 큐 3MB, 표시 시작 500KB, 멈춤 2MB, 멈춤 요청의 반응 2µs. 실제 스위치는 버퍼를 포트가 공유하고 값은 장비마다 다릅니다."
          steps={[
            {
              label: "쌓이는 속도",
              expression: "4 × 100G − 100G = 300Gbps = 37.5KB/µs",
              result: "37.5KB/µs",
              reason: "들어오는 400Gbps에서 나가는 100Gbps를 뺀 만큼이 큐에 남습니다. 300Gbps ÷ 8 = 37.5GB/s는 마이크로초당 37.5KB입니다.",
            },
            {
              label: "큐가 가득 차는 시간",
              expression: "3,000KB ÷ 37.5KB/µs",
              result: "80µs",
              reason: "아무 제어가 없으면 80마이크로초 뒤 넘치고 그 뒤 패킷은 버려집니다. 사람이 반응하기에는 터무니없이 짧은 시간입니다.",
            },
            {
              label: "멈춤선(PFC)에 닿는 시간",
              expression: "2,000KB ÷ 37.5KB/µs",
              result: "약 53.3µs",
              reason: "큐가 2MB가 되면 스위치가 앞 링크에 멈추라고 합니다. 이 값을 가득 찬 3MB보다 낮게 잡아야 멈춤이 닿는 동안 들어오는 패킷을 받을 자리가 남습니다.",
            },
            {
              label: "멈춤이 듣는 동안 더 들어오는 양(여유 버퍼)",
              expression: "2µs × 12.5KB/µs × 4포트",
              result: "100KB",
              reason: "100G 입력 하나는 마이크로초당 12.5KB입니다. 멈춤 요청이 닿는 2µs 동안 포트 넷이 더 보내므로, 멈춤선 2,000KB에 100KB를 더해도 3,000KB 안에 들어와야 합니다.",
            },
            {
              label: "표시 시작선(ECN)에 닿는 시간",
              expression: "500KB ÷ 37.5KB/µs",
              result: "약 13.3µs",
              reason: "ECN은 멈춤선보다 훨씬 아래에서 시작해 PFC가 걸리기 전에 송신자가 줄일 시간을 법니다.",
            },
            {
              label: "반응이 10µs면",
              expression: "500KB + 37.5KB/µs × 10µs",
              result: "875KB",
              reason: "표시를 받은 송신자가 줄이기까지 10µs가 걸려도 큐는 멈춤선 2,000KB에 한참 못 미쳐 PFC는 걸리지 않습니다.",
            },
            {
              label: "반응이 50µs면",
              expression: "500KB + 37.5KB/µs × 50µs",
              result: "2,375KB",
              reason: "반응이 느리면 큐가 멈춤선을 넘어 PFC가 걸립니다. ECN은 PFC를 없애는 장치가 아니라 PFC까지 가는 길을 늦추는 장치입니다.",
            },
          ]}
          conclusion="버퍼는 80µs에 차고 ECN은 13.3µs에 시작하며, 송신자가 약 10µs 안에 줄이면 PFC는 걸리지 않고 50µs까지 늦으면 걸립니다."
          caveats={[
            "송신자가 줄이는 속도는 가정하지 않았습니다. DCQCN은 쪽지를 받을 때마다 속도를 줄이므로 100G, 50G, 25G로 두세 번 줄면 4 × 25G = 100G가 되어 큐가 더 늘지 않습니다.",
            "스위치 버퍼를 모든 포트가 나눠 쓰는 공유 버퍼 구조라 실제 멈춤선은 다른 포트의 사용량에 따라 움직입니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 계산이 이 글 전체의 척도입니다. 4절은 멈춤선과 여유 버퍼, 5절은 표시선과 반응 시간, 6절은 이 멈춤이 한 포트에서 끝나지 않고 번질 때를 다룹니다.
          </p>
        </div>
      </section>
    </>
  );
}
