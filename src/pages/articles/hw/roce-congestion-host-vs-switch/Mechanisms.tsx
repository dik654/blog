import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { ROCE_ECN_SHORT, ROCE_PAUSE_SHORT } from "./viz/congestion.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(pfc-pause) → 5(ecn-dcqcn) → 6(pfc-incidents). 숫자는 ../roce-congestion-host-vs-switch.tsx 머리 주석의 공유 숫자. */
export default function Mechanisms() {
  return (
    <>
      <section id="pfc-pause" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 방법 A: 넘치기 전에 앞 링크를 멈춥니다(PFC)</h2>
        <div className={PROSE}>
          <p className="leading-7">
            PFC(Priority Flow Control, 우선순위별 흐름 제어)는 받는 쪽 큐가 멈춤선을 넘으면 연결된 앞 링크에 PAUSE 프레임을 보내 그 우선순위의 전송을 잠시 멈추게 합니다. 이더넷 표준 802.1Qbb에 있는 기능이고 우선순위는 여덟 개까지 따로 멈출 수 있습니다.
          </p>
          <p className="leading-7">
            멈춤은 한 링크만 건너갑니다. 스위치가 보내는 서버의 NIC를 멈추면 그 NIC의 큐가 차고, 이어서 NIC가 앞쪽의 호스트를 막는 식이라 압력이 홉마다 거슬러 올라갑니다. 이 구조 덕분에 손실이 없고, RDMA NIC의 약한 재전송이 쓰일 일도 없습니다.
          </p>
          <p className="leading-7">
            대가는 두 개입니다. 하나는 여유 버퍼입니다. 멈춤 요청이 상대에게 닿는 동안에도 패킷은 계속 들어오므로 3절처럼 100KB를 따로 남겨 둬야 하고, 속도와 케이블이 길어질수록 이 값이 커집니다. InfiniBand의 크레딧 방식이 이 부담을 지지 않는 이유는 7절에서 비교합니다.
          </p>
          <p className="leading-7">
            다른 하나는 멈춤의 단위입니다. PAUSE는 흐름이 아니라 포트와 우선순위 단위로 걸립니다. 한 수신자로 몰린 흐름 때문에 같은 포트를 지나는 무관한 흐름까지 멈추고(victim flow), 여러 입력 포트가 한 출력으로 몰리면 포트 수에 따라 몫이 갈려 불공평해집니다.
          </p>
          <p className="leading-7">
            이 두 한계는 DCQCN을 제안한 논문이 3단 Clos 시험망에서 직접 재현한 것입니다(저자 평가). PFC는 손실을 없애는 확실한 안전망이지만 누가 혼잡을 만들었는지는 가리지 못하고, 그래서 흐름 단위로 줄이는 장치가 위에 얹혔습니다.
          </p>
        </div>
      </section>

      <section id="ecn-dcqcn" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 방법 B: 표시를 받고 보내는 서버가 줄입니다(ECN과 DCQCN)</h2>
        <div className={PROSE}>
          <p className="leading-7">
            ECN(Explicit Congestion Notification)은 IP 헤더의 두 비트로 혼잡을 알리는 표준(RFC 3168)입니다. 송신자가 ECN을 쓸 수 있다고 표시한 패킷을 라우터가 버려야 할 때, 버리는 대신 CE 값을 써서 혼잡했다는 표시만 남기고 그대로 보낼 수 있습니다.
          </p>
          <p className="leading-7">
            DCQCN은 이 표시를 RoCE NIC의 속도 조절에 연결한 방식입니다. 세 역할이 나뉩니다. 스위치는 큐 길이에 따라 표시만 하고, 표시된 패킷을 받은 NIC가 쪽지(CNP, 혼잡 통보 패킷)를 돌려보내고, 쪽지를 받은 보내는 NIC가 흐름별로 속도를 줄입니다.
          </p>
        </div>
        <ShortExplainer spec={ROCE_ECN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            스위치의 표시 규칙은 Kmin과 Kmax 두 길이와 최대 확률 Pmax로 정해집니다. 큐가 Kmin 아래면 표시하지 않고, Kmin과 Kmax 사이면 길이에 비례한 확률로 표시하고, Kmax를 넘으면 모두 표시합니다. 스위치 설정에서는 WRED 또는 ECN 프로파일의 최소·최대 임계값과 표시 확률이 이것입니다.
          </p>
          <p className="leading-7">
            받는 NIC는 같은 흐름에 쪽지를 일정 간격(논문 구현은 50µs)에 한 번만 보냅니다. 보내는 NIC는 현재 속도 RC, 되돌아갈 목표 속도 RT, 최근 혼잡 정도를 이동 평균한 α를 갖고 있습니다. 쪽지가 오면 RT에 지금 속도를 기억하고 RC를 (1 − α/2)배로 줄이고 α를 올립니다.
          </p>
          <p className="leading-7">
            쪽지가 한동안 없으면 α를 내리고, 타이머와 바이트 카운터가 돌 때마다 RC를 RT 쪽으로 끌어올립니다. 처음에는 중간값으로 빠르게 회복하다가 이어서 고정 폭씩 올립니다. 피드백이 혼잡할 때만 오고 한가하면 NIC가 스스로 올라가는 구조입니다.
          </p>
          <p className="leading-7">
            이 설계가 풀려는 것은 PFC의 두 약점입니다. 혼잡을 만든 흐름만 느려지므로 무관한 흐름은 영향을 덜 받고, 큐가 멈춤선에 닿기 전에 가라앉아 PFC가 드물게 걸립니다. 그래서 조건이 붙습니다. 표시 시작선이 멈춤선보다 먼저 와야 하고, 멈춤선은 큐가 넘치기 전에 걸려야 합니다. 3절의 500KB와 2,000KB가 이 순서입니다.
          </p>
          <p className="leading-7">
            깨지는 곳도 분명합니다. 표시는 한 비트라서 얼마나 혼잡한지를 여러 번 받아 평균해야 알고, 그래서 수렴이 느리거나 빠르게 하면 진동합니다. 파라미터가 많고 서로 얽혀, 타이머를 공격적으로 잡으면 처리량은 좋아도 불안정하고 표시 임계값을 낮추면 지연은 줄어도 대역폭을 못 씁니다. 링크 속도가 올라가면 같은 길이가 더 짧은 시간이라 값도 다시 잡아야 합니다.
          </p>
          <p className="leading-7">
            마지막으로 DCQCN은 PFC를 없애지 않고 안전망으로 남깁니다. 스위치 쪽에서 한 줄로 켜는 RoCE 설정이 하는 일도 대개 이 둘의 임계값 순서를 맞추는 것이고, 서버 쪽에서는 쪽지에 쓸 DSCP와 두 역할의 활성화를 NIC에 따로 설정해야 합니다.
          </p>
        </div>
        <ProgressiveDetail
          title="신호 하나만으로는 왜 모자란가"
          preview="표시, 지연, 스위치 내부 측정값이 각각 무엇을 알려 주고 무엇을 못 알려 주는지는 짝글에서 비교합니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              표시는 큐가 길다는 한 비트이고, 왕복 시간은 여러 홉의 큐와 되돌아오는 길이 합쳐진 값입니다. 스위치가 큐 길이와 보낸 바이트를 패킷에 적어 주는 방식은 가장 정확하지만 모든 스위치가 지원해야 합니다. 세 신호의 조절 대상과 깨지는 곳은 <Link to="/cs/gpu/rdma-congestion-signals">짝글</Link>에서 풉니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="pfc-incidents" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 멈춤은 번지고 얽힙니다: PFC 사고와 watchdog</h2>
        <div className={PROSE}>
          <p className="leading-7">
            대규모 운영 경험을 공개한 한 클라우드 사업자의 논문은 RoCEv2를 데이터센터에 넓히며 겪은 사고를 구체적인 원인과 함께 적었습니다. 설계가 아니라 사고 보고서에 가까운 글이고, 공급자 자료를 읽을 때 무엇을 확인할지가 여기서 나옵니다.
          </p>
          <p className="leading-7">
            가장 유명한 것이 NIC 하나의 PAUSE 폭주입니다. 수신 파이프라인이 멈춘 NIC 한 장이 PAUSE를 끝없이 보내면 ToR 스위치가 막히고 그 위의 스위치, 다시 다른 ToR로 번져 저자들의 표현으로 한 장의 고장 NIC가 망 전체를 막을 수 있었습니다.
          </p>
        </div>
        <ShortExplainer spec={ROCE_PAUSE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            대책은 두 겹의 watchdog(감시 장치)입니다. NIC 안의 별도 제어기가 수신이 일정 시간(기본 100ms) 멈춘 것을 보면 PAUSE 생성을 끕니다. ToR 스위치는 서버 쪽 포트에서 큐가 안 빠지는데 PAUSE가 계속 들어오면 그 포트의 무손실 동작을 끄고 패킷을 버리다가, PAUSE가 사라진 지 일정 시간(기본 200ms) 뒤에 다시 켭니다.
          </p>
          <p className="leading-7">
            둘의 차이는 복귀입니다. 스위치 쪽은 스스로 복귀하지만 NIC 쪽은 복귀하지 않아 그 서버는 수리 대상이 됩니다. 저자들은 스위치와 NIC 양쪽에 구현할 것을 권합니다. 그래서 공급자 설정 글에 PAUSE 감시와 복구 시간이 있는지를 확인할 가치가 있습니다.
          </p>
          <p className="leading-7">
            다른 사고도 있습니다. 당시 NIC는 손실이 나면 메시지 처음부터 다시 보내는 방식(go-back-0)이어서 손실률이 낮아도 큰 메시지가 끝나지 않았고, 손실 지점부터 다시 보내는 go-back-N으로 고쳤습니다. 저자들도 이것이 이상적이지는 않다고 적습니다.
          </p>
          <p className="leading-7">
            순환이 없다고 믿은 Clos 망에서도 PFC deadlock(서로가 서로의 멈춤을 기다리는 교착)이 났습니다. 죽은 서버의 MAC 주소는 일찍 만료되는데 ARP 항목은 오래 남아 스위치가 목적지 포트를 모르는 무손실 패킷을 모든 포트로 뿌렸고, 그 패킷이 위로 되돌아가며 버퍼 의존에 고리가 생겼습니다. 대책은 무손실 클래스 패킷을 뿌리지 않고 버리는 것입니다.
          </p>
          <p className="leading-7">
            또 하나는 서버에 병목이 없어 보이는데 NIC가 초당 수천 개의 PAUSE를 내는 경우였습니다. NIC 안의 주소 변환 캐시가 작아 캐시를 놓칠 때마다 호스트 메모리를 읽느라 수신이 밀린 것이어서, 메모리 페이지를 4KB에서 2MB로 키워 캐시 놓침을 줄였습니다.
          </p>
          <p className="leading-7">
            감시와 예방은 다른 층입니다. watchdog은 이미 생긴 멈춤을 끊고, 후속 연구인 Tagger는 무손실로 가도 되는 경로 집합을 정해 두고 그 밖으로 벗어난 패킷을 손실 허용 큐로 강등해 고리 자체가 생기지 않게 합니다. 대신 강등된 패킷은 손실될 수 있어 그 흐름은 재전송 비용을 냅니다.
          </p>
          <p className="leading-7">
            이 사고들은 PFC를 쓰면 반드시 일어난다는 뜻이 아니라, 쓰는 순간부터 감시할 목록이 생긴다는 뜻입니다. 포트별 PAUSE 수신 수와 지속 시간, watchdog 설정, flooding 차단이 그 목록이고, 9절의 도입 전 점검에 다시 등장합니다.
          </p>
        </div>
      </section>
    </>
  );
}
