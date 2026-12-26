import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RDMA_ECN_HEAD, RDMA_INT_HEAD, RDMA_RTT_HEAD } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(ecn-signal) → 4(rtt-signal) → 5(int-signal). 숫자는 ../rdma-congestion-signals.tsx 머리 주석의 공유 숫자. */
export default function Signals() {
  return (
    <>
      <section id="ecn-signal" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 표시는 한 비트라서 얼마나 줄일지는 여러 번 받아야 안다</h2>
        <ShortExplainer spec={RDMA_ECN_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            ECN(명시적 혼잡 통지)은 IP 헤더의 두 비트다. 00은 ECN을 쓰지 않는 패킷, 10과 01은 양 끝이 ECN을 지원한다는 표시, 11은 CE로 라우터가 혼잡을 알리려고 찍는 값이다. RFC 3168에 따르면 큐가 아직 차지 않았는데 혼잡 때문에 버릴 상황이면, 버리는 대신 CE를 찍어 전달해도 된다.
          </p>
          <p className="leading-7">
            TCP에서는 CE 패킷을 받은 수신자가 ACK에 ECE 플래그를 달아 알리고, 송신자는 이를 손실과 같은 수준의 혼잡 신호로 보고 창을 줄이는 식이다. RoCE에는 이 길이 없어서 DCQCN은 받는 NIC가 혼잡 통지 쪽지(CNP)를 따로 돌려보내고 보내는 NIC가 속도를 줄인다. 이 흐름은 <Link to="/cs/gpu/roce-congestion-host-vs-switch#ecn-dcqcn">1번 글</Link>에서 설명했으니, 여기서는 신호의 정보량만 들여다본다.
          </p>
          <p className="leading-7">
            스위치가 표시하는 규칙은 출력 큐 길이 하나로 정해진다. 큐가 Kmin보다 짧으면 표시하지 않고, Kmin과 Kmax 사이에서는 길이에 비례한 확률(최대 Pmax)로 표시하며, Kmax를 넘으면 전부 표시한다. 스위치 설정에서 보이는 WRED·ECN 프로파일의 최소·최대 임계값과 표시 확률이 바로 이 세 값이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 표시 서른한 개가 쪽지 한 장이 된다"
          question="큐가 60KB일 때 100Gbps 흐름 하나는 50µs 동안 표시를 몇 번 받고, 보내는 NIC는 몇 번 알게 될까?"
          scope="설명용 가정이다. Kmin 20KB, Kmax 100KB, Pmax 10%, 패킷 1KB, 받는 NIC는 흐름당 50µs에 CNP를 최대 한 번만 보냄(논문 구현의 간격을 빌린 값). 다른 흐름은 넣지 않는다."
          steps={[
            {
              label: "표시 확률",
              expression: "(60 − 20) ÷ (100 − 20) × 10%",
              result: "5%",
              reason: "큐가 Kmin과 Kmax의 딱 중간에 있어 최대 확률의 절반이다.",
            },
            {
              label: "50µs 동안 나가는 패킷",
              expression: "12.5KB/µs × 50µs ÷ 1KB",
              result: "625개",
              reason: "흐름 하나가 선을 가득 채워 보낸다고 가정한 개수다.",
            },
            {
              label: "표시되는 패킷",
              expression: "625 × 5%",
              result: "약 31개",
              reason: "각 패킷이 독립적으로 표시된다고 가정한 기댓값이다.",
            },
            {
              label: "보내는 NIC가 받는 쪽지",
              expression: "50µs에 최대 1회",
              result: "1개",
              reason: "쪽지가 폭주하지 않게 간격을 두기 때문에 서른한 번의 표시가 쪽지 하나로 줄어든다.",
            },
            {
              label: "첫 쪽지에서의 감속",
              expression: "α = 1이면 ×(1 − 1/2), α = 0.05면 ×(1 − 0.025)",
              result: "×0.5 또는 ×0.975",
              reason: "α는 최근 쪽지를 얼마나 자주 받았는지의 이동 평균이라, 오랜만의 쪽지에는 작게 줄이고 연달아 오면 크게 줄인다.",
            },
          ]}
          conclusion="표시는 있다 없다 한 비트라서 보내는 NIC는 몇 번의 쪽지에 걸쳐 α를 키워 가며 줄일 폭을 더듬는다. 그 사이 큐는 계속 쌓이거나 과하게 빠진다."
          caveats={[
            "α와 되올리기 과정의 갱신식 계수(g, 타이머, 가산 폭)는 논문이 유체 모형으로 고른 값이고 장비마다 다르다. 이 장부는 구조만 보인다.",
            "첫 쪽지의 α=1은 논문의 초기값이고, 0.05는 설명용 가정이다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 구조가 깨지는 곳은 세 군데다. 첫째, 한 비트의 평균으로 혼잡 정도를 추정하니 수렴이 느리고, 빠르게 하려고 줄임·늘림 폭을 키우면 진동한다. 둘째, 임계값은 바이트로 적히지만 의미는 시간이다. 큐 100KB는 100Gbps에서 8µs, 400Gbps에서 2µs라서 링크가 빨라지면 같은 숫자가 더 이른 경고가 되어 다시 잡아야 한다.
          </p>
          <p className="leading-7">
            셋째, 파라미터가 많고 서로 얽혀 맞교환이 생긴다. 되올리기를 공격적으로 잡으면 처리량은 좋아도 불안정하고, ECN 임계값을 낮추면 지연은 줄어도 대역폭을 다 쓰지 못한다. HPCC의 저자들은 운영 경험으로 이 두 맞교환을 짚었고, 표시를 정밀한 숫자로 바꾸자는 동기가 여기서 나왔다. 하나 더 있다. DCQCN은 PFC를 안전망으로 요구하므로 PFC 사고는 드물어질 뿐 없어지지 않는다.
          </p>
        </div>
      </section>

      <section id="rtt-signal" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 왕복 시간은 스위치의 도움 없이 큐의 변화를 알려 준다</h2>
        <ShortExplainer spec={RDMA_RTT_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            표시는 스위치가 협조해야 나온다. 협조 없이 보내는 NIC 혼자 알 수는 없을까? 큐가 쌓이면 패킷이 그 큐를 지나는 시간이 늘어나 왕복 시간도 늘어난다. 100Gbps에서 큐 100KB는 8µs의 지연이라서 기본 왕복 8µs가 16µs가 된다.
          </p>
          <p className="leading-7">
            걸림돌은 데이터센터의 지연이 수십 µs라 소프트웨어 시각으로는 잡음이 더 크다는 점이었다. TIMELY는 NIC가 하드웨어 시각을 찍어 µs 정확도로 왕복 시간을 재게 된 것을 출발점으로 삼았다. 세그먼트(여러 패킷 묶음)를 보낸 시각과 ACK가 돌아온 시각의 차에서 세그먼트가 선에 실리는 시간을 빼면 왕복 시간이 나온다.
          </p>
          <p className="leading-7">
            TIMELY의 핵심은 값이 아니라 변화율에 반응하는 데 있다. 큐가 길다가 아니라 길어지고 있다를 보고 미리 줄이면 큐가 커지기 전에 멈출 수 있다. 연속한 두 왕복 시간의 차를 이동 평균하고 기본 왕복 시간으로 나누면 단위 없는 기울기가 된다.
          </p>
          <p className="leading-7">
            네 갈래로 나뉘는 것이 조절 규칙이다. 왕복 시간이 아래 한계 Tlow보다 짧으면 무조건 조금씩 늘리고, 위 한계 Thigh보다 길면 무조건 곱셈으로 줄인다. 그 사이에서는 기울기가 0 이하일 때 늘리고(연달아 다섯 번이면 폭을 키운다), 양수이면 기울기에 비례해 줄인다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 왕복 시간이 16, 20, 24µs로 늘 때"
          question="TIMELY는 속도를 100Gbps에서 얼마로 줄일까?"
          scope="설명용 가정이다. 기본 왕복 시간 8µs, Tlow 12µs와 Thigh 100µs는 이 글의 가정, 감소 계수 0.8은 논문의 기본값을 빌린 가정. 이동 평균은 생략하고 샘플 사이 차를 그대로 쓴다."
          steps={[
            {
              label: "어느 갈래인가",
              expression: "12µs < 24µs < 100µs",
              result: "기울기 갈래",
              reason: "Tlow와 Thigh 사이라서 기울기가 결정한다.",
            },
            {
              label: "샘플 사이 차",
              expression: "24 − 20",
              result: "+4µs",
              reason: "왕복 시간이 늘고 있다는 뜻이다.",
            },
            {
              label: "무차원 기울기",
              expression: "4µs ÷ 8µs",
              result: "0.5",
              reason: "기본 왕복 시간으로 나누면 망 크기와 무관한 비율이 된다.",
            },
            {
              label: "새 속도",
              expression: "100 × (1 − 0.8 × 0.5)",
              result: "60Gbps",
              reason: "기울기가 클수록 많이 줄이며, 기울기가 0.1이었다면 92Gbps가 된다.",
            },
          ]}
          conclusion="큐의 절대 길이가 아니라 늘어나는 속도에 비례해 줄이므로, 큐가 크게 자라기 전에 멈출 수 있다."
          caveats={[
            "TIMELY의 속도 집행은 세그먼트 사이에 간격을 두는 방식이라 창이 아니라 속도를 쓴다. 10Gbps에서 64KB 한 덩어리가 51µs라 창으로는 단위가 거칠다.",
            "논문 기본값(세그먼트 16KB, Tlow 50µs, Thigh 500µs 등)은 10Gbps망 기준이다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            약점은 왕복 시간이 합쳐진 값이라는 데서 나온다. 가는 길과 오는 길, 여러 홉의 큐가 한 숫자에 섞여 있어서 어느 홉이 얼마나 혼잡한지, 혼잡이 데이터 방향인지 ACK 방향인지 알 수 없다. 변화율만 보기 때문에 큐가 일정 길이에 머무는 평형점도 하나로 정해지지 않고, 그래서 Thigh 같은 절대 임계값이 꼭 필요하다.
          </p>
          <p className="leading-7">
            여러 길로 흩으면 길마다 왕복 시간이 달라서 기울기가 혼잡 탓인지 경로 차이 탓인지 구분되지 않으므로 경로별로 따로 재야 한다. TIMELY는 손실 복구를 다루지 않고 PFC가 받쳐 준다고 전제한다. 저자 평가로는 PFC가 켜진 10Gbps망에서 99번째 백분위 지연이 9배 낮아졌다.
          </p>
          <p className="leading-7">
            왕복 시간만으로 가려는 시도는 이후 여러 방법으로 이어졌다. 한 클라우드 사업자는 스위치 협조 없이 왕복 시간으로 혼잡을 판단하는 호스트 쪽 전송을 연구한다고 주장하지만, 갱신 규칙은 공개되지 않았다. 1번 글이 이를 누가 주장하는지와 함께 다룬다.
          </p>
        </div>
      </section>

      <section id="int-signal" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 스위치가 큐 길이와 보낸 바이트를 적어 주면 창을 한 번에 맞춘다</h2>
        <ShortExplainer spec={RDMA_INT_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            표시는 한 비트이고 왕복 시간은 합쳐진 값이라, 보내는 쪽은 지금 얼마로 맞춰야 하는지 한 번에 알지 못하고 더듬는다. HPCC는 더듬는 이유가 신호가 거칠어서라고 보고 스위치가 정확한 숫자를 주게 했다. 이 방식을 INT(인밴드 네트워크 텔레메트리)라고 부른다.
          </p>
          <p className="leading-7">
            각 홉의 스위치는 데이터 패킷에 자기 출력 포트의 큐 길이, 지금까지 보낸 바이트 수, 시각, 링크 속도를 적어 넣는다. 받는 NIC가 이 값을 ACK에 복사해 돌려주면 보내는 NIC가 홉마다 링크 이용률을 계산할 수 있다. 연속한 두 측정의 보낸 바이트 차를 시각 차로 나누면 그 링크의 전송률이다.
          </p>
          <p className="leading-7">
            이용률은 큐 길이를 BDP에 대해 잰 값과 전송률을 링크 속도로 나눈 값의 합이다. 큐가 있으면 1보다 크고 한가하면 1보다 작다. 경로에서 가장 높은 홉을 골라, 목표 이용률(1에 조금 못 미치는 값)을 그 이용률로 나눈 배로 창을 한 번에 조정하고 공정성을 위한 작은 가산 항을 더한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 두 홉의 측정값으로 창을 고친다"
          question="경로의 첫 홉에 큐 50KB가 있고 둘째 홉은 한가할 때 창 100KB는 얼마가 될까?"
          scope="설명용 가정이다. 링크 100Gbps, 기본 왕복 8µs(BDP 100KB), 목표 이용률 0.95. 가산 항과 기준 창의 갱신 시점은 생략한다."
          steps={[
            {
              label: "첫 홉 이용률",
              expression: "(50KB + 12.5KB/µs × 8µs) ÷ 100KB",
              result: "1.5",
              reason: "큐 50KB에 전송률 100Gbps가 가득한 상태다. 큐가 BDP의 절반만큼 쌓였으니 1을 넘는다.",
            },
            {
              label: "둘째 홉 이용률",
              expression: "(0 + 7.5KB/µs × 8µs) ÷ 100KB",
              result: "0.6",
              reason: "큐는 없고 전송률이 60Gbps다.",
            },
            {
              label: "가장 혼잡한 홉",
              expression: "max(1.5, 0.6)",
              result: "1.5",
              reason: "경로의 병목은 이용률이 가장 높은 홉이다.",
            },
            {
              label: "새 창",
              expression: "100KB × 0.95 ÷ 1.5",
              result: "약 63.3KB",
              reason: "목표 이용률에 맞추려면 창을 이용률 비로 줄이며, 한 번에 약 37% 줄어든다.",
            },
          ]}
          conclusion="신호가 숫자라서 몇 번의 시행착오 없이 한 번의 계산으로 창을 맞춘다. 표시와 왕복 시간이 더듬던 구간이 사라진다는 것이 이 방식의 주장이다."
          caveats={[
            "같은 큐 상태에 ACK마다 반응하면 과잉 반응이 되므로, 기준 창을 두고 그 창으로 보낸 패킷의 ACK가 돌아올 때(왕복 한 번)만 기준 창을 갱신한다. 이 장부는 그 한 번의 갱신만 센다.",
            "목표 0.95와 전송률은 설명용 가정이고 논문의 목표 값과 다를 수 있다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            조절 대상이 속도가 아니라 창이라는 점도 중요하다. 속도만 묶으면 피드백이 늦을 때 망에 바이트가 계속 쌓이지만, 창은 ACK가 안 오면 더 보내지 못한다. 논문은 DCQCN에서 큐가 PFC 임계값까지 차면 흐름당 BDP의 11배가 떠 있을 수 있다는 예를 든다(저자의 계산).
          </p>
          <p className="leading-7">
            저자들은 FPGA 기반 NIC와 P4 스위치로 구현해 평가했다. 부하 50%에서 큐는 거의 0에 머물렀고 흐름 완료 시간은 DCQCN·TIMELY보다 최대 95% 짧았으며, 대규모 incast에서도 PFC가 거의 걸리지 않았다. 이 수치는 그 논문의 시험망과 시뮬레이션 조건에서 나온 값이다.
          </p>
          <p className="leading-7">
            깨지는 곳은 장비 요구다. 경로의 모든 스위치가 INT를 지원해야 하고 NIC가 홉마다 계산해야 하니, 표준 RoCE NIC로는 안 된다. 측정값 머리말이 패킷마다 붙어 논문 구성에서 5홉에 42바이트, 1KB 패킷의 4.2%이며 작은 패킷에서는 부담이 더 크다. 여러 길로 흩으면 가장 혼잡한 홉이 패킷마다 달라져 그대로는 맞지 않는다.
          </p>
          <p className="leading-7">
            한 가지는 구분해 두어야 한다. 공급자 자료의 INT 기반 적응 라우팅은 같은 종류의 측정값을 어느 길로 보낼지 고르는 데 쓰므로 목적이 다르다. HPCC가 정하는 것은 보내는 양이고 적응 라우팅이 정하는 것은 보내는 길이다. 둘 다 INT가 되는 칩이어야 하지만, 한쪽이 된다고 다른 쪽이 되는 것은 아니다.
          </p>
        </div>
      </section>
    </>
  );
}
