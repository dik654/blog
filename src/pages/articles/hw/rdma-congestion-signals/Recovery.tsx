import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { RDMA_GOBACKN_VS_SACK_SHORT, RDMA_SPRAY_REORDER_SHORT } from "./viz/dynamics.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 6(lossy-recovery) → 7(spray-and-reorder). 숫자는 ../rdma-congestion-signals.tsx 머리 주석의 공유 숫자. */
export default function Recovery() {
  return (
    <>
      <section id="lossy-recovery" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 손실을 없애지 말고 싸게 만들면 PFC가 필요 없어집니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            앞의 세 신호는 큐가 넘치기 전에 줄이려는 방법이고, 줄이는 데 실패하면 패킷이 버려집니다. PFC는 그 손실을 없애려고 링크를 멈추는 장치였지만 멈춤이 번지는 사고를 부릅니다(<Link to="/cs/gpu/roce-congestion-host-vs-switch#pfc-incidents">1번 글</Link>). IRN은 질문을 뒤집어, 손실이 나도 비싸지 않게 만들 수는 없는지 묻습니다.
          </p>
          <p className="leading-7">
            RoCE NIC가 손실에 약한 이유는 순서가 어긋난 패킷을 받으면 버리고 부정 응답을 보내는 데 있습니다. 보내는 쪽은 그 지점부터 전부 다시 보내는 go-back-N을 합니다. 한 패킷이 사라진 대가로 뒤따르던 멀쩡한 패킷까지 다시 오가므로 손실 한 번이 비쌉니다.
          </p>
        </div>
        <ShortExplainer spec={RDMA_GOBACKN_VS_SACK_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 100개 중 40번이 사라지면"
          question="go-back-N과 선택 재전송은 다시 보내는 양이 얼마나 다른가요?"
          scope="설명용 가정입니다. 창에 패킷 100개(1KB씩)가 떠 있고 40번 하나가 버려졌다고 합니다. 재전송된 패킷은 다시 손실되지 않는다고 봅니다."
          steps={[
            {
              label: "go-back-N이 다시 보내는 패킷",
              expression: "40번부터 100번까지, 100 − 40 + 1",
              result: "61개 (61KB)",
              reason: "받는 NIC가 41번 이후를 순서가 틀렸다며 버렸으므로 그 지점부터 전부 다시 가야 합니다.",
            },
            {
              label: "선택 재전송이 다시 보내는 패킷",
              expression: "빠진 번호만",
              result: "1개 (1KB)",
              reason: "순서가 어긋난 패킷도 받아 두고 빠진 번호를 SACK으로 알리기 때문입니다.",
            },
            {
              label: "차이",
              expression: "61 ÷ 1",
              result: "61배",
              reason: "이미 도착했던 60KB를 다시 보내는 낭비가 사라지고, 그만큼 혼잡한 망에 더 얹는 부하도 사라집니다.",
            },
          ]}
          conclusion="손실의 비용이 61배에서 1배로 내려가면 손실은 사고가 아니라 흔한 사건이 되고, 손실을 막으려는 PFC의 필요도 줄어듭니다."
          caveats={[
            "마지막 패킷이 사라지면 뒤에 도착하는 패킷이 없어 SACK이 생기지 않습니다. 이때는 타이머가 필요합니다.",
            "창 크기 100개와 손실 위치는 가정입니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            IRN은 NIC를 두 군데 고칩니다. 하나는 방금 본 선택 재전송으로, 보내는 쪽이 비트맵으로 누적 확인된 것과 골라서 확인된 것을 추적합니다. 다른 하나는 BDP-FC로, 한 흐름이 확인받지 못한 채 띄워 둘 수 있는 패킷 수를 가장 긴 경로의 BDP를 MTU로 나눈 값으로 묶습니다. 우리 숫자로는 100KB ÷ 1KB = 100개입니다.
          </p>
          <p className="leading-7">
            이 상한은 두 가지를 한꺼번에 해결합니다. 망에 쌓이는 패킷이 줄어 손실이 덜 나고, 순서가 어긋나 도착할 수 있는 패킷 수에 상한이 생겨 NIC의 비트맵을 작게 고정할 수 있습니다. 우리 숫자에서는 100비트입니다. 마지막 패킷 손실은 미확인 패킷이 몇 개 남지 않았을 때 쓰는 짧은 타이머(논문 100µs)와 그 밖의 긴 타이머, 두 개로 잡습니다.
          </p>
          <p className="leading-7">
            혼잡 제어는 건드리지 않습니다. DCQCN이나 TIMELY를 그대로 얹습니다. 손실 복구와 혼잡 제어를 분리한 것이 TCP 전체를 NIC에 넣던 iWARP와의 차이입니다. 저자 평가로는 54대 서버 3계층 팻트리의 시뮬레이션에서 PFC 없는 IRN이 PFC 있는 RoCE보다 6~83% 낫고, 반대로 기존 RoCE에서 PFC만 끄면 1.5~3배 나빠졌습니다. 두 기법이 모두 있어야 했습니다.
          </p>
          <p className="leading-7">
            이 결과에는 한계가 있습니다. 평가가 시뮬레이션이라 대규모 실제 망 검증은 범위 밖이고, BDP-FC는 경로의 BDP를 미리 알아야 하는 정적 값이라 속도와 거리가 섞인 망에서는 보수적으로 잡아야 합니다. 순서가 어긋난 패킷을 받아 두려면 패킷마다 메모리 주소를 계산할 수 있어야 해서 헤더에 정보가 더 들며, 저자는 NIC 자원 부담을 약 3~10%로 추정했습니다.
          </p>
          <p className="leading-7">
            Ultra Ethernet의 전송 계층(UET)은 여기서 더 나갑니다. 확인 응답이 64비트 SACK 비트맵을 실어 어떤 패킷이 도착했는지 알리고, 선택 기능으로 패킷 트리밍을 둡니다. 스위치가 버릴 패킷의 페이로드를 잘라 헤더만 높은 우선순위로 전달하면 받는 쪽이 손실을 즉시 알고 재전송을 요청합니다. 설계 개요 문서는 트리밍이 혼잡 손실은 잡지만 비트 오류 손실은 못 잡고 스위치 지원이 필요하다고 적습니다.
          </p>
        </div>
      </section>

      <section id="spray-and-reorder" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 한 길에 몰리는 흐름을 패킷 단위로 흩으면 순서가 뒤섞입니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            신호를 아무리 정확히 받아도 AI 학습의 흐름은 수가 적고 하나가 큽니다. 기존 ECMP는 흐름의 헤더를 해시해 길 하나를 고정하므로, 큰 흐름 둘이 같은 길에 겹치면 그 길만 가득 차고 옆 길은 비어 있습니다. 1번 글이 다루는 incast와 달리 망 한가운데서 생기는 쏠림입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 큰 흐름 둘이 길 넷에 겹칠 확률"
          question="100Gbps 상향 4개에 100Gbps 흐름 둘(각 1GB)이 해시로 배정되면 완료 시간은 얼마인가요?"
          scope="설명용 가정입니다. 각 흐름의 해시는 길 넷에 같은 확률로 떨어지고, 다른 트래픽은 없습니다. 1GB를 100Gbps로 보내면 1GB × 8 ÷ 100Gbps = 80ms입니다."
          steps={[
            {
              label: "두 흐름이 같은 길에 겹칠 확률",
              expression: "1 ÷ 4",
              result: "25%",
              reason: "첫 흐름이 어느 길에 가든 둘째가 같은 길을 고를 확률이 4분의 1입니다.",
            },
            {
              label: "겹쳤을 때 완료 시간",
              expression: "1GB ÷ 50Gbps",
              result: "160ms",
              reason: "같은 100Gbps 길을 반씩 나눠 쓰고, 나머지 세 길은 놀고 있습니다.",
            },
            {
              label: "해시(ECMP)의 기대 완료 시간",
              expression: "0.75 × 80 + 0.25 × 160",
              result: "100ms",
              reason: "겹치지 않으면 80ms이므로 평균이 25% 늘고, 더 중요하게는 한 번의 운이 나쁜 작업이 두 배 걸립니다.",
            },
            {
              label: "패킷 단위로 흩었을 때",
              expression: "200Gbps ÷ 400Gbps 용량, 각 흐름 100Gbps",
              result: "80ms",
              reason: "각 흐름의 패킷이 네 길에 고르게 퍼지면 어느 길도 절반만 차므로 겹침이 없습니다.",
            },
          ]}
          conclusion="흐름이 적고 클수록 해시의 운이 평균을 지배하고, 패킷 단위 분산은 그 운을 기대값으로 바꿉니다."
          caveats={[
            "UEC 설계 개요의 해시 충돌 예시(같은 그룹 25%, 다른 그룹 6.25%)는 다른 배치의 이론 값이고, 이 장부의 흐름 둘과 길 넷은 단순화한 가정입니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            살포의 도구는 ECMP 해시에 들어가는 필드 하나를 패킷마다 바꾸는 것입니다. UEC는 이를 엔트로피 값이라 부르고 UDP/IP에서는 UDP 소스 포트를 씁니다. 송신자가 패킷마다 다른 값을 고르면 기댓값으로 고르게 퍼집니다. 스위치는 해시를 그대로 쓰므로 송신 NIC의 선택만으로 길이 바뀝니다.
          </p>
        </div>
        <ShortExplainer spec={RDMA_SPRAY_REORDER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            대가는 순서입니다. 길마다 큐 길이가 달라 패킷이 뒤섞여 도착합니다. 그래서 받는 쪽이 재정렬하지 않고 패킷이 자기 목적지 주소를 들고 와 도착하는 대로 메모리에 쓰도록 합니다. UET의 기본 전달 방식이 이렇고, 이때 완료는 마지막 패킷이 왔는가가 아니라 필요한 번호를 모두 받았는가로 판정합니다.
          </p>
          <p className="leading-7">
            여기서 짚을 함정이 있습니다. 기존 RoCE v2 NIC는 순서 전달을 전제하고 순서가 틀린 패킷을 손실처럼 처리합니다. 따라서 스위치의 살포 기능만 켜면 멀쩡한 패킷이 부정 응답을 부르고 재전송이 늘 수 있습니다(이 결론은 전제에서 이어지는 해석이며 실험으로 확인한 것은 아닙니다). 살포는 받는 NIC의 전송 계층이 뒤섞임을 받아 줄 때에만 성립하는 짝 기능입니다.
          </p>
          <p className="leading-7">
            살포는 혼잡 신호와도 얽힙니다. 길마다 왕복 시간이 다르면 TIMELY의 기울기가 흐려지고, 패킷마다 가장 혼잡한 홉이 달라 HPCC도 그대로는 맞지 않습니다. UEC의 NSCC는 ACK가 어느 값으로 보낸 패킷인지 돌려주게 해서, 혼잡 표시나 트리밍된 패킷의 응답이 온 값을 혼잡한 길로 기억하고 건너뜁니다. 상태를 거의 두지 않는 방식(받은 값 재사용)과 값마다 비트를 두는 방식이 있습니다.
          </p>
          <p className="leading-7">
            길을 바꿔도 소용없는 혼잡이 있습니다. 여러 송신자가 한 수신자로 몰리는 마지막 홉이 그렇습니다. 이를 위해 UEC는 선택 기능으로 수신자 크레딧 방식(RCCC)을 둡니다. 받는 쪽이 들어오는 흐름 수를 알고 그만큼 크레딧을 나눠 주어 incast에 강하지만, 망 내부 혼잡은 보지 못해 과구독 망에서는 NSCC와 함께 켜기를 권합니다.
          </p>
          <p className="leading-7">
            기존 글의 <Link to="/cs/gpu/hw-network">네트워크 구성</Link>과 <Link to="/cs/gpu/gpu-collective-network">집합 통신 측정</Link>이 말하는 흐름이 많을수록 고르게 퍼진다는 전제는, 큰 흐름이 적은 AI 학습에서 위 계산처럼 약해집니다. 공급자 자료에서 패킷 살포를 광고하면 받는 NIC가 무엇인지부터 확인해야 하는 이유입니다.
          </p>
        </div>
      </section>
    </>
  );
}
