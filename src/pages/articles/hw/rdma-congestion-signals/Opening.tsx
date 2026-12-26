import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { RDMA_CONGESTION_SIGNALS_SHORT } from "./viz/signals.shorts";
import { RDMA_RATE_VS_WINDOW_SHORT } from "./viz/dynamics.shorts";
import { RDMA_KINDS_HEAD } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(signal-kinds). 숫자는 ../rdma-congestion-signals.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. ECN 표시 수, CNP 수, PAUSE 수, 재전송 수는 각각 무엇을 알려 주나</h2>
        <ShortExplainer spec={RDMA_CONGESTION_SIGNALS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            GPU 학습이 느려져 RoCE 망의 대시보드를 열었다고 해 보자. 스위치 포트마다 ECN 표시 수가 있고, NIC마다 CNP 수와 재전송 수가 있고, PAUSE를 받은 횟수도 있다. 숫자는 많은데 어느 것이 원인이고 어느 것이 증상인지 구분이 서지 않는다.
          </p>
          <p className="leading-7">
            이 숫자들은 모두 같은 사건, 곧 어느 큐가 쌓였다는 사실이 서로 다른 모양으로 전해진 것이다. 보내는 NIC는 스위치 큐를 직접 보지 못해 무언가를 통해 알아야 하는데, 그 무언가가 무엇이냐에 따라 조절하는 대상도 장비 요구도 약점도 달라진다.
          </p>
          <p className="leading-7">
            그 무언가를 신호라 부르고 네 갈래로 가른다. 패킷에 찍힌 표시, 왕복 시간의 변화, 스위치가 적어 넣은 측정값, 패킷이 버려진 사실이 그것이다. 각 방법이 무엇을 받아 무엇을 조절하고 어디서 깨지는지 차례로 따라가 보자.
          </p>
          <p className="leading-7">
            먼저 읽어 둘 글이 있다. 한 번의 RDMA 연산과 RoCE v2 경로는 <Link to="/cs/gpu/rdma-roce">RDMA·RoCE</Link>에서, PFC가 왜 필요하고 incast가 무엇이며 ECN·DCQCN이 어떻게 맞물리는지는{" "}
            <Link to="/cs/gpu/roce-congestion-host-vs-switch#ecn-dcqcn">RoCE 혼잡 제어: 스위치가 멈추게 할까, 서버가 덜 보낼까</Link>에서 다뤘으므로 여기서는 되풀이하지 않는다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그림의 핵심은 두 가지다. 신호가 정밀할수록 보내는 NIC가 한 번에 정확히 맞출 수 있지만 그만큼 스위치와 NIC를 더 바꿔야 하고, 신호를 아무리 잘 받아도 큐가 넘치는 순간은 오기 때문에 손실을 견디는 전송이 따로 필요하다.
          </p>
          <p className="leading-7">
            범위는 보내는 양과 경로를 정하는 방법으로 한정한다. 스위치가 통과시킬지 멈출지를 정하는 PFC의 동작과 사고, 추론에서 RDMA가 필요한 지점은 위 1번 글이 맡는다.
          </p>
        </div>
        <ContentBoundary article="rdma-congestion-signals" />
      </section>

      <section id="signal-kinds" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 같은 큐 쌓임이 표시, 지연, 측정값, 손실이라는 네 모양으로 전해진다</h2>
        <ShortExplainer spec={RDMA_KINDS_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            네 신호를 가르는 첫 기준은 정보의 양이다. 표시는 패킷마다 있다 없다 한 비트이고, 왕복 시간은 마이크로초 단위의 연속값이며, 스위치 측정값은 큐 길이와 보낸 바이트 같은 구체적인 숫자이고, 손실은 어떤 번호가 사라졌다는 사건 하나다.
          </p>
          <p className="leading-7">
            누가 만드느냐도 신호마다 다르다. 표시는 스위치가 찍고 반응은 NIC가 하며, 왕복 시간은 보내는 NIC가 혼자 재고, 측정값은 스위치가 쓰고 NIC가 읽으며, 손실은 받는 NIC가 확인한다. 그래서 어느 장비를 바꿔야 쓸 수 있는지도 신호마다 갈린다.
          </p>
          <p className="leading-7">
            신호를 받은 NIC가 조절하는 대상도 둘로 갈린다. 속도는 초당 몇 바이트를 내보낼지이고, 창은 확인을 받지 못한 채 망에 떠 있어도 되는 바이트의 상한이다. 둘의 차이는 신호가 늦게 올 때 드러난다.
          </p>
        </div>
        <ShortExplainer spec={RDMA_RATE_VS_WINDOW_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 속도만 묶을 때와 창을 묶을 때"
          question="줄이라는 신호가 32µs 늦게 도착하면 속도 조절과 창 조절은 그 사이 얼마나 더 보낼까?"
          scope="설명용 가정이다. 100Gbps = 12.5KB/µs, 기본 왕복 시간 8µs, 창 상한은 BDP 100KB. 다른 흐름과 손실은 넣지 않는다."
          steps={[
            {
              label: "BDP(대역폭-지연 곱)",
              expression: "12.5KB/µs × 8µs",
              result: "100KB",
              reason: "빈 망에서 한 왕복 동안 선을 가득 채우는 양이며, 창의 자연스러운 상한이 된다.",
            },
            {
              label: "속도만 묶을 때, 신호가 늦은 동안 나간 양",
              expression: "12.5KB/µs × 32µs",
              result: "400KB",
              reason: "속도를 낮추라는 신호가 오기 전까지 NIC는 기존 속도로 계속 내보내므로, 늦은 만큼 큐가 쌓인다.",
            },
            {
              label: "창을 묶을 때",
              expression: "min(400KB, 100KB)",
              result: "100KB",
              reason: "ACK가 돌아오지 않으면 창이 차서 더 보내지 못하므로, 피드백이 늦어도 망에 떠 있는 양에 상한이 생긴다.",
            },
          ]}
          conclusion="속도 조절은 피드백이 늦으면 큐를 키우고, 창 조절은 피드백이 끊겨도 쌓이는 양에 상한이 있다. 뒤에 나올 HPCC가 창을 고른 이유다."
          caveats={[
            "창을 묶어도 창 자체가 너무 크면 큐는 찬다. 창 상한을 BDP로 잡는 것은 가장 단순한 선택일 뿐이다.",
            "속도 조절이 창 없이 쓰이는 것은 아니고 대개 둘을 함께 둔다. 여기서는 차이를 보이려고 따로 셌다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이제 신호를 하나씩 보자. 가장 먼저 쓰였고 지금도 RoCE NIC가 기본으로 쓰는 것이 표시다. 표시가 알려 주는 것과 알려 주지 못하는 것을 숫자로 확인해 본다.
          </p>
        </div>
      </section>
    </>
  );
}
