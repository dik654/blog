import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { ROCE_WHO_SHORT } from "./viz/congestion.shorts";
import { ROCE_QUEUE_LADDER_SHORT } from "./viz/incast.shorts";
import { ROCE_INCAST_FANIN_SHORT } from "./viz/section-heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(incast) → 3(worked-example). 숫자는 ../roce-congestion-host-vs-switch.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. RoCE 혼잡 제어에서 스위치 설정이 필요할 때와 서버만 조정할 때는 언제일까?</h2>
        <ShortExplainer spec={ROCE_WHO_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            GPU 서버를 이더넷으로 잇는 방법을 찾다가 RoCE 글 두 편을 나란히 읽었다고 해 보자(설명용으로 구성한 가정 장면이다). 한 편은 스위치에서 PFC와 ECN을 켜 무손실 이더넷을 만들라고 하는데, 다른 편은 스위치가 이 방식을 몰라도 서버의 전송 계층만 바꾸면 된다고 한다.
          </p>
          <p className="leading-7">
            두 글이 풀려는 문제는 같다. 여러 서버가 한곳으로 한꺼번에 보내 스위치 버퍼가 차면 누군가는 움직여야 하는데, 한쪽은 스위치가 앞 링크를 멈추게 하고 다른 쪽은 보내는 서버가 알아서 덜 보내게 한다. 결국 따져 볼 것은 그 누군가가 누구냐다.
          </p>
          <p className="leading-7">
            RDMA 연산 하나를 끝까지 따라간 <Link to="/cs/gpu/rdma-roce">RDMA · RoCE 글</Link>을 읽었다면 바로 이어 읽을 수 있다. 스위치와 InfiniBand가 어떻게 놓이는지는 <Link to="/cs/gpu/hw-network">서버 네트워크 글</Link>에, 집합 통신을 어떻게 재는지는 <Link to="/cs/gpu/gpu-collective-network">GPU 집합 통신 글</Link>에 있다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            갈래마다 한 절씩 본다. 4절은 스위치가 멈춤을 요청하는 방법(PFC)을 다룬다. 5절에서는 수신자의 통보를 받은 송신자가 속도를 줄이는 방법(ECN과 DCQCN)을 살핀다. 6절에서는 멈춤이 번진 사례를, 7절에서는 스위치 도움 없이 서버만 쓰는 방법을 본다.
          </p>
          <p className="leading-7">
            혼잡 신호를 무엇으로 삼을지(표시, 지연, 스위치 내부 측정값)와 손실을 견디는 전송이 순서가 뒤섞여도 어떻게 버티는지는 짝글 <Link to="/cs/gpu/rdma-congestion-signals">혼잡 신호는 무엇인가</Link>에서 다룬다. 여기서는 누가 움직이느냐만 가르고, 8절과 9절에서 그 선택이 추론과 공급자 수치에 어떻게 닿는지 본다.
          </p>
          <p className="leading-7">
            읽은 범위에서 한 클라우드 사업자의 RoCE 글은 대규모 학습을 다루고 추론과는 직접 잇지 않는다. 추론이 빨라진다는 수치는 한 스위치 공급자가 서버 2대로 잰 자체 측정이라, 둘을 섞지 않고 누가 주장하는지를 하나씩 붙여 읽겠다.
          </p>
        </div>
        <ContentBoundary article="roce-congestion-host-vs-switch" />
      </section>

      <section id="incast" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 서버 넷이 하나에게 보내면 스위치 버퍼부터 찬다</h2>
        <ShortExplainer spec={ROCE_INCAST_FANIN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            여러 송신자가 같은 순간 한 수신자에게 보내는 모양을 incast(다대일 쏠림)라고 부른다. 집합 통신에서 여러 랭크가 한 랭크로 결과를 모을 때, 또는 한 노드가 여러 노드의 데이터를 한꺼번에 읽어 갈 때가 그렇고, 병목은 수신자 쪽 선 하나다.
          </p>
          <p className="leading-7">
            스위치는 들어온 패킷을 나가는 포트의 큐에 쌓았다가 내보내는데, 들어오는 속도의 합이 나가는 속도보다 크면 큐가 늘다가 한정된 메모리를 넘친다. 일반 TCP 망이라면 넘친 패킷은 버리고 송신자가 다시 보내면 그만이었다.
          </p>
          <p className="leading-7">
            그런데 RDMA NIC는 이 재전송에 약하다. RoCEv2가 InfiniBand의 전송 계층을 거의 그대로 가져왔고, 그 계층은 손실 없이 순서가 맞는 망을 전제하기 때문이다. 패킷 하나가 빠지면 수신 NIC가 순서가 어긋났다고 알리고, 송신 NIC는 빠진 지점부터 뒤의 패킷을 모두 다시 보낸다(go-back-N).
          </p>
          <p className="leading-7">
            그래서 설계는 손실을 막는 쪽으로 기울었다. 버퍼를 키우는 길은 금방 한계에 부딪히므로, 넘치기 전에 앞 링크를 멈추는 PFC와 송신자가 스스로 줄이는 ECN·DCQCN이 쓰이고 실제 망은 이 둘을 겹쳐 쓴다.
          </p>
          <p className="leading-7">
            손실이 나도 괜찮도록 NIC의 재전송을 고치는 네 번째 길도 있지만, 7절에서 짧게만 보고 신호와 전송의 세부는 짝글에 맡긴다. 우선 버퍼가 얼마나 빨리 차는지부터 숫자 하나로 확인해 볼까?
          </p>
        </div>
      </section>

      <section id="worked-example" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 300Gbps가 쌓이면 버퍼는 80µs 만에 찬다</h2>
        <ShortExplainer spec={ROCE_QUEUE_LADDER_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            100G 링크로 연결된 보내는 서버 4대가 모두 최대 속도로 받는 서버 1대에게 보내면 포트 큐는 얼마나 빨리 차고, ECN과 PFC는 각각 언제 걸릴까?
          </p>
          <p className="leading-7">
            값은 모두 설명용 가정이다. 포트 큐는 3MB, 멈춤선(PFC가 걸리는 길이)은 2MB, 표시 시작선(ECN이 붙기 시작하는 길이)은 500KB로 두고, 멈춤 요청이 상대에게 닿아 효과가 나기까지는 2µs로 잡는다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 4대가 1대에게 보낼 때"
          question="큐는 표시 시작선과 멈춤선에 언제 닿고, 반응이 늦으면 어떻게 될까?"
          scope="설명용 가정이다. 4 × 100G 입력, 100G 출력, 큐 3MB, 표시 시작 500KB, 멈춤 2MB, 멈춤 요청의 반응 2µs. 실제 스위치는 버퍼를 포트가 공유하고 값은 장비마다 다르다."
          steps={[
            {
              label: "쌓이는 속도",
              expression: "4 × 100G − 100G = 300Gbps = 37.5KB/µs",
              result: "37.5KB/µs",
              reason: "들어오는 400Gbps에서 나가는 100Gbps를 뺀 만큼이 큐에 남는다. 300Gbps ÷ 8 = 37.5GB/s는 마이크로초당 37.5KB다.",
            },
            {
              label: "큐가 가득 차는 시간",
              expression: "3,000KB ÷ 37.5KB/µs",
              result: "80µs",
              reason: "아무 제어가 없으면 80마이크로초 뒤 넘치고 그 뒤 패킷은 버려진다. 사람이 반응하기에는 터무니없이 짧은 시간이다.",
            },
            {
              label: "멈춤선(PFC)에 닿는 시간",
              expression: "2,000KB ÷ 37.5KB/µs",
              result: "약 53.3µs",
              reason: "큐가 2MB가 되면 스위치가 앞 링크에 멈추라고 한다. 이 값을 가득 찬 3MB보다 낮게 잡아야 멈춤이 닿는 동안 들어오는 패킷을 받을 자리가 남는다.",
            },
            {
              label: "멈춤이 듣는 동안 더 들어오는 양(여유 버퍼)",
              expression: "2µs × 12.5KB/µs × 4포트",
              result: "100KB",
              reason: "100G 입력 하나는 마이크로초당 12.5KB다. 멈춤 요청이 닿는 2µs 동안 포트 넷이 더 보내므로, 멈춤선 2,000KB에 100KB를 더해도 3,000KB 안에 들어와야 한다.",
            },
            {
              label: "표시 시작선(ECN)에 닿는 시간",
              expression: "500KB ÷ 37.5KB/µs",
              result: "약 13.3µs",
              reason: "ECN은 멈춤선보다 훨씬 아래에서 시작해 PFC가 걸리기 전에 송신자가 줄일 시간을 번다.",
            },
            {
              label: "반응이 10µs면",
              expression: "500KB + 37.5KB/µs × 10µs",
              result: "875KB",
              reason: "표시가 시작된 뒤 10µs가 지나면 큐에 875KB가 쌓인다. 이때부터 합산 입력이 출력 100G 이하로 유지되면 큐는 더 늘지 않아 멈춤선 2,000KB에 닿지 않는다.",
            },
            {
              label: "반응이 50µs면",
              expression: "500KB + 37.5KB/µs × 50µs",
              result: "2,375KB",
              reason: "2,375KB는 50µs 동안 같은 속도로 쌓인다고 가정한 계산값이다. 실제로는 그 전에 2,000KB에 닿아 스위치가 PFC 멈춤을 요청한다.",
            },
          ]}
          conclusion="제어가 없으면 80µs에 큐가 찬다. ECN 표시가 시작되는 13.3µs부터 10µs 안에 합산 입력을 100G 이하로 낮춰 유지하면 PFC는 걸리지 않는다. 감속이 50µs 늦어지면 그 전에 PFC가 걸린다."
          caveats={[
            "10µs와 50µs는 반응 시간을 비교하기 위한 가정이다. 감속 폭은 5절의 α에 따라 달라진다. 네 대가 100G에서 50G로 줄여도 합계는 200G여서 큐가 더 쌓인다. 각각 25G까지 줄이면 4 × 25G = 100G로 출력과 같아진다.",
            "스위치 버퍼를 모든 포트가 나눠 쓰는 공유 버퍼 구조라 실제 멈춤선은 다른 포트의 사용량에 따라 움직인다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 숫자를 앞으로의 기준으로 삼는다. 4절에서는 멈춤선과 여유 버퍼를, 5절에서는 표시선과 반응 시간을 이 숫자로 가늠하고, 6절에서는 멈춤이 한 포트에서 끝나지 않고 번질 때 무슨 일이 생기는지 본다.
          </p>
        </div>
      </section>
    </>
  );
}
