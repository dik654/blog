import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ECMP_SKEW_SHORT } from "./viz/ecmp-skew.shorts";
import { ECMP_DICE_HEAD, ECMP_FEW_HEAD } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(few-big-flows) → 0(worked-example). 숫자는 ../ai-fabric-ecmp-skew-and-placement.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 링크는 남는데 집합 통신은 기대의 3분의 2뿐이다</h2>
        <ShortExplainer spec={ECMP_SKEW_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            GPU 서버 두 대를 리프 스위치 두 대로 처음 묶었다고 해 보자(설명용으로 구성한 가정 사례다). 서버마다 GPU 8개와 400G NIC 8장이 있고, 서버 A는 리프 L1에, 서버 B는 리프 L2에 꽂혀 있으며, 두 리프 사이는 800G 링크 4개가 잇는다.
          </p>
          <p className="leading-7">
            집합 통신 벤치마크를 돌렸더니 기대한 대역의 3분의 2만 나온다. 리프 L1에서 올라가는 링크 네 개의 송신 카운터를 같은 시간에 읽어 보면 하나는 가득 차 있고 하나는 절반이 비어 있다. 링크를 더 사야 할까?
          </p>
          <p className="leading-7">
            링크 총량은 충분하니 사기 전에 확인할 것이 있다. 문제가 용량이 아니라 흐름이 링크에 나뉘는 방식에 있다면 같은 돈으로는 풀리지 않는다.
          </p>
          <p className="leading-7">
            읽기 전에 두 글을 먼저 보면 좋다. <Link to="/cs/gpu/roce-congestion-host-vs-switch#overview">RoCE 혼잡 제어</Link>는 링크가 넘친 뒤에 벌어지는 일을, <Link to="/cs/gpu/rdma-congestion-signals#overview">혼잡 신호</Link>는 넘침을 무엇으로 알아채는지를 다룬다. 여기서 던지는 질문은 그보다 앞선 것으로, 넘치지 않게 길을 어떻게 나눠 줄 것인가이다.
          </p>
          <p className="leading-7">
            공개된 운영 사례 여럿이 같은 진단에서 출발한다. 학습 트래픽은 흐름이 적고 하나하나가 크다는 것이다. 사례는 사업자가 직접 공개한 자료만 쓰고, 수치마다 누가 주장하는지를 붙인다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그림은 글의 순서를 그대로 따른다. 쏠림이 어떻게 생기는지 보고, 배선과 배치로 올라갈 일 자체를 줄이는 법을 거쳐, 그래도 올라가야 하는 흐름을 스위치가 보는 이름표로 나누는 법을 본 다음, 마지막에 서버 안에서 시작되는 멈춤으로 끝난다.
          </p>
          <p className="leading-7">
            다루지 않는 것도 미리 밝혀 둔다. 패킷을 잘게 쪼개 여러 길로 뿌리는 방법과 스위치 안을 바꾼 방법은 <Link to="/cs/gpu/ethernet-ai-fabric-cases#overview">이더넷 AI 망 사례</Link>의 몫이고, 여기서는 장비를 바꾸지 않고 할 수 있는 일만 본다.
          </p>
          <p className="leading-7">
            링크를 사기 전에 카운터부터 읽어야 하는 이유는 이 정도로 충분하다. 얼마나 치우치는지는 다음 두 절에서 숫자로 확인한다.
          </p>
        </div>
        <ContentBoundary article="ai-fabric-ecmp-skew-and-placement" />
      </section>

      <section id="few-big-flows" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 흐름이 적고 크면 해시는 한쪽으로 쏠린다</h2>
        <ShortExplainer spec={ECMP_FEW_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            먼저 스위치가 올라가는 링크를 고르는 규칙을 짚자. 비용이 같은 길이 여럿이면 스위치는 패킷 헤더의 출발·도착 주소, 두 포트, 프로토콜을 섞은 해시 값으로 길 하나를 고르고, 같은 흐름은 늘 같은 길을 타므로 순서가 지켜진다. 이 규칙이 ECMP이며 <Link to="/cs/cloud/ip-addressing-arp-routing-basics#ecmp">주소·ARP·라우팅 기초</Link>에서 다뤘다.
          </p>
          <p className="leading-7">
            이 규칙에는 숨은 전제가 있다. 해시는 흐름마다 던지는 주사위여서, 흐름이 아주 많아야 길마다 비슷한 수가 걸린다. Alibaba의 한 연구에 따르면 일반 클라우드 서비스는 수백만 개 흐름을 만들고 링크 사용률도 대체로 20% 아래에 머문다.
          </p>
          <p className="leading-7">
            학습 트래픽은 정반대다. 같은 연구는 GPU 하나가 쓰는 연결이 수십~수백 개뿐이고, 그래디언트를 합치는 구간마다 NIC 한 장이 몇 초에서 수십 초 동안 전 대역(400G)을 순간적으로 채운다고 보고한다. 이렇게 하나하나가 큰 흐름을 코끼리 흐름이라 부르는데, 링크 대역의 큰 몫을 차지하므로 겹침 한두 번이 곧 넘침이다.
          </p>
          <p className="leading-7">
            Meta의 학습 전용 망 연구는 운영 중인 집합 통신의 통계로 같은 점을 보였다. 128 GPU 작업에서 GPU 하나가 쓰는 연결은 전체-대-전체 통신이 평균 15개, AllReduce·AllGather·ReduceScatter가 4개였다.
          </p>
          <p className="leading-7">
            전체-대-전체는 흐름이 많아 해시는 고르지만 순간 몰림이 커서 리프 스위치 버퍼가 65.6MB까지 찼다. 링과 트리 모양의 통신은 버퍼가 13~22MB로 얌전해도 흐름이 적어 충돌이 문제였다고 한다. 같은 학습 망에서도 통신 종류마다 아픈 곳이 다른 셈이다.
          </p>
          <p className="leading-7">
            Meta가 흐름 1,000개를 링크 16개에 해시로 뿌려 본 모의실험에서는 가장 붐비는 링크의 흐름 수가 평균의 1.2배를 넘었고, 실제 운영은 흐름이 훨씬 적어 더 나쁘다고 한다. Oracle도 망이 초과 가입이 아닌데 흐름 충돌로 혼잡이 생긴다고 쓰면서, 스위치가 흐름 하나하나의 대역 요구를 모르기 때문이라고 설명한다.
          </p>
          <p className="leading-7">
            층이 여럿이면 더 나빠진다. Alibaba에 따르면 3단 Clos에서는 같은 5칸 헤더를 ToR, 집선, 코어에서 세 번 해시하므로 앞의 선택과 뒤의 선택이 서로 닮아 쏠림이 겹치며, 이를 해시 양극화라 부른다.
          </p>
          <p className="leading-7">
            쏠림이 얼마나 되는지는 말로는 와닿지 않는다. 가장 작은 사례를 손으로 세어 숫자로 확인해 보자.
          </p>
        </div>
      </section>

      <section id="worked-example" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 흐름 8개를 링크 4개에 던지면 몇 개가 몰릴까</h2>
        <ShortExplainer spec={ECMP_DICE_HEAD} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            리프 L1에서 올라가는 800G 링크 네 개에, 서버 A의 GPU 여덟 개가 서버 B의 GPU 여덟 개로 보내는 400G 흐름 여덟 개를 해시로 던진다. 가장 붐비는 링크에는 흐름이 몇 개 몰리고, 그때 집합 통신은 얼마나 느려질까?
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            가정부터 세우자. 흐름은 A에서 B로 가는 한 방향만 센다(반대 방향은 L2에서 올라가는 링크가 따로 고른다). 서버 A의 NIC 8장은 모두 L1에 꽂혀 있고, 올라가는 용량 4 × 800G = 3,200G는 흐름 총량 8 × 400G = 3,200G와 같다.
          </p>
          <p className="leading-7">
            각 흐름이 어느 링크로 가는지는 서로 독립이고 확률이 같다고 둔다. 가장 좋은 경우는 링크마다 흐름이 둘씩이고, 이때만 모든 흐름이 400G를 다 쓴다. 8개를 4곳에 던져 정확히 2개씩 되는 경우의 수는 8! ÷ (2!)⁴ = 2,520이고, 전체 4⁸ = 65,536 가운데 약 3.85%다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 쏠린 해시 한 번"
          question="해시가 링크 ①에 흐름 3개, ②에 2개, ③에 1개, ④에 2개를 보냈다면 집합 통신은 얼마나 느려질까?"
          scope="한 방향(A에서 B) 흐름 8개, 올라가는 링크 4개(800G), 흐름 하나 400G, 링크 선택은 독립이고 같은 확률인 가정 사례다. 실측이 아니다."
          steps={[
            {
              label: "올라가는 용량과 흐름 총량",
              expression: "4 × 800G = 3,200G, 8 × 400G = 3,200G",
              result: "1:1",
              reason: "용량이 흐름 총량과 정확히 같으므로 링크마다 흐름이 둘일 때만 모두가 400G를 다 쓴다.",
            },
            {
              label: "완벽하게 나뉠 확률",
              expression: "8! ÷ (2!)⁴ ÷ 4⁸ = 2,520 ÷ 65,536",
              result: "약 3.85%",
              reason: "흐름을 구별해 세니 8!이고, 같은 링크 안에서는 순서가 의미 없으므로 링크마다 2!을 나눈다.",
            },
            {
              label: "링크 ①이 받을 요구",
              expression: "3 × 400G",
              result: "1,200G",
              reason: "링크 용량 800G보다 400G가 많다. 넘친 몫은 스위치 대기열에 쌓이다가 결국 송신을 늦춘다.",
            },
            {
              label: "링크 ①의 흐름 하나가 얻는 속도",
              expression: "800G ÷ 3",
              result: "약 267G",
              reason: "세 흐름이 같은 몫을 나눈다고 두면 흐름 하나는 400G 중 약 3분의 2만 얻는다.",
            },
            {
              label: "링크 ③이 놀리는 용량",
              expression: "800G − 1 × 400G",
              result: "400G",
              reason: "같은 리프의 링크 ③은 흐름이 하나뿐이라 절반이 빈다. 링크는 남는데 한 줄만 넘치는 꼴이다.",
            },
            {
              label: "실제로 흐른 총량",
              expression: "800 + 800 + 400 + 800",
              result: "2,800G (87.5%)",
              reason: "링크 ①·②·④는 가득 차고 ③만 반이 비어서, 총량 손실은 12.5%에 그친다.",
            },
            {
              label: "집합 통신의 속도",
              expression: "400G ÷ 267G",
              result: "시간 1.5배",
              reason: "모든 GPU가 가장 느린 흐름을 기다리니 평균이 아니라 최악의 흐름이 속도를 정한다.",
            },
          ]}
          conclusion="링크 용량은 12.5%만 놀았는데 집합 통신은 1.5배 걸렸다. 속도를 정하는 것은 총량이 아니라 가장 붐비는 링크다."
          caveats={[
            "링크 ①의 흐름 셋이 같은 몫을 나눈다는 것은 단순화다. 실제 몫은 ECN·PFC와 전송 방식에 따라 달라진다.",
            "흐름마다 크기가 같고 같은 시간에 시작한다고 가정했다. 시작 시각이 어긋나면 충돌은 줄 수도 늘 수도 있다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 던지기가 운이 나쁜 것은 아니다. 같은 가정에서 가장 붐비는 링크의 흐름 수는 3개일 확률이 51.3%, 4개가 34.0%, 5개 이상이 약 10.9%이고, 흐름이 하나도 없는 링크가 생길 확률도 37.7%에 이른다. 모든 링크가 정확히 2개일 확률은 앞서 본 3.85%였다.
          </p>
          <p className="leading-7">
            총량은 같게 두고 흐름을 잘게 쪼개 던지면 어떨까? 아래 표는 같은 3,200G를 흐름 수만 바꿔 던졌을 때 가장 붐비는 링크의 흐름 수를 평균으로 나눈 값이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[30rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">흐름 수(총량 3,200G)</th>
                <th className="py-2 pr-3">흐름 하나</th>
                <th className="py-2">가장 붐비는 링크 ÷ 평균</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">8개</td>
                <td className="py-2 pr-3">400G</td>
                <td className="py-2">1.77</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">32개</td>
                <td className="py-2 pr-3">100G</td>
                <td className="py-2">1.37</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">128개</td>
                <td className="py-2 pr-3">25G</td>
                <td className="py-2">1.19</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">1,000개</td>
                <td className="py-2 pr-3">3.2G</td>
                <td className="py-2">1.06</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            8·32·128개는 모든 경우를 세어 구한 값이고 1,000개는 20,000번 던진 모의실험 평균이다(둘 다 이 글의 계산). 평균을 넘는 몫은 흐름 수가 4배가 될 때마다 대략 절반으로 줄어든다(0.77, 0.37, 0.19).
          </p>
          <p className="leading-7">
            그렇다면 학습 트래픽에서는 해시를 더 잘 만드는 일보다 흐름 수를 늘리거나 해시가 고를 일 자체를 줄이는 일이 먼저다. 이 수치는 지금 망에서 직접 잴 수 있다. 한 번의 집합 통신 동안 올라가는 링크별 송신 바이트를 읽어 가장 큰 값을 평균으로 나누면 되고, Meta는 이를 최대-평균 비라 부른다.
          </p>
          <p className="leading-7">
            비가 1.0에 가까우면 해시는 원인이 아니고, 1.0에서 멀수록 쏠림이다. 손에 쥔 숫자는 3.85%, 1.5배, 1.77이다. 다음 절에서는 올라가는 흐름 자체를 줄이는 가장 싼 방법을 본다.
          </p>
        </div>
      </section>
    </>
  );
}
